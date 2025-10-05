import { TradeEntryForm } from "@/components/TradeEntryForm";
import { TradeTable } from "@/components/TradeTable";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];

export default function TradeLogging() {
  const trades = [
    {
      id: "1",
      ticket: "123456",
      openTime: "09:30",
      type: "Buy",
      size: "0.50",
      item: "EUR/USD",
      openPrice: "1.0842",
      closePrice: "1.0865",
      profitLoss: "$115.00",
      pips: "23.0"
    },
    {
      id: "2",
      ticket: "123457",
      openTime: "11:15",
      type: "Sell",
      size: "0.30",
      item: "GBP/USD",
      openPrice: "1.2654",
      closePrice: "1.2670",
      profitLoss: "$-48.00",
      pips: "-16.0"
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-semibold" data-testid="text-trade-logging-title">Trade Logging</h1>
        <p className="text-muted-foreground">Log and review your daily trades</p>
      </div>

      <Tabs defaultValue="Monday" className="space-y-4">
        <TabsList>
          {DAYS.map((day) => (
            <TabsTrigger key={day} value={day} data-testid={`tab-${day.toLowerCase()}`}>
              {day}
            </TabsTrigger>
          ))}
        </TabsList>

        {DAYS.map((day) => (
          <TabsContent key={day} value={day} className="space-y-4">
            <TradeEntryForm />
            <div>
              <h3 className="text-lg font-semibold mb-4">{day}'s Trades</h3>
              <TradeTable trades={trades} />
            </div>
          </TabsContent>
        ))}
      </Tabs>
    </div>
  );
}
