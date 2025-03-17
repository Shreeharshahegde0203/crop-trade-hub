
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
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
          
          {/* Auth pages */}
          <Route path="/login" element={<PageLayout><Login /></PageLayout>} />
          <Route path="/signup" element={<PageLayout><SignUp /></PageLayout>} />
          
          {/* Marketplace pages */}
          <Route path="/marketplace" element={<PageLayout><Marketplace /></PageLayout>} />
          <Route path="/marketplace/categories" element={<PageLayout><Categories /></PageLayout>} />
          <Route path="/marketplace/crops" element={<PageLayout><Products /></PageLayout>} />
          <Route path="/marketplace/machinery" element={<PageLayout><Machinery /></PageLayout>} />
          <Route path="/machinery/:machineryId" element={<PageLayout><MachineryDetail /></PageLayout>} />
          <Route path="/marketplace/courses" element={<PageLayout><Courses /></PageLayout>} />
          <Route path="/product/:productId" element={<PageLayout><ProductDetail /></PageLayout>} />
          
          {/* Sell pages */}
          <Route path="/sell" element={<PageLayout><SellIndex /></PageLayout>} />
          <Route path="/sell/crop/:cropId" element={<PageLayout><CropDetail /></PageLayout>} />
          
          {/* User pages */}
          <Route path="/orders" element={<PageLayout><Orders /></PageLayout>} />
          <Route path="/order/:orderId" element={<PageLayout><OrderStatus /></PageLayout>} />
          <Route path="/order-status/:orderId" element={<PageLayout><OrderStatus /></PageLayout>} />
          <Route path="/settings" element={<PageLayout><Settings /></PageLayout>} />
          <Route path="/cart" element={<PageLayout><Cart /></PageLayout>} />
          
          {/* Not found page */}
          <Route path="*" element={<PageLayout><NotFound /></PageLayout>} />
        </Routes>
        <Toaster />
      </Router>
    </QueryClientProvider>
  );
}

export default App;
