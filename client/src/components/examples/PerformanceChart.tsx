import { PerformanceChart } from "../PerformanceChart";

export default function PerformanceChartExample() {
  const data = [
    { date: "Mon", value: 2400 },
    { date: "Tue", value: 1398 },
    { date: "Wed", value: 3800 },
    { date: "Thu", value: 3908 },
    { date: "Fri", value: 4800 },
  ];

  return (
    <div className="p-6 bg-background space-y-4">
      <PerformanceChart title="Weekly P/L Performance" data={data} type="area" />
      <PerformanceChart title="Trade Volume" data={data} type="line" />
    </div>
  );
}
