
import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { Link, useNavigate } from 'react-router-dom';
import Navbar from '@/components/ui/navbar';
import Footer from '@/components/ui/footer';
import OrderStatusIndicator, { OrderStatus } from '@/components/order/OrderStatusIndicator';
import { format, addDays, subDays } from 'date-fns';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { 
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useToast } from '@/hooks/use-toast';
import { Package, RefreshCw, Filter } from 'lucide-react';

// Mock function to fetch orders - replace with actual API in production
const fetchOrders = async () => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 1000));
  
  const today = new Date();
  
  // This would be replaced with an actual API call
  return [
    {
      id: 'ORD87654321',
      date: subDays(today, 2).toISOString(),
      status: 'shipped' as OrderStatus,
      items: [
        { 
          id: '1', 
          name: 'Organic Basmati Rice', 
          quantity: 2, 
          price: 3500, 
          image: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80'
        }
      ],
      total: 7000,
      estimatedDelivery: addDays(today, 1).toISOString(),
    },
    {
      id: 'ORD76543210',
      date: subDays(today, 5).toISOString(),
      status: 'delivered' as OrderStatus,
      items: [
        { 
          id: '2', 
          name: 'Premium Wheat Flour', 
          quantity: 1, 
          price: 2000, 
          image: 'https://images.unsplash.com/photo-1568254183919-78a4f43a2877?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1169&q=80'
        },
        { 
          id: '3', 
          name: 'Organic Mango', 
          quantity: 5, 
          price: 500, 
          image: 'https://images.unsplash.com/photo-1591073113125-e46713c829ed?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1074&q=80'
        }
      ],
      total: 4500,
      estimatedDelivery: subDays(today, 1).toISOString(),
    },
    {
      id: 'ORD65432109',
      date: subDays(today, 10).toISOString(),
      status: 'delivered' as OrderStatus,
      items: [
        { 
          id: '4', 
          name: 'Fresh Sugarcane', 
          quantity: 10, 
          price: 200, 
          image: 'https://images.unsplash.com/photo-1598931587835-f6d7bd77c806?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1074&q=80'
        }
      ],
      total: 2000,
      estimatedDelivery: subDays(today, 6).toISOString(),
    },
  ];
};

const Orders = () => {
  const { toast } = useToast();
  const navigate = useNavigate();
  
  const { data: orders, isLoading, error, refetch } = useQuery({
    queryKey: ['orders'],
    queryFn: fetchOrders,
  });
  
  const handleRefresh = () => {
    refetch();
    toast({
      title: "Refreshing orders",
      description: "Getting your latest order information",
    });
  };
  
  if (isLoading) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <div className="flex-1 container mx-auto px-4 py-12 flex items-center justify-center">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary mx-auto mb-4"></div>
            <p className="text-muted-foreground">Loading your orders...</p>
          </div>
        </div>
        <Footer />
      </div>
    );
  }
  
  if (error) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <div className="flex-1 container mx-auto px-4 py-12">
          <Card className="max-w-xl mx-auto">
            <CardHeader>
              <CardTitle>Error Loading Orders</CardTitle>
              <CardDescription>
                We couldn't load your order information. Please try again later.
              </CardDescription>
            </CardHeader>
            <CardFooter>
              <Button onClick={handleRefresh}>Try Again</Button>
            </CardFooter>
          </Card>
        </div>
        <Footer />
      </div>
    );
  }
  
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <div className="flex-1 container mx-auto px-4 py-24">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-3xl font-bold mb-2">Your Orders</h1>
              <p className="text-muted-foreground">
                View and track all your orders
              </p>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" onClick={handleRefresh}>
                <RefreshCw className="h-4 w-4 mr-2" />
                Refresh
              </Button>
              <Button variant="outline" size="sm">
                <Filter className="h-4 w-4 mr-2" />
                Filter
              </Button>
            </div>
          </div>
          
          {orders && orders.length > 0 ? (
            <div className="space-y-6">
              <Table>
                <TableCaption>A list of your recent orders</TableCaption>
                <TableHeader>
                  <TableRow>
                    <TableHead className="w-[100px]">Order ID</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead>Items</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Total</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {orders.map((order) => (
                    <TableRow key={order.id}>
                      <TableCell className="font-medium">{order.id.substring(0, 6)}</TableCell>
                      <TableCell>
                        {format(new Date(order.date), 'dd MMM yyyy')}
                      </TableCell>
                      <TableCell>
                        {order.items.length} {order.items.length === 1 ? 'item' : 'items'}
                      </TableCell>
                      <TableCell>
                        <OrderStatusIndicator 
                          status={order.status}
                          orderId={order.id}
                          compact 
                        />
                      </TableCell>
                      <TableCell className="text-right">₹{order.total.toLocaleString()}</TableCell>
                      <TableCell className="text-right">
                        <Button 
                          variant="ghost" 
                          size="sm"
                          onClick={() => navigate(`/order-status/${order.id}`)}
                        >
                          View
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          ) : (
            <Card>
              <CardContent className="flex flex-col items-center justify-center py-12">
                <div className="bg-muted rounded-full p-3 mb-4">
                  <Package className="h-10 w-10 text-muted-foreground" />
                </div>
                <h3 className="text-xl font-medium mb-2">No orders yet</h3>
                <p className="text-muted-foreground text-center mb-6">
                  You haven't placed any orders yet. Browse our marketplace to find quality agricultural products.
                </p>
                <Button asChild>
                  <Link to="/marketplace">Browse Marketplace</Link>
                </Button>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
      
      <Footer />
    </div>
  );
};

export default Orders;
