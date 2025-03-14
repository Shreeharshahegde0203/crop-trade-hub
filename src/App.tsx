
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import Login from "./pages/auth/Login";
import SignUp from "./pages/auth/SignUp";
import NotFound from "./pages/NotFound";
import Categories from "./pages/marketplace/Categories";
import Courses from "./pages/marketplace/Courses";
import Products from "./pages/marketplace/Products";
import ProductDetail from "./pages/marketplace/ProductDetail";
import SellIndex from "./pages/sell/Index";
import CropDetail from "./pages/sell/CropDetail";
import OrderStatus from "./pages/OrderStatus";
import Orders from "./pages/user/Orders";
import Settings from "./pages/user/Settings";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/marketplace" element={<Categories />} />
          <Route path="/marketplace/crops" element={<Products />} />
          <Route path="/marketplace/machinery" element={<Products />} />
          <Route path="/marketplace/courses" element={<Courses />} />
          <Route path="/product/:productId" element={<ProductDetail />} />
          <Route path="/sell" element={<SellIndex />} />
          <Route path="/sell/crop/:crop" element={<CropDetail />} />
          <Route path="/order-status/:orderId" element={<OrderStatus />} />
          <Route path="/order-status" element={<OrderStatus />} />
          <Route path="/orders" element={<Orders />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<SignUp />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
