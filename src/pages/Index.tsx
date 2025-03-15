
import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, ShoppingCart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Navbar from '@/components/ui/navbar';
import Hero from '@/components/ui/hero';
import FeatureSection from '@/components/ui/feature-section';
import Footer from '@/components/ui/footer';
import { CartSidebar } from '@/components/cart/cart-sidebar';

const Index = () => {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const navigate = useNavigate();
  
  const handleCartOpen = () => {
    setIsCartOpen(true);
  };

  const handleBuyClick = () => {
    navigate('/marketplace');
  };
  
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar onCartClick={handleCartOpen} />
      
      <Hero />
      
      {/* How it Works Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <span className="inline-block px-3 py-1 bg-primary/10 rounded-full text-primary text-sm font-medium mb-4">
              How It Works
            </span>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Simple Process, Amazing Results</h2>
            <p className="text-lg text-muted-foreground">
              AgriLink connects farmers and buyers through a streamlined 3-step process
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {[
              {
                step: "01",
                title: "Create an Account",
                description: "Sign up as a buyer or seller to access the marketplace",
                action: { text: "Sign Up Now", link: "/signup" },
              },
              {
                step: "02",
                title: "Browse or List Products",
                description: "Find agricultural products or create listings to sell your produce",
                action: { text: "Start Shopping", link: "/marketplace" },
              },
              {
                step: "03",
                title: "Complete Transactions",
                description: "Finalize purchases or sales with our secure payment system",
                action: { text: "Learn More", link: "/marketplace" },
              },
            ].map((step, index) => (
              <div key={index} className="relative flex flex-col items-center text-center">
                <div className="w-16 h-16 mb-6 rounded-full flex items-center justify-center bg-primary/10 text-primary font-bold text-xl">
                  {step.step}
                </div>
                <h3 className="text-xl font-semibold mb-3">{step.title}</h3>
                <p className="text-muted-foreground mb-5">{step.description}</p>
                <Link to={step.action.link} className="text-primary font-medium group inline-flex items-center">
                  {step.action.text}
                  <ArrowRight className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
                
                {index < 2 && (
                  <div className="hidden md:block absolute top-8 left-[calc(100%_-_32px)] w-[calc(100%_-_64px)] h-[2px] bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
      
      <FeatureSection />
      
      {/* CTA Section */}
      <section className="py-16 bg-primary">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              Ready to Transform Your Agricultural Business?
            </h2>
            <p className="text-white/80 text-lg mb-8 max-w-2xl mx-auto">
              Join thousands of farmers and buyers already using AgriLink to revolutionize their agricultural commerce.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button 
                size="lg" 
                variant="secondary" 
                className="group w-full sm:w-auto"
                onClick={handleBuyClick}
              >
                Start Buying
                <ShoppingCart className="ml-2 h-4 w-4" />
              </Button>
              <Link to="/sell">
                <Button 
                  size="lg" 
                  variant="secondary" 
                  className="group w-full sm:w-auto"
                >
                  Start Selling
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
      
      <Footer />
      
      {/* Cart Sidebar */}
      <CartSidebar isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
    </div>
  );
};

export default Index;
