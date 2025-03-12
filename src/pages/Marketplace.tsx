
import { useState } from 'react';
import Navbar from '@/components/ui/navbar';
import Footer from '@/components/ui/footer';
import { ProductGrid } from '@/components/marketplace/product-grid';
import { CartSidebar } from '@/components/cart/cart-sidebar';

const Marketplace = () => {
  const [isCartOpen, setIsCartOpen] = useState(false);
  
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-grow pt-24 pb-20">
        <div className="container mx-auto px-4">
          <div className="max-w-7xl mx-auto">
            <div className="mb-8">
              <h1 className="text-3xl font-bold mb-2">Agricultural Marketplace</h1>
              <p className="text-muted-foreground">
                Browse high-quality agricultural products from verified sellers
              </p>
            </div>
            
            <ProductGrid />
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
