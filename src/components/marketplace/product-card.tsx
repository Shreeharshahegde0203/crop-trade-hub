import { ShoppingCart, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Link } from "react-router-dom";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

export interface ProductProps {
  id: string;
  name: string;
  price: number;
  unit: string;
  image: string;
  category: string;
  location: string;
  available: number;
  seller: string;
}

export const ProductCard = ({ product }: { product: ProductProps }) => {
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [imageError, setImageError] = useState(false);
  const { toast } = useToast();
  
  const addToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    
    toast({
      title: "Added to cart",
      description: `${product.name} added to your cart`,
    });
  };
  
  const toggleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    
    setIsWishlisted(!isWishlisted);
    toast({
      title: isWishlisted ? "Removed from wishlist" : "Added to wishlist",
      description: isWishlisted 
        ? `${product.name} removed from your wishlist` 
        : `${product.name} added to your wishlist`,
    });
  };
  
  const handleImageError = () => {
    setImageError(true);
  };

  const getFullImageUrl = (url: string) => {
    if (url.includes('?')) return url;
    
    return `${url}?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80`;
  };
  
  return (
    <Link to={`/product/${product.id}`}>
      <Card className="overflow-hidden hover-lift group h-full flex flex-col">
        <div className="relative aspect-[4/3] overflow-hidden bg-muted">
          <img
            src={imageError ? 'https://via.placeholder.com/400x300?text=Product+Image' : getFullImageUrl(product.image)}
            alt={product.name}
            className="object-cover w-full h-full transition-transform duration-300 group-hover:scale-105"
            loading="lazy"
            onError={handleImageError}
          />
          <div className="absolute top-3 right-3 flex flex-col gap-2">
            <Button
              variant="ghost"
              size="icon"
              className="rounded-full bg-white bg-opacity-90 backdrop-blur-sm shadow-sm hover:bg-white"
              onClick={toggleWishlist}
            >
              <Heart 
                className={`h-5 w-5 ${isWishlisted ? 'fill-red-500 text-red-500' : 'text-gray-600'}`} 
              />
            </Button>
          </div>
          
          <div className="absolute top-3 left-3">
            <Badge className="bg-primary/90 backdrop-blur-sm hover:bg-primary">
              {product.category}
            </Badge>
          </div>
        </div>
        
        <CardContent className="flex flex-col flex-grow p-5">
          <div className="mb-2 flex items-start justify-between">
            <h3 className="font-medium text-lg leading-tight">{product.name}</h3>
          </div>
          
          <div className="flex items-center gap-2 text-sm text-muted-foreground mb-4">
            <span>{product.location}</span>
            <span>•</span>
            <span>{product.available} {product.unit} available</span>
          </div>
          
          <div className="flex items-center justify-between mt-auto pt-3 border-t">
            <div>
              <span className="font-semibold text-lg">₹{product.price.toLocaleString()}</span>
              <span className="text-sm text-muted-foreground">/{product.unit}</span>
            </div>
            
            <Button size="sm" className="rounded-full" onClick={addToCart}>
              <ShoppingCart className="h-4 w-4 mr-2" />
              Add
            </Button>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
};
