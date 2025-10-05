import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface WeeklySummaryCardProps {
  weekStartDate: string;
  totalTrades: number;
  buyPositions: number;
  sellPositions: number;
  totalProfitLoss: string;
  winRate?: number;
}

export function WeeklySummaryCard({
  weekStartDate,
  totalTrades,
  buyPositions,
  sellPositions,
  totalProfitLoss,
  winRate = 0,
}: WeeklySummaryCardProps) {
  const isProfit = parseFloat(totalProfitLoss) >= 0;

  return (
    <Card data-testid="card-weekly-summary">
      <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0 pb-3">
        <CardTitle className="text-base font-semibold" data-testid="text-week-date">
          Week of {weekStartDate}
        </CardTitle>
        <Badge variant={isProfit ? "default" : "destructive"} className="font-mono" data-testid="badge-profit-loss">
          {isProfit ? "+" : ""}{totalProfitLoss}
        </Badge>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-3 gap-4">
          <div>
            <p className="text-xs text-muted-foreground">Total Trades</p>
            <p className="text-lg font-semibold font-mono" data-testid="text-total-trades">{totalTrades}</p>
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Buy</p>
            <p className="text-lg font-semibold font-mono text-chart-2" data-testid="text-buy-positions">{buyPositions}</p>
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Sell</p>
            <p className="text-lg font-semibold font-mono text-chart-3" data-testid="text-sell-positions">{sellPositions}</p>
          </div>
        </div>
        {winRate > 0 && (
          <div className="pt-2 border-t">
            <p className="text-xs text-muted-foreground">Win Rate</p>
            <p className="text-base font-semibold font-mono" data-testid="text-win-rate">{winRate}%</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
