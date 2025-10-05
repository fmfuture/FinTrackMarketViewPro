import { Card, CardContent } from "@/components/ui/card";
import { TrendingUp, TrendingDown } from "lucide-react";
import { cn } from "@/lib/utils";

interface WatchlistCardProps {
  symbol: string;
  name: string;
  price: string;
  change: number;
  changePercent: number;
}

export function WatchlistCard({ symbol, name, price, change, changePercent }: WatchlistCardProps) {
  const isPositive = change >= 0;

  return (
    <Card className="hover-elevate" data-testid={`card-watchlist-${symbol}`}>
      <CardContent className="p-4">
        <div className="flex items-center justify-between gap-4">
          <div className="flex-1 min-w-0">
            <div className="flex items-baseline gap-2">
              <h3 className="font-semibold text-base" data-testid={`text-symbol-${symbol}`}>{symbol}</h3>
              <p className="text-sm text-muted-foreground truncate" data-testid={`text-name-${symbol}`}>{name}</p>
            </div>
          </div>
          <div className="flex flex-col items-end gap-1">
            <p className="font-mono font-semibold text-base" data-testid={`text-price-${symbol}`}>${price}</p>
            <div className={cn(
              "flex items-center gap-1 text-sm font-medium",
              isPositive ? "text-chart-2" : "text-chart-3"
            )} data-testid={`text-change-${symbol}`}>
              {isPositive ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
              <span>{isPositive ? "+" : ""}{changePercent.toFixed(2)}%</span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
