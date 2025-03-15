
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
  longterm: 100, // Changed from 75 to 100 kg (1 quintal) minimum for long-term crops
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

// Get crop image URL based on crop type with high-quality images
export const getCropImageUrl = (crop: string | undefined): string => {
  if (!crop) return "";
  
  const cropImageMap: { [key: string]: string } = {
    wheat: "1567011345516-38d7d8a8b99a", // HD wheat image
    rice: "1536304993881-ff6e9eefa2a6", // HD rice image
    maize: "1551754655-cd27e38d2076", // HD maize image
    sugarcane: "1598194152354-f1b34096d693", // HD sugarcane image
    cotton: "1504823601969-910f9e335d3e", // HD cotton image
    pulses: "1515543904379-3d757abe5d6f", // HD pulses image
    vegetables: "1619566636116-adf9d1fc4a8c", // HD mixed vegetables
    potatoes: "1518977676601-b53e82ced655", // HD potatoes
    tomatoes: "1582284953400-846735253d74", // HD tomatoes
    onions: "1518977676601-b53e82ced655", // HD onions
    mustard: "1527847263472-aa17d36f95cc", // HD mustard
    jute: "1532413976585-770974a9f175", // HD jute
    turmeric: "1615485500996-471585eb763e", // HD turmeric
    tea: "1524778877502-96b0cce4385d", // HD tea
    coffee: "1447933601403-0c6e1e064eb2" // HD coffee
  };
  
  return `https://images.unsplash.com/photo-${cropImageMap[crop] || cropImageMap.wheat}`;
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
