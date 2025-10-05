import { StatsCard } from "@/components/StatsCard";
import { WatchlistCard } from "@/components/WatchlistCard";
import { WeeklySummaryCard } from "@/components/WeeklySummaryCard";
import { PerformanceChart } from "@/components/PerformanceChart";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";

export default function Dashboard() {
  const watchlistItems = [
    { symbol: "EUR/USD", name: "Euro / US Dollar", price: "1.0842", change: 0.0023, changePercent: 2.15 },
    { symbol: "GBP/USD", name: "British Pound / US Dollar", price: "1.2654", change: -0.0012, changePercent: -0.95 },
    { symbol: "USD/JPY", name: "US Dollar / Japanese Yen", price: "149.82", change: 0.45, changePercent: 0.30 },
    { symbol: "GOLD", name: "Gold Spot", price: "2,041.50", change: 12.30, changePercent: 0.61 },
  ];

  const performanceData = [
    { date: "Mon", value: 1200 },
    { date: "Tue", value: -450 },
    { date: "Wed", value: 2100 },
    { date: "Thu", value: 1850 },
    { date: "Fri", value: 2450 },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-semibold" data-testid="text-dashboard-title">Dashboard</h1>
          <p className="text-muted-foreground">Monitor your trading performance and market watchlist</p>
        </div>
        <Button data-testid="button-new-trade">
          <Plus className="h-4 w-4 mr-2" />
          New Trade
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatsCard label="Today's Trades" value={23} change={12} trend="up" />
        <StatsCard label="Today's P/L" value="1,245.50" prefix="$" change={8.5} trend="up" />
        <StatsCard label="This Week" value="3,890.00" prefix="$" change={15} trend="up" />
        <StatsCard label="Win Rate" value={67} suffix="%" change={3} trend="up" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <PerformanceChart title="Weekly P/L Performance" data={performanceData} type="area" />
          
          <div>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold">Recent Weekly Summaries</h2>
            </div>
            <div className="grid grid-cols-1 gap-4">
              <WeeklySummaryCard
                weekStartDate="Dec 2, 2024"
                totalTrades={45}
                buyPositions={28}
                sellPositions={17}
                totalProfitLoss="$2,450.00"
                winRate={65}
              />
              <WeeklySummaryCard
                weekStartDate="Nov 25, 2024"
                totalTrades={38}
                buyPositions={20}
                sellPositions={18}
                totalProfitLoss="$-850.00"
                winRate={52}
              />
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold">Market Watchlist</h2>
            <Button variant="ghost" size="sm" data-testid="button-add-watchlist">
              <Plus className="h-4 w-4" />
            </Button>
          </div>
          <div className="space-y-3">
            {watchlistItems.map((item) => (
              <WatchlistCard key={item.symbol} {...item} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
