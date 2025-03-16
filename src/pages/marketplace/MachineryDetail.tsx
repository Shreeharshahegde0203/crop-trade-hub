
import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Navbar from "@/components/ui/navbar";
import Footer from "@/components/ui/footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import {
  Card,
  CardContent,
} from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import {
  MapPin,
  Truck,
  Calendar,
  ShoppingCart,
  Heart,
  Store,
  Check,
  Info,
  ArrowLeft,
  Minus,
  Plus,
  Tractor,
  Settings,
  Clock,
  Building,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";

// Mock machinery data
const machineryItems = [
  {
    id: "tractor-1",
    name: "John Deere 5310",
    price: 850000,
    type: "Tractor",
    image: "https://images.unsplash.com/photo-1605002947852-13e89bf9a5c3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    horsepower: 55,
    condition: "New",
    seller: "Agri Machinery Hub",
    location: "Punjab",
    availableFor: "Sale and Rent",
    rentPrice: 2500,
    rentUnit: "day",
    details: {
      brand: "John Deere",
      model: "5310",
      manufactureYear: 2021,
      enginePower: "55 HP",
      transmission: "Manual",
      driveTrain: "4-Wheel Drive",
      liftCapacity: "1800 kg",
      fuelType: "Diesel",
      hoursUsed: "New",
      warranty: "2 years manufacturer warranty"
    },
    description: "The John Deere 5310 is a versatile and powerful 55 HP tractor designed for a wide range of agricultural applications. It features a robust engine, efficient transmission, and high lift capacity, making it suitable for various farming tasks including plowing, tilling, and hauling.",
    deliveryEstimate: "7-14 days",
    rentOptions: [
      { duration: "Daily", price: 2500 },
      { duration: "Weekly", price: 15000 },
      { duration: "Monthly", price: 45000 }
    ]
  },
  {
    id: "harvester-1",
    name: "New Holland TC5.30",
    price: 1250000,
    type: "Harvester",
    image: "https://images.unsplash.com/photo-1591086236309-3eda2a0c8d0b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    capacity: "High",
    condition: "Refurbished",
    seller: "Farm Equipment Pro",
    location: "Haryana",
    availableFor: "Sale",
    rentPrice: null,
    rentUnit: null,
    details: {
      brand: "New Holland",
      model: "TC5.30",
      manufactureYear: 2020,
      enginePower: "175 HP",
      grainTankCapacity: "4000 L",
      cutting: "4.5m header",
      threshing: "Advanced threshing system",
      fuelType: "Diesel",
      hoursUsed: "500",
      warranty: "1 year on refurbished parts"
    },
    description: "The New Holland TC5.30 combine harvester is designed for superior harvesting performance. This refurbished model has been thoroughly inspected and restored to excellent working condition. It features a powerful engine, large grain tank capacity, and efficient threshing system for optimal grain quality.",
    deliveryEstimate: "14-21 days"
  }
];

const MachineryDetail = () => {
  const { machineryId } = useParams<{ machineryId: string }>();
  const navigate = useNavigate();
  const { toast } = useToast();
  
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [showBuyForm, setShowBuyForm] = useState(false);
  const [showRentForm, setShowRentForm] = useState(false);
  const [imageError, setImageError] = useState(false);
  const [activeTab, setActiveTab] = useState("details");
  const [selectedRentOption, setSelectedRentOption] = useState(0);
  const [rentDuration, setRentDuration] = useState(1);
  
  const machinery = machineryItems.find(m => m.id === machineryId);
  
  if (!machinery) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1 container mx-auto px-4 py-12">
          <div className="text-center">
            <h1 className="text-2xl font-bold mb-4">Machinery Not Found</h1>
            <p className="mb-6">The machinery you're looking for doesn't exist or has been removed.</p>
            <Button onClick={() => navigate(-1)}>
              <ArrowLeft className="mr-2 h-4 w-4" />
              Go Back
            </Button>
          </div>
        </main>
        <Footer />
      </div>
    );
  }
  
  const handleWishlist = () => {
    setIsWishlisted(!isWishlisted);
    toast({
      title: isWishlisted ? "Removed from wishlist" : "Added to wishlist",
      description: `${machinery.name} ${isWishlisted ? "removed from" : "added to"} your wishlist`,
    });
  };
  
  const handleAddToCart = () => {
    toast({
      title: "Added to cart",
      description: `${machinery.name} added to your cart`,
    });
  };
  
  const handleBuyNow = () => {
    setShowBuyForm(true);
    setShowRentForm(false);
  };
  
  const handleRentNow = () => {
    setShowRentForm(true);
    setShowBuyForm(false);
  };
  
  const handlePlaceOrder = (type: 'buy' | 'rent') => {
    toast({
      title: type === 'buy' ? "Purchase successful!" : "Rental successful!",
      description: `Your ${type === 'buy' ? 'purchase' : 'rental'} of ${machinery.name} has been confirmed.`,
    });
    
    setShowBuyForm(false);
    setShowRentForm(false);
    
    setTimeout(() => {
      navigate("/");
    }, 2000);
  };
  
  const calculateRentTotal = () => {
    if (!machinery.rentOptions) return 0;
    return machinery.rentOptions[selectedRentOption].price * rentDuration;
  };
  
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-1 py-12">
        <div className="container mx-auto px-4">
          <Button 
            variant="ghost" 
            className="mb-6" 
            onClick={() => navigate(-1)}
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Machinery
          </Button>
          
          {!showBuyForm && !showRentForm ? (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="rounded-lg overflow-hidden bg-muted">
                <img
                  src={imageError ? 'https://via.placeholder.com/800x600?text=Machinery+Image' : machinery.image}
                  alt={machinery.name}
                  className="w-full h-full object-cover aspect-video"
                  onError={() => setImageError(true)}
                />
              </div>
              
              <div className="space-y-6">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <Badge>{machinery.type}</Badge>
                    <Badge variant="outline" className="text-green-600 border-green-600">
                      {machinery.condition}
                    </Badge>
                    {machinery.availableFor === "Sale and Rent" && (
                      <Badge variant="secondary">
                        Sale & Rent
                      </Badge>
                    )}
                  </div>
                  
                  <h1 className="text-3xl font-bold tracking-tight mb-2">{machinery.name}</h1>
                  
                  <div className="flex items-center gap-2 text-sm text-muted-foreground mb-4">
                    <MapPin className="h-4 w-4" />
                    <span>{machinery.location}</span>
                    <span>•</span>
                    <Store className="h-4 w-4" />
                    <span>{machinery.seller}</span>
                  </div>
                  
                  <div className="flex items-baseline gap-2 mb-6">
                    <span className="text-3xl font-bold">₹{machinery.price.toLocaleString()}</span>
                    {machinery.rentPrice && (
                      <span className="text-muted-foreground">
                        (Rent: ₹{machinery.rentPrice}/{machinery.rentUnit})
                      </span>
                    )}
                  </div>
                  
                  <p className="text-muted-foreground mb-6">
                    {machinery.description}
                  </p>
                </div>
                
                <Separator />
                
                <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
                  <TabsList className="grid grid-cols-2">
                    <TabsTrigger value="details">
                      <Settings className="h-4 w-4 mr-2" />
                      Specifications
                    </TabsTrigger>
                    <TabsTrigger value="delivery">
                      <Truck className="h-4 w-4 mr-2" />
                      Delivery Info
                    </TabsTrigger>
                  </TabsList>
                  
                  <TabsContent value="details" className="space-y-4 mt-4">
                    <div className="grid grid-cols-2 gap-4">
                      {machinery.details && Object.entries(machinery.details).map(([key, value]) => (
                        <div key={key} className="flex flex-col">
                          <span className="text-sm text-muted-foreground capitalize">
                            {key.replace(/([A-Z])/g, ' $1').trim()}
                          </span>
                          <span className="font-medium">{value}</span>
                        </div>
                      ))}
                      
                      {machinery.horsepower && (
                        <div className="flex flex-col">
                          <span className="text-sm text-muted-foreground">Horsepower</span>
                          <span className="font-medium">{machinery.horsepower} HP</span>
                        </div>
                      )}
                    </div>
                  </TabsContent>
                  
                  <TabsContent value="delivery" className="space-y-4 mt-4">
                    <div className="grid grid-cols-1 gap-4">
                      <div className="flex items-start gap-3">
                        <div className="rounded-full p-2 bg-primary/10 text-primary">
                          <Truck className="h-5 w-5" />
                        </div>
                        <div>
                          <h3 className="font-medium">Delivery Estimate</h3>
                          <p className="text-sm text-muted-foreground">
                            {machinery.deliveryEstimate || "7-14 days"}
                          </p>
                        </div>
                      </div>
                      
                      <div className="flex items-start gap-3">
                        <div className="rounded-full p-2 bg-primary/10 text-primary">
                          <Building className="h-5 w-5" />
                        </div>
                        <div>
                          <h3 className="font-medium">Seller Information</h3>
                          <p className="text-sm text-muted-foreground">
                            {machinery.seller} - {machinery.location}
                          </p>
                        </div>
                      </div>
                      
                      <div className="flex items-start gap-3">
                        <div className="rounded-full p-2 bg-primary/10 text-primary">
                          <Info className="h-5 w-5" />
                        </div>
                        <div>
                          <h3 className="font-medium">Additional Information</h3>
                          <p className="text-sm text-muted-foreground">
                            Free installation and demonstration provided. Technical support available 24/7.
                          </p>
                        </div>
                      </div>
                    </div>
                  </TabsContent>
                </Tabs>
                
                <Separator />
                
                <div className="bg-muted p-4 rounded-lg">
                  <div className="flex justify-between items-center">
                    <span>Price:</span>
                    <span className="text-xl font-bold">₹{machinery.price.toLocaleString()}</span>
                  </div>
                </div>
                
                <div className="flex flex-col sm:flex-row gap-3">
                  <Button 
                    className="flex-1" 
                    onClick={handleBuyNow}
                  >
                    Buy Now
                  </Button>
                  
                  {machinery.availableFor === "Sale and Rent" && (
                    <Button 
                      variant="secondary" 
                      className="flex-1" 
                      onClick={handleRentNow}
                    >
                      <Clock className="mr-2 h-4 w-4" />
                      Rent
                    </Button>
                  )}
                  
                  <Button 
                    variant="outline" 
                    className="flex-1" 
                    onClick={handleAddToCart}
                  >
                    <ShoppingCart className="mr-2 h-4 w-4" />
                    Add to Cart
                  </Button>
                  
                  <Button 
                    variant="outline" 
                    size="icon" 
                    onClick={handleWishlist}
                  >
                    <Heart className={`h-5 w-5 ${isWishlisted ? 'fill-red-500 text-red-500' : ''}`} />
                  </Button>
                </div>
              </div>
            </div>
          ) : (
            <Card className="max-w-3xl mx-auto">
              <CardContent className="p-6">
                <h2 className="text-2xl font-bold mb-6">
                  {showBuyForm ? "Complete Your Purchase" : "Arrange Rental"}
                </h2>
                
                <div className="mb-6 p-4 bg-muted rounded-lg">
                  <div className="flex items-center gap-4">
                    <img 
                      src={imageError ? 'https://via.placeholder.com/800x600?text=Machinery+Image' : machinery.image} 
                      alt={machinery.name} 
                      className="w-16 h-16 object-cover rounded-md"
                      onError={() => setImageError(true)}
                    />
                    <div>
                      <h3 className="font-medium">{machinery.name}</h3>
                      <p className="text-sm text-muted-foreground">
                        {machinery.condition} • {machinery.type}
                      </p>
                      <p className="font-bold mt-1">
                        {showBuyForm 
                          ? `₹${machinery.price.toLocaleString()}` 
                          : `₹${calculateRentTotal().toLocaleString()} (${rentDuration} ${rentDuration === 1 ? machinery.rentOptions![selectedRentOption].duration.slice(0, -2) : machinery.rentOptions![selectedRentOption].duration})`
                        }
                      </p>
                    </div>
                  </div>
                </div>
                
                {showRentForm && machinery.rentOptions && (
                  <div className="mb-6">
                    <h3 className="font-medium mb-3">Rental Options</h3>
                    
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-4">
                      {machinery.rentOptions.map((option, index) => (
                        <Button
                          key={option.duration}
                          type="button"
                          variant={selectedRentOption === index ? "default" : "outline"}
                          className="justify-start"
                          onClick={() => setSelectedRentOption(index)}
                        >
                          {option.duration}: ₹{option.price}
                        </Button>
                      ))}
                    </div>
                    
                    <div className="mb-4">
                      <h3 className="font-medium mb-3">Duration</h3>
                      <div className="flex items-center gap-3">
                        <Button
                          variant="outline"
                          size="icon"
                          onClick={() => setRentDuration(Math.max(1, rentDuration - 1))}
                          disabled={rentDuration <= 1}
                        >
                          <Minus className="h-4 w-4" />
                        </Button>
                        
                        <div className="w-16 text-center font-medium">
                          {rentDuration}
                        </div>
                        
                        <Button
                          variant="outline"
                          size="icon"
                          onClick={() => setRentDuration(rentDuration + 1)}
                        >
                          <Plus className="h-4 w-4" />
                        </Button>
                        
                        <span className="text-muted-foreground ml-2">
                          {rentDuration === 1 
                            ? machinery.rentOptions[selectedRentOption].duration.slice(0, -2) 
                            : machinery.rentOptions[selectedRentOption].duration
                          }
                        </span>
                      </div>
                    </div>
                  </div>
                )}
                
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium mb-1">Delivery Address</label>
                    <Input 
                      placeholder="Enter your full address" 
                      className="w-full"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium mb-1">Contact Number</label>
                    <Input 
                      placeholder="Enter contact number" 
                      className="w-full"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium mb-2">Payment Method</label>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                      <Button
                        type="button"
                        variant="default"
                        className="justify-start"
                      >
                        Card
                      </Button>
                      <Button
                        type="button"
                        variant="outline"
                        className="justify-start"
                      >
                        UPI
                      </Button>
                      <Button
                        type="button"
                        variant="outline"
                        className="justify-start"
                      >
                        Net Banking
                      </Button>
                    </div>
                  </div>
                </div>
                
                <div className="mt-6 p-4 bg-muted rounded-lg">
                  <div className="flex justify-between items-center font-medium">
                    <span>Total Amount:</span>
                    <span className="text-xl font-bold">
                      {showBuyForm 
                        ? `₹${machinery.price.toLocaleString()}` 
                        : `₹${calculateRentTotal().toLocaleString()}`
                      }
                    </span>
                  </div>
                </div>
                
                <div className="flex gap-3 mt-8">
                  <Button 
                    variant="outline" 
                    className="flex-1" 
                    onClick={() => {
                      setShowBuyForm(false);
                      setShowRentForm(false);
                    }}
                  >
                    Back
                  </Button>
                  <Button 
                    className="flex-1" 
                    onClick={() => handlePlaceOrder(showBuyForm ? 'buy' : 'rent')}
                  >
                    {showBuyForm ? "Complete Purchase" : "Complete Rental"}
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default MachineryDetail;
