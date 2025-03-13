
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

// Get crop image URL based on crop type
export const getCropImageUrl = (crop: string | undefined): string => {
  return crop ? 
    `https://images.unsplash.com/photo-${crop === 'wheat' ? '1567011345516-38d7d8a8b99a' : 
    crop === 'rice' ? '1536304993881-ff6e9eefa2a6' : 
    crop === 'maize' ? '1551754655-cd27e38d2076' : 
    crop === 'sugarcane' ? '1598194152354-f1b34096d693' : 
    crop === 'cotton' ? '1504823601969-910f9e335d3e' : 
    '1515543904379-3d757abe5d6f'}` : "";
};
