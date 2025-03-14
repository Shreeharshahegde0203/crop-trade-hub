
import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Navbar from "@/components/ui/navbar";
import Footer from "@/components/ui/footer";
import { Card } from "@/components/ui/card";
import { useToast } from "@/components/ui/use-toast";

// Import utility functions and components
import { cropNames, fetchPriceByLocation, getCropImageUrl, checkMinimumQuantity, getMinimumQuantity } from "@/utils/cropUtils";
import LocationStep from "@/components/sell/LocationStep";
import PriceStep from "@/components/sell/PriceStep";
import DetailsStep from "@/components/sell/DetailsStep";
import ConfirmationStep from "@/components/sell/ConfirmationStep";

const CropDetail = () => {
  const { crop } = useParams<{ crop: string }>();
  const navigate = useNavigate();
  const { toast } = useToast();
  
  // State for form steps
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
  const cropImageUrl = getCropImageUrl(crop);
  const minQuantity = crop ? getMinimumQuantity(crop) : 30;
  
  // Set initial minimum quantity
  useEffect(() => {
    if (crop) {
      setQuantity(minQuantity.toString());
    }
  }, [crop, minQuantity]);
  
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
    
    const quantityNum = Number(quantity);
    
    if (crop && !checkMinimumQuantity(crop, quantityNum)) {
      toast({
        title: "Minimum Quantity Required",
        description: `Minimum order quantity for ${displayName} is ${minQuantity}kg`,
        variant: "destructive",
      });
      return;
    }
    
    setStep(4);
  };
  
  const handleConfirmSale = () => {
    toast({
      title: "Sale Listed Successfully!",
      description: "Your crop has been listed for sale. You will be notified when buyers show interest.",
    });
    
    // Log the data (in a real app, you would send to backend)
    console.log({
      crop,
      location,
      price: acceptMarketPrice ? price : customPrice,
      quantity,
      contactPhone,
      contactEmail,
      deliveryMethod,
    });
    
    // Redirect to homepage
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
              <h1 className="text-3xl font-bold tracking-tight mb-2 text-black">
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
              {/* Render different step components based on current step */}
              {step === 1 && (
                <LocationStep
                  pincode={pincode}
                  setPincode={setPincode}
                  city={city}
                  setCity={setCity}
                  loading={loading}
                  handleCheckPrice={handleCheckPrice}
                />
              )}
              
              {step === 2 && price !== null && (
                <PriceStep
                  price={price}
                  location={location}
                  handlePriceResponse={handlePriceResponse}
                />
              )}
              
              {step === 3 && (
                <DetailsStep
                  acceptMarketPrice={acceptMarketPrice}
                  customPrice={customPrice}
                  setCustomPrice={setCustomPrice}
                  quantity={quantity}
                  setQuantity={setQuantity}
                  contactPhone={contactPhone}
                  setContactPhone={setContactPhone}
                  contactEmail={contactEmail}
                  setContactEmail={setContactEmail}
                  deliveryMethod={deliveryMethod}
                  setDeliveryMethod={setDeliveryMethod}
                  handleQuantitySubmit={handleQuantitySubmit}
                  price={price}
                  crop={crop || ""}
                />
              )}
              
              {step === 4 && (
                <ConfirmationStep
                  displayName={displayName}
                  location={location}
                  acceptMarketPrice={acceptMarketPrice}
                  price={price}
                  customPrice={customPrice}
                  quantity={quantity}
                  contactPhone={contactPhone}
                  deliveryMethod={deliveryMethod}
                  setStep={setStep}
                  handleConfirmSale={handleConfirmSale}
                />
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
