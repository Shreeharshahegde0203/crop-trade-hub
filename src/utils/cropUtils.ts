// Mock location prices data - in a real app, this would come from an API
export const locationPrices = {
  wheat: {
    "Punjab": 25,
    "Maharashtra": 23,
    "Default": 24,
  },
  rice: {
    "Tamil Nadu": 42,
    "West Bengal": 39,
    "Default": 40,
  },
  maize: {
    "Karnataka": 24,
    "Default": 22,
  },
  sugarcane: {
    "Uttar Pradesh": 55,
    "Default": 50,
  },
  cotton: {
    "Gujarat": 62,
    "Default": 60,
  },
  pulses: {
    "Madhya Pradesh": 85,
    "Default": 80,
  },
  vegetables: {
    "Maharashtra": 35,
    "Karnataka": 38,
    "Default": 40,
  },
  potatoes: {
    "Uttar Pradesh": 18,
    "West Bengal": 20,
    "Default": 19,
  },
  tomatoes: {
    "Maharashtra": 30,
    "Karnataka": 28,
    "Default": 32,
  },
  onions: {
    "Maharashtra": 22,
    "Karnataka": 25,
    "Default": 24,
  },
  mustard: {
    "Rajasthan": 58,
    "Default": 55,
  },
  jute: {
    "West Bengal": 70,
    "Default": 65,
  },
  turmeric: {
    "Tamil Nadu": 110,
    "Default": 100,
  },
  tea: {
    "Assam": 200,
    "Default": 190,
  },
  coffee: {
    "Karnataka": 350,
    "Default": 330,
  }
};

// Map crop IDs to display names
export const cropNames: { [key: string]: string } = {
  wheat: "Wheat",
  rice: "Rice",
  maize: "Maize",
  sugarcane: "Sugarcane",
  cotton: "Cotton",
  pulses: "Pulses",
  vegetables: "Mixed Vegetables",
  potatoes: "Potatoes",
  tomatoes: "Tomatoes",
  onions: "Onions",
  mustard: "Mustard",
  jute: "Jute",
  turmeric: "Turmeric",
  tea: "Tea",
  coffee: "Coffee",
};

// Map location IDs to display names
export const locationNames: { [key: string]: string } = {
  "punjab": "Punjab",
  "maharashtra": "Maharashtra",
  "tamilnadu": "Tamil Nadu",
  "westbengal": "West Bengal",
  "karnataka": "Karnataka",
  "uttarpradesh": "Uttar Pradesh",
  "gujarat": "Gujarat",
  "madhyapradesh": "Madhya Pradesh",
  "rajasthan": "Rajasthan",
  "assam": "Assam",
  "andhrapradesh": "Andhra Pradesh",
  "haryana": "Haryana",
};

// Crop categories for minimum order requirements
export const cropCategories: { [key: string]: string } = {
  wheat: "longterm",
  rice: "longterm",
  maize: "longterm",
  sugarcane: "longterm",
  cotton: "longterm",
  pulses: "longterm",
  vegetables: "vegetable",
  potatoes: "vegetable",
  tomatoes: "vegetable",
  onions: "vegetable",
  mustard: "longterm",
  jute: "longterm",
  turmeric: "longterm",
  tea: "longterm",
  coffee: "longterm",
};

// Minimum order quantities
export const minimumOrderQuantities = {
  vegetable: 30, // 30 kg minimum for vegetables
  longterm: 100, // 100 kg (1 quintal) minimum for long-term crops
};

// Available sellers by location
export const availableSellers: { [key: string]: { name: string, rating: number }[] } = {
  "Punjab": [
    { name: "AgriCoop Farmers", rating: 4.8 },
    { name: "Punjab Agri Co-op", rating: 4.9 },
    { name: "Green Punjab Farms", rating: 4.6 }
  ],
  "Maharashtra": [
    { name: "Maharashtra Farmers Union", rating: 4.7 },
    { name: "Vidarbha Agro", rating: 4.3 },
    { name: "Western Ghats Cultivators", rating: 4.5 }
  ],
  "Karnataka": [
    { name: "Golden Harvest", rating: 4.6 },
    { name: "Karnataka Growers", rating: 4.4 },
    { name: "Mysore Agricultural Co-op", rating: 4.2 }
  ],
  "Tamil Nadu": [
    { name: "Tamil Rice Producers", rating: 4.3 },
    { name: "Chettinad Farming Co-op", rating: 4.5 },
    { name: "Cauvery Delta Farms", rating: 4.7 }
  ],
  "West Bengal": [
    { name: "Bengal Agro Industries", rating: 4.5 },
    { name: "Sundarbans Cultivators", rating: 4.2 },
    { name: "Eastern Farmers Union", rating: 4.4 }
  ],
  "Haryana": [
    { name: "RiceGrow Farms", rating: 4.7 },
    { name: "Haryana Growers", rating: 4.5 },
    { name: "Northern India Agro", rating: 4.6 }
  ],
  "Andhra Pradesh": [
    { name: "Andhra Farmers Co-op", rating: 4.3 },
    { name: "Maize Masters", rating: 4.4 },
    { name: "Godavari Growers", rating: 4.2 }
  ]
};

// Mock function to simulate API call in real implementation
export const fetchPriceByLocation = (crop: string, location: string) => {
  // Simulate network delay
  return new Promise<number>((resolve) => {
    setTimeout(() => {
      const cropPrices = locationPrices[crop as keyof typeof locationPrices] || { "Default": 20 };
      const price = cropPrices[location] || cropPrices["Default"];
      resolve(price);
    }, 1000);
  });
};

// Mock function to get sellers for a crop in a location
export const fetchSellersForCrop = (crop: string, location?: string) => {
  // In a real app, this would fetch from an API
  return new Promise((resolve) => {
    setTimeout(() => {
      if (location && location in availableSellers) {
        resolve(availableSellers[location]);
      } else {
        // Return a random set of sellers if location not specified
        const allLocations = Object.keys(availableSellers);
        const randomLocation = allLocations[Math.floor(Math.random() * allLocations.length)];
        resolve(availableSellers[randomLocation]);
      }
    }, 800);
  });
};

// Get crop image URL based on crop type with high-quality images
export const getCropImageUrl = (crop: string | undefined): string => {
  if (!crop) return "https://via.placeholder.com/400x300?text=Agricultural+Product";
  
  const cropImageMap: { [key: string]: string } = {
    wheat: "https://images.unsplash.com/photo-1567011345736-38d6f4e06f98?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    rice: "https://images.unsplash.com/photo-1536304993881-ff6e9eefa2a6?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    maize: "https://images.unsplash.com/photo-1551754655-cd27e38d2076?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    sugarcane: "https://images.unsplash.com/photo-1598194152354-f1b9e5d1e1e5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    cotton: "https://images.unsplash.com/photo-1504823601969-910f9e335d3e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    pulses: "https://images.unsplash.com/photo-1515543904379-3d757abe5d6f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    vegetables: "https://images.unsplash.com/photo-1619566636858-adf3a53e1f1e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    potatoes: "https://images.unsplash.com/photo-1518977676601-b53e82ced655?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    tomatoes: "https://images.unsplash.com/photo-1582284147056-58a585fe9814?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    onions: "https://images.unsplash.com/photo-1508747704381-70b16f7b30bc?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    mustard: "https://images.unsplash.com/photo-1527847263472-aa17d36f95cc?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    jute: "https://images.unsplash.com/photo-1532413976585-770974a9f175?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    turmeric: "https://images.unsplash.com/photo-1615485500996-471585eb763e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    tea: "https://images.unsplash.com/photo-1524778877502-96b0cce4385d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    coffee: "https://images.unsplash.com/photo-1447933601403-0c6e1e064eb2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  };
  
  return cropImageMap[crop] || "https://via.placeholder.com/400x300?text=Agricultural+Product";
};

// Check if crop meets minimum quantity requirement
export const checkMinimumQuantity = (crop: string, quantity: number): boolean => {
  const category = cropCategories[crop] || "longterm";
  const minQuantity = minimumOrderQuantities[category as keyof typeof minimumOrderQuantities];
  return quantity >= minQuantity;
};

// Get minimum quantity for a crop
export const getMinimumQuantity = (crop: string): number => {
  const category = cropCategories[crop] || "longterm";
  return minimumOrderQuantities[category as keyof typeof minimumOrderQuantities];
};

// Get estimated delivery time based on location distance
export const getEstimatedDeliveryTime = (fromLocation: string, toLocation: string): number => {
  // In a real app, this would calculate based on distance
  // Here we just use a simple mock approach
  if (fromLocation === toLocation) return 1; // Same day in same location
  
  // Random between 2-5 days for different locations
  return Math.floor(Math.random() * 4) + 2;
};
