import { useRealTimePrices } from "@/hooks/useRealTimePrices";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { TrendingUp, TrendingDown, Minus } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";

interface APMCPriceWidgetProps {
  commodity?: string;
  compact?: boolean;
}

export const APMCPriceWidget = ({ commodity, compact = false }: APMCPriceWidgetProps) => {
  const { prices, loading, error } = useRealTimePrices();

  if (loading) {
    return (
      <Card className={compact ? "w-full" : ""}>
        <CardHeader className="pb-2">
          <CardTitle className="text-sm">APMC Prices</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          {[1, 2, 3].map((i) => (
            <div key={i} className="flex items-center justify-between">
              <Skeleton className="h-4 w-20" />
              <Skeleton className="h-4 w-16" />
            </div>
          ))}
        </CardContent>
      </Card>
    );
  }

  if (error) {
    return (
      <Card className={compact ? "w-full" : ""}>
        <CardContent className="p-4">
          <p className="text-sm text-muted-foreground">Failed to load prices</p>
        </CardContent>
      </Card>
    );
  }

  const filteredPrices = commodity 
    ? prices.filter(p => p.commodity.toLowerCase() === commodity.toLowerCase())
    : prices.slice(0, compact ? 5 : 10);

  const getTrendIcon = (price: any) => {
    // In a real app, you'd compare with previous day's price
    // For now, random trend for demo
    const trend = Math.random() > 0.5 ? 'up' : Math.random() > 0.3 ? 'down' : 'same';
    
    if (trend === 'up') return <TrendingUp className="h-3 w-3 text-green-500" />;
    if (trend === 'down') return <TrendingDown className="h-3 w-3 text-red-500" />;
    return <Minus className="h-3 w-3 text-gray-500" />;
  };

  return (
    <Card className={compact ? "w-full" : ""}>
      <CardHeader className="pb-2">
        <CardTitle className="text-sm flex items-center justify-between">
          APMC Prices
          <Badge variant="outline" className="text-xs">
            Live
          </Badge>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-2">
        {filteredPrices.length === 0 ? (
          <p className="text-sm text-muted-foreground">No price data available</p>
        ) : (
          filteredPrices.map((price) => (
            <div key={price.id} className="flex items-center justify-between text-sm">
              <div className="flex items-center gap-2">
                {getTrendIcon(price)}
                <span className="font-medium">{price.commodity}</span>
                <span className="text-muted-foreground">({price.market})</span>
              </div>
              <div className="text-right">
                <div className="font-medium">₹{price.modal_price.toFixed(0)}</div>
                <div className="text-xs text-muted-foreground">
                  {price.min_price.toFixed(0)} - {price.max_price.toFixed(0)}
                </div>
              </div>
            </div>
          ))
        )}
        <div className="text-xs text-muted-foreground text-center pt-2 border-t">
          Last updated: {new Date().toLocaleTimeString()}
        </div>
      </CardContent>
    </Card>
  );
};