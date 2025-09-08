// Utility functions for handling image URLs and fallbacks

export const getFullImageUrl = (url: string, fallbackType: 'crop' | 'machinery' | 'course' = 'crop') => {
  if (!url) return getFallbackImage(fallbackType);
  
  // If URL already has parameters, return as is
  if (url.includes('?')) return url;
  
  // Add Unsplash parameters for better image quality
  return `${url}?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80`;
};

export const getFallbackImage = (type: 'crop' | 'machinery' | 'course' = 'crop') => {
  const fallbackImages = {
    crop: 'https://images.unsplash.com/photo-1500651230702-0e2d8a49d4ad?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    machinery: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    course: 'https://images.unsplash.com/photo-1500651230702-0e2d8a49d4ad?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
  };
  
  return fallbackImages[type];
};

export const handleImageError = (e: React.SyntheticEvent<HTMLImageElement, Event>, fallbackType: 'crop' | 'machinery' | 'course' = 'crop') => {
  e.currentTarget.src = getFallbackImage(fallbackType);
};