
import { useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "@/components/ui/navbar";
import Footer from "@/components/ui/footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { ShoppingCart, MapPin, Filter, Search, Tractor, Settings, AlertCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import BackButton from "@/components/ui/back-button";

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
    rentUnit: "day"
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
    rentUnit: null
  },
  {
    id: "sprayer-1",
    name: "Professional Crop Sprayer",
    price: 45000,
    type: "Sprayer",
    image: "https://images.unsplash.com/photo-1627920769629-cad06c4844e2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    capacity: "100L",
    condition: "New",
    seller: "Modern Farm Tools",
    location: "Karnataka",
    availableFor: "Sale and Rent",
    rentPrice: 500,
    rentUnit: "day"
  },
  {
    id: "plough-1",
    name: "Heavy Duty Plough",
    price: 35000,
    type: "Plough",
    image: "https://images.unsplash.com/photo-1561454260-d15b1892e05a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    condition: "New",
    seller: "Soil Tools Ltd",
    location: "Gujarat",
    availableFor: "Sale and Rent",
    rentPrice: 400,
    rentUnit: "day"
  },
  {
    id: "seeder-1",
    name: "Precision Seed Drill",
    price: 75000,
    type: "Seeder",
    image: "https://images.unsplash.com/photo-1560623410-03ea5c4961c9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    condition: "Used",
    seller: "Agri Implements",
    location: "Madhya Pradesh",
    availableFor: "Sale",
    rentPrice: null,
    rentUnit: null
  },
  {
    id: "tiller-1",
    name: "Power Tiller with Accessories",
    price: 65000,
    type: "Tiller",
    image: "https://images.unsplash.com/photo-1599909366506-7c22afd01427?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    horsepower: 15,
    condition: "New",
    seller: "Small Farm Equipment",
    location: "Tamil Nadu",
    availableFor: "Sale and Rent",
    rentPrice: 700,
    rentUnit: "day"
  }
];

const Machinery = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedType, setSelectedType] = useState("All");
  const { toast } = useToast();
  
  // Filter machinery based on search and type
  const filteredMachinery = machineryItems.filter(item => {
    const matchesSearch = searchQuery === "" || 
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.type.toLowerCase().includes(searchQuery.toLowerCase());
      
    const matchesType = selectedType === "All" || item.type === selectedType;
    
    return matchesSearch && matchesType;
  });
  
  // Get unique machinery types for filter
  const types = ["All", ...Array.from(new Set(machineryItems.map(item => item.type)))];
  
  const handleAddToCart = (id: string) => {
    toast({
      title: "Added to cart",
      description: "Machinery added to your cart",
    });
  };
  
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-1 py-12">
        <div className="container mx-auto px-4">
          <div className="mb-6">
            <BackButton />
          </div>
          
          <div className="max-w-2xl mx-auto mb-10 text-center">
            <h1 className="text-4xl font-bold tracking-tight mb-4">
              Agricultural Machinery
            </h1>
            <p className="text-lg text-muted-foreground mb-8">
              Browse quality farming equipment for sale and rent
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 max-w-xl mx-auto">
              <div className="relative flex-grow">
                <Input 
                  placeholder="Search machinery..." 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pr-10"
                />
                <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              </div>
              
              <div className="flex gap-2 overflow-x-auto pb-2 sm:pb-0">
                {types.map(type => (
                  <Button 
                    key={type}
                    variant={selectedType === type ? "default" : "outline"}
                    size="sm"
                    onClick={() => setSelectedType(type)}
                    className="whitespace-nowrap"
                  >
                    {type}
                  </Button>
                ))}
              </div>
            </div>
          </div>
          
          {filteredMachinery.length === 0 ? (
            <div className="text-center py-12 bg-muted/40 rounded-lg">
              <AlertCircle className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
              <h3 className="text-lg font-medium mb-2">No machinery found</h3>
              <p className="text-muted-foreground max-w-md mx-auto mb-6">
                We couldn't find any machinery matching your search. Try different search terms.
              </p>
              <Button onClick={() => { setSearchQuery(""); setSelectedType("All"); }}>
                Reset Filters
              </Button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
              {filteredMachinery.map(item => (
                <Link key={item.id} to={`/machinery/${item.id}`}>
                  <Card className="h-full overflow-hidden hover:shadow-md transition-shadow group">
                    <div className="relative aspect-video overflow-hidden bg-muted">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                        onError={(e) => {
                          const target = e.target as HTMLImageElement;
                          target.src = 'https://via.placeholder.com/400x225?text=Machinery+Image';
                        }}
                      />
                      <Badge className="absolute top-3 left-3 bg-primary/90">{item.type}</Badge>
                      
                      {item.availableFor === "Sale and Rent" && (
                        <Badge className="absolute top-3 right-3 bg-green-600/90">
                          Sale & Rent
                        </Badge>
                      )}
                    </div>
                    
                    <CardContent className="p-5">
                      <h3 className="font-semibold text-xl mb-2 line-clamp-1">{item.name}</h3>
                      
                      <div className="flex items-center gap-1 text-sm text-muted-foreground mb-2">
                        <MapPin className="h-4 w-4" />
                        <span>{item.location}</span>
                        <span className="mx-1">•</span>
                        <span>{item.condition}</span>
                        {item.horsepower && (
                          <>
                            <span className="mx-1">•</span>
                            <span>{item.horsepower} HP</span>
                          </>
                        )}
                      </div>
                      
                      <div className="flex items-center justify-between mt-4 pt-3 border-t">
                        <div>
                          <div className="font-bold text-lg">₹{item.price.toLocaleString()}</div>
                          {item.rentPrice && (
                            <div className="text-sm text-muted-foreground">
                              Rent: ₹{item.rentPrice}/per {item.rentUnit}
                            </div>
                          )}
                        </div>
                        
                        <Button 
                          size="sm" 
                          className="rounded-full"
                          onClick={(e) => {
                            e.preventDefault();
                            e.stopPropagation();
                            handleAddToCart(item.id);
                          }}
                        >
                          <ShoppingCart className="h-4 w-4 mr-2" />
                          Add
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          )}
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default Machinery;
