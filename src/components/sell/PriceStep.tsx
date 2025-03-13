
import React from 'react';
import { Button } from "@/components/ui/button";
import { CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Check } from "lucide-react";

interface PriceStepProps {
  price: number;
  location: string;
  handlePriceResponse: (accept: boolean) => void;
}

const PriceStep: React.FC<PriceStepProps> = ({
  price,
  location,
  handlePriceResponse
}) => {
  return (
    <>
      <CardHeader>
        <CardTitle>Step 2: Market Price</CardTitle>
        <CardDescription>
          Current market price in {location}
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="bg-muted p-6 rounded-lg text-center">
          <p className="text-sm font-medium mb-2">Current Market Price</p>
          <p className="text-3xl font-bold">₹{price}/kg</p>
          <p className="text-xs text-muted-foreground mt-1">
            Last updated: {new Date().toLocaleDateString()}
          </p>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <Button onClick={() => handlePriceResponse(true)} variant="default">
            <Check className="mr-2 h-4 w-4" />
            Accept Price
          </Button>
          <Button onClick={() => handlePriceResponse(false)} variant="outline">
            Set Custom Price
          </Button>
        </div>
      </CardContent>
    </>
  );
};

export default PriceStep;
