
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Navbar from '@/components/ui/navbar';
import Footer from '@/components/ui/footer';
import { ProductGrid } from '@/components/marketplace/product-grid';
import { CartSidebar } from '@/components/cart/cart-sidebar';
import { Card, CardContent } from '@/components/ui/card';
import { ArrowRight } from 'lucide-react';

const Marketplace = () => {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const navigate = useNavigate();
  
  // Categories with proper, reliable images
  const categories = [
    {
      id: 'crops',
      title: 'Crops & Seeds',
      image: 'https://images.unsplash.com/photo-1587825045005-c9a0a2e74d59?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80',
      description: 'Browse high-quality agricultural crops and seeds',
      path: '/marketplace/crops'
    },
    {
      id: 'machinery',
      title: 'Farm Machinery',
      image: 'https://images.unsplash.com/photo-1569391915791-84121c21b4a2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80',
      description: 'Find equipment for modern farming needs',
      path: '/marketplace/machinery'
    },
    {
      id: 'courses',
      title: 'Agricultural Courses',
      image: 'https://images.unsplash.com/photo-1499750310107-5fef28a66643?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80',
      description: 'Learn agricultural techniques and best practices',
      path: '/marketplace/courses'
    }
  ];
  
  const handleCartToggle = () => {
    setIsCartOpen(!isCartOpen);
  };
  
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar onCartClick={handleCartToggle} />
      
      <main className="flex-grow pt-24 pb-20">
        <div className="container mx-auto px-4">
          <div className="max-w-7xl mx-auto">
            <div className="mb-10">
              <h1 className="text-3xl font-bold mb-2">Agricultural Marketplace</h1>
              <p className="text-muted-foreground">
                Browse high-quality agricultural products from verified sellers
              </p>
            </div>
            
            {/* Categories Section */}
            <div className="mb-16">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-semibold">Categories</h2>
                <Link to="/marketplace/categories" className="text-primary flex items-center hover:underline">
                  View All <ArrowRight className="ml-1 h-4 w-4" />
                </Link>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {categories.map((category) => (
                  <Link to={category.path} key={category.id}>
                    <Card className="overflow-hidden h-full transition-all hover:shadow-md">
                      <div className="relative h-48 w-full overflow-hidden">
                        <img 
                          src={category.image} 
                          alt={category.title}
                          className="h-full w-full object-cover transition-transform duration-300 hover:scale-105"
                          loading="lazy"
                          onError={(e) => {
                            const target = e.target as HTMLImageElement;
                            target.src = 'https://via.placeholder.com/400x240?text=Image+Not+Available';
                          }}
                        />
                      </div>
                      <CardContent className="p-5">
                        <h3 className="text-xl font-semibold mb-2">{category.title}</h3>
                        <p className="text-muted-foreground">{category.description}</p>
                      </CardContent>
                    </Card>
                  </Link>
                ))}
              </div>
            </div>
            
            {/* Featured Products */}
            <div className="mb-10">
              <h2 className="text-2xl font-semibold mb-6">Featured Products</h2>
              <ProductGrid />
            </div>
          </div>
        </div>
      </main>
      
      <Footer />
      
      {/* Cart Sidebar */}
      <CartSidebar isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
    </div>
  );
};

export default Marketplace;
