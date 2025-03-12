
import { Link } from "react-router-dom";
import { Facebook, Twitter, Instagram, Linkedin } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-white border-t">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Logo and Description */}
          <div className="md:col-span-2">
            <Link to="/" className="flex items-center mb-4">
              <span className="font-bold text-2xl text-gradient">AgriLink</span>
            </Link>
            <p className="text-muted-foreground mb-6 max-w-md">
              Revolutionizing agricultural commerce by connecting farmers directly with buyers through a transparent, efficient digital marketplace.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <Linkedin className="h-5 w-5" />
              </a>
            </div>
          </div>
          
          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {[
                { name: "Home", path: "/" },
                { name: "Buy", path: "/marketplace" },
                { name: "Sell", path: "/sell" },
                { name: "Order Status", path: "/order-status" },
                { name: "About Us", path: "/about" },
              ].map((link) => (
                <li key={link.path}>
                  <Link 
                    to={link.path} 
                    className="text-muted-foreground hover:text-primary transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          
          {/* Contact Information */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Contact</h3>
            <div className="space-y-3 text-muted-foreground">
              <p>
                <span className="block font-medium text-foreground">Email</span>
                <a 
                  href="mailto:contact@agrilink.com" 
                  className="hover:text-primary transition-colors"
                >
                  contact@agrilink.com
                </a>
              </p>
              <p>
                <span className="block font-medium text-foreground">Phone</span>
                <a 
                  href="tel:+918762328948" 
                  className="hover:text-primary transition-colors"
                >
                  +91 8762328948
                </a>
              </p>
              <p>
                <span className="block font-medium text-foreground">Address</span>
                AgriLink Headquarters,<br />
                Bangalore, Karnataka,<br />
                India
              </p>
            </div>
          </div>
        </div>
        
        <div className="mt-12 pt-6 border-t">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-sm text-muted-foreground">
              &copy; {new Date().getFullYear()} AgriLink. All rights reserved. Created by Shreeharsha.
            </p>
            <div className="mt-4 md:mt-0 flex space-x-6">
              <Link to="/privacy" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                Privacy Policy
              </Link>
              <Link to="/terms" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
