
import { useEffect, useState } from "react";
import { ArrowRight, Leaf, Truck, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

// Background images for the carousel
const backgroundImages = [
  "https://images.unsplash.com/photo-1500651230702-0e2d8a49d4ad?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80", // Farm field
  "https://images.unsplash.com/photo-1625246333195-78d9c38ad449?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80", // Farmer harvesting
  "https://images.unsplash.com/photo-1535912559109-5c2837dd43ee?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80", // Vegetables
];

const Hero = () => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) => 
        prevIndex === backgroundImages.length - 1 ? 0 : prevIndex + 1
      );
    }, 6000);
    
    return () => clearInterval(interval);
  }, []);
  
  return (
    <div className="relative w-full min-h-screen overflow-hidden">
      {/* Background Image Carousel */}
      {backgroundImages.map((image, index) => (
        <div
          key={image}
          className={`absolute inset-0 bg-cover bg-center transition-opacity duration-2000 ${
            index === currentImageIndex ? "opacity-100" : "opacity-0"
          }`}
          style={{
            backgroundImage: `url(${image})`,
            transitionDuration: "1500ms",
          }}
        />
      ))}
      
      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/70" />
      
      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 flex flex-col items-center justify-center min-h-screen text-center">
        <div className="animate-fade-in max-w-3xl">
          <div className="inline-block mb-4 px-3 py-1 bg-white/10 backdrop-blur-sm rounded-full">
            <span className="text-white/90 text-sm font-medium">Connecting Farmers & Buyers Directly</span>
          </div>
          
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 drop-shadow-md">
            Revolutionizing Agricultural Commerce
          </h1>
          
          <p className="text-lg md:text-xl text-white/80 mb-8 max-w-2xl mx-auto">
            AgriLink is transforming how farmers connect with buyers, eliminating middlemen and creating a transparent marketplace for agricultural products.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to="/marketplace">
              <Button size="lg" className="group w-full">
                Start Buying
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Button>
            </Link>
            <Link to="/sell">
              <Button 
                size="lg"
                className="group w-full"
              >
                Start Selling
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Button>
            </Link>
          </div>
        </div>
        
        {/* Feature Cards - Redesigned */}
        <div className="flex flex-col md:flex-row gap-6 mt-16 w-full max-w-5xl mx-auto">
          {[
            {
              icon: <Leaf className="h-8 w-8 text-green-400" />,
              title: "Fresh Produce",
              description: "Direct from farms to your business, ensuring quality and freshness"
            },
            {
              icon: <Truck className="h-8 w-8 text-blue-400" />,
              title: "Fast Delivery",
              description: "Efficient logistics network for timely deliveries across regions"
            },
            {
              icon: <ShieldCheck className="h-8 w-8 text-amber-400" />,
              title: "Quality Assurance",
              description: "Rigorous quality checks to ensure only the best products reach you"
            },
          ].map((feature, index) => (
            <div 
              key={index}
              className={`bg-white/15 backdrop-blur-md border border-white/20 shadow-lg p-8 rounded-2xl text-white text-center transform transition-all duration-300 hover:scale-105 hover:bg-white/20 animate-fade-in flex-1`}
              style={{ animationDelay: `${index * 200}ms` }}
            >
              <div className="flex flex-col items-center justify-between h-full">
                <div className="inline-flex items-center justify-center bg-gradient-to-br from-white/20 to-white/5 rounded-full p-5 mb-5 shadow-inner">
                  {feature.icon}
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                  <p className="text-white/80">{feature.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      
      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-8 h-12 rounded-full border-2 border-white/30 flex items-start justify-center p-1">
          <div className="w-1 h-3 bg-white/70 rounded-full animate-pulse-soft" />
        </div>
      </div>
    </div>
  );
};

export default Hero;
