
import { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import Navbar from "@/components/ui/navbar";
import Footer from "@/components/ui/footer";
import { ProductCard, ProductProps } from "@/components/marketplace/product-card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { 
  MapPin, 
  Search, 
  Filter, 
  SlidersHorizontal, 
  ArrowUpDown,
  ChevronDown,
  Star,
  Store,
  Calendar,
  Heart,
  ShoppingCart
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";

// Mock user data to determine if logged in
const userData = {
  isLoggedIn: true,
  savedLocation: {
    city: "New Delhi",
    pincode: "110001"
  }
};

// Enhanced mock data for crop products with ratings and delivery estimates
const cropProducts: ProductProps[] = [
  {
    id: "wheat-1",
    name: "Premium Wheat",
    price: 32,
    unit: "kg",
    image: "https://images.unsplash.com/photo-1567011345516-38d7d8a8b99a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    category: "Wheat",
    location: "Punjab",
    available: 5000,
    seller: "AgriCoop Farmers",
    rating: 4.2,
    deliveryEstimate: "3-5 days",
    marketPrice: 34
  },
  {
    id: "rice-1",
    name: "Basmati Rice",
    price: 45,
    unit: "kg",
    image: "https://images.unsplash.com/photo-1536304993881-ff6e9eefa2a6?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    category: "Rice",
    location: "Haryana",
    available: 3000,
    seller: "RiceGrow Farms",
    rating: 4.8,
    deliveryEstimate: "2-3 days",
    marketPrice: 42
  },
  {
    id: "maize-1",
    name: "Yellow Corn",
    price: 24,
    unit: "kg",
    image: "https://images.unsplash.com/photo-1551754655-cd27e38d2076?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    category: "Maize",
    location: "Karnataka",
    available: 8000,
    seller: "Golden Harvest",
    rating: 3.9,
    deliveryEstimate: "4-6 days",
    marketPrice: 26
  },
  {
    id: "sugarcane-1",
    name: "Fresh Sugarcane",
    price: 18,
    unit: "kg",
    image: "https://images.unsplash.com/photo-1598194152354-f1b34096d693?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    category: "Sugarcane",
    location: "Uttar Pradesh",
    available: 10000,
    seller: "Sweet Fields",
    rating: 4.0,
    deliveryEstimate: "3-4 days",
    marketPrice: 18
  },
  {
    id: "cotton-1",
    name: "Raw Cotton",
    price: 60,
    unit: "kg",
    image: "https://images.unsplash.com/photo-1504823601969-910f9e335d3e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    category: "Cotton",
    location: "Gujarat",
    available: 2000,
    seller: "FiberTech Farms",
    rating: 4.5,
    deliveryEstimate: "5-7 days",
    marketPrice: 58
  },
  {
    id: "pulse-1",
    name: "Organic Lentils",
    price: 85,
    unit: "kg",
    image: "https://images.unsplash.com/photo-1515543904379-3d757abe5d6f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    category: "Pulses",
    location: "Madhya Pradesh",
    available: 1500,
    seller: "Pulse Growers Co-op",
    rating: 4.7,
    deliveryEstimate: "2-4 days",
    marketPrice: 90
  },
  {
    id: "barley-1",
    name: "Premium Barley",
    price: 28,
    unit: "kg",
    image: "https://images.unsplash.com/photo-1574323347407-f5e1ad6962fb?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    category: "Barley",
    location: "Rajasthan",
    available: 3500,
    seller: "Desert Farms",
    rating: 4.1,
    deliveryEstimate: "3-5 days",
    marketPrice: 30
  },
  {
    id: "millet-1",
    name: "Organic Bajra",
    price: 35,
    unit: "kg",
    image: "https://images.unsplash.com/photo-1603184016718-711bd1c88ce6?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    category: "Millets",
    location: "Gujarat",
    available: 2800,
    seller: "Traditional Crops Ltd",
    rating: 4.3,
    deliveryEstimate: "3-4 days",
    marketPrice: 32
  },
  {
    id: "groundnut-1",
    name: "Fresh Groundnuts",
    price: 72,
    unit: "kg",
    image: "https://images.unsplash.com/photo-1567893912433-f6db1de625ac?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    category: "Groundnut",
    location: "Andhra Pradesh",
    available: 1200,
    seller: "Nut Farmers Collective",
    rating: 4.4,
    deliveryEstimate: "4-6 days",
    marketPrice: 75
  },
  {
    id: "soybean-1",
    name: "Organic Soybeans",
    price: 40,
    unit: "kg",
    image: "https://images.unsplash.com/photo-1559062267-5cf43d6b6b1a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    category: "Soybean",
    location: "Maharashtra",
    available: 4000,
    seller: "Green Protein Farms",
    rating: 3.8,
    deliveryEstimate: "3-5 days",
    marketPrice: 38
  },
  {
    id: "tomato-1",
    name: "Fresh Tomatoes",
    price: 25,
    unit: "kg",
    image: "https://images.unsplash.com/photo-1546094096-0df4bcaaa48c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    category: "Vegetables",
    location: "Karnataka",
    available: 500,
    seller: "Fresh Produce Co.",
    rating: 4.6,
    deliveryEstimate: "1-2 days",
    marketPrice: 28
  },
  {
    id: "onion-1",
    name: "Red Onions",
    price: 22,
    unit: "kg",
    image: "https://images.unsplash.com/photo-1508747703725-719777637510?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    category: "Vegetables",
    location: "Maharashtra",
    available: 2000,
    seller: "Vegetable Growers",
    rating: 4.2,
    deliveryEstimate: "2-3 days",
    marketPrice: 24
  }
];

// Available locations for filtering
const locations = [
  "All Locations",
  "Punjab",
  "Haryana",
  "Karnataka",
  "Maharashtra",
  "Gujarat",
  "Madhya Pradesh",
  "Rajasthan",
  "Uttar Pradesh",
  "Andhra Pradesh"
];

// Available categories for filtering
const categories = [
  "All Categories",
  "Wheat",
  "Rice",
  "Maize",
  "Sugarcane",
  "Cotton",
  "Pulses",
  "Barley",
  "Millets",
  "Groundnut",
  "Soybean",
  "Vegetables"
];

// Sorting options
const sortOptions = [
  { id: "price-low", label: "Price: Low to High" },
  { id: "price-high", label: "Price: High to Low" },
  { id: "rating", label: "Highest Rated" },
  { id: "delivery", label: "Fastest Delivery" },
  { id: "market-compare", label: "Best Market Value" }
];

const Products = () => {
  const location = useLocation();
  const [pincode, setPincode] = useState<string>(userData.isLoggedIn ? userData.savedLocation.pincode : "");
  const [city, setCity] = useState<string>(userData.isLoggedIn ? userData.savedLocation.city : "");
  const [searchQuery, setSearchQuery] = useState("");
  const [pincodeSubmitted, setPincodeSubmitted] = useState(userData.isLoggedIn);
  const [viewType, setViewType] = useState<"grid" | "list">("grid");
  
  // Filter states
  const [selectedCategory, setSelectedCategory] = useState<string>("All Categories");
  const [selectedLocation, setSelectedLocation] = useState<string>("All Locations");
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 200]);
  const [selectedRating, setSelectedRating] = useState<number | null>(null);
  const [sortBy, setSortBy] = useState<string>("price-low");
  const [showOnlyInStock, setShowOnlyInStock] = useState<boolean>(false);
  
  // Determine which products to show based on the current URL
  const isCrops = location.pathname.includes("crops");
  
  let categoryTitle = "Products";
  let categoryDescription = "Browse all products";
  let products = cropProducts;
  
  if (isCrops) {
    categoryTitle = "Crops";
    categoryDescription = "Fresh produce directly from farmers";
    products = cropProducts;
  }
  
  // Filter products based on all criteria
  const filteredProducts = products.filter((product) => {
    // Search query filter
    const matchesSearch = searchQuery === "" || 
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.seller.toLowerCase().includes(searchQuery.toLowerCase());
    
    // Category filter
    const matchesCategory = selectedCategory === "All Categories" || product.category === selectedCategory;
    
    // Location filter
    const matchesLocation = selectedLocation === "All Locations" || product.location === selectedLocation;
    
    // Price range filter
    const matchesPrice = product.price >= priceRange[0] && product.price <= priceRange[1];
    
    // Rating filter
    const matchesRating = selectedRating === null || (product.rating && product.rating >= selectedRating);
    
    // Stock filter
    const matchesStock = !showOnlyInStock || product.available > 0;
    
    return matchesSearch && matchesCategory && matchesLocation && matchesPrice && matchesRating && matchesStock;
  });
  
  // Sort filtered products
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    switch (sortBy) {
      case "price-low":
        return a.price - b.price;
      case "price-high":
        return b.price - a.price;
      case "rating":
        return (b.rating || 0) - (a.rating || 0);
      case "delivery":
        // Simple sort based on delivery estimate (assuming format "X-Y days")
        const getMinDays = (str: string = ""): number => {
          const match = str.match(/(\d+)-\d+/);
          return match ? parseInt(match[1]) : 999;
        };
        return getMinDays(a.deliveryEstimate) - getMinDays(b.deliveryEstimate);
      case "market-compare":
        // Sort by best value compared to market price
        const aValue = a.marketPrice ? a.marketPrice - a.price : 0;
        const bValue = b.marketPrice ? b.marketPrice - b.price : 0;
        return bValue - aValue;
      default:
        return 0;
    }
  });
  
  const handlePincodeSubmit = () => {
    if (pincode.length < 6 || !city) {
      return;
    }
    setPincodeSubmitted(true);
  };
  
  // Reset all filters
  const handleResetFilters = () => {
    setSelectedCategory("All Categories");
    setSelectedLocation("All Locations");
    setPriceRange([0, 200]);
    setSelectedRating(null);
    setShowOnlyInStock(false);
    setSearchQuery("");
  };
  
  // Use effect to set location automatically if user is logged in
  useEffect(() => {
    if (userData.isLoggedIn && !pincodeSubmitted) {
      setPincodeSubmitted(true);
    }
  }, []);
  
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-1">
        <div className="container mx-auto px-4 py-8 md:py-12">
          <div className="max-w-2xl mx-auto mb-10 text-center">
            <h1 className="text-3xl font-bold tracking-tight mb-2">{categoryTitle}</h1>
            <p className="text-lg text-muted-foreground mb-8">
              {categoryDescription}
            </p>
            
            {/* Location and Search Bar */}
            <div className="flex flex-col md:flex-row gap-4 max-w-3xl mx-auto mb-8">
              {!pincodeSubmitted ? (
                <>
                  <div className="flex-1">
                    <Input 
                      placeholder="Enter Pincode" 
                      value={pincode}
                      onChange={(e) => setPincode(e.target.value)}
                      className="w-full"
                    />
                  </div>
                  <div className="flex-1">
                    <Input 
                      placeholder="Enter City/Town" 
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      className="w-full"
                    />
                  </div>
                  <Button onClick={handlePincodeSubmit}>
                    <MapPin className="h-4 w-4 mr-2" />
                    Set Location
                  </Button>
                </>
              ) : (
                <>
                  <div className="flex items-center gap-2 text-sm">
                    <MapPin className="h-4 w-4 text-primary" />
                    <span>{city}, {pincode}</span>
                    <Button 
                      variant="ghost" 
                      size="sm" 
                      className="ml-2 h-8" 
                      onClick={() => setPincodeSubmitted(false)}
                    >
                      Change
                    </Button>
                  </div>
                  <div className="flex-1 relative">
                    <Input 
                      placeholder={`Search ${categoryTitle.toLowerCase()}...`} 
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-full pr-10"
                    />
                    <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  </div>
                </>
              )}
            </div>
            
            {/* Enhanced Filter Section - Only visible when location is submitted */}
            {pincodeSubmitted && (
              <div className="mb-8">
                <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
                  {/* Mobile Filters */}
                  <div className="flex gap-2 md:hidden">
                    <Sheet>
                      <SheetTrigger asChild>
                        <Button variant="outline" size="sm">
                          <Filter className="h-4 w-4 mr-2" />
                          Filters
                        </Button>
                      </SheetTrigger>
                      <SheetContent side="left">
                        <SheetHeader>
                          <SheetTitle>Filters</SheetTitle>
                          <SheetDescription>
                            Refine your search results
                          </SheetDescription>
                        </SheetHeader>
                        
                        <div className="py-4">
                          <Accordion type="single" collapsible className="w-full">
                            <AccordionItem value="category">
                              <AccordionTrigger>Category</AccordionTrigger>
                              <AccordionContent>
                                <div className="space-y-2">
                                  {categories.map((category) => (
                                    <div key={category} className="flex items-center space-x-2">
                                      <Checkbox 
                                        id={`category-${category}`} 
                                        checked={selectedCategory === category}
                                        onCheckedChange={() => setSelectedCategory(category)}
                                      />
                                      <Label htmlFor={`category-${category}`}>{category}</Label>
                                    </div>
                                  ))}
                                </div>
                              </AccordionContent>
                            </AccordionItem>
                            
                            <AccordionItem value="location">
                              <AccordionTrigger>Location</AccordionTrigger>
                              <AccordionContent>
                                <div className="space-y-2">
                                  {locations.map((loc) => (
                                    <div key={loc} className="flex items-center space-x-2">
                                      <Checkbox 
                                        id={`location-${loc}`} 
                                        checked={selectedLocation === loc}
                                        onCheckedChange={() => setSelectedLocation(loc)}
                                      />
                                      <Label htmlFor={`location-${loc}`}>{loc}</Label>
                                    </div>
                                  ))}
                                </div>
                              </AccordionContent>
                            </AccordionItem>
                            
                            <AccordionItem value="price">
                              <AccordionTrigger>Price Range (₹)</AccordionTrigger>
                              <AccordionContent>
                                <div className="space-y-4 px-1 pt-2">
                                  <Slider
                                    defaultValue={priceRange}
                                    max={200}
                                    step={5}
                                    value={priceRange}
                                    onValueChange={(value) => setPriceRange(value as [number, number])}
                                    className="mb-4"
                                  />
                                  <div className="flex justify-between">
                                    <span>₹{priceRange[0]}</span>
                                    <span>₹{priceRange[1]}</span>
                                  </div>
                                </div>
                              </AccordionContent>
                            </AccordionItem>
                            
                            <AccordionItem value="rating">
                              <AccordionTrigger>Minimum Rating</AccordionTrigger>
                              <AccordionContent>
                                <div className="space-y-2">
                                  {[null, 4, 3, 2, 1].map((rating) => (
                                    <div key={`rating-${rating || 'any'}`} className="flex items-center space-x-2">
                                      <Checkbox 
                                        id={`rating-${rating || 'any'}`} 
                                        checked={selectedRating === rating}
                                        onCheckedChange={() => setSelectedRating(rating)}
                                      />
                                      <Label htmlFor={`rating-${rating || 'any'}`}>
                                        {rating ? `${rating}★ & above` : 'Any rating'}
                                      </Label>
                                    </div>
                                  ))}
                                </div>
                              </AccordionContent>
                            </AccordionItem>
                            
                            <AccordionItem value="stock">
                              <AccordionTrigger>Availability</AccordionTrigger>
                              <AccordionContent>
                                <div className="flex items-center space-x-2">
                                  <Checkbox 
                                    id="in-stock" 
                                    checked={showOnlyInStock}
                                    onCheckedChange={(checked) => setShowOnlyInStock(checked as boolean)}
                                  />
                                  <Label htmlFor="in-stock">In Stock Only</Label>
                                </div>
                              </AccordionContent>
                            </AccordionItem>
                          </Accordion>
                        </div>
                        
                        <div className="flex justify-between mt-4">
                          <Button variant="outline" onClick={handleResetFilters}>
                            Reset Filters
                          </Button>
                          <Button>Apply Filters</Button>
                        </div>
                      </SheetContent>
                    </Sheet>
                    
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="outline" size="sm">
                          <ArrowUpDown className="h-4 w-4 mr-2" />
                          Sort
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end" className="w-[200px]">
                        <DropdownMenuLabel>Sort By</DropdownMenuLabel>
                        <DropdownMenuSeparator />
                        <DropdownMenuGroup>
                          {sortOptions.map((option) => (
                            <DropdownMenuItem 
                              key={option.id}
                              onClick={() => setSortBy(option.id)}
                              className={sortBy === option.id ? "bg-accent" : ""}
                            >
                              {option.label}
                            </DropdownMenuItem>
                          ))}
                        </DropdownMenuGroup>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                  
                  {/* Desktop Filters */}
                  <div className="hidden md:flex flex-wrap items-center gap-2">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="outline" size="sm">
                          Category
                          <ChevronDown className="ml-2 h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="start" className="w-[200px]">
                        <DropdownMenuLabel>Filter by Category</DropdownMenuLabel>
                        <DropdownMenuSeparator />
                        <DropdownMenuGroup>
                          {categories.map((category) => (
                            <DropdownMenuItem 
                              key={category}
                              onClick={() => setSelectedCategory(category)}
                              className={selectedCategory === category ? "bg-accent" : ""}
                            >
                              {category}
                            </DropdownMenuItem>
                          ))}
                        </DropdownMenuGroup>
                      </DropdownMenuContent>
                    </DropdownMenu>
                    
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="outline" size="sm">
                          Location
                          <ChevronDown className="ml-2 h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="start" className="w-[200px]">
                        <DropdownMenuLabel>Filter by Location</DropdownMenuLabel>
                        <DropdownMenuSeparator />
                        <DropdownMenuGroup>
                          {locations.map((loc) => (
                            <DropdownMenuItem 
                              key={loc}
                              onClick={() => setSelectedLocation(loc)}
                              className={selectedLocation === loc ? "bg-accent" : ""}
                            >
                              {loc}
                            </DropdownMenuItem>
                          ))}
                        </DropdownMenuGroup>
                      </DropdownMenuContent>
                    </DropdownMenu>
                    
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="outline" size="sm">
                          Price Range
                          <ChevronDown className="ml-2 h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="start" className="w-[280px] p-4">
                        <DropdownMenuLabel>Price Range (₹)</DropdownMenuLabel>
                        <div className="mt-4 mb-2">
                          <Slider
                            defaultValue={priceRange}
                            max={200}
                            step={5}
                            value={priceRange}
                            onValueChange={(value) => setPriceRange(value as [number, number])}
                            className="mb-2"
                          />
                          <div className="flex justify-between">
                            <span>₹{priceRange[0]}</span>
                            <span>₹{priceRange[1]}</span>
                          </div>
                        </div>
                      </DropdownMenuContent>
                    </DropdownMenu>
                    
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="outline" size="sm">
                          Rating
                          <ChevronDown className="ml-2 h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="start" className="w-[200px]">
                        <DropdownMenuLabel>Minimum Rating</DropdownMenuLabel>
                        <DropdownMenuSeparator />
                        <DropdownMenuGroup>
                          {[null, 4, 3, 2, 1].map((rating) => (
                            <DropdownMenuItem 
                              key={`rating-menu-${rating || 'any'}`}
                              onClick={() => setSelectedRating(rating)}
                              className={selectedRating === rating ? "bg-accent" : ""}
                            >
                              {rating ? `${rating}★ & above` : 'Any rating'}
                            </DropdownMenuItem>
                          ))}
                        </DropdownMenuGroup>
                      </DropdownMenuContent>
                    </DropdownMenu>
                    
                    <Button 
                      variant={showOnlyInStock ? "default" : "outline"} 
                      size="sm"
                      onClick={() => setShowOnlyInStock(!showOnlyInStock)}
                    >
                      In Stock Only
                    </Button>
                    
                    {(selectedCategory !== "All Categories" || 
                      selectedLocation !== "All Locations" || 
                      priceRange[0] > 0 || 
                      priceRange[1] < 200 || 
                      selectedRating !== null || 
                      showOnlyInStock) && (
                      <Button 
                        variant="ghost" 
                        size="sm" 
                        onClick={handleResetFilters}
                      >
                        Reset Filters
                      </Button>
                    )}
                  </div>
                  
                  <div className="flex items-center gap-2">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="outline" size="sm" className="hidden md:flex">
                          <ArrowUpDown className="h-4 w-4 mr-2" />
                          Sort: {sortOptions.find(opt => opt.id === sortBy)?.label}
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end" className="w-[200px]">
                        <DropdownMenuLabel>Sort By</DropdownMenuLabel>
                        <DropdownMenuSeparator />
                        <DropdownMenuGroup>
                          {sortOptions.map((option) => (
                            <DropdownMenuItem 
                              key={option.id}
                              onClick={() => setSortBy(option.id)}
                              className={sortBy === option.id ? "bg-accent" : ""}
                            >
                              {option.label}
                            </DropdownMenuItem>
                          ))}
                        </DropdownMenuGroup>
                      </DropdownMenuContent>
                    </DropdownMenu>
                    
                    <div className="flex border rounded-md">
                      <Button
                        variant={viewType === "grid" ? "default" : "outline"}
                        size="sm"
                        className="rounded-r-none"
                        onClick={() => setViewType("grid")}
                      >
                        Grid
                      </Button>
                      <Button
                        variant={viewType === "list" ? "default" : "outline"}
                        size="sm"
                        className="rounded-l-none"
                        onClick={() => setViewType("list")}
                      >
                        List
                      </Button>
                    </div>
                  </div>
                </div>
                
                {/* Active Filters */}
                {(selectedCategory !== "All Categories" || 
                  selectedLocation !== "All Locations" || 
                  priceRange[0] > 0 || 
                  priceRange[1] < 200 || 
                  selectedRating !== null || 
                  showOnlyInStock) && (
                  <div className="flex flex-wrap items-center gap-2 mb-4">
                    <span className="text-sm text-muted-foreground mr-2">Active Filters:</span>
                    
                    {selectedCategory !== "All Categories" && (
                      <Badge className="gap-1" variant="secondary">
                        Category: {selectedCategory}
                      </Badge>
                    )}
                    
                    {selectedLocation !== "All Locations" && (
                      <Badge className="gap-1" variant="secondary">
                        Location: {selectedLocation}
                      </Badge>
                    )}
                    
                    {(priceRange[0] > 0 || priceRange[1] < 200) && (
                      <Badge className="gap-1" variant="secondary">
                        Price: ₹{priceRange[0]} - ₹{priceRange[1]}
                      </Badge>
                    )}
                    
                    {selectedRating !== null && (
                      <Badge className="gap-1" variant="secondary">
                        Rating: {selectedRating}★ & above
                      </Badge>
                    )}
                    
                    {showOnlyInStock && (
                      <Badge className="gap-1" variant="secondary">
                        In Stock Only
                      </Badge>
                    )}
                  </div>
                )}
              </div>
            )}
          </div>
          
          {pincodeSubmitted ? (
            <>
              {/* Results Count */}
              <div className="mb-6">
                <p className="text-sm text-muted-foreground">
                  Showing <span className="font-medium text-foreground">{sortedProducts.length}</span> 
                  {" "}results of {products.length} products
                </p>
              </div>
              
              {/* Product Grid or List */}
              {sortedProducts.length === 0 ? (
                <div className="text-center py-12 bg-muted/40 rounded-lg">
                  <SlidersHorizontal className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                  <h3 className="text-lg font-medium mb-2">No products found</h3>
                  <p className="text-muted-foreground max-w-md mx-auto mb-6">
                    We couldn't find any products matching your current filters. Try adjusting your search or filters.
                  </p>
                  <Button onClick={handleResetFilters}>Reset Filters</Button>
                </div>
              ) : viewType === "grid" ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                  {sortedProducts.map((product) => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>
              ) : (
                <div className="flex flex-col gap-4">
                  {sortedProducts.map((product) => (
                    <div key={product.id} className="border rounded-lg overflow-hidden hover:shadow-md transition-shadow">
                      <div className="flex flex-col md:flex-row">
                        <div className="md:w-1/4 relative aspect-square md:aspect-auto">
                          <img
                            src={product.image}
                            alt={product.name}
                            className="w-full h-full object-cover"
                            onError={(e) => {
                              const target = e.target as HTMLImageElement;
                              target.src = 'https://via.placeholder.com/300x300?text=Product+Image';
                            }}
                          />
                          <Badge className="absolute top-2 left-2 bg-primary/90">{product.category}</Badge>
                        </div>
                        <div className="p-4 md:p-6 flex-1 flex flex-col">
                          <div className="flex items-start justify-between mb-2">
                            <h3 className="font-medium text-xl">{product.name}</h3>
                            <div className="flex items-center">
                              {product.rating && (
                                <div className="flex items-center mr-2">
                                  <Star className="h-4 w-4 fill-yellow-400 text-yellow-400 mr-1" />
                                  <span>{product.rating}</span>
                                </div>
                              )}
                            </div>
                          </div>
                          
                          <div className="flex flex-wrap gap-3 text-sm text-muted-foreground mb-4">
                            <div className="flex items-center">
                              <Store className="h-4 w-4 mr-1" />
                              <span>{product.seller}</span>
                            </div>
                            <div className="flex items-center">
                              <MapPin className="h-4 w-4 mr-1" />
                              <span>{product.location}</span>
                            </div>
                            {product.deliveryEstimate && (
                              <div className="flex items-center">
                                <Calendar className="h-4 w-4 mr-1" />
                                <span>Delivery in {product.deliveryEstimate}</span>
                              </div>
                            )}
                          </div>
                          
                          <div className="mt-auto flex items-end justify-between">
                            <div>
                              <div className="flex items-baseline gap-2">
                                <span className="text-2xl font-bold">₹{product.price.toLocaleString()}</span>
                                <span className="text-sm text-muted-foreground">/{product.unit}</span>
                                
                                {product.marketPrice && product.marketPrice !== product.price && (
                                  <span className={`text-sm ${product.price < product.marketPrice ? "text-green-600" : "text-red-600"}`}>
                                    {product.price < product.marketPrice ? "↓" : "↑"} 
                                    {Math.abs((product.price - product.marketPrice) / product.marketPrice * 100).toFixed(0)}% from market
                                  </span>
                                )}
                              </div>
                              <div className="text-sm text-muted-foreground">
                                {product.available} {product.unit} available
                              </div>
                            </div>
                            
                            <div className="flex gap-2">
                              <Button size="sm" variant="outline" onClick={(e) => e.preventDefault()}>
                                <Heart className="h-4 w-4 mr-2" />
                                Wishlist
                              </Button>
                              <Button size="sm" onClick={(e) => e.preventDefault()}>
                                <ShoppingCart className="h-4 w-4 mr-2" />
                                Add to Cart
                              </Button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </>
          ) : (
            <div className="text-center py-12">
              <p className="text-muted-foreground">Please enter your location to view available products</p>
            </div>
          )}
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default Products;
