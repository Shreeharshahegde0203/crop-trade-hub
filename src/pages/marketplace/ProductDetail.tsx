import { useState, useEffect } from "react";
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
  ShieldAlert,
  Users,
  TrendingDown,
  ArrowDownUp,
  Clock,
  Search,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { ProductProps } from "@/components/marketplace/product-card";
import { getMinimumQuantity, checkMinimumQuantity } from "@/utils/cropUtils";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { SellerCard } from "@/components/marketplace/seller-card";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";

// Define the product sellers data model
interface SellerOffer {
  sellerId: string;
  sellerName: string;
  location: string;
  price: number;
  available: number;
  deliveryDays: number;
  rating: number;
  image?: string;
}

// Mock product data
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
  }
];

// Mock data for multiple sellers offering the same crop
const sellerOffers: Record<string, SellerOffer[]> = {
  "wheat-1": [
    {
      sellerId: "seller-1",
      sellerName: "AgriCoop Farmers",
      location: "Punjab",
      price: 32,
      available: 5000,
      deliveryDays: 3,
      rating: 4.8,
      image: "https://images.unsplash.com/photo-1567011345516-38d7d8a8b99a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
      sellerId: "seller-2",
      sellerName: "Haryana Growers",
      location: "Haryana",
      price: 30,
      available: 3500,
      deliveryDays: 4,
      rating: 4.5,
      image: "https://images.unsplash.com/photo-1565636291526-da78a7dacfe0?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
      sellerId: "seller-3",
      sellerName: "Punjab Agri Co-op",
      location: "Punjab",
      price: 33,
      available: 7000,
      deliveryDays: 2,
      rating: 4.9,
      image: "https://images.unsplash.com/photo-1551984147-485a21537743?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    }
  ],
  "rice-1": [
    {
      sellerId: "seller-4",
      sellerName: "RiceGrow Farms",
      location: "Haryana",
      price: 45,
      available: 3000,
      deliveryDays: 3,
      rating: 4.7,
      image: "https://images.unsplash.com/photo-1536304993881-ff6e9eefa2a6?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
      sellerId: "seller-5",
      sellerName: "Tamil Rice Producers",
      location: "Tamil Nadu",
      price: 42,
      available: 2500,
      deliveryDays: 5,
      rating: 4.3,
      image: "https://images.unsplash.com/photo-1586201375761-83865001e8c7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    }
  ],
  "maize-1": [
    {
      sellerId: "seller-6",
      sellerName: "Golden Harvest",
      location: "Karnataka",
      price: 24,
      available: 8000,
      deliveryDays: 3,
      rating: 4.6,
      image: "https://images.unsplash.com/photo-1551754655-cd27e38d2076?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
      sellerId: "seller-7",
      sellerName: "Maize Masters",
      location: "Andhra Pradesh",
      price: 22,
      available: 6000,
      deliveryDays: 4,
      rating: 4.4,
      image: "https://images.unsplash.com/photo-1606589167349-6206be2d9bf5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
      sellerId: "seller-8",
      sellerName: "Organic Corn Co-op",
      location: "Maharashtra",
      price: 26,
      available: 4000,
      deliveryDays: 2,
      rating: 4.9,
      image: "https://images.unsplash.com/photo-1551754631-19808e3783fa?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    }
  ]
};

// Add bulk discount tiers
const bulkDiscountTiers = {
  "wheat": [
    { minQty: 200, discount: 5 },
    { minQty: 500, discount: 10 },
    { minQty: 1000, discount: 15 }
  ],
  "rice": [
    { minQty: 200, discount: 5 },
    { minQty: 500, discount: 10 },
    { minQty: 1000, discount: 15 }
  ],
  "maize": [
    { minQty: 200, discount: 5 },
    { minQty: 500, discount: 10 },
    { minQty: 1000, discount: 12 }
  ],
  "default": [
    { minQty: 150, discount: 3 },
    { minQty: 300, discount: 7 },
    { minQty: 500, discount: 10 }
  ]
};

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
  const [imageError, setImageError] = useState(false);
  const [formData, setFormData] = useState({
    address: userData.isLoggedIn ? userData.savedAddress : "",
    pincode: userData.isLoggedIn ? userData.pincode : "",
    phone: userData.isLoggedIn ? userData.phone : "",
    paymentMethod: "cod" // Default payment method
  });
  
  // New state for seller comparison feature
  const [showSellerComparison, setShowSellerComparison] = useState(false);
  const [sortCriteria, setSortCriteria] = useState<string>("price-low");
  const [selectedSeller, setSelectedSeller] = useState<string | null>(null);
  const [sellers, setSellers] = useState<SellerOffer[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  
  // New state for login dialog
  const [showLoginDialog, setShowLoginDialog] = useState(false);
  
  const product = products.find(p => p.id === productId);
  
  useEffect(() => {
    // Set initial quantity to minimum required if product exists
    if (product) {
      const categoryId = product.category.toLowerCase();
      const minQty = getMinimumQuantity(categoryId);
      setQuantity(minQty);
    }
    
    // Load seller offers if product exists
    if (productId && productId in sellerOffers) {
      setSellers(sellerOffers[productId]);
      // Set the first seller as the default selected seller
      if (sellerOffers[productId].length > 0) {
        setSelectedSeller(sellerOffers[productId][0].sellerId);
      }
    }
  }, [product, productId]);

  // Sort sellers based on criteria
  useEffect(() => {
    if (sellers.length > 0) {
      const sortedSellers = [...sellers];
      
      switch (sortCriteria) {
        case "price-low":
          sortedSellers.sort((a, b) => a.price - b.price);
          break;
        case "price-high":
          sortedSellers.sort((a, b) => b.price - a.price);
          break;
        case "delivery-fast":
          sortedSellers.sort((a, b) => a.deliveryDays - b.deliveryDays);
          break;
        case "rating":
          sortedSellers.sort((a, b) => b.rating - a.rating);
          break;
        default:
          break;
      }
      
      // Filter by search term (location or seller name)
      const filteredSellers = searchTerm 
        ? sortedSellers.filter(seller => 
            seller.location.toLowerCase().includes(searchTerm.toLowerCase()) || 
            seller.sellerName.toLowerCase().includes(searchTerm.toLowerCase())
          )
        : sortedSellers;
        
      setSellers(filteredSellers);
    }
  }, [sortCriteria, searchTerm]);
  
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
  
  const getFullImageUrl = (url: string) => {
    if (url.includes('?')) return url;
    return `${url}?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80`;
  };
  
  const getApplicableBulkDiscount = () => {
    const categoryId = product.category.toLowerCase();
    const discountTiers = bulkDiscountTiers[categoryId as keyof typeof bulkDiscountTiers] || bulkDiscountTiers.default;
    
    // Find the highest applicable discount tier
    let applicableDiscount = 0;
    for (const tier of discountTiers) {
      if (quantity >= tier.minQty) {
        applicableDiscount = tier.discount;
      }
    }
    
    return applicableDiscount;
  };
  
  const getDiscountedPrice = () => {
    const discount = getApplicableBulkDiscount();
    if (discount > 0) {
      return product.price * (1 - discount / 100);
    }
    return product.price;
  };
  
  const getNextDiscountTier = () => {
    const categoryId = product.category.toLowerCase();
    const discountTiers = bulkDiscountTiers[categoryId as keyof typeof bulkDiscountTiers] || bulkDiscountTiers.default;
    
    // Find the next applicable discount tier
    for (const tier of discountTiers) {
      if (quantity < tier.minQty) {
        return {
          quantity: tier.minQty,
          discount: tier.discount
        };
      }
    }
    
    return null; // Already at highest tier
  };
  
  const getMinimumQuantityForProduct = () => {
    const categoryId = product.category.toLowerCase();
    return getMinimumQuantity(categoryId);
  };
  
  const handleQuantityChange = (newQuantity: number) => {
    const minQuantity = getMinimumQuantityForProduct();
    
    if (newQuantity >= minQuantity && newQuantity <= product.available) {
      setQuantity(newQuantity);
    }
  };
  
  const handleAddToCart = () => {
    if (!checkMinimumQuantityRequirement()) {
      return;
    }
    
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
    if (!checkMinimumQuantityRequirement()) {
      return;
    }
    
    // Check if user is logged in
    if (!userData.isLoggedIn) {
      setShowLoginDialog(true);
      return;
    }
    
    setShowBuyForm(true);
  };
  
  const checkMinimumQuantityRequirement = () => {
    const categoryId = product.category.toLowerCase();
    const isValidQuantity = checkMinimumQuantity(categoryId, quantity);
    
    if (!isValidQuantity) {
      const minQty = getMinimumQuantityForProduct();
      toast({
        title: "Minimum quantity required",
        description: `This crop requires a minimum order of ${minQty} ${product.unit}`,
        variant: "destructive",
      });
      return false;
    }
    
    return true;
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
    if (!formData.address || !formData.pincode || !formData.phone) {
      toast({
        title: "Missing information",
        description: "Please fill in all required fields",
        variant: "destructive",
      });
      return;
    }
    
    console.log("Order placed", {
      product,
      quantity,
      ...formData
    });
    
    toast({
      title: "Order placed successfully!",
      description: "You will receive a confirmation soon",
    });
    
    setShowBuyForm(false);
    
    setTimeout(() => {
      navigate("/");
    }, 2000);
  };
  
  const getDeliveryEstimate = () => {
    return "3-5 days";
  };
  
  const discountedPrice = getDiscountedPrice();
  const discount = getApplicableBulkDiscount();
  const nextDiscountTier = getNextDiscountTier();
  const totalPrice = discountedPrice * quantity;
  const originalTotalPrice = product.price * quantity;
  const minQuantity = getMinimumQuantityForProduct();

  const handleSelectSeller = (sellerId: string) => {
    setSelectedSeller(sellerId);
    // Find the selected seller
    const seller = sellers.find(s => s.sellerId === sellerId);
    if (seller) {
      // Update product price based on selected seller
      // In a real app, you would update the product object or use a derived state
      toast({
        title: "Seller selected",
        description: `You've selected ${seller.sellerName} from ${seller.location}`
      });
    }
  };

  const handleBuyFromSeller = (seller: SellerOffer) => {
    setSelectedSeller(seller.sellerId);
    // In a real app, you would update more seller information
    setShowBuyForm(true);
  };
  
  const handleLogin = () => {
    setShowLoginDialog(false);
    navigate("/login");
  };
  
  const handleSignup = () => {
    setShowLoginDialog(false);
    navigate("/signup");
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
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
                <div className="rounded-lg overflow-hidden bg-muted">
                  <img
                    src={imageError ? 'https://via.placeholder.com/800x800?text=Product+Image' : getFullImageUrl(product.image)}
                    alt={product.name}
                    className="w-full h-full object-cover aspect-square"
                    onError={() => setImageError(true)}
                  />
                </div>
                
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
                      <Store className="h-4 w-4" />
                      <span>Multiple sellers available</span>
                    </div>
                    
                    <div className="flex items-baseline gap-2 mb-6">
                      <span className="text-3xl font-bold">₹{product.price.toLocaleString()}</span>
                      <span className="text-muted-foreground">/{product.unit}</span>
                      <span className="text-sm text-muted-foreground">(Base price)</span>
                    </div>
                  </div>
                  
                  <Separator />
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="flex items-start gap-3">
                      <div className="rounded-full p-2 bg-primary/10 text-primary">
                        <Check className="h-5 w-5" />
                      </div>
                      <div>
                        <h3 className="font-medium">Availability</h3>
                        <p className="text-sm text-muted-foreground">
                          From multiple sellers
                        </p>
                      </div>
                    </div>
                    
                    <div className="flex items-start gap-3">
                      <div className="rounded-full p-2 bg-primary/10 text-primary">
                        <ShieldAlert className="h-5 w-5" />
                      </div>
                      <div>
                        <h3 className="font-medium">Min. Order Quantity</h3>
                        <p className="text-sm text-muted-foreground">
                          {minQuantity} {product.unit}
                        </p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex flex-col sm:flex-row gap-3">
                    <Button 
                      className={`flex-1 ${showSellerComparison ? "bg-primary/80" : ""}`}
                      onClick={() => setShowSellerComparison(!showSellerComparison)}
                    >
                      {showSellerComparison ? "Hide Sellers" : "Compare Sellers"}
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
              
              {/* Seller Comparison Section */}
              {showSellerComparison && (
                <div className="bg-muted/30 p-6 rounded-lg border mb-10">
                  <h2 className="text-2xl font-semibold mb-4">Available Sellers</h2>
                  
                  <div className="flex flex-col md:flex-row gap-4 mb-6">
                    <div className="flex-1 relative">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <Input 
                        placeholder="Search by location or seller name" 
                        className="pl-10"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                      />
                    </div>
                    
                    <div className="w-full md:w-64">
                      <Select value={sortCriteria} onValueChange={setSortCriteria}>
                        <SelectTrigger>
                          <SelectValue placeholder="Sort by" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="price-low">Price: Low to High</SelectItem>
                          <SelectItem value="price-high">Price: High to Low</SelectItem>
                          <SelectItem value="delivery-fast">Fastest Delivery</SelectItem>
                          <SelectItem value="rating">Highest Rating</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {sellers.length > 0 ? (
                      sellers.map((seller) => (
                        <SellerCard 
                          key={seller.sellerId}
                          seller={seller}
                          productName={product.name}
                          unit={product.unit}
                          isSelected={selectedSeller === seller.sellerId}
                          onSelect={() => handleSelectSeller(seller.sellerId)}
                          onBuyNow={() => handleBuyFromSeller(seller)}
                        />
                      ))
                    ) : (
                      <div className="col-span-full text-center py-10">
                        <p className="text-muted-foreground">No sellers found matching your criteria.</p>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </>
          ) : (
            <Card className="max-w-3xl mx-auto">
              <CardContent className="p-6">
                <h2 className="text-2xl font-bold mb-6">Complete Your Purchase</h2>
                
                <div className="mb-6 p-4 bg-muted rounded-lg">
                  <div className="flex items-center gap-4">
                    <img 
                      src={imageError ? 'https://via.placeholder.com/800x800?text=Product+Image' : getFullImageUrl(product.image)} 
                      alt={product.name} 
                      className="w-16 h-16 object-cover rounded-md"
                      onError={() => setImageError(true)}
                    />
                    <div>
                      <h3 className="font-medium">{product.name}</h3>
                      <p className="text-sm text-muted-foreground">
                        {quantity} {product.unit}{quantity > 1 ? '' : ''} × 
                        {discount > 0 ? (
                          <span> ₹<del className="text-muted-foreground">{product.price.toLocaleString()}</del> ₹{discountedPrice.toLocaleString()}</span>
                        ) : (
                          <span> ₹{product.price.toLocaleString()}</span>
                        )}
                        /{product.unit}
                      </p>
                      <p className="font-bold mt-1">Total: ₹{totalPrice.toLocaleString()}</p>
                      
                      {discount > 0 && (
                        <p className="text-sm text-green-600">
                          {discount}% bulk discount applied
                        </p>
                      )}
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
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                      <Button
                        type="button"
                        variant={formData.paymentMethod === "cod" ? "default" : "outline"}
                        className="justify-start"
                        onClick={() => handlePaymentMethodChange("cod")}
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
                    </div>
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
      
      {/* Login Dialog */}
      <Dialog open={showLoginDialog} onOpenChange={setShowLoginDialog}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Sign in Required</DialogTitle>
            <DialogDescription>
              You need to be signed in to place an order. Please sign in or create an account.
            </DialogDescription>
          </DialogHeader>
          <div className="flex flex-col gap-4 py-4">
            <Button onClick={handleLogin} className="w-full">
              Sign In
            </Button>
            <Button onClick={handleSignup} variant="outline" className="w-full">
              Create Account
            </Button>
          </div>
          <DialogFooter className="sm:justify-end">
            <Button variant="ghost" onClick={() => setShowLoginDialog(false)}>
              Cancel
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default ProductDetail;
