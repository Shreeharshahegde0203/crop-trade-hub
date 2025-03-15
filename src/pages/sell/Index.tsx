
import { Link } from "react-router-dom";
import { Card, CardContent } from "@/components/ui/card";
import Navbar from "@/components/ui/navbar";
import Footer from "@/components/ui/footer";
import { cropNames, getCropImageUrl } from "@/utils/cropUtils";
import { Button } from "@/components/ui/button";
import { PlusCircle, Clipboard, ListFilter } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

interface CropProps {
  id: string;
  title: string;
  image: string;
  link: string;
}

const SellIndex = () => {
  // Generate crops from the cropNames utility
  const crops: CropProps[] = Object.keys(cropNames).map(cropId => ({
    id: cropId,
    title: cropNames[cropId],
    image: getCropImageUrl(cropId),
    link: `/sell/crop/${cropId}`,
  }));

  // Mock data for "My Listed Crops" section
  const listedCrops = [
    {
      id: "listing-1",
      name: "Organic Wheat",
      price: 35,
      location: "Punjab",
      quantity: "2000 kg",
      status: "active",
      createdAt: "2023-05-10",
      inquiries: 5
    },
    {
      id: "listing-2",
      name: "Premium Basmati Rice",
      price: 48,
      location: "Haryana",
      quantity: "1500 kg",
      status: "active",
      createdAt: "2023-05-08",
      inquiries: 3
    },
    {
      id: "listing-3",
      name: "Yellow Corn",
      price: 24,
      location: "Karnataka",
      quantity: "3000 kg",
      status: "processing",
      createdAt: "2023-05-05",
      inquiries: 0
    }
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-1">
        <div className="container mx-auto px-4 py-10">
          <div className="max-w-6xl mx-auto">
            <div className="flex flex-col md:flex-row md:items-center justify-between mb-8">
              <div>
                <h1 className="text-3xl font-bold tracking-tight mb-2 text-black">
                  Seller Dashboard
                </h1>
                <p className="text-muted-foreground">
                  List your crops for sale and manage your listings
                </p>
              </div>
              
              <div className="mt-4 md:mt-0 flex flex-wrap gap-3">
                <Button className="gap-1">
                  <PlusCircle className="h-4 w-4" />
                  <span>Add New Crop</span>
                </Button>
                <Button variant="outline" className="gap-1">
                  <Clipboard className="h-4 w-4" />
                  <span>Order Status</span>
                </Button>
              </div>
            </div>
            
            <Tabs defaultValue="sell" className="mb-8">
              <TabsList className="mb-4">
                <TabsTrigger value="sell">Sell New Crop</TabsTrigger>
                <TabsTrigger value="listings">My Listings</TabsTrigger>
              </TabsList>
              
              <TabsContent value="sell" className="pt-4">
                <div className="mb-8">
                  <div className="flex justify-between items-center mb-6">
                    <h2 className="text-2xl font-semibold">Select a Crop to Sell</h2>
                    <div className="relative w-full max-w-xs">
                      <input
                        type="text"
                        placeholder="Search crops..."
                        className="w-full pl-10 pr-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                      />
                      <ListFilter className="absolute left-3 top-2.5 h-5 w-5 text-muted-foreground" />
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                    {crops.map((crop) => (
                      <Link
                        key={crop.id}
                        to={crop.link}
                        className="group h-full"
                      >
                        <Card className="overflow-hidden h-full hover:shadow-lg transition-shadow duration-300">
                          <div className="relative aspect-[4/3] overflow-hidden bg-muted">
                            <img
                              src={crop.image}
                              alt={crop.title}
                              className="object-cover w-full h-full transition-transform duration-300 group-hover:scale-105"
                              onError={(e) => {
                                const target = e.target as HTMLImageElement;
                                target.src = 'https://via.placeholder.com/300x225?text=Crop+Image';
                              }}
                            />
                            <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                              <Button className="bg-primary/90 hover:bg-primary">
                                <PlusCircle className="h-5 w-5 mr-2" />
                                Sell {crop.title}
                              </Button>
                            </div>
                          </div>
                          <CardContent className="p-4">
                            <h3 className="text-lg font-semibold text-center">{crop.title}</h3>
                          </CardContent>
                        </Card>
                      </Link>
                    ))}
                  </div>
                </div>
              </TabsContent>
              
              <TabsContent value="listings" className="pt-4">
                <div className="bg-muted/30 rounded-lg p-6 mb-8">
                  <h2 className="text-2xl font-semibold mb-6">My Listings</h2>
                  
                  {listedCrops.length > 0 ? (
                    <div className="overflow-auto">
                      <table className="w-full border-collapse">
                        <thead>
                          <tr className="border-b">
                            <th className="text-left py-3 px-4">Crop</th>
                            <th className="text-left py-3 px-4">Price/Unit</th>
                            <th className="text-left py-3 px-4">Location</th>
                            <th className="text-left py-3 px-4">Quantity</th>
                            <th className="text-left py-3 px-4">Status</th>
                            <th className="text-left py-3 px-4">Inquiries</th>
                            <th className="text-left py-3 px-4">Actions</th>
                          </tr>
                        </thead>
                        <tbody>
                          {listedCrops.map((crop) => (
                            <tr key={crop.id} className="border-b hover:bg-muted/50">
                              <td className="py-3 px-4 font-medium">{crop.name}</td>
                              <td className="py-3 px-4">₹{crop.price}/kg</td>
                              <td className="py-3 px-4">{crop.location}</td>
                              <td className="py-3 px-4">{crop.quantity}</td>
                              <td className="py-3 px-4">
                                <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                                  crop.status === 'active' ? 'bg-green-100 text-green-800' : 
                                  crop.status === 'processing' ? 'bg-blue-100 text-blue-800' : 
                                  'bg-gray-100 text-gray-800'
                                }`}>
                                  {crop.status === 'active' ? 'Active' : 
                                   crop.status === 'processing' ? 'Processing' : 'Sold'}
                                </span>
                              </td>
                              <td className="py-3 px-4">{crop.inquiries}</td>
                              <td className="py-3 px-4">
                                <div className="flex gap-2">
                                  <Button size="sm" variant="outline">Edit</Button>
                                  <Button size="sm" variant="outline" className="text-red-500 border-red-500 hover:bg-red-50">Remove</Button>
                                </div>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  ) : (
                    <div className="text-center py-8">
                      <p className="text-muted-foreground mb-4">You haven't listed any crops for sale yet.</p>
                      <Button>
                        <PlusCircle className="h-4 w-4 mr-2" />
                        Add Your First Listing
                      </Button>
                    </div>
                  )}
                </div>
                
                <div className="bg-muted/30 rounded-lg p-6">
                  <h2 className="text-2xl font-semibold mb-6">Recent Orders</h2>
                  
                  <div className="text-center py-8">
                    <p className="text-muted-foreground mb-4">No orders have been placed for your listings yet.</p>
                    <Button variant="outline">View Demo Orders</Button>
                  </div>
                </div>
              </TabsContent>
            </Tabs>
            
            <div className="bg-muted/30 rounded-lg p-6 mb-8">
              <h2 className="text-xl font-semibold mb-4">Seller Tips</h2>
              <ul className="space-y-3 text-muted-foreground">
                <li className="flex items-start">
                  <span className="text-primary mr-2">•</span>
                  <span>Upload high-quality images of your crops to increase buyer interest</span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary mr-2">•</span>
                  <span>Check market prices regularly to ensure competitive pricing</span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary mr-2">•</span>
                  <span>Keep your inventory updated to avoid cancellations</span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary mr-2">•</span>
                  <span>Respond to buyer inquiries promptly for better ratings</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default SellIndex;

