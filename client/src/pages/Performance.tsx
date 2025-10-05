import { PerformanceChart } from "@/components/PerformanceChart";
import { StatsCard } from "@/components/StatsCard";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function Performance() {
  const weeklyData = [
    { date: "Mon", value: 1200 },
    { date: "Tue", value: -450 },
    { date: "Wed", value: 2100 },
    { date: "Thu", value: 1850 },
    { date: "Fri", value: 2450 },
  ];

  const monthlyData = [
    { date: "Week 1", value: 5200 },
    { date: "Week 2", value: 3800 },
    { date: "Week 3", value: 6100 },
    { date: "Week 4", value: 4950 },
  ];

  const instrumentData = [
    { name: "EUR/USD", trades: 45, winRate: 68, profitLoss: "$1,250" },
    { name: "GBP/USD", trades: 32, winRate: 62, profitLoss: "$890" },
    { name: "GOLD", trades: 28, winRate: 71, profitLoss: "$1,450" },
    { name: "USD/JPY", trades: 18, winRate: 55, profitLoss: "$-320" },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-semibold" data-testid="text-performance-title">Performance Analytics</h1>
        <p className="text-muted-foreground">Analyze your trading performance with detailed charts and metrics</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatsCard label="Total P/L (All Time)" value="18,450.00" prefix="$" trend="up" />
        <StatsCard label="Overall Win Rate" value={65} suffix="%" trend="up" />
        <StatsCard label="Total Trades" value={428} trend="neutral" />
        <StatsCard label="Best Week" value="6,100.00" prefix="$" trend="up" />
      </div>

      <Tabs defaultValue="week" className="space-y-4">
        <TabsList>
          <TabsTrigger value="week" data-testid="tab-week">Week</TabsTrigger>
          <TabsTrigger value="month" data-testid="tab-month">Month</TabsTrigger>
        </TabsList>

        <TabsContent value="week" className="space-y-4">
          <PerformanceChart title="Weekly P/L Performance" data={weeklyData} type="area" />
        </TabsContent>

        <TabsContent value="month" className="space-y-4">
          <PerformanceChart title="Monthly P/L Performance" data={monthlyData} type="area" />
        </TabsContent>
      </Tabs>

      <Card data-testid="card-instrument-performance">
        <CardHeader>
          <CardTitle>Performance by Instrument</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {instrumentData.map((instrument) => {
              const isProfit = !instrument.profitLoss.includes("-");
              return (
                <div key={instrument.name} className="flex items-center justify-between p-3 rounded-md border" data-testid={`row-instrument-${instrument.name}`}>
                  <div className="flex-1">
                    <p className="font-semibold">{instrument.name}</p>
                    <p className="text-sm text-muted-foreground">{instrument.trades} trades</p>
                  </div>
                  <div className="text-center px-4">
                    <p className="text-sm text-muted-foreground">Win Rate</p>
                    <p className="font-semibold font-mono">{instrument.winRate}%</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-muted-foreground">P/L</p>
                    <p className={`font-semibold font-mono ${isProfit ? "text-chart-2" : "text-chart-3"}`}>
                      {instrument.profitLoss}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
