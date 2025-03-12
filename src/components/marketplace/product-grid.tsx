import { useState } from "react";
import { Filter, SlidersHorizontal, Search, X, Check } from "lucide-react";
import { ProductCard, type ProductProps } from "./product-card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetClose,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";

// Sample product data
const sampleProducts: ProductProps[] = [
  {
    id: "1",
    name: "Premium Basmati Rice",
    price: 3500,
    unit: "quintal",
    image: "https://images.unsplash.com/photo-1586201375761-83865001e31c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80",
    category: "Food Crops",
    location: "Punjab",
    available: 250,
    seller: "Singh Farms",
  },
  {
    id: "2",
    name: "Organic Wheat",
    price: 2800,
    unit: "quintal",
    image: "https://images.unsplash.com/photo-1574323347407-f5e1c5a1ec21?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1074&q=80",
    category: "Food Crops",
    location: "Haryana",
    available: 500,
    seller: "Organic Agro Farms",
  },
  {
    id: "3",
    name: "Yellow Maize",
    price: 2200,
    unit: "quintal",
    image: "https://images.unsplash.com/photo-1551754655-cd27e38d2076?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80",
    category: "Food Crops",
    location: "Karnataka",
    available: 350,
    seller: "Krishna Farms",
  },
  {
    id: "4",
    name: "Alphonso Mangoes",
    price: 8000,
    unit: "quintal",
    image: "https://images.unsplash.com/photo-1553279768-865429fa0078?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1074&q=80",
    category: "Fruits",
    location: "Maharashtra",
    available: 100,
    seller: "Ratnagiri Farms",
  },
  {
    id: "5",
    name: "Premium Cotton",
    price: 6500,
    unit: "quintal",
    image: "https://images.unsplash.com/photo-1581584771902-679d7a3651e3?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80",
    category: "Cash Crops",
    location: "Gujarat",
    available: 200,
    seller: "Patel Farms",
  },
  {
    id: "6",
    name: "Arabica Coffee Beans",
    price: 12000,
    unit: "quintal",
    image: "https://images.unsplash.com/photo-1611854779393-1b2da9d400fe?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80",
    category: "Cash Crops",
    location: "Karnataka",
    available: 50,
    seller: "Coorg Coffee Estate",
  },
  {
    id: "7",
    name: "Fresh Tomatoes",
    price: 2000,
    unit: "quintal",
    image: "https://images.unsplash.com/photo-1592924357228-91a4daadcfea?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80",
    category: "Vegetables",
    location: "Maharashtra",
    available: 150,
    seller: "Fresh Farms",
  },
  {
    id: "8",
    name: "Cardamom",
    price: 120000,
    unit: "quintal",
    image: "https://images.unsplash.com/photo-1638164299686-2c7e4e547996?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80",
    category: "Spices",
    location: "Kerala",
    available: 25,
    seller: "Spice Garden Estate",
  },
];

// Filter and sort options
const categories = [
  "All",
  "Food Crops",
  "Cash Crops",
  "Vegetables",
  "Fruits",
  "Spices",
];

const locations = [
  "All",
  "Karnataka",
  "Maharashtra",
  "Kerala",
  "Gujarat",
  "Punjab",
  "Haryana",
];

const sortOptions = [
  { value: "featured", label: "Featured" },
  { value: "price-low-high", label: "Price: Low to High" },
  { value: "price-high-low", label: "Price: High to Low" },
  { value: "newest", label: "Newest" },
];

export const ProductGrid = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [selectedLocations, setSelectedLocations] = useState<string[]>([]);
  const [sortBy, setSortBy] = useState("featured");
  const [activeFilters, setActiveFilters] = useState<string[]>([]);
  
  // Filter and sort products
  const filteredProducts = sampleProducts.filter((product) => {
    // Search term filter
    const matchesSearch =
      searchTerm === "" ||
      product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.location.toLowerCase().includes(searchTerm.toLowerCase());
    
    // Category filter
    const matchesCategory =
      selectedCategories.length === 0 ||
      selectedCategories.includes(product.category);
    
    // Location filter
    const matchesLocation =
      selectedLocations.length === 0 ||
      selectedLocations.includes(product.location);
    
    return matchesSearch && matchesCategory && matchesLocation;
  });
  
  // Sort products
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    switch (sortBy) {
      case "price-low-high":
        return a.price - b.price;
      case "price-high-low":
        return b.price - a.price;
      case "newest":
        return parseInt(b.id) - parseInt(a.id);
      default:
        return 0;
    }
  });
  
  // Update category filter
  const handleCategoryChange = (category: string, checked: boolean) => {
    setSelectedCategories((prev) => {
      if (checked) {
        return [...prev, category];
      } else {
        return prev.filter((cat) => cat !== category);
      }
    });
    
    updateActiveFilters(category, checked);
  };
  
  // Update location filter
  const handleLocationChange = (location: string, checked: boolean) => {
    setSelectedLocations((prev) => {
      if (checked) {
        return [...prev, location];
      } else {
        return prev.filter((loc) => loc !== location);
      }
    });
    
    updateActiveFilters(location, checked);
  };
  
  // Update active filters list
  const updateActiveFilters = (filter: string, add: boolean) => {
    setActiveFilters((prev) => {
      if (add) {
        return [...prev, filter];
      } else {
        return prev.filter((item) => item !== filter);
      }
    });
  };
  
  // Clear all filters
  const clearAllFilters = () => {
    setSearchTerm("");
    setSelectedCategories([]);
    setSelectedLocations([]);
    setSortBy("featured");
    setActiveFilters([]);
  };
  
  // Remove a single filter
  const removeFilter = (filter: string) => {
    setSelectedCategories((prev) =>
      prev.filter((category) => category !== filter)
    );
    setSelectedLocations((prev) =>
      prev.filter((location) => location !== filter)
    );
    setActiveFilters((prev) => prev.filter((item) => item !== filter));
  };
  
  return (
    <div className="w-full">
      {/* Mobile Filters */}
      <div className="lg:hidden flex items-center space-x-2 mb-4">
        <div className="relative flex-grow">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search products..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-9 pr-4"
          />
          {searchTerm && (
            <Button
              variant="ghost"
              size="icon"
              className="absolute right-0 top-0 h-9 w-9"
              onClick={() => setSearchTerm("")}
            >
              <X className="h-4 w-4" />
            </Button>
          )}
        </div>
        
        <Sheet>
          <SheetTrigger asChild>
            <Button variant="outline" size="icon">
              <Filter className="h-4 w-4" />
            </Button>
          </SheetTrigger>
          <SheetContent side="right">
            <SheetHeader>
              <SheetTitle>Filters</SheetTitle>
            </SheetHeader>
            <div className="py-4">
              <Accordion type="single" collapsible className="w-full">
                <AccordionItem value="category">
                  <AccordionTrigger>Category</AccordionTrigger>
                  <AccordionContent>
                    <div className="space-y-2">
                      {categories.filter((cat) => cat !== "All").map((category) => (
                        <div key={category} className="flex items-center space-x-2">
                          <Checkbox
                            id={`category-${category}`}
                            checked={selectedCategories.includes(category)}
                            onCheckedChange={(checked) =>
                              handleCategoryChange(category, checked === true)
                            }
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
                      {locations.filter((loc) => loc !== "All").map((location) => (
                        <div key={location} className="flex items-center space-x-2">
                          <Checkbox
                            id={`location-${location}`}
                            checked={selectedLocations.includes(location)}
                            onCheckedChange={(checked) =>
                              handleLocationChange(location, checked === true)
                            }
                          />
                          <Label htmlFor={`location-${location}`}>{location}</Label>
                        </div>
                      ))}
                    </div>
                  </AccordionContent>
                </AccordionItem>
                
                <AccordionItem value="sort">
                  <AccordionTrigger>Sort By</AccordionTrigger>
                  <AccordionContent>
                    <div className="space-y-2">
                      {sortOptions.map((option) => (
                        <div
                          key={option.value}
                          className="flex items-center space-x-2"
                        >
                          <input
                            type="radio"
                            id={`sort-${option.value}`}
                            name="sort"
                            value={option.value}
                            checked={sortBy === option.value}
                            onChange={() => setSortBy(option.value)}
                            className="text-primary focus:ring-primary"
                          />
                          <Label htmlFor={`sort-${option.value}`}>{option.label}</Label>
                        </div>
                      ))}
                    </div>
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </div>
            
            <div className="mt-4 flex justify-between">
              <Button variant="outline" onClick={clearAllFilters}>
                Clear All
              </Button>
              <SheetClose asChild>
                <Button>Apply Filters</Button>
              </SheetClose>
            </div>
          </SheetContent>
        </Sheet>
      </div>
      
      {/* Desktop Filter Bar */}
      <div className="hidden lg:flex items-center justify-between mb-6">
        <div className="flex items-center space-x-4">
          <div className="relative w-80">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search products..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-9 pr-4"
            />
            {searchTerm && (
              <Button
                variant="ghost"
                size="icon"
                className="absolute right-0 top-0 h-9 w-9"
                onClick={() => setSearchTerm("")}
              >
                <X className="h-4 w-4" />
              </Button>
            )}
          </div>
          
          {/* Filter by Category */}
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="outline" className="flex items-center gap-2">
                <Filter className="h-4 w-4" />
                <span>Category</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="left">
              <SheetHeader>
                <SheetTitle>Categories</SheetTitle>
              </SheetHeader>
              <div className="py-4 space-y-2">
                {categories.filter((cat) => cat !== "All").map((category) => (
                  <div key={category} className="flex items-center space-x-2">
                    <Checkbox
                      id={`desktop-category-${category}`}
                      checked={selectedCategories.includes(category)}
                      onCheckedChange={(checked) =>
                        handleCategoryChange(category, checked === true)
                      }
                    />
                    <Label htmlFor={`desktop-category-${category}`}>{category}</Label>
                  </div>
                ))}
              </div>
              
              <SheetClose asChild>
                <Button className="w-full mt-4">Apply</Button>
              </SheetClose>
            </SheetContent>
          </Sheet>
          
          {/* Filter by Location */}
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="outline" className="flex items-center gap-2">
                <Filter className="h-4 w-4" />
                <span>Location</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="left">
              <SheetHeader>
                <SheetTitle>Locations</SheetTitle>
              </SheetHeader>
              <div className="py-4 space-y-2">
                {locations.filter((loc) => loc !== "All").map((location) => (
                  <div key={location} className="flex items-center space-x-2">
                    <Checkbox
                      id={`desktop-location-${location}`}
                      checked={selectedLocations.includes(location)}
                      onCheckedChange={(checked) =>
                        handleLocationChange(location, checked === true)
                      }
                    />
                    <Label htmlFor={`desktop-location-${location}`}>{location}</Label>
                  </div>
                ))}
              </div>
              
              <SheetClose asChild>
                <Button className="w-full mt-4">Apply</Button>
              </SheetClose>
            </SheetContent>
          </Sheet>
          
          {/* Show active filters */}
          {activeFilters.length > 0 && (
            <div className="flex items-center space-x-2 ml-2">
              {activeFilters.map((filter) => (
                <Badge
                  key={filter}
                  variant="secondary"
                  className="flex items-center gap-1 px-2 py-1"
                >
                  {filter}
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-4 w-4 ml-1 hover:bg-transparent p-0"
                    onClick={() => removeFilter(filter)}
                  >
                    <X className="h-3 w-3" />
                  </Button>
                </Badge>
              ))}
              
              <Button
                variant="ghost"
                size="sm"
                className="h-7 text-xs"
                onClick={clearAllFilters}
              >
                Clear all
              </Button>
            </div>
          )}
        </div>
        
        <div className="flex items-center space-x-2">
          <span className="text-sm text-muted-foreground">Sort by:</span>
          <Select value={sortBy} onValueChange={(value) => setSortBy(value)}>
            <SelectTrigger className="w-[180px]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {sortOptions.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>
      
      {/* Results count */}
      <div className="flex justify-between items-center mb-6">
        <p className="text-sm text-muted-foreground">
          Showing <span className="font-medium text-foreground">{sortedProducts.length}</span> products
        </p>
      </div>
      
      {/* Product Grid */}
      {sortedProducts.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-12 text-center">
          <div className="bg-secondary rounded-full p-4 mb-4">
            <SlidersHorizontal className="h-6 w-6 text-muted-foreground" />
          </div>
          <h3 className="text-lg font-medium mb-2">No products found</h3>
          <p className="text-muted-foreground max-w-md mb-6">
            We couldn't find any products matching your current filters. Try adjusting your search or filters.
          </p>
          <Button onClick={clearAllFilters}>Clear Filters</Button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {sortedProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
};
