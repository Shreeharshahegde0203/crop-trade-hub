
import React from 'react';
import { Button } from "@/components/ui/button";
import { CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

interface ConfirmationStepProps {
  displayName: string;
  location: string;
  acceptMarketPrice: boolean;
  price: number | null;
  customPrice: number | null;
  quantity: string;
  contactPhone: string;
  deliveryMethod: string;
  setStep: (step: number) => void;
  handleConfirmSale: () => void;
}

const ConfirmationStep: React.FC<ConfirmationStepProps> = ({
  displayName,
  location,
  acceptMarketPrice,
  price,
  customPrice,
  quantity,
  contactPhone,
  deliveryMethod,
  setStep,
  handleConfirmSale
}) => {
  return (
    <>
      <CardHeader>
        <CardTitle>Step 4: Confirm Sale</CardTitle>
        <CardDescription>
          Review and confirm your listing details
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-2 text-sm">
            <p className="text-muted-foreground">Crop:</p>
            <p className="font-medium">{displayName}</p>
            
            <p className="text-muted-foreground">Location:</p>
            <p className="font-medium">{location}</p>
            
            <p className="text-muted-foreground">Price:</p>
            <p className="font-medium">
              ₹{acceptMarketPrice ? price : customPrice}/kg
              {!acceptMarketPrice && price && (
                <span className="text-xs text-muted-foreground ml-2">
                  (Market: ₹{price}/kg)
                </span>
              )}
            </p>
            
            <p className="text-muted-foreground">Quantity:</p>
            <p className="font-medium">{quantity} kg</p>
            
            <p className="text-muted-foreground">Total Value:</p>
            <p className="font-medium">
              ₹{((acceptMarketPrice ? price : customPrice) || 0) * Number(quantity)}
            </p>
            
            <p className="text-muted-foreground">Contact:</p>
            <p className="font-medium">{contactPhone}</p>
            
            <p className="text-muted-foreground">Delivery Method:</p>
            <p className="font-medium">
              {deliveryMethod === "self" ? "Self Delivery" : "Pickup Service"}
            </p>
          </div>
        </div>
        
        <div className="pt-4 border-t">
          <p className="text-sm text-muted-foreground mb-4">
            By confirming, you agree to our terms and conditions for selling crops on AgriLink.
          </p>
          
          <div className="grid grid-cols-2 gap-3">
            <Button 
              onClick={() => setStep(3)} 
              variant="outline"
            >
              Edit Details
            </Button>
            <Button 
              onClick={handleConfirmSale} 
              variant="default"
            >
              Confirm Sale
            </Button>
          </div>
        </div>
      </CardContent>
    </>
  );
};

export default ConfirmationStep;
