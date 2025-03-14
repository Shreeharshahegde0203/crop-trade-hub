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
  AlertCircle,
  ArrowLeft,
  Minus,
  Plus,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { ProductProps } from "@/components/marketplace/product-card";

// Mock crop products data (same as in Products.tsx)
const products: ProductProps[] = [
  {
    id: "wheat-1",
    name: "Premium Wheat",
    price: 32,
    unit: "kg",
    image: "https://images.unsplash.com/photo-1567011345516-38d7d8a8b99a",
    category: "Wheat",
    location: "Punjab",
    available: 5000,
    seller: "AgriCoop Farmers"
  },
  {
    id: "rice-1",
    name: "Basmati Rice",
    price: 45,
    unit: "kg",
    image: "https://images.unsplash.com/photo-1536304993881-ff6e9eefa2a6",
    category: "Rice",
    location: "Haryana",
    available: 3000,
    seller: "RiceGrow Farms"
  },
  {
    id: "maize-1",
    name: "Yellow Corn",
    price: 24,
    unit: "kg",
    image: "https://images.unsplash.com/photo-1551754655-cd27e38d2076",
    category: "Maize",
    location: "Karnataka",
    available: 8000,
    seller: "Golden Harvest"
  },
  {
    id: "tractor-1",
    name: "45HP Tractor",
    price: 550000,
    unit: "unit",
    image: "https://images.unsplash.com/photo-1602618135005-165bc6b7e847",
    category: "Tractor",
    location: "Punjab",
    available: 5,
    seller: "AgriMachines Ltd"
  },
  {
    id: "rotavator-1",
    name: "Heavy Duty Rotavator",
    price: 90000,
    unit: "unit",
    image: "https://images.unsplash.com/photo-1580674285054-bed31e145f59",
    category: "Rotavator",
    location: "Haryana",
    available: 8,
    seller: "Farming Tools Co."
  }
];

// Mock user data with saved address
const userData = {
  isLoggedIn: true,
  savedAddress: "123 Farmer Colony, Sector 5",
  pincode: "110001",
  phone: "9876543210"
};

const ProductDetail = () => {
  const { productId } = useParams<{ productId: string }>();
  const navigate = useNavigate();
  const { toast } = useToast();
  
  const [quantity, setQuantity] = useState(1);
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [showBuyForm, setShowBuyForm] = useState(false);
  const [formData, setFormData] = useState({
    address: userData.isLoggedIn ? userData.savedAddress : "",
    pincode: userData.isLoggedIn ? userData.pincode : "",
    phone: userData.isLoggedIn ? userData.phone : "",
    paymentMethod: "cod" // Default payment method
  });
  
  // Find the product from our mock data
  const product = products.find(p => p.id === productId);
  
  if (!product) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1 container mx-auto px-4 py-12">
          <div className="text-center">
            <h1 className="text-2xl font-bold mb-4">Product Not Found</h1>
            <p className="mb-6">The product you're looking for doesn't exist or has been removed.</p>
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
  
  const isMachinery = product.category === "Tractor" || product.category === "Rotavator" || 
                      product.category === "Harvester" || product.category === "Seed Drill" ||
                      product.category === "Power Tiller" || product.category === "Sprayer" ||
                      product.category === "Thresher" || product.category === "Irrigation";
  
  const handleQuantityChange = (newQuantity: number) => {
    if (newQuantity >= 1 && newQuantity <= product.available) {
      setQuantity(newQuantity);
    }
  };
  
  const handleAddToCart = () => {
    toast({
      title: "Added to cart",
      description: `${quantity} ${product.unit} of ${product.name} added to your cart`,
    });
  };
  
  const handleWishlist = () => {
    setIsWishlisted(!isWishlisted);
    toast({
      title: isWishlisted ? "Removed from wishlist" : "Added to wishlist",
      description: `${product.name} ${isWishlisted ? "removed from" : "added to"} your wishlist`,
    });
  };
  
  const handleBuyNow = () => {
    setShowBuyForm(true);
  };
  
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };
  
  const handlePaymentMethodChange = (method: string) => {
    setFormData({
      ...formData,
      paymentMethod: method
    });
  };
  
  const handlePlaceOrder = () => {
    // Validate form data
    if (!formData.address || !formData.pincode || !formData.phone) {
      toast({
        title: "Missing information",
        description: "Please fill in all required fields",
        variant: "destructive",
      });
      return;
    }
    
    // In a real app, this would call an API to place the order
    console.log("Order placed", {
      product,
      quantity,
      ...formData
    });
    
    toast({
      title: "Order placed successfully!",
      description: "You will receive a confirmation soon",
    });
    
    // Reset form and go back to product view
    setShowBuyForm(false);
    
    // In a real app, this would redirect to an order confirmation page
    setTimeout(() => {
      navigate("/");
    }, 2000);
  };
  
  const getDeliveryEstimate = () => {
    return isMachinery ? "7-10 days" : "3-5 days";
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
            Back to Products
          </Button>
          
          {!showBuyForm ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Product Image */}
              <div className="rounded-lg overflow-hidden bg-muted">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover aspect-square"
                />
              </div>
              
              {/* Product Details */}
              <div className="space-y-6">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <Badge>{product.category}</Badge>
                    {product.available > 0 ? (
                      <Badge variant="outline" className="text-green-600 border-green-600">
                        In Stock
                      </Badge>
                    ) : (
                      <Badge variant="outline" className="text-red-600 border-red-600">
                        Out of Stock
                      </Badge>
                    )}
                  </div>
                  
                  <h1 className="text-3xl font-bold tracking-tight mb-2">{product.name}</h1>
                  
                  <div className="flex items-center gap-2 text-sm text-muted-foreground mb-4">
                    <MapPin className="h-4 w-4" />
                    <span>{product.location}</span>
                    <span>•</span>
                    <Store className="h-4 w-4" />
                    <span>{product.seller}</span>
                  </div>
                  
                  <div className="flex items-baseline gap-2 mb-6">
                    <span className="text-3xl font-bold">₹{product.price.toLocaleString()}</span>
                    <span className="text-muted-foreground">/{product.unit}</span>
                  </div>
                </div>
                
                <Separator />
                
                {/* Availability and Delivery */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex items-start gap-3">
                    <div className="rounded-full p-2 bg-primary/10 text-primary">
                      <Check className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-medium">Availability</h3>
                      <p className="text-sm text-muted-foreground">
                        {product.available.toLocaleString()} {product.unit} available
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-3">
                    <div className="rounded-full p-2 bg-primary/10 text-primary">
                      <Truck className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-medium">Delivery Estimate</h3>
                      <p className="text-sm text-muted-foreground">
                        {getDeliveryEstimate()}
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-3">
                    <div className="rounded-full p-2 bg-primary/10 text-primary">
                      <Calendar className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-medium">Min. Order Quantity</h3>
                      <p className="text-sm text-muted-foreground">
                        {isMachinery ? "1 unit" : "10 kg"}
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-3">
                    <div className="rounded-full p-2 bg-primary/10 text-primary">
                      <AlertCircle className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-medium">Payment Options</h3>
                      <p className="text-sm text-muted-foreground">
                        {isMachinery ? "Card, UPI, EMI, Loan" : "Card, UPI, COD"}
                      </p>
                    </div>
                  </div>
                </div>
                
                <Separator />
                
                {/* Quantity Selection */}
                <div>
                  <h3 className="font-medium mb-3">Quantity</h3>
                  <div className="flex items-center gap-3">
                    <Button
                      variant="outline"
                      size="icon"
                      onClick={() => handleQuantityChange(quantity - 1)}
                      disabled={quantity <= 1}
                    >
                      <Minus className="h-4 w-4" />
                    </Button>
                    
                    <div className="w-16 text-center font-medium">
                      {quantity}
                    </div>
                    
                    <Button
                      variant="outline"
                      size="icon"
                      onClick={() => handleQuantityChange(quantity + 1)}
                      disabled={quantity >= product.available}
                    >
                      <Plus className="h-4 w-4" />
                    </Button>
                    
                    <span className="text-muted-foreground ml-2">
                      {product.unit}{quantity > 1 && (isMachinery ? 's' : '')}
                    </span>
                  </div>
                </div>
                
                {/* Total Price */}
                <div className="bg-muted p-4 rounded-lg">
                  <div className="flex justify-between items-center">
                    <span>Total Price:</span>
                    <span className="text-xl font-bold">₹{(product.price * quantity).toLocaleString()}</span>
                  </div>
                </div>
                
                {/* Action Buttons */}
                <div className="flex flex-col sm:flex-row gap-3">
                  <Button 
                    className="flex-1" 
                    onClick={handleBuyNow} 
                    disabled={product.available === 0}
                  >
                    Buy Now
                  </Button>
                  
                  <Button 
                    variant="outline" 
                    className="flex-1" 
                    onClick={handleAddToCart} 
                    disabled={product.available === 0}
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
            /* Order Form */
            <Card className="max-w-3xl mx-auto">
              <CardContent className="p-6">
                <h2 className="text-2xl font-bold mb-6">Complete Your Purchase</h2>
                
                <div className="mb-6 p-4 bg-muted rounded-lg">
                  <div className="flex items-center gap-4">
                    <img 
                      src={product.image} 
                      alt={product.name} 
                      className="w-16 h-16 object-cover rounded-md" 
                    />
                    <div>
                      <h3 className="font-medium">{product.name}</h3>
                      <p className="text-sm text-muted-foreground">
                        {quantity} {product.unit}{quantity > 1 && (isMachinery ? 's' : '')} × ₹{product.price.toLocaleString()}/{product.unit}
                      </p>
                      <p className="font-bold mt-1">Total: ₹{(product.price * quantity).toLocaleString()}</p>
                    </div>
                  </div>
                </div>
                
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium mb-1">Delivery Address</label>
                    <Input 
                      name="address" 
                      value={formData.address} 
                      onChange={handleInputChange} 
                      placeholder="Enter your full address" 
                      readOnly={userData.isLoggedIn}
                      className={userData.isLoggedIn ? "bg-muted" : ""}
                    />
                    {userData.isLoggedIn && (
                      <p className="text-xs text-muted-foreground mt-1">Using your saved address</p>
                    )}
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium mb-1">Pincode</label>
                    <Input 
                      name="pincode" 
                      value={formData.pincode} 
                      onChange={handleInputChange} 
                      placeholder="Enter pincode" 
                      readOnly={userData.isLoggedIn}
                      className={userData.isLoggedIn ? "bg-muted" : ""}
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium mb-1">Phone Number</label>
                    <Input 
                      name="phone" 
                      value={formData.phone} 
                      onChange={handleInputChange} 
                      placeholder="Enter phone number" 
                      readOnly={userData.isLoggedIn}
                      className={userData.isLoggedIn ? "bg-muted" : ""}
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium mb-2">Payment Method</label>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                      <Button
                        type="button"
                        variant={formData.paymentMethod === "cod" ? "default" : "outline"}
                        className="justify-start"
                        onClick={() => handlePaymentMethodChange("cod")}
                        disabled={isMachinery}
                      >
                        Cash on Delivery
                      </Button>
                      <Button
                        type="button"
                        variant={formData.paymentMethod === "card" ? "default" : "outline"}
                        className="justify-start"
                        onClick={() => handlePaymentMethodChange("card")}
                      >
                        Card
                      </Button>
                      <Button
                        type="button"
                        variant={formData.paymentMethod === "upi" ? "default" : "outline"}
                        className="justify-start"
                        onClick={() => handlePaymentMethodChange("upi")}
                      >
                        UPI
                      </Button>
                      <Button
                        type="button"
                        variant={formData.paymentMethod === "loan" ? "default" : "outline"}
                        className="justify-start"
                        onClick={() => handlePaymentMethodChange("loan")}
                      >
                        EMI/Loan
                      </Button>
                    </div>
                    {isMachinery && formData.paymentMethod === "cod" && (
                      <p className="text-sm text-red-500 mt-2">Cash on Delivery not available for machinery</p>
                    )}
                  </div>
                </div>
                
                <div className="flex gap-3 mt-8">
                  <Button 
                    variant="outline" 
                    className="flex-1" 
                    onClick={() => setShowBuyForm(false)}
                  >
                    Back
                  </Button>
                  <Button 
                    className="flex-1" 
                    onClick={handlePlaceOrder}
                  >
                    Place Order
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

export default ProductDetail;
