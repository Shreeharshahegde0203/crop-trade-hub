
import { Link } from "react-router-dom";
import { Card, CardContent } from "@/components/ui/card";
import Navbar from "@/components/ui/navbar";
import Footer from "@/components/ui/footer";

interface CropProps {
  title: string;
  image: string;
  link: string;
}

const crops: CropProps[] = [
  {
    title: "Wheat",
    image: "https://images.unsplash.com/photo-1567011345516-38d7d8a8b99a",
    link: "/sell/crop/wheat",
  },
  {
    title: "Rice",
    image: "https://images.unsplash.com/photo-1536304993881-ff6e9eefa2a6",
    link: "/sell/crop/rice",
  },
  {
    title: "Maize",
    image: "https://images.unsplash.com/photo-1551754655-cd27e38d2076",
    link: "/sell/crop/maize",
  },
  {
    title: "Sugarcane",
    image: "https://images.unsplash.com/photo-1598194152354-f1b34096d693",
    link: "/sell/crop/sugarcane",
  },
  {
    title: "Cotton",
    image: "https://images.unsplash.com/photo-1504823601969-910f9e335d3e",
    link: "/sell/crop/cotton",
  },
  {
    title: "Pulses",
    image: "https://images.unsplash.com/photo-1515543904379-3d757abe5d6f",
    link: "/sell/crop/pulses",
  },
];

const SellIndex = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-1">
        <div className="container mx-auto px-4 py-16">
          <div className="max-w-2xl mx-auto mb-10 text-center">
            <h1 className="text-4xl font-bold tracking-tight mb-4">
              Sell Your Crops
            </h1>
            <p className="text-lg text-muted-foreground">
              Select the crop you want to sell and get the best market prices
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {crops.map((crop) => (
              <Link
                key={crop.title}
                to={crop.link}
                className="group h-full"
              >
                <Card className="overflow-hidden h-full hover:shadow-lg transition-shadow duration-300">
                  <div className="relative aspect-[4/3] overflow-hidden bg-muted">
                    <img
                      src={crop.image}
                      alt={crop.title}
                      className="object-cover w-full h-full transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                  <CardContent className="p-6">
                    <h3 className="text-xl font-semibold text-center">{crop.title}</h3>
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

export default SellIndex;
