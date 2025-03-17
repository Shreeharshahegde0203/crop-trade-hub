
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import './App.css';
import Index from './pages/Index';
import Login from './pages/auth/Login';
import SignUp from './pages/auth/SignUp';
import Marketplace from './pages/Marketplace';
import Categories from './pages/marketplace/Categories';
import Products from './pages/marketplace/Products';
import ProductDetail from './pages/marketplace/ProductDetail';
import Machinery from './pages/marketplace/Machinery';
import MachineryDetail from './pages/marketplace/MachineryDetail';
import Courses from './pages/marketplace/Courses';
import SellIndex from './pages/sell/Index';
import CropDetail from './pages/sell/CropDetail';
import Orders from './pages/user/Orders';
import OrderStatus from './pages/OrderStatus';
import Settings from './pages/user/Settings';
import NotFound from './pages/NotFound';
import Cart from './pages/Cart';
import { Toaster } from "./components/ui/toaster";
import PageLayout from "./components/layouts/page-layout";

// Create a client
const queryClient = new QueryClient();

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <Router>
        <Routes>
          {/* No back button on home page */}
          <Route path="/" element={<PageLayout showBackButton={false}><Index /></PageLayout>} />
          
          {/* Auth pages with custom navigation */}
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<SignUp />} />
          
          {/* Marketplace pages */}
          <Route path="/marketplace" element={<PageLayout backTo="/"><Marketplace /></PageLayout>} />
          <Route path="/marketplace/categories" element={<PageLayout backTo="/marketplace"><Categories /></PageLayout>} />
          <Route path="/marketplace/crops" element={<PageLayout backTo="/marketplace/categories"><Products /></PageLayout>} />
          <Route path="/marketplace/machinery" element={<PageLayout backTo="/marketplace/categories"><Machinery /></PageLayout>} />
          <Route path="/machinery/:machineryId" element={<PageLayout backTo="/marketplace/machinery"><MachineryDetail /></PageLayout>} />
          <Route path="/marketplace/courses" element={<PageLayout backTo="/marketplace/categories"><Courses /></PageLayout>} />
          <Route path="/product/:productId" element={<PageLayout backTo="/marketplace/crops"><ProductDetail /></PageLayout>} />
          
          {/* Sell pages */}
          <Route path="/sell" element={<PageLayout backTo="/"><SellIndex /></PageLayout>} />
          <Route path="/sell/crop/:cropId" element={<PageLayout backTo="/sell"><CropDetail /></PageLayout>} />
          
          {/* User pages */}
          <Route path="/orders" element={<PageLayout backTo="/"><Orders /></PageLayout>} />
          <Route path="/order/:orderId" element={<PageLayout backTo="/orders"><OrderStatus /></PageLayout>} />
          <Route path="/order-status/:orderId" element={<PageLayout backTo="/orders"><OrderStatus /></PageLayout>} />
          <Route path="/settings" element={<PageLayout backTo="/"><Settings /></PageLayout>} />
          <Route path="/cart" element={<PageLayout backTo="/"><Cart /></PageLayout>} />
          
          {/* Not found page */}
          <Route path="*" element={<NotFound />} />
        </Routes>
        <Toaster />
      </Router>
    </QueryClientProvider>
  );
}

export default App;
