import { WatchlistCard } from "../WatchlistCard";

export default function WatchlistCardExample() {
  const watchlistItems = [
    { symbol: "EUR/USD", name: "Euro / US Dollar", price: "1.0842", change: 0.0023, changePercent: 2.15 },
    { symbol: "GBP/USD", name: "British Pound / US Dollar", price: "1.2654", change: -0.0012, changePercent: -0.95 },
    { symbol: "USD/JPY", name: "US Dollar / Japanese Yen", price: "149.82", change: 0.45, changePercent: 0.30 },
    { symbol: "GOLD", name: "Gold Spot", price: "2,041.50", change: 12.30, changePercent: 0.61 },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-6 bg-background">
      {watchlistItems.map((item) => (
        <WatchlistCard key={item.symbol} {...item} />
      ))}
    </div>
  );
}
