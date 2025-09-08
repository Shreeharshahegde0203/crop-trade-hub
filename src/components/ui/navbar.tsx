import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { ShoppingCart, User, Menu, X, LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useIsMobile } from "@/hooks/use-mobile";
import { useAuth } from "@/hooks/useAuth";
import { NotificationCenter } from "@/components/notifications/NotificationCenter";
import { APMCPriceWidget } from "@/components/marketplace/APMCPriceWidget";

interface NavbarProps {
  onCartClick?: () => void;
}

const Navbar = ({ onCartClick }: NavbarProps) => {
  const isMobile = useIsMobile();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [showPrices, setShowPrices] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { user, signOut } = useAuth();
  
  const isActive = (path: string) => {
    return location.pathname === path;
  };
  
  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const handleLogout = async () => {
    await signOut();
    navigate("/");
  };
  
  const handleLogin = () => {
    navigate("/login");
  };
  
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <div className="flex items-center gap-2">
          <Link to="/" className="flex items-center gap-2">
            <span className="font-bold text-2xl bg-gradient-to-r from-primary to-primary/80 bg-clip-text text-transparent">
              AgriLink
            </span>
          </Link>
        </div>
        
        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-6">
          <Link
            to="/"
            className={cn(
              "text-sm font-medium transition-colors hover:text-primary",
              isActive("/") ? "text-primary" : "text-muted-foreground"
            )}
          >
            Home
          </Link>
          <Link
            to="/marketplace"
            className={cn(
              "text-sm font-medium transition-colors hover:text-primary",
              (isActive("/marketplace") || location.pathname.includes("/marketplace")) 
                ? "text-primary" 
                : "text-muted-foreground"
            )}
          >
            Buy
          </Link>
          <Link
            to="/sell"
            className={cn(
              "text-sm font-medium transition-colors hover:text-primary",
              location.pathname.includes("/sell") ? "text-primary" : "text-muted-foreground"
            )}
          >
            Sell
          </Link>
          <Link
            to="/orders"
            className={cn(
              "text-sm font-medium transition-colors hover:text-primary",
              (isActive("/orders") || location.pathname.includes("/order/")) 
                ? "text-primary" 
                : "text-muted-foreground"
            )}
          >
            Order Status
          </Link>
        </nav>
        
        {/* Actions (Prices, Notifications, Cart, Profile) */}
        <div className="flex items-center gap-2">
          {/* APMC Prices Widget */}
          <div className="relative">
            <Button 
              variant="ghost" 
              size="sm" 
              onClick={() => setShowPrices(!showPrices)}
              className="text-xs"
            >
              Market Prices
            </Button>
            {showPrices && (
              <div className="absolute right-0 top-full mt-2 z-50">
                <APMCPriceWidget compact />
              </div>
            )}
          </div>

          {/* Notifications */}
          <NotificationCenter />
          
          <Button 
            variant="ghost" 
            size="icon" 
            className="text-muted-foreground hover:text-primary"
            onClick={onCartClick ? onCartClick : () => navigate("/cart")}
          >
            <ShoppingCart className="h-5 w-5" />
          </Button>
          
          {user ? (
            <div className="flex items-center gap-2">
              <Link to="/settings">
                <div className="flex items-center gap-2">
                  <div className="hidden md:block text-right">
                    <p className="text-sm font-medium leading-none">
                      {user.email}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      My Account
                    </p>
                  </div>
                  <div className="h-8 w-8 rounded-full overflow-hidden bg-primary/10 flex items-center justify-center">
                    <User className="h-4 w-4 text-primary" />
                  </div>
                </div>
              </Link>
              <Button 
                variant="ghost" 
                size="icon" 
                className="text-muted-foreground hover:text-primary"
                onClick={handleLogout}
              >
                <LogOut className="h-5 w-5" />
              </Button>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => navigate("/signup")}
              >
                Sign Up
              </Button>
              <Button
                variant="default"
                size={isMobile ? "sm" : "default"}
                onClick={handleLogin}
              >
                <User className="mr-2 h-4 w-4" />
                Login
              </Button>
            </div>
          )}
          
          {/* Mobile Menu Toggle */}
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            onClick={toggleMobileMenu}
          >
            {isMobileMenuOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </Button>
        </div>
      </div>
      
      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden border-t">
          <nav className="flex flex-col p-4 bg-background space-y-4">
            <Link
              to="/"
              className={cn(
                "text-sm font-medium p-2 rounded-md transition-colors",
                isActive("/") 
                  ? "bg-primary/10 text-primary" 
                  : "hover:bg-accent hover:text-accent-foreground"
              )}
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Home
            </Link>
            <Link
              to="/marketplace"
              className={cn(
                "text-sm font-medium p-2 rounded-md transition-colors",
                (isActive("/marketplace") || location.pathname.includes("/marketplace")) 
                  ? "bg-primary/10 text-primary" 
                  : "hover:bg-accent hover:text-accent-foreground"
              )}
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Buy
            </Link>
            <Link
              to="/sell"
              className={cn(
                "text-sm font-medium p-2 rounded-md transition-colors",
                location.pathname.includes("/sell") 
                  ? "bg-primary/10 text-primary" 
                  : "hover:bg-accent hover:text-accent-foreground"
              )}
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Sell
            </Link>
            <Link
              to="/orders"
              className={cn(
                "text-sm font-medium p-2 rounded-md transition-colors",
                (isActive("/orders") || location.pathname.includes("/order/")) 
                  ? "bg-primary/10 text-primary" 
                  : "hover:bg-accent hover:text-accent-foreground"
              )}
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Order Status
            </Link>
            
            {user && (
              <button
                className="text-sm font-medium p-2 rounded-md transition-colors text-left flex items-center gap-2 text-red-500 hover:bg-red-50"
                onClick={() => {
                  handleLogout();
                  setIsMobileMenuOpen(false);
                }}
              >
                <LogOut className="h-4 w-4" />
                Logout
              </button>
            )}
          </nav>
        </div>
      )}
    </header>
  );
};

export default Navbar;
