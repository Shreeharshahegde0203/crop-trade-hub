
import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { 
  CheckCircle2, 
  Package, 
  Truck, 
  MapPin, 
  PartyPopper, 
  CalendarClock,
  Clock
} from 'lucide-react';
import { format, addDays } from 'date-fns';
import Navbar from '@/components/ui/navbar';
import Footer from '@/components/ui/footer';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';

// Mock function to fetch order status - in a real app, replace with API call
const fetchOrderStatus = async (orderId: string) => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 1000));
  
  // This would be replaced with an actual API call
  return {
    orderId,
    status: 'shipped', // One of: 'processing', 'packed', 'shipped', 'out_for_delivery', 'delivered'
    statusUpdatedAt: new Date().toISOString(),
    estimatedDelivery: addDays(new Date(), 3).toISOString(),
    currentLocation: 'Mumbai Distribution Center',
    items: [
      { 
        id: '1', 
        name: 'Organic Basmati Rice', 
        quantity: 2, 
        price: 3500, 
        image: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80'
      }
    ],
    statusHistory: [
      { status: 'processing', timestamp: addDays(new Date(), -5).toISOString() },
      { status: 'packed', timestamp: addDays(new Date(), -3).toISOString() },
      { status: 'shipped', timestamp: addDays(new Date(), -1).toISOString() }
    ]
  };
};

type OrderStatus = 'processing' | 'packed' | 'shipped' | 'out_for_delivery' | 'delivered';

const statusConfig = {
  processing: { 
    icon: CheckCircle2, 
    color: 'text-blue-500', 
    label: 'Processing', 
    description: 'Your order has been received and is being processed',
    progress: 20
  },
  packed: { 
    icon: Package, 
    color: 'text-indigo-500', 
    label: 'Packed', 
    description: 'Your order has been packed and is ready for shipping',
    progress: 40
  },
  shipped: { 
    icon: Truck, 
    color: 'text-amber-500', 
    label: 'Shipped', 
    description: 'Your order is on its way to you',
    progress: 60
  },
  out_for_delivery: { 
    icon: MapPin, 
    color: 'text-orange-500', 
    label: 'Out for Delivery', 
    description: 'Your order is out for delivery in your area',
    progress: 80
  },
  delivered: { 
    icon: PartyPopper, 
    color: 'text-green-500', 
    label: 'Delivered', 
    description: 'Your order has been delivered successfully',
    progress: 100
  }
};

const OrderStatus = () => {
  const { orderId } = useParams<{ orderId: string }>();
  const { toast } = useToast();
  const navigate = useNavigate();
  const [activeStatus, setActiveStatus] = useState<OrderStatus | null>(null);
  
  const { data: order, isLoading, error } = useQuery({
    queryKey: ['orderStatus', orderId],
    queryFn: () => fetchOrderStatus(orderId || 'unknown'),
  });
  
  // Handle case where order ID is not provided or invalid
  if (!orderId) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <div className="flex-1 container mx-auto px-4 py-12">
          <Card className="max-w-xl mx-auto">
            <CardHeader>
              <CardTitle>Order Not Found</CardTitle>
              <CardDescription>Please check the order ID and try again</CardDescription>
            </CardHeader>
            <CardFooter>
              <Button onClick={() => navigate('/orders')}>Go to Orders</Button>
            </CardFooter>
          </Card>
        </div>
        <Footer />
      </div>
    );
  }
  
  if (isLoading) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <div className="flex-1 container mx-auto px-4 py-12 flex items-center justify-center">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary mx-auto mb-4"></div>
            <p className="text-muted-foreground">Loading order information...</p>
          </div>
        </div>
        <Footer />
      </div>
    );
  }
  
  if (error || !order) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <div className="flex-1 container mx-auto px-4 py-12">
          <Card className="max-w-xl mx-auto">
            <CardHeader>
              <CardTitle>Error Loading Order</CardTitle>
              <CardDescription>
                We couldn't load your order information. Please try again later.
              </CardDescription>
            </CardHeader>
            <CardFooter>
              <Button onClick={() => navigate('/orders')}>Go to Orders</Button>
            </CardFooter>
          </Card>
        </div>
        <Footer />
      </div>
    );
  }
  
  const currentStatus = order.status as OrderStatus;
  const currentProgress = statusConfig[currentStatus].progress;
  const estimatedDelivery = new Date(order.estimatedDelivery);
  
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <div className="flex-1 container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto">
          <div className="mb-8">
            <h1 className="text-3xl font-bold mb-2">Track Your Order</h1>
            <div className="flex flex-wrap items-center gap-2 text-muted-foreground">
              <span>Order #{orderId}</span>
              <span>•</span>
              <span className="flex items-center">
                <Clock className="h-4 w-4 mr-1" />
                Last updated: {format(new Date(order.statusUpdatedAt), 'PPp')}
              </span>
            </div>
          </div>
          
          {/* Order Status Card */}
          <Card className="mb-8">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Order Status</CardTitle>
                  <CardDescription>Current status of your order</CardDescription>
                </div>
                <Badge 
                  variant="default" 
                  className={`px-3 py-1 ${
                    currentStatus === 'delivered' ? 'bg-green-500' : 
                    currentStatus === 'out_for_delivery' ? 'bg-orange-500' : 
                    currentStatus === 'shipped' ? 'bg-amber-500' : 
                    currentStatus === 'packed' ? 'bg-indigo-500' : 'bg-blue-500'
                  }`}
                >
                  {statusConfig[currentStatus].label}
                </Badge>
              </div>
            </CardHeader>
            
            <CardContent className="space-y-6">
              {/* Progress Bar */}
              <div className="space-y-2">
                <Progress value={currentProgress} className="h-2" />
                
                <div className="flex justify-between text-xs text-muted-foreground mt-1">
                  <span>Processing</span>
                  <span>Packed</span>
                  <span>Shipped</span>
                  <span>Out for Delivery</span>
                  <span>Delivered</span>
                </div>
              </div>
              
              {/* Current Status Information */}
              <div className="bg-muted/50 rounded-lg p-4 flex items-start">
                <div className={`p-2 rounded-full ${currentStatus === 'delivered' ? 'bg-green-100' : 'bg-primary/10'} mr-4`}>
                  {React.createElement(statusConfig[currentStatus].icon, { 
                    className: `h-6 w-6 ${statusConfig[currentStatus].color}` 
                  })}
                </div>
                <div>
                  <h3 className="font-medium">{statusConfig[currentStatus].label}</h3>
                  <p className="text-muted-foreground text-sm">
                    {statusConfig[currentStatus].description}
                  </p>
                  {currentStatus !== 'delivered' && (
                    <p className="text-sm mt-1 flex items-center">
                      <CalendarClock className="h-4 w-4 mr-1 text-muted-foreground" />
                      <span>
                        Estimated delivery by{" "}
                        <strong>{format(estimatedDelivery, 'EEEE, MMMM d')}</strong>
                      </span>
                    </p>
                  )}
                </div>
              </div>
              
              {/* Status Timeline */}
              <div className="space-y-4">
                <h3 className="font-medium">Status Updates</h3>
                
                <div className="space-y-4">
                  {order.statusHistory.map((historyItem, index) => (
                    <div key={index} className="flex items-start">
                      <div className="relative mr-4">
                        <div className={`p-1 rounded-full border-2 ${
                          historyItem.status === currentStatus ? 'bg-primary border-primary' : 'bg-muted border-muted-foreground/30'
                        }`}>
                          <div className="h-2 w-2 rounded-full bg-background"></div>
                        </div>
                        {index < order.statusHistory.length - 1 && (
                          <div className="absolute top-4 bottom-0 left-1/2 w-0.5 -ml-px bg-muted-foreground/30 h-full"></div>
                        )}
                      </div>
                      <div className="flex-1 pb-4">
                        <p className="font-medium">
                          {statusConfig[historyItem.status as OrderStatus].label}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {format(new Date(historyItem.timestamp), 'PPp')}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              
              {/* Current Location */}
              {currentStatus !== 'delivered' && currentStatus !== 'processing' && (
                <div className="flex items-center rounded-lg border p-4">
                  <MapPin className="h-5 w-5 text-muted-foreground mr-3" />
                  <div>
                    <p className="text-sm font-medium">Current Location</p>
                    <p className="text-sm text-muted-foreground">{order.currentLocation}</p>
                  </div>
                </div>
              )}
            </CardContent>
            
            <CardFooter className="flex justify-between border-t pt-6">
              <Button variant="outline" onClick={() => navigate('/orders')}>Back to Orders</Button>
              <Button onClick={() => {
                toast({
                  title: "Notification Set",
                  description: "You will be notified of any changes to your order status.",
                });
              }}>Get SMS Updates</Button>
            </CardFooter>
          </Card>
          
          {/* Order Items */}
          <Card>
            <CardHeader>
              <CardTitle>Order Items</CardTitle>
              <CardDescription>Items included in your order</CardDescription>
            </CardHeader>
            
            <CardContent>
              <div className="space-y-4">
                {order.items.map((item) => (
                  <div key={item.id} className="flex items-center space-x-4">
                    <div className="h-16 w-16 rounded-md overflow-hidden flex-shrink-0">
                      <img src={item.image} alt={item.name} className="h-full w-full object-cover" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium truncate">{item.name}</p>
                      <p className="text-sm text-muted-foreground">Quantity: {item.quantity}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-medium">₹{item.price.toLocaleString()}</p>
                      <p className="text-sm text-muted-foreground">per unit</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
      
      <Footer />
    </div>
  );
};

export default OrderStatus;
