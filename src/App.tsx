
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
import SellIndex from "./pages/sell/Index";
import CropDetail from "./pages/sell/CropDetail";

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
          <Route path="/marketplace/crops" element={<Categories />} />
          <Route path="/marketplace/machinery" element={<Categories />} />
          <Route path="/marketplace/courses" element={<Courses />} />
          <Route path="/sell" element={<SellIndex />} />
          <Route path="/sell/crop/:crop" element={<CropDetail />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<SignUp />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
