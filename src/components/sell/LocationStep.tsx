
import React from 'react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { MapPin, Loader2 } from "lucide-react";

interface LocationStepProps {
  pincode: string;
  setPincode: (value: string) => void;
  city: string;
  setCity: (value: string) => void;
  loading: boolean;
  handleCheckPrice: () => void;
}

const LocationStep: React.FC<LocationStepProps> = ({
  pincode,
  setPincode,
  city,
  setCity,
  loading,
  handleCheckPrice
}) => {
  return (
    <>
      <CardHeader>
        <CardTitle>Step 1: Enter Your Location</CardTitle>
        <CardDescription>
          We'll show you the current market price in your area
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="pincode">Pincode</Label>
            <Input
              id="pincode"
              placeholder="Enter your pincode"
              value={pincode}
              onChange={(e) => setPincode(e.target.value)}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="city">City/Region</Label>
            <Input
              id="city"
              placeholder="Enter your city or region"
              value={city}
              onChange={(e) => setCity(e.target.value)}
            />
          </div>
        </div>
        <Button 
          onClick={handleCheckPrice} 
          disabled={loading} 
          className="w-full"
        >
          {loading ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Checking Prices...
            </>
          ) : (
            <>
              <MapPin className="mr-2 h-4 w-4" />
              Check Price
            </>
          )}
        </Button>
      </CardContent>
    </>
  );
};

export default LocationStep;
