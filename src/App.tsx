
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "@/hooks/useAuth";
import Index from "./pages/Index";
import Marketplace from "./pages/Marketplace";
import Products from "./pages/marketplace/Products";
import ProductDetail from "./pages/marketplace/ProductDetail";
import Machinery from "./pages/marketplace/Machinery";
import MachineryDetail from "./pages/marketplace/MachineryDetail";
import Categories from "./pages/marketplace/Categories";
import Courses from "./pages/marketplace/Courses";
import CropDetail from "./pages/sell/CropDetail";
import SellIndex from "./pages/sell/Index";
import Cart from "./pages/Cart";
import Orders from "./pages/user/Orders";
import OrderStatus from "./pages/OrderStatus";
import Settings from "./pages/user/Settings";
import Login from "./pages/auth/Login";
import SignUp from "./pages/auth/SignUp";
import NotFound from "./pages/NotFound";

// Create a client
const queryClient = new QueryClient();

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <TooltipProvider>
          <Toaster />
          <Sonner />
          <BrowserRouter>
            <Routes>
              <Route path="/" element={<Index />} />
              <Route path="/marketplace" element={<Marketplace />} />
              <Route path="/marketplace/products" element={<Products />} />
              <Route path="/marketplace/products/:productId" element={<ProductDetail />} />
              <Route path="/marketplace/machinery" element={<Machinery />} />
              <Route path="/marketplace/machinery/:machineryId" element={<MachineryDetail />} />
              <Route path="/marketplace/categories" element={<Categories />} />
              <Route path="/marketplace/courses" element={<Courses />} />
              <Route path="/sell" element={<SellIndex />} />
              <Route path="/sell/:cropId" element={<CropDetail />} />
              <Route path="/cart" element={<Cart />} />
              <Route path="/orders" element={<Orders />} />
              <Route path="/order-status/:orderId" element={<OrderStatus />} />
              <Route path="/settings" element={<Settings />} />
              <Route path="/login" element={<Login />} />
              <Route path="/signup" element={<SignUp />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </BrowserRouter>
        </TooltipProvider>
      </AuthProvider>
    </QueryClientProvider>
  );
}

export default App;
