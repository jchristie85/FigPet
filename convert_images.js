const fs = require('fs');
const path = require('path');

// Function to convert image to base64
function imageToBase64(imagePath) {
    const imageBuffer = fs.readFileSync(imagePath);
    const base64 = imageBuffer.toString('base64');
    const extension = path.extname(imagePath).substring(1);
    return `data:image/${extension};base64,${base64}`;
}

// Get all pet images
const imagesDir = path.join(__dirname, 'images', 'pets');
const imageFiles = fs.readdirSync(imagesDir).filter(file => file.endsWith('.png'));

console.log('Converting images to base64...');

// Create base64 data object
const base64Images = {};
imageFiles.forEach(file => {
    const imagePath = path.join(imagesDir, file);
    const bufferedImage = imageToBase64(imagePath);
    base64Images[file] = bufferedImage;
    console.log(`Converted: ${file}`);
});

// Create JavaScript file with base64 data
const jsContent = `// Auto-generated base64 image data
const PET_IMAGES = ${JSON.stringify(base64Images, null, 2)};

// Function to get image by filename
function getPetImage(filename) {
    return PET_IMAGES[filename] || '';
}
`;

fs.writeFileSync(path.join(__dirname, 'pet_images.js'), jsContent);
console.log('Created pet_images.js with base64 data');
