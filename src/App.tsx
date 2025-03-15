
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import './App.css';
import Index from './pages/Index';
import Login from './pages/auth/Login';
import SignUp from './pages/auth/SignUp';
import Marketplace from './pages/Marketplace';
import Categories from './pages/marketplace/Categories';
import Products from './pages/marketplace/Products';
import ProductDetail from './pages/marketplace/ProductDetail';
import Courses from './pages/marketplace/Courses';
import SellIndex from './pages/sell/Index';
import CropDetail from './pages/sell/CropDetail';
import Orders from './pages/user/Orders';
import OrderStatus from './pages/OrderStatus';
import Settings from './pages/user/Settings';
import NotFound from './pages/NotFound';
import Cart from './pages/Cart';
import { Toaster } from "./components/ui/toaster";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Index />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/marketplace" element={<Marketplace />} />
        <Route path="/marketplace/categories" element={<Categories />} />
        <Route path="/marketplace/crops" element={<Products />} />
        <Route path="/marketplace/machinery" element={<Products />} />
        <Route path="/marketplace/courses" element={<Courses />} />
        <Route path="/product/:productId" element={<ProductDetail />} />
        <Route path="/sell" element={<SellIndex />} />
        <Route path="/sell/crop/:cropId" element={<CropDetail />} />
        <Route path="/orders" element={<Orders />} />
        <Route path="/order/:orderId" element={<OrderStatus />} />
        <Route path="/order-status/:orderId" element={<OrderStatus />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <Toaster />
    </Router>
  );
}

export default App;
