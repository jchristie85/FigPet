
// FigPet - A Tamagotchi-style virtual pet plugin for Figma
// This plugin creates and maintains a virtual pet that persists between sessions

interface PetState {
  name: string;
  type: string;          // pet type: 'dog', 'cat', 'bird'
  hunger: number;        // 0-100, decreases over time
  happiness: number;     // 0-100, decreases over time
  energy: number;        // 0-100, decreases over time
  lastFed: number;       // timestamp of last feeding
  lastPlayed: number;    // timestamp of last play session
  lastRested: number;    // timestamp of last rest
  age: number;           // days since birth
  isAlive: boolean;
  birthDate: number;     // timestamp of creation
}

// Pet type configurations
const petTypes = {
  dog: {
    name: "Buddy",
    emoji: "🐕",
    description: "Loyal and energetic companion"
  },
  cat: {
    name: "Whiskers", 
    emoji: "🐱",
    description: "Independent and playful friend"
  },
  bird: {
    name: "Tweetie",
    emoji: "🐦", 
    description: "Cheerful and chirpy companion"
  }
};

// Default pet state
const defaultPetState: PetState = {
  name: "FigPet",
  type: "dog",
  hunger: 100,
  happiness: 100,
  energy: 100,
  lastFed: Date.now(),
  lastPlayed: Date.now(),
  lastRested: Date.now(),
  age: 0,
  isAlive: true,
  birthDate: Date.now()
};

// Calculate time-based decay for pet stats
function calculatePetDecay(pet: PetState, preserveAge: boolean = false): PetState {
  const now = Date.now();
  const hoursSinceLastFed = (now - pet.lastFed) / (1000 * 60 * 60);
  const hoursSinceLastPlayed = (now - pet.lastPlayed) / (1000 * 60 * 60);
  const hoursSinceLastRested = (now - pet.lastRested) / (1000 * 60 * 60);
  
  // Pet stats decay over time - slower decay rates for 3-day survival
  const hungerDecay = Math.min(hoursSinceLastFed * 1.39, 100); // ~1.4 points per hour (72 hours = ~3 days)
  const happinessDecay = Math.min(hoursSinceLastPlayed * 1.39, 100); // ~1.4 points per hour (72 hours = ~3 days)
  const energyDecay = Math.min(hoursSinceLastRested * 1.39, 100); // ~1.4 points per hour (72 hours = ~3 days)
  
  // Debug logging
  console.log(`Hours since last fed: ${hoursSinceLastFed.toFixed(2)}, Hunger decay: ${hungerDecay.toFixed(2)}`);
  
  const updatedPet = {
    ...pet,
    hunger: Math.max(0, pet.hunger - hungerDecay),
    happiness: Math.max(0, pet.happiness - happinessDecay),
    energy: Math.max(0, pet.energy - energyDecay),
    age: preserveAge ? pet.age : Math.floor((now - pet.birthDate) / (1000 * 60 * 60 * 24)) // days
  };
  
  // Pet dies only after 2+ days of complete neglect (all stats at 0 for extended period)
  // For now, pet dies if all stats reach 0
  updatedPet.isAlive = !(updatedPet.hunger === 0 && updatedPet.happiness === 0 && updatedPet.energy === 0);
  
  return updatedPet;
}

// Show the UI
figma.showUI(__html__, { width: 600, height: 300 });

// Load pet state on plugin start
figma.clientStorage.getAsync('figpet-state').then((savedState: PetState | undefined) => {
  if (savedState) {
    // Pet exists, load it with decay calculation
    const petState = calculatePetDecay(savedState);
    
    figma.ui.postMessage({
      type: 'pet-loaded',
      pet: petState
    });
    
    // Save updated state after decay calculation
    figma.clientStorage.setAsync('figpet-state', petState);
  } else {
    // No pet exists, show selection screen
    figma.ui.postMessage({
      type: 'show-pet-selection',
      petTypes: petTypes
    });
  }
});

// Handle messages from UI
figma.ui.onmessage = async (msg: {type: string, [key: string]: any}) => {
  // Handle special cases that don't require pet state
  if (msg.type === 'reset') {
    // Completely reset the plugin - remove saved pet state
    await figma.clientStorage.deleteAsync('figpet-state');
    figma.ui.postMessage({
      type: 'show-pet-selection',
      petTypes: petTypes
    });
    return;
  }
  
  if (msg.type === 'select-pet') {
    // Create new pet with selected type and custom name
    const selectedType = msg.petType as keyof typeof petTypes;
    const customName = msg.petName || petTypes[selectedType].name;
    const newPet = {
      ...defaultPetState,
      name: customName,
      type: selectedType
    };
    await figma.clientStorage.setAsync('figpet-state', newPet);
    figma.ui.postMessage({
      type: 'pet-loaded',
      pet: newPet
    });
    return;
  }
  
  // Handle advance-time separately to allow testing even with dead pets
  if (msg.type === 'advance-time') {
    const currentState = await figma.clientStorage.getAsync('figpet-state') || defaultPetState;
    const pet = calculatePetDecay(currentState);
    
    // Test function: advance time by 1 day
    const oneDayInMs = 24 * 60 * 60 * 1000;
    const advancedPet = {
      ...pet,
      lastFed: pet.lastFed - oneDayInMs, // Subtract 1 day
      lastPlayed: pet.lastPlayed - oneDayInMs, // Subtract 1 day
      lastRested: pet.lastRested - oneDayInMs, // Subtract 1 day
      age: pet.age + 1 // Manually increment age by 1 day
    };
    // Calculate decay and preserve the manually set age
    const decayedPet = calculatePetDecay(advancedPet, true);
    await figma.clientStorage.setAsync('figpet-state', decayedPet);
    
    // Send appropriate message based on pet state
    if (decayedPet.isAlive) {
      figma.ui.postMessage({
        type: 'pet-updated',
        pet: decayedPet
      });
    } else {
      figma.ui.postMessage({
        type: 'pet-dead',
        pet: decayedPet
      });
    }
    return;
  }
  
  // Get current pet state for other operations
  const currentState = await figma.clientStorage.getAsync('figpet-state') || defaultPetState;
  const pet = calculatePetDecay(currentState);
  
  if (!pet.isAlive) {
    figma.ui.postMessage({
      type: 'pet-dead',
      pet: pet
    });
    figma.closePlugin();
    return;
  }
  
  switch (msg.type) {
    case 'feed':
      pet.hunger = Math.min(100, pet.hunger + 30);
      pet.lastFed = Date.now();
      break;
      
    case 'play':
      pet.happiness = Math.min(100, pet.happiness + 25);
      pet.energy = Math.max(0, pet.energy - 15);
      pet.lastPlayed = Date.now();
      break;
      
    case 'rest':
      pet.energy = Math.min(100, pet.energy + 40);
      pet.happiness = Math.max(0, pet.happiness - 5);
      pet.lastRested = Date.now();
      break;
      
    case 'rename':
      pet.name = msg.name || pet.name;
      break;
  }
  
  // Save updated pet state
  await figma.clientStorage.setAsync('figpet-state', pet);
  
  // Send updated state back to UI
  figma.ui.postMessage({
    type: 'pet-updated',
    pet: pet
  });
};
