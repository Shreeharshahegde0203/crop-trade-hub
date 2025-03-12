
import { useState } from "react";
import { X, Minus, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ProductProps } from "../marketplace/product-card";
import { useToast } from "@/hooks/use-toast";

interface CartItemProps {
  product: ProductProps;
  quantity: number;
  onRemove: (id: string) => void;
  onUpdateQuantity: (id: string, newQuantity: number) => void;
}

export const CartItem = ({ product, quantity, onRemove, onUpdateQuantity }: CartItemProps) => {
  const { toast } = useToast();
  
  const handleQuantityChange = (newQuantity: number) => {
    if (newQuantity < 1) return;
    if (newQuantity > product.available) {
      toast({
        title: "Maximum quantity reached",
        description: `Only ${product.available} ${product.unit} available`,
        variant: "destructive",
      });
      return;
    }
    onUpdateQuantity(product.id, newQuantity);
  };
  
  const itemTotal = product.price * quantity;
  
  return (
    <div className="flex py-4 border-b last:border-b-0">
      <div className="h-24 w-24 flex-shrink-0 overflow-hidden rounded-md bg-muted">
        <img
          src={product.image}
          alt={product.name}
          className="h-full w-full object-cover object-center"
        />
      </div>
      
      <div className="ml-4 flex flex-1 flex-col">
        <div className="flex justify-between">
          <div>
            <h3 className="text-base font-medium">{product.name}</h3>
            <p className="mt-1 text-sm text-muted-foreground">
              {product.category} • {product.location}
            </p>
          </div>
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8 text-muted-foreground"
            onClick={() => onRemove(product.id)}
          >
            <X className="h-4 w-4" />
          </Button>
        </div>
        
        <div className="flex flex-1 items-end justify-between text-sm mt-2">
          <div className="flex items-center space-x-1">
            <Button
              variant="outline"
              size="icon"
              className="h-8 w-8 rounded-full"
              onClick={() => handleQuantityChange(quantity - 1)}
            >
              <Minus className="h-3 w-3" />
            </Button>
            
            <div className="w-10 text-center font-medium">{quantity}</div>
            
            <Button
              variant="outline"
              size="icon"
              className="h-8 w-8 rounded-full"
              onClick={() => handleQuantityChange(quantity + 1)}
            >
              <Plus className="h-3 w-3" />
            </Button>
            
            <span className="ml-2 text-muted-foreground">{product.unit}</span>
          </div>
          
          <div className="font-medium">₹{itemTotal.toLocaleString()}</div>
        </div>
      </div>
    </div>
  );
};
