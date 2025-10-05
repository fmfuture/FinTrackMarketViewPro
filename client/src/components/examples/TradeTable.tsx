import { TradeTable } from "../TradeTable";

export default function TradeTableExample() {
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
    {
      id: "3",
      ticket: "123458",
      openTime: "14:20",
      type: "Buy",
      size: "1.00",
      item: "GOLD",
      openPrice: "2041.50",
      closePrice: "2045.80",
      profitLoss: "$430.00",
      pips: "43.0"
    },
  ];

  return (
    <div className="p-6 bg-background">
      <TradeTable trades={trades} />
    </div>
  );
}
