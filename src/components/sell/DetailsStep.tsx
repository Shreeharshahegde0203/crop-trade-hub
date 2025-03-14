
import React, { useEffect } from 'react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { AlertCircle, Info } from "lucide-react";
import { getMinimumQuantity } from "@/utils/cropUtils";

interface DetailsStepProps {
  acceptMarketPrice: boolean;
  customPrice: number | null;
  setCustomPrice: (value: number) => void;
  quantity: string;
  setQuantity: (value: string) => void;
  contactPhone: string;
  setContactPhone: (value: string) => void;
  contactEmail: string;
  setContactEmail: (value: string) => void;
  deliveryMethod: string;
  setDeliveryMethod: (value: string) => void;
  handleQuantitySubmit: () => void;
  price: number | null;
  crop: string;
}

const DetailsStep: React.FC<DetailsStepProps> = ({
  acceptMarketPrice,
  customPrice,
  setCustomPrice,
  quantity,
  setQuantity,
  contactPhone,
  setContactPhone,
  contactEmail,
  setContactEmail,
  deliveryMethod,
  setDeliveryMethod,
  handleQuantitySubmit,
  price,
  crop
}) => {
  const minQuantity = getMinimumQuantity(crop);
  
  useEffect(() => {
    // Set initial quantity to minimum if empty
    if (!quantity) {
      setQuantity(minQuantity.toString());
    }
  }, [minQuantity, quantity, setQuantity]);

  return (
    <>
      <CardHeader>
        <CardTitle>Step 3: Enter Details</CardTitle>
        <CardDescription>
          Provide the quantity and your preferences
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {!acceptMarketPrice && (
          <div className="space-y-2">
            <Label htmlFor="customPrice">Your Price (₹/kg)</Label>
            <Input
              id="customPrice"
              type="number"
              placeholder="Enter your desired price per kg"
              value={customPrice || ""}
              onChange={(e) => setCustomPrice(Number(e.target.value))}
            />
            {(customPrice || 0) < (price || 0) * 0.8 && (
              <p className="text-amber-500 text-sm flex items-center">
                <AlertCircle className="h-4 w-4 mr-1" />
                Your price is significantly lower than market price
              </p>
            )}
          </div>
        )}
        
        <div className="space-y-2">
          <Label htmlFor="quantity">Quantity (kg)</Label>
          <Input
            id="quantity"
            type="number"
            placeholder={`Enter the quantity in kg (min: ${minQuantity}kg)`}
            value={quantity}
            onChange={(e) => setQuantity(e.target.value)}
            min={minQuantity}
          />
          <p className="text-blue-600 text-sm flex items-center">
            <Info className="h-4 w-4 mr-1" />
            Minimum order quantity: {minQuantity}kg
          </p>
        </div>
        
        <div className="space-y-2">
          <Label htmlFor="contactPhone">Phone Number</Label>
          <Input
            id="contactPhone"
            placeholder="Enter your contact number"
            value={contactPhone}
            onChange={(e) => setContactPhone(e.target.value)}
          />
        </div>
        
        <div className="space-y-2">
          <Label htmlFor="contactEmail">Email (Optional)</Label>
          <Input
            id="contactEmail"
            type="email"
            placeholder="Enter your email address"
            value={contactEmail}
            onChange={(e) => setContactEmail(e.target.value)}
          />
        </div>
        
        <div className="space-y-2">
          <Label>Delivery Method</Label>
          <div className="grid grid-cols-2 gap-3">
            <Button
              type="button"
              variant={deliveryMethod === "self" ? "default" : "outline"}
              onClick={() => setDeliveryMethod("self")}
            >
              Self Delivery
            </Button>
            <Button
              type="button"
              variant={deliveryMethod === "pickup" ? "default" : "outline"}
              onClick={() => setDeliveryMethod("pickup")}
            >
              Pickup Service
            </Button>
          </div>
        </div>
        
        <Button 
          onClick={handleQuantitySubmit} 
          className="w-full"
        >
          Continue
        </Button>
      </CardContent>
    </>
  );
};

export default DetailsStep;
