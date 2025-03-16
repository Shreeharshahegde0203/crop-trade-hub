
import { Star, MapPin, Truck, ShoppingBag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export interface SellerOfferProps {
  sellerId: string;
  sellerName: string;
  location: string;
  price: number;
  available: number;
  deliveryDays: number;
  rating: number;
  image?: string;
}

interface SellerCardProps {
  seller: SellerOfferProps;
  productName: string;
  unit: string;
  isSelected: boolean;
  onSelect: () => void;
  onBuyNow: () => void;
}

export const SellerCard = ({ 
  seller, 
  productName, 
  unit, 
  isSelected, 
  onSelect, 
  onBuyNow 
}: SellerCardProps) => {
  const renderRatingStars = () => {
    const stars = [];
    const fullStars = Math.floor(seller.rating);
    const hasHalfStar = seller.rating % 1 >= 0.5;
    
    for (let i = 0; i < fullStars; i++) {
      stars.push(<Star key={`full-${i}`} className="h-4 w-4 fill-yellow-400 text-yellow-400" />);
    }
    
    if (hasHalfStar) {
      stars.push(<Star key="half" className="h-4 w-4 fill-yellow-400 text-yellow-400" />);
    }
    
    const remainingStars = 5 - stars.length;
    for (let i = 0; i < remainingStars; i++) {
      stars.push(<Star key={`empty-${i}`} className="h-4 w-4 text-gray-300" />);
    }
    
    return stars;
  };

  return (
    <Card className={`overflow-hidden transition-all hover:shadow-md ${isSelected ? 'ring-2 ring-primary' : ''}`}>
      <CardContent className="p-5">
        <div className="flex items-start gap-3 mb-4">
          {seller.image && (
            <img 
              src={seller.image} 
              alt={seller.sellerName} 
              className="w-16 h-16 object-cover rounded-md"
              onError={(e) => {
                const target = e.target as HTMLImageElement;
                target.src = 'https://via.placeholder.com/100?text=Seller';
              }}
            />
          )}
          <div className="flex-1">
            <h3 className="font-medium text-lg">{seller.sellerName}</h3>
            <div className="flex items-center gap-1 mb-1">
              {renderRatingStars()}
              <span className="text-sm ml-1">{seller.rating.toFixed(1)}</span>
            </div>
            <div className="flex items-center gap-1 text-sm text-muted-foreground">
              <MapPin className="h-4 w-4" />
              <span>{seller.location}</span>
            </div>
          </div>
        </div>
        
        <div className="space-y-3">
          <div className="flex justify-between items-baseline">
            <span className="text-sm text-muted-foreground">Price</span>
            <div>
              <span className="text-xl font-bold">₹{seller.price.toLocaleString()}</span>
              <span className="text-sm text-muted-foreground">/{unit}</span>
            </div>
          </div>
          
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-1 text-sm text-muted-foreground">
              <Truck className="h-4 w-4" />
              <span>Delivery in {seller.deliveryDays} days</span>
            </div>
            <Badge variant="outline" className="text-green-600 border-green-600">
              {seller.available}+ {unit}
            </Badge>
          </div>
          
          <div className="pt-3 flex gap-2">
            <Button
              variant="outline"
              className="flex-1"
              onClick={onSelect}
            >
              Select Seller
            </Button>
            <Button
              className="flex-1"
              onClick={onBuyNow}
            >
              <ShoppingBag className="mr-2 h-4 w-4" />
              Buy Now
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
