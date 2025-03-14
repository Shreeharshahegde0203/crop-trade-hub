
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Navbar from "@/components/ui/navbar";
import Footer from "@/components/ui/footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { ArrowLeft, MinusCircle, PlusCircle, ShoppingCart, Trash2, CreditCard, Truck } from "lucide-react";
import { ProductProps } from "@/components/marketplace/product-card";
import { useToast } from "@/hooks/use-toast";

// Mock user data with saved address
const userData = {
  isLoggedIn: true,
  name: "Raj Kumar",
  email: "raj.kumar@example.com",
  phone: "9876543210",
  savedAddress: "123 Farmer Colony, Sector 5",
  city: "New Delhi",
  state: "Delhi",
  pincode: "110001"
};

// Sample cart items
const initialCartItems = [
  {
    product: {
      id: "wheat-1",
      name: "Premium Wheat",
      price: 32,
      unit: "kg",
      image: "https://images.unsplash.com/photo-1567011345516-38d7d8a8b99a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      category: "Wheat",
      location: "Punjab",
      available: 5000,
      seller: "AgriCoop Farmers"
    },
    quantity: 100
  },
  {
    product: {
      id: "rice-1",
      name: "Basmati Rice",
      price: 45,
      unit: "kg",
      image: "https://images.unsplash.com/photo-1536304993881-ff6e9eefa2a6?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      category: "Rice",
      location: "Haryana",
      available: 3000,
      seller: "RiceGrow Farms"
    },
    quantity: 50
  }
];

interface CartItem {
  product: ProductProps;
  quantity: number;
}

const Cart = () => {
  const [cartItems, setCartItems] = useState<CartItem[]>(initialCartItems);
  const [promoCode, setPromoCode] = useState("");
  const [promoApplied, setPromoApplied] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState("online");
  const navigate = useNavigate();
  const { toast } = useToast();
  
  // Calculate totals
  const subtotal = cartItems.reduce(
    (total, item) => total + item.product.price * item.quantity,
    0
  );
  const discount = promoApplied ? subtotal * 0.1 : 0; // 10% discount
  const deliveryFee = subtotal > 5000 ? 0 : 500; // Free delivery over ₹5000
  const total = subtotal - discount + deliveryFee;
  
  // Update item quantity
  const updateQuantity = (id: string, newQuantity: number) => {
    if (newQuantity <= 0) {
      removeItem(id);
      return;
    }
    
    setCartItems(
      cartItems.map((item) =>
        item.product.id === id
          ? { ...item, quantity: Math.min(newQuantity, item.product.available) }
          : item
      )
    );
  };
  
  // Remove item from cart
  const removeItem = (id: string) => {
    setCartItems(cartItems.filter((item) => item.product.id !== id));
    toast({
      title: "Item removed",
      description: "The item has been removed from your cart"
    });
  };
  
  // Apply promo code
  const applyPromoCode = () => {
    if (promoCode.toLowerCase() === "agri10") {
      setPromoApplied(true);
      toast({
        title: "Promo code applied",
        description: "You got 10% discount on your order!"
      });
    } else {
      toast({
        title: "Invalid promo code",
        description: "The promo code you entered is invalid",
        variant: "destructive"
      });
    }
  };
  
  // Place order
  const placeOrder = () => {
    if (cartItems.length === 0) {
      toast({
        title: "Cart is empty",
        description: "Add some items to your cart before checkout",
        variant: "destructive"
      });
      return;
    }
    
    toast({
      title: "Order placed successfully!",
      description: "You will receive a confirmation soon"
    });
    
    setTimeout(() => {
      navigate("/");
    }, 2000);
  };
  
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-1 py-8 md:py-12">
        <div className="container mx-auto px-4">
          <div className="mb-6">
            <Button variant="ghost" onClick={() => navigate(-1)}>
              <ArrowLeft className="mr-2 h-4 w-4" />
              Continue Shopping
            </Button>
          </div>
          
          <h1 className="text-3xl font-bold mb-8">Your Cart</h1>
          
          {cartItems.length === 0 ? (
            <div className="text-center py-16">
              <div className="inline-flex items-center justify-center p-6 bg-muted rounded-full mb-4">
                <ShoppingCart className="h-10 w-10 text-muted-foreground" />
              </div>
              <h2 className="text-2xl font-semibold mb-2">Your cart is empty</h2>
              <p className="text-muted-foreground mb-6">
                Looks like you haven't added any products to your cart yet.
              </p>
              <Button asChild>
                <Link to="/marketplace">Start Shopping</Link>
              </Button>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Cart Items */}
              <div className="lg:col-span-2">
                <Card>
                  <CardHeader>
                    <CardTitle>Items ({cartItems.length})</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-6">
                      {cartItems.map((item) => (
                        <div key={item.product.id} className="flex flex-col sm:flex-row gap-4">
                          <div className="flex-shrink-0">
                            <img
                              src={item.product.image}
                              alt={item.product.name}
                              className="w-24 h-24 object-cover rounded-md"
                            />
                          </div>
                          <div className="flex-grow">
                            <div className="flex justify-between">
                              <h3 className="font-medium">{item.product.name}</h3>
                              <span className="font-semibold">
                                ₹{(item.product.price * item.quantity).toLocaleString()}
                              </span>
                            </div>
                            <p className="text-sm text-muted-foreground mb-1">
                              ₹{item.product.price.toLocaleString()} per {item.product.unit}
                            </p>
                            <p className="text-sm text-muted-foreground">
                              Seller: {item.product.seller}
                            </p>
                            <div className="flex items-center justify-between mt-3">
                              <div className="flex items-center gap-2">
                                <Button
                                  variant="outline"
                                  size="icon"
                                  className="h-8 w-8"
                                  onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                                >
                                  <MinusCircle className="h-4 w-4" />
                                </Button>
                                <span className="w-12 text-center">{item.quantity}</span>
                                <Button
                                  variant="outline"
                                  size="icon"
                                  className="h-8 w-8"
                                  onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                                  disabled={item.quantity >= item.product.available}
                                >
                                  <PlusCircle className="h-4 w-4" />
                                </Button>
                                <span className="text-sm text-muted-foreground ml-2">
                                  {item.product.unit}{item.quantity > 1 ? 's' : ''}
                                </span>
                              </div>
                              <Button
                                variant="ghost"
                                size="icon"
                                onClick={() => removeItem(item.product.id)}
                              >
                                <Trash2 className="h-4 w-4 text-red-500" />
                              </Button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
              
              {/* Order Summary */}
              <div>
                <Card>
                  <CardHeader>
                    <CardTitle>Order Summary</CardTitle>
                    <CardDescription>
                      Complete your purchase securely
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Subtotal</span>
                        <span>₹{subtotal.toLocaleString()}</span>
                      </div>
                      
                      {promoApplied && (
                        <div className="flex justify-between text-green-600">
                          <span>Discount (10%)</span>
                          <span>-₹{discount.toLocaleString()}</span>
                        </div>
                      )}
                      
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Delivery Fee</span>
                        <span>
                          {deliveryFee === 0 ? 
                            <span className="text-green-600">Free</span> : 
                            `₹${deliveryFee.toLocaleString()}`
                          }
                        </span>
                      </div>
                      
                      <Separator />
                      
                      <div className="flex justify-between font-medium text-lg">
                        <span>Total</span>
                        <span>₹{total.toLocaleString()}</span>
                      </div>
                      
                      {/* Promo Code */}
                      <div className="pt-4">
                        <p className="text-sm font-medium mb-2">Promo Code</p>
                        <div className="flex gap-2">
                          <Input
                            value={promoCode}
                            onChange={(e) => setPromoCode(e.target.value)}
                            placeholder="Enter promo code"
                            disabled={promoApplied}
                          />
                          <Button
                            variant="outline"
                            onClick={applyPromoCode}
                            disabled={promoApplied || !promoCode}
                          >
                            Apply
                          </Button>
                        </div>
                        {promoApplied && (
                          <p className="text-xs text-green-600 mt-1">
                            AGRI10 applied successfully!
                          </p>
                        )}
                      </div>
                      
                      {/* Delivery Address */}
                      <div className="pt-2">
                        <p className="text-sm font-medium mb-2">Deliver to</p>
                        <div className="bg-muted p-3 rounded-md text-sm">
                          <p className="font-medium">{userData.name}</p>
                          <p>{userData.savedAddress}</p>
                          <p>{userData.city}, {userData.state} - {userData.pincode}</p>
                          <p>Phone: {userData.phone}</p>
                          <Button
                            variant="link"
                            className="p-0 h-auto text-xs mt-1"
                          >
                            Change
                          </Button>
                        </div>
                      </div>
                      
                      {/* Payment Method */}
                      <div className="pt-2">
                        <p className="text-sm font-medium mb-2">Payment Method</p>
                        <div className="grid grid-cols-2 gap-2">
                          <Button
                            variant={paymentMethod === "online" ? "default" : "outline"}
                            className="justify-start"
                            onClick={() => setPaymentMethod("online")}
                          >
                            <CreditCard className="mr-2 h-4 w-4" />
                            Pay Online
                          </Button>
                          <Button
                            variant={paymentMethod === "cod" ? "default" : "outline"}
                            className="justify-start"
                            onClick={() => setPaymentMethod("cod")}
                          >
                            <Truck className="mr-2 h-4 w-4" />
                            Cash on Delivery
                          </Button>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                  <CardFooter>
                    <Button className="w-full" size="lg" onClick={placeOrder}>
                      Place Order
                    </Button>
                  </CardFooter>
                </Card>
              </div>
            </div>
          )}
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default Cart;
