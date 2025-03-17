
import { useState, useEffect, useRef } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Navbar from "@/components/ui/navbar";
import Footer from "@/components/ui/footer";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useToast } from "@/components/ui/use-toast";
import { Upload, Image as ImageIcon } from "lucide-react";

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
  const fileInputRef = useRef<HTMLInputElement>(null);
  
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
  
  // New state for image upload
  const [cropImage, setCropImage] = useState<string | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  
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
    
    if (!cropImage) {
      toast({
        title: "Image Required",
        description: "Please upload an image of your crop",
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
      cropImage,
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
  
  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    
    if (!file.type.includes('image/')) {
      toast({
        title: "Invalid file type",
        description: "Please upload an image file",
        variant: "destructive",
      });
      return;
    }
    
    setIsUploading(true);
    
    // Simulate upload delay in a real app
    setTimeout(() => {
      const reader = new FileReader();
      reader.onload = (e) => {
        setCropImage(e.target?.result as string);
        setIsUploading(false);
      };
      reader.readAsDataURL(file);
    }, 1000);
  };
  
  const triggerFileInput = () => {
    fileInputRef.current?.click();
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
              {cropImage ? (
                <div className="relative">
                  <img 
                    src={cropImage} 
                    alt={`${displayName} uploaded by user`} 
                    className="w-full h-64 object-cover"
                  />
                  <Button 
                    variant="outline" 
                    className="absolute bottom-4 right-4 bg-background/80 backdrop-blur-sm"
                    onClick={triggerFileInput}
                  >
                    Change Image
                  </Button>
                </div>
              ) : (
                <div className="relative">
                  <img 
                    src={cropImageUrl} 
                    alt={displayName} 
                    className="w-full h-64 object-cover"
                  />
                  <div className="absolute inset-0 bg-black/60 flex flex-col items-center justify-center">
                    <p className="text-white mb-4 text-center px-4">
                      Upload a photo of your actual crop to increase buyer trust
                    </p>
                    <Button 
                      variant="outline"
                      className="bg-background/80 backdrop-blur-sm"
                      onClick={triggerFileInput}
                      disabled={isUploading}
                    >
                      {isUploading ? (
                        "Uploading..."
                      ) : (
                        <>
                          <Upload className="mr-2 h-4 w-4" />
                          Upload Crop Image
                        </>
                      )}
                    </Button>
                  </div>
                </div>
              )}
              <input 
                type="file" 
                ref={fileInputRef} 
                className="hidden"
                accept="image/*"
                onChange={handleImageUpload}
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
                <div className="p-6">
                  <h3 className="text-xl font-semibold mb-4">Crop Details</h3>
                  
                  {!cropImage && (
                    <div className="mb-6 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                      <div className="flex items-start gap-3">
                        <ImageIcon className="h-5 w-5 text-yellow-600 mt-1" />
                        <div>
                          <h3 className="font-medium text-yellow-800">Add a Crop Image</h3>
                          <p className="text-sm text-yellow-700 mb-2">
                            Photos of your actual crop will help buyers trust your listing.
                          </p>
                          <Button 
                            variant="outline"
                            size="sm"
                            className="bg-white"
                            onClick={triggerFileInput}
                            disabled={isUploading}
                          >
                            {isUploading ? (
                              "Uploading..."
                            ) : (
                              <>
                                <Upload className="mr-2 h-4 w-4" />
                                Upload Image
                              </>
                            )}
                          </Button>
                        </div>
                      </div>
                    </div>
                  )}
                  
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
                </div>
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
