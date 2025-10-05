import { WeeklySummaryCard } from "../WeeklySummaryCard";

export default function WeeklySummaryCardExample() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 p-6 bg-background">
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
      <WeeklySummaryCard
        weekStartDate="Nov 18, 2024"
        totalTrades={52}
        buyPositions={30}
        sellPositions={22}
        totalProfitLoss="$3,120.00"
        winRate={70}
      />
    </div>
  );
}
