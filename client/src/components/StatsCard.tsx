import { Card, CardContent } from "@/components/ui/card";
import { ArrowUpRight, ArrowDownRight, Minus } from "lucide-react";
import { cn } from "@/lib/utils";

interface StatsCardProps {
  label: string;
  value: string | number;
  change?: number;
  prefix?: string;
  suffix?: string;
  trend?: "up" | "down" | "neutral";
  className?: string;
}

export function StatsCard({
  label,
  value,
  change,
  prefix = "",
  suffix = "",
  trend,
  className,
}: StatsCardProps) {
  const getTrendColor = () => {
    if (trend === "up") return "text-chart-2";
    if (trend === "down") return "text-chart-3";
    return "text-muted-foreground";
  };

  const TrendIcon = trend === "up" ? ArrowUpRight : trend === "down" ? ArrowDownRight : Minus;

  return (
    <Card className={cn("overflow-hidden", className)} data-testid="card-stats">
      <CardContent className="p-6">
        <div className="flex flex-col gap-1">
          <p className="text-sm font-medium text-muted-foreground" data-testid="text-stats-label">
            {label}
          </p>
          <div className="flex items-baseline gap-2">
            <p className="text-2xl font-semibold font-mono" data-testid="text-stats-value">
              {prefix}{value}{suffix}
            </p>
            {change !== undefined && (
              <div className={cn("flex items-center text-sm font-medium", getTrendColor())} data-testid="text-stats-change">
                <TrendIcon className="h-4 w-4" />
                <span>{Math.abs(change)}%</span>
              </div>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
