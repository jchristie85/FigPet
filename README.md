# FigPet - Figma Tamagotchi Plugin

A fun Tamagotchi-style virtual pet plugin for Figma! Take care of your digital companion and watch it grow and change based on your interactions.

## Features

- 🐕 Choose from 3 different pet types
- 🍎 Feed your pet to keep it healthy
- 🎮 Play with your pet to keep it happy
- 😴 Let your pet rest to restore energy
- ⏰ Time-based pet aging and decay
- 💾 Persistent pet state between sessions
- 🎨 Dynamic pet visuals based on health status

## Setup

1. Clone this repository
2. Run `npm install` to install dependencies
3. Run `npm run build` to compile the TypeScript
4. Load the plugin in Figma

## Adding Pet Images

To add your own pet images:

1. Create the following folder structure in your repository:
   ```
   images/
   └── pets/
       ├── pet1-default.png
       ├── pet1-sad.png
       ├── pet1-tired.png
       ├── pet1-dead.png
       ├── pet2-default.png
       ├── pet2-sad.png
       ├── pet2-tired.png
       ├── pet2-dead.png
       ├── pet3-default.png
       ├── pet3-sad.png
       ├── pet3-tired.png
       └── pet3-dead.png
   ```

2. Upload your images to the `images/pets/` folder in this repository
3. The plugin will automatically load images from GitHub using raw URLs

## Image Specifications

- **Format**: PNG
- **Size**: 64x64 pixels (recommended)
- **Background**: Transparent preferred
- **File naming**: Must follow the pattern `pet{number}-{state}.png`

## Pet States

- **default**: Happy and healthy pet
- **sad**: Pet is neglected (stats 30-50%)
- **tired**: Pet is very weak (stats < 30%)
- **dead**: Pet has passed away (all stats at 0)

## How It Works

The plugin uses Figma's Client Storage API to persist pet data between sessions. Your pet's stats (hunger, happiness, energy) decay over time, and you need to interact with it regularly to keep it alive.

## Development

- `npm run build` - Compile TypeScript
- `npm run watch` - Watch for changes and recompile

## License

MIT License - feel free to use and modify!