# Pet Images

This folder contains the pet images for the FigPet plugin. Please add your images in the following structure:

## Folder Structure
```
images/
├── pets/
│   ├── dog/
│   │   ├── default.png    # Happy, healthy dog
│   │   ├── sad.png        # Sad dog
│   │   ├── tired.png      # Very tired/weak dog
│   │   └── passed-away.png # Dead dog
│   ├── cat/
│   │   ├── default.png    # Happy, healthy cat
│   │   ├── sad.png        # Sad cat
│   │   ├── tired.png      # Very tired/weak cat
│   │   └── passed-away.png # Dead cat
│   └── bird/
│       ├── default.png    # Happy, healthy bird
│       ├── sad.png        # Sad bird
│       ├── tired.png      # Very tired/weak bird
│       └── passed-away.png # Dead bird
```

## Image Requirements
- **Format**: PNG files
- **Size**: Recommended 64x64 pixels for main pet display, 48x48 for selection screen
- **Background**: Transparent background recommended
- **File Names**: Must match exactly as shown above

## Image States
- **default**: Happy and healthy pet (stats > 50%)
- **sad**: Pet is sad or withered (stats 30-50%)
- **tired**: Pet is very weak (stats < 30%)
- **passed-away**: Pet has died (stats all at 0)

Please add your 12 images (3 pets × 4 states) to complete the setup!
