
import { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import Navbar from "@/components/ui/navbar";
import Footer from "@/components/ui/footer";
import { ProductCard, ProductProps } from "@/components/marketplace/product-card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { MapPin, Search } from "lucide-react";
import { Badge } from "@/components/ui/badge";

// Mock user data to determine if logged in
const userData = {
  isLoggedIn: true,
  savedLocation: {
    city: "New Delhi",
    pincode: "110001"
  }
};

// Mock data for crop products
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
    seller: "AgriCoop Farmers"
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
    seller: "RiceGrow Farms"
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
    seller: "Golden Harvest"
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
    seller: "Sweet Fields"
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
    seller: "FiberTech Farms"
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
    seller: "Pulse Growers Co-op"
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
    seller: "Desert Farms"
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
    seller: "Traditional Crops Ltd"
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
    seller: "Nut Farmers Collective"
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
    seller: "Green Protein Farms"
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
    seller: "Fresh Produce Co."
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
    seller: "Vegetable Growers"
  }
];

// Mock data for machinery products with appropriate machinery images
const machineryProducts: ProductProps[] = [
  {
    id: "tractor-1",
    name: "45HP Tractor",
    price: 550000,
    unit: "unit",
    image: "https://images.unsplash.com/photo-1602618135005-165bc6b7e847?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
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
    image: "https://images.unsplash.com/photo-1580674285054-bed31e145f59?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    category: "Rotavator",
    location: "Haryana",
    available: 8,
    seller: "Farming Tools Co."
  },
  {
    id: "seeddrill-1",
    name: "Multi-Crop Seed Drill",
    price: 65000,
    unit: "unit",
    image: "https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    category: "Seed Drill",
    location: "Uttar Pradesh",
    available: 12,
    seller: "Modern Farm Equipment"
  },
  {
    id: "powertiller-1",
    name: "15HP Power Tiller",
    price: 75000,
    unit: "unit",
    image: "https://images.unsplash.com/photo-1592805144716-111909b8be39?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    category: "Power Tiller",
    location: "Karnataka",
    available: 7,
    seller: "Tiller Specialists"
  },
  {
    id: "harvester-1",
    name: "Combine Harvester",
    price: 1200000,
    unit: "unit",
    image: "https://images.unsplash.com/photo-1589321599763-a197310bfbd4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    category: "Harvester",
    location: "Punjab",
    available: 3,
    seller: "Harvest Solutions"
  },
  {
    id: "sprayer-1",
    name: "Boom Sprayer",
    price: 45000,
    unit: "unit",
    image: "https://images.unsplash.com/photo-1520052203542-d3095f1b6cf0?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    category: "Sprayer",
    location: "Gujarat",
    available: 15,
    seller: "Crop Protection Tech"
  },
  {
    id: "thresher-1",
    name: "Multi-Crop Thresher",
    price: 55000,
    unit: "unit",
    image: "https://images.unsplash.com/photo-1605000797499-95a51c5269ae?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    category: "Thresher",
    location: "Madhya Pradesh",
    available: 9,
    seller: "Threshing Solutions"
  },
  {
    id: "irrigation-1",
    name: "Drip Irrigation System",
    price: 35000,
    unit: "set",
    image: "https://images.unsplash.com/photo-1622383563227-04401ab4e5ea?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    category: "Irrigation",
    location: "Maharashtra",
    available: 20,
    seller: "Water Management Systems"
  }
];

const Products = () => {
  const location = useLocation();
  const [pincode, setPincode] = useState<string>(userData.isLoggedIn ? userData.savedLocation.pincode : "");
  const [city, setCity] = useState<string>(userData.isLoggedIn ? userData.savedLocation.city : "");
  const [searchQuery, setSearchQuery] = useState("");
  const [pincodeSubmitted, setPincodeSubmitted] = useState(userData.isLoggedIn);
  
  // Determine which products to show based on the current URL
  const isCrops = location.pathname.includes("crops");
  const isMachinery = location.pathname.includes("machinery");
  
  let categoryTitle = "Products";
  let categoryDescription = "Browse all products";
  let products = cropProducts;
  
  if (isCrops) {
    categoryTitle = "Crops";
    categoryDescription = "Fresh produce directly from farmers";
    products = cropProducts;
  } else if (isMachinery) {
    categoryTitle = "Machinery";
    categoryDescription = "Agricultural equipment and tools";
    products = machineryProducts;
  }
  
  // Filter products based on search query
  const filteredProducts = products.filter((product) => 
    product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    product.category.toLowerCase().includes(searchQuery.toLowerCase())
  );
  
  const handlePincodeSubmit = () => {
    if (pincode.length < 6 || !city) {
      return;
    }
    setPincodeSubmitted(true);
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
            
            {/* Filters */}
            {pincodeSubmitted && (
              <div className="flex flex-wrap justify-center gap-2 mb-8">
                <Badge className="cursor-pointer">All</Badge>
                {Array.from(new Set(products.map(product => product.category))).map((category, index) => (
                  <Badge 
                    key={index} 
                    variant="outline" 
                    className="cursor-pointer"
                  >
                    {category}
                  </Badge>
                ))}
              </div>
            )}
          </div>
          
          {pincodeSubmitted ? (
            /* Product Grid */
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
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
