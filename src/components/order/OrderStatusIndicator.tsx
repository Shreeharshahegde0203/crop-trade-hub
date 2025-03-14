
import React from 'react';
import { 
  CheckCircle2, 
  Package, 
  Truck, 
  MapPin, 
  PartyPopper,
} from 'lucide-react';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { Link } from 'react-router-dom';

export type OrderStatus = 'processing' | 'packed' | 'shipped' | 'out_for_delivery' | 'delivered';

interface OrderStatusConfig {
  icon: React.ElementType;
  color: string;
  label: string;
  progress: number;
  badgeVariant: 'processing' | 'packed' | 'shipped' | 'out-for-delivery' | 'delivered';
}

const statusConfig: Record<OrderStatus, OrderStatusConfig> = {
  processing: { 
    icon: CheckCircle2, 
    color: 'text-blue-500', 
    label: 'Processing', 
    progress: 20,
    badgeVariant: 'processing'
  },
  packed: { 
    icon: Package, 
    color: 'text-indigo-500', 
    label: 'Packed', 
    progress: 40,
    badgeVariant: 'packed'
  },
  shipped: { 
    icon: Truck, 
    color: 'text-amber-500', 
    label: 'Shipped', 
    progress: 60,
    badgeVariant: 'shipped'
  },
  out_for_delivery: { 
    icon: MapPin, 
    color: 'text-orange-500', 
    label: 'Out for Delivery', 
    progress: 80,
    badgeVariant: 'out-for-delivery'
  },
  delivered: { 
    icon: PartyPopper, 
    color: 'text-green-500', 
    label: 'Delivered', 
    progress: 100,
    badgeVariant: 'delivered'
  }
};

interface OrderStatusIndicatorProps {
  status: OrderStatus;
  orderId: string;
  estimatedDelivery?: string;
  compact?: boolean;
}

export const OrderStatusIndicator = ({ 
  status, 
  orderId, 
  estimatedDelivery,
  compact = false
}: OrderStatusIndicatorProps) => {
  const config = statusConfig[status];
  const Icon = config.icon;
  
  if (compact) {
    return (
      <Link to={`/order-status/${orderId}`} className="inline-flex items-center">
        <Badge variant={config.badgeVariant} className="flex items-center gap-1">
          <Icon className="h-3 w-3" />
          <span>{config.label}</span>
        </Badge>
      </Link>
    );
  }
  
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <div className="flex items-center">
          <Icon className={`mr-2 h-5 w-5 ${config.color}`} />
          <span className="font-medium">{config.label}</span>
        </div>
        <Link to={`/order-status/${orderId}`} className="text-sm text-primary hover:underline">
          View Details
        </Link>
      </div>
      
      <Progress value={config.progress} className="h-2" />
      
      {estimatedDelivery && (
        <p className="text-xs text-muted-foreground">
          {status === 'delivered' 
            ? 'Delivered on ' 
            : 'Estimated delivery by '}
          <span className="font-medium">
            {new Date(estimatedDelivery).toLocaleDateString('en-US', { 
              weekday: 'long', 
              month: 'long', 
              day: 'numeric' 
            })}
          </span>
        </p>
      )}
    </div>
  );
};

export default OrderStatusIndicator;
