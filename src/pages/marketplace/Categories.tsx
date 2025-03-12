
import { Link } from "react-router-dom";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface CategoryProps {
  title: string;
  description: string;
  image: string;
  link: string;
  count?: number;
}

const categories: CategoryProps[] = [
  {
    title: "Crops",
    description: "Fresh produce directly from farmers",
    image: "https://images.unsplash.com/photo-1501854140801-50d01698950b",
    link: "/marketplace/crops",
    count: 156,
  },
  {
    title: "Machinery",
    description: "Agricultural equipment and tools",
    image: "https://images.unsplash.com/photo-1487887235947-a955ef187fcc",
    link: "/marketplace/machinery",
    count: 89,
  },
  {
    title: "Courses",
    description: "Learn modern farming techniques",
    image: "https://images.unsplash.com/photo-1473177104440-ffee2f376098",
    link: "/marketplace/courses",
    count: 24,
  },
];

const Categories = () => {
  return (
    <div className="container mx-auto px-4 py-10">
      <div className="max-w-2xl mx-auto mb-10 text-center">
        <h1 className="text-4xl font-bold tracking-tight mb-4">
          Browse Categories
        </h1>
        <p className="text-lg text-muted-foreground">
          Explore our wide range of agricultural products and services
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
        {categories.map((category) => (
          <Link
            key={category.title}
            to={category.link}
            className="group h-full"
          >
            <Card className="overflow-hidden h-full hover:shadow-lg transition-shadow duration-300">
              <div className="relative aspect-[4/3] overflow-hidden bg-muted">
                <img
                  src={category.image}
                  alt={category.title}
                  className="object-cover w-full h-full transition-transform duration-300 group-hover:scale-105"
                />
                {category.count && (
                  <Badge className="absolute top-3 right-3 bg-background/90 backdrop-blur-sm hover:bg-background/95">
                    {category.count} items
                  </Badge>
                )}
              </div>
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold mb-2">{category.title}</h3>
                <p className="text-muted-foreground">{category.description}</p>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Categories;
