
import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { ShoppingCart, User, Menu, X, LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useIsMobile } from "@/hooks/use-mobile";
import { useToast } from "@/hooks/use-toast";

interface NavbarProps {
  onCartClick?: () => void;
}

const Navbar = ({ onCartClick }: NavbarProps) => {
  const isMobile = useIsMobile();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { toast } = useToast();
  
  // Mock user data - MODIFIED to be initially logged out
  const [user, setUser] = useState({
    isLoggedIn: false,
    name: "Raj Kumar",
    avatar: "https://i.pravatar.cc/150?img=68"
  });
  
  const isActive = (path: string) => {
    return location.pathname === path;
  };
  
  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const handleLogout = () => {
    // In a real app, this would call an auth service logout
    setUser({...user, isLoggedIn: false});
    
    toast({
      title: "Logged out successfully",
      description: "You have been logged out of your account",
    });
    // Redirect to home page after logout
    navigate("/");
  };
  
  const handleLogin = () => {
    // For demo purposes only - in a real app this would redirect to login page
    setUser({...user, isLoggedIn: true});
    
    toast({
      title: "Logged in successfully",
      description: "Welcome back to your account",
    });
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
        
        {/* Actions (Cart, Profile) */}
        <div className="flex items-center gap-4">
          <Button 
            variant="ghost" 
            size="icon" 
            className="text-muted-foreground hover:text-primary"
            onClick={onCartClick ? onCartClick : () => navigate("/cart")}
          >
            <ShoppingCart className="h-5 w-5" />
          </Button>
          
          {user.isLoggedIn ? (
            <div className="flex items-center gap-2">
              <Link to="/settings">
                <div className="flex items-center gap-2">
                  <div className="hidden md:block text-right">
                    <p className="text-sm font-medium leading-none">
                      {user.name}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      My Account
                    </p>
                  </div>
                  <div className="h-8 w-8 rounded-full overflow-hidden">
                    <img
                      src={user.avatar}
                      alt="User"
                      className="h-full w-full object-cover"
                    />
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
            
            {user.isLoggedIn && (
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
