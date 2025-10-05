import { StatsCard } from "../StatsCard";

export default function StatsCardExample() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 p-6 bg-background">
      <StatsCard 
        label="Total Trades Today" 
        value={23} 
        change={12} 
        trend="up" 
      />
      <StatsCard 
        label="Today's P/L" 
        value="1,245.50" 
        prefix="$" 
        change={8.5} 
        trend="up" 
      />
      <StatsCard 
        label="Win Rate" 
        value={67} 
        suffix="%" 
        change={3} 
        trend="up" 
      />
      <StatsCard 
        label="Active Positions" 
        value={5} 
        trend="neutral" 
      />
    </div>
  );
}
