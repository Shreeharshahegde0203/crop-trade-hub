
import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Navbar from "@/components/ui/navbar";
import Footer from "@/components/ui/footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/components/ui/use-toast";
import { MapPin, Loader2, Check, AlertCircle } from "lucide-react";

// This would ideally come from an API or database
const locationPrices = {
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

// Mock function to simulate API call in real implementation
const fetchPriceByLocation = (crop: string, location: string) => {
  // Simulate network delay
  return new Promise<number>((resolve) => {
    setTimeout(() => {
      const cropPrices = locationPrices[crop as keyof typeof locationPrices] || { "Default": 20 };
      const price = cropPrices[location] || cropPrices["Default"];
      resolve(price);
    }, 1000);
  });
};

// Map crop IDs to display names
const cropNames: { [key: string]: string } = {
  wheat: "Wheat",
  rice: "Rice",
  maize: "Maize",
  sugarcane: "Sugarcane",
  cotton: "Cotton",
  pulses: "Pulses",
};

const CropDetail = () => {
  const { crop } = useParams<{ crop: string }>();
  const navigate = useNavigate();
  const { toast } = useToast();
  
  const [pincode, setPincode] = useState("");
  const [city, setCity] = useState("");
  const [location, setLocation] = useState("");
  const [price, setPrice] = useState<number | null>(null);
  const [customPrice, setCustomPrice] = useState<number | null>(null);
  const [quantity, setQuantity] = useState("");
  const [contactPhone, setContactPhone] = useState("");
  const [contactEmail, setContactEmail] = useState("");
  const [deliveryMethod, setDeliveryMethod] = useState("self");
  
  const [loading, setLoading] = useState(false);
  const [step, setStep] = useState(1);
  const [acceptMarketPrice, setAcceptMarketPrice] = useState(true);
  
  const displayName = crop ? cropNames[crop] || crop : "Crop";
  const cropImageUrl = crop ? 
    `https://images.unsplash.com/photo-${crop === 'wheat' ? '1567011345516-38d7d8a8b99a' : 
    crop === 'rice' ? '1536304993881-ff6e9eefa2a6' : 
    crop === 'maize' ? '1551754655-cd27e38d2076' : 
    crop === 'sugarcane' ? '1598194152354-f1b34096d693' : 
    crop === 'cotton' ? '1504823601969-910f9e335d3e' : 
    '1515543904379-3d757abe5d6f'}` : "";
  
  const handleCheckPrice = async () => {
    if (!pincode || !city) {
      toast({
        title: "Input Required",
        description: "Please enter both pincode and city",
        variant: "destructive",
      });
      return;
    }
    
    try {
      setLoading(true);
      setLocation(city);
      const marketPrice = await fetchPriceByLocation(crop || "", city);
      setPrice(marketPrice);
      setStep(2);
    } catch (error) {
      toast({
        title: "Error",
        description: "Unable to fetch price. Please try again.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };
  
  const handlePriceResponse = (accept: boolean) => {
    setAcceptMarketPrice(accept);
    if (accept) {
      setCustomPrice(null);
    }
    setStep(3);
  };
  
  const handleQuantitySubmit = () => {
    if (!quantity) {
      toast({
        title: "Input Required",
        description: "Please enter the quantity",
        variant: "destructive",
      });
      return;
    }
    
    setStep(4);
  };
  
  const handleConfirmSale = () => {
    // Here you would connect to the backend to store the sale
    toast({
      title: "Sale Listed Successfully!",
      description: "Your crop has been listed for sale. You will be notified when buyers show interest.",
    });
    
    // In a real app, you would send data to backend
    // For now, just log the data
    console.log({
      crop,
      location,
      price: acceptMarketPrice ? price : customPrice,
      quantity,
      contactPhone,
      contactEmail,
      deliveryMethod,
    });
    
    // Redirect to homepage or seller dashboard
    setTimeout(() => {
      navigate("/");
    }, 2000);
  };
  
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-1 py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="mb-8 text-center">
              <h1 className="text-3xl font-bold tracking-tight mb-2">
                Sell {displayName}
              </h1>
              <p className="text-muted-foreground">
                Get the best market price for your crops
              </p>
            </div>
            
            {/* Crop Image */}
            <div className="mb-8 rounded-lg overflow-hidden max-w-md mx-auto">
              <img 
                src={cropImageUrl} 
                alt={displayName} 
                className="w-full h-64 object-cover"
              />
            </div>
            
            <Card className="mb-8">
              {/* Step 1: Location Input */}
              {step === 1 && (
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
              )}
              
              {/* Step 2: Price Information */}
              {step === 2 && price !== null && (
                <>
                  <CardHeader>
                    <CardTitle>Step 2: Market Price</CardTitle>
                    <CardDescription>
                      Current market price for {displayName} in {location}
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
              )}
              
              {/* Step 3: Quantity Input */}
              {step === 3 && (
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
                        placeholder="Enter the quantity in kg"
                        value={quantity}
                        onChange={(e) => setQuantity(e.target.value)}
                      />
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
              )}
              
              {/* Step 4: Confirmation */}
              {step === 4 && (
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
              )}
            </Card>
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default CropDetail;
