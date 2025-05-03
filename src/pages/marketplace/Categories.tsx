
import { Link } from "react-router-dom";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Navbar from "@/components/ui/navbar";
import Footer from "@/components/ui/footer";
import BackButton from "@/components/ui/back-button";
import { Wheat, BookOpen, Tractor } from "lucide-react";
import { useState } from "react";

interface CategoryProps {
  title: string;
  description: string;
  image: string;
  link: string;
  count?: number;
  icon: React.ReactNode;
  features: string[];
}

const categories: CategoryProps[] = [
  {
    title: "Crops",
    description: "Fresh produce directly from farmers",
    image: "https://images.unsplash.com/photo-1501854140801-50d01698950b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    link: "/marketplace/crops",
    count: 156,
    icon: <Wheat className="h-6 w-6" />,
    features: [
      "100+ varieties of crops",
      "Location-based pricing",
      "Direct from farmers",
      "Quality assured produce",
    ],
  },
  {
    title: "Machinery",
    description: "Quality farming equipment and tools",
    image: "https://images.unsplash.com/photo-1605002947852-13e89bf9a5c3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    link: "/marketplace/machinery",
    count: 46,
    icon: <Tractor className="h-6 w-6" />,
    features: [
      "New and used tractors",
      "Harvesters and tillers",
      "Sale and rent options",
      "Technical support",
    ],
  },
  {
    title: "Courses",
    description: "Learn modern farming techniques",
    image: "https://images.unsplash.com/photo-1606761568499-6d2451b23c66?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    link: "/marketplace/courses",
    count: 24,
    icon: <BookOpen className="h-6 w-6" />,
    features: [
      "Expert-led courses",
      "Practical training",
      "Certification provided",
      "Online & offline modes",
    ],
  },
];

const Categories = () => {
  const [imageErrors, setImageErrors] = useState<{[key: string]: boolean}>({});

  const handleImageError = (title: string) => {
    setImageErrors(prev => ({...prev, [title]: true}));
    console.log(`Category image failed to load for: ${title}`);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-1">
        <div className="container mx-auto px-4 py-6">
          <div className="mb-4">
            <BackButton />
          </div>
          
          <div className="max-w-2xl mx-auto mb-10 text-center">
            <h1 className="text-4xl font-bold tracking-tight mb-4">
              Browse Categories
            </h1>
            <p className="text-lg text-muted-foreground">
              Explore our wide range of agricultural products and services
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {categories.map((category) => (
              <Link
                key={category.title}
                to={category.link}
                className="group h-full"
              >
                <Card className="overflow-hidden h-full hover:shadow-lg transition-shadow duration-300">
                  <div className="relative aspect-[4/3] overflow-hidden bg-muted">
                    <img
                      src={imageErrors[category.title] 
                        ? `https://via.placeholder.com/400x300?text=${encodeURIComponent(category.title)}` 
                        : category.image}
                      alt={category.title}
                      className="object-cover w-full h-full transition-transform duration-300 group-hover:scale-105"
                      onError={() => handleImageError(category.title)}
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                      <div className="bg-white/90 backdrop-blur-sm p-3 rounded-full text-primary">
                        {category.icon}
                      </div>
                    </div>
                    {category.count && (
                      <Badge className="absolute top-3 right-3 bg-background/90 backdrop-blur-sm hover:bg-background/95">
                        {category.count} items
                      </Badge>
                    )}
                  </div>
                  <CardContent className="p-6">
                    <h3 className="text-xl font-semibold mb-2">{category.title}</h3>
                    <p className="text-muted-foreground mb-4">{category.description}</p>
                    <ul className="space-y-2">
                      {category.features.map((feature, index) => (
                        <li key={index} className="text-sm text-muted-foreground flex items-center">
                          <span className="mr-2 h-1 w-1 rounded-full bg-primary" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default Categories;
