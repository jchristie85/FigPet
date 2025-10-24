# Pet Images

This folder should contain your pet images. The plugin expects the following files:

## Required Files

### Pet 1 (Dog-like)
- `pet1-default.png` - Happy and healthy state
- `pet1-sad.png` - Sad/neglected state  
- `pet1-tired.png` - Very weak state
- `pet1-dead.png` - Passed away state

### Pet 2 (Cat-like)
- `pet2-default.png` - Happy and healthy state
- `pet2-sad.png` - Sad/neglected state
- `pet2-tired.png` - Very weak state  
- `pet2-dead.png` - Passed away state

### Pet 3 (Bird-like)
- `pet3-default.png` - Happy and healthy state
- `pet3-sad.png` - Sad/neglected state
- `pet3-tired.png` - Very weak state
- `pet3-dead.png` - Passed away state

## Image Specifications

- **Format**: PNG
- **Size**: 64x64 pixels (recommended)
- **Background**: Transparent preferred
- **File naming**: Must match exactly as shown above

## How to Add Images

1. Create your pet images following the specifications above
2. Name them exactly as listed above
3. Upload them to this folder in your GitHub repository
4. The plugin will automatically load them from GitHub's raw URLs

## Testing

Once you've uploaded your images, you can test them by:
1. Running the plugin in Figma
2. Creating a new pet
3. The images should load automatically from GitHub

If images don't load, check:
- File names match exactly (case-sensitive)
- Images are in the correct folder
- Images are PNG format
- Repository is public (for GitHub raw URLs to work)
