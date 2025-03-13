
import React from 'react';
import { Button } from "@/components/ui/button";
import { CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Check, ArrowTrendingUp, ArrowTrendingDown, AlertCircle } from "lucide-react";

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
  // Mocked data - in a real implementation, this would come from the backend
  const yesterdayPrice = price - 0.8;
  const weeklyChange = 1.5;
  const isUptrend = weeklyChange > 0;
  const priceStatus = isUptrend ? "Rising" : "Falling";
  
  return (
    <>
      <CardHeader>
        <CardTitle>Step 2: Market Price</CardTitle>
        <CardDescription>
          Current market price in {location}
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="bg-muted p-6 rounded-lg">
          <div className="text-center mb-4">
            <p className="text-sm font-medium mb-1">Current Market Price</p>
            <p className="text-4xl font-bold">₹{price.toFixed(2)}/kg</p>
            <div className="flex items-center justify-center mt-2 text-xs">
              <span className="text-muted-foreground">Yesterday: </span>
              <span className="font-medium ml-1">₹{yesterdayPrice.toFixed(2)}/kg</span>
            </div>
          </div>
          
          <div className="flex justify-between items-center mt-4 pt-4 border-t border-border">
            <div className="text-center">
              <p className="text-xs text-muted-foreground mb-1">Weekly Trend</p>
              <div className={`flex items-center ${isUptrend ? 'text-green-500' : 'text-red-500'}`}>
                {isUptrend ? (
                  <ArrowTrendingUp className="h-4 w-4 mr-1" />
                ) : (
                  <ArrowTrendingDown className="h-4 w-4 mr-1" />
                )}
                <span className="font-medium text-sm">
                  {Math.abs(weeklyChange).toFixed(1)}% {priceStatus}
                </span>
              </div>
            </div>
            
            <div className="text-center">
              <p className="text-xs text-muted-foreground mb-1">Market Status</p>
              <div className="flex items-center justify-center">
                <span className="h-2 w-2 rounded-full bg-green-500 mr-1"></span>
                <span className="text-sm font-medium">Open Now</span>
              </div>
            </div>
            
            <div className="text-center">
              <p className="text-xs text-muted-foreground mb-1">Last Updated</p>
              <p className="text-sm">{new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</p>
            </div>
          </div>
        </div>
        
        <div className="bg-amber-50 p-3 rounded-lg border border-amber-200 flex items-start">
          <AlertCircle className="h-5 w-5 text-amber-500 mr-2 mt-0.5 flex-shrink-0" />
          <p className="text-sm text-amber-800">
            Market prices can fluctuate throughout the day. We recommend accepting the current price for faster processing.
          </p>
        </div>
        
        <div className="grid grid-cols-2 gap-3">
          <Button onClick={() => handlePriceResponse(true)} variant="default" className="h-12">
            <Check className="mr-2 h-4 w-4" />
            Accept Price
          </Button>
          <Button onClick={() => handlePriceResponse(false)} variant="outline" className="h-12">
            Set Custom Price
          </Button>
        </div>
      </CardContent>
    </>
  );
};

export default PriceStep;
