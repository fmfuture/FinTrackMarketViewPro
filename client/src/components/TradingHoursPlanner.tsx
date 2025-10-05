import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import { cn } from "@/lib/utils";
import { useState } from "react";

interface TimeSlot {
  hour: number;
  singapore: string;
  london: string;
  newYork: string;
}

export function TradingHoursPlanner() {
  const [selectedHours, setSelectedHours] = useState<Set<number>>(new Set());

  const timeSlots: TimeSlot[] = [];
  
  for (let i = 0; i < 120; i++) {
    const londonHour = (23 + i) % 24;
    const singaporeHour = (6 + i) % 24;
    const newYorkHour = (18 + i) % 24;
    
    const londonDay = i < 1 ? "Sun" : i < 25 ? "Mon" : i < 49 ? "Tue" : i < 73 ? "Wed" : i < 97 ? "Thu" : "Fri";
    const singaporeDay = i < 18 ? "Mon" : i < 42 ? "Tue" : i < 66 ? "Wed" : i < 90 ? "Thu" : "Fri";
    const newYorkDay = i < 6 ? "Sun" : i < 30 ? "Mon" : i < 54 ? "Tue" : i < 78 ? "Wed" : i < 102 ? "Thu" : "Fri";
    
    timeSlots.push({
      hour: i,
      singapore: `${singaporeDay} ${singaporeHour.toString().padStart(2, '0')}:00`,
      london: `${londonDay} ${londonHour.toString().padStart(2, '0')}:00`,
      newYork: `${newYorkDay} ${newYorkHour.toString().padStart(2, '0')}:00`,
    });
    
    if (i >= 94) break;
  }

  const handleToggle = (hour: number) => {
    const newSelected = new Set(selectedHours);
    if (newSelected.has(hour)) {
      newSelected.delete(hour);
    } else {
      newSelected.add(hour);
    }
    setSelectedHours(newSelected);
    console.log('Selected hours updated:', Array.from(newSelected));
  };

  return (
    <Card data-testid="card-trading-hours">
      <CardHeader>
        <CardTitle>Trading Hours Planner</CardTitle>
        <p className="text-sm text-muted-foreground">
          Select your intended trading hours for this week
        </p>
      </CardHeader>
      <CardContent>
        <div className="space-y-2">
          <div className="grid grid-cols-4 gap-2 pb-2 border-b font-semibold text-sm sticky top-0 bg-card">
            <div className="text-muted-foreground">Select</div>
            <div>Singapore</div>
            <div>London</div>
            <div>New York</div>
          </div>
          <div className="max-h-96 overflow-y-auto space-y-1">
            {timeSlots.map((slot) => (
              <div
                key={slot.hour}
                className={cn(
                  "grid grid-cols-4 gap-2 p-2 rounded-md hover-elevate",
                  selectedHours.has(slot.hour) && "bg-accent"
                )}
                data-testid={`row-time-${slot.hour}`}
              >
                <div className="flex items-center">
                  <Checkbox
                    checked={selectedHours.has(slot.hour)}
                    onCheckedChange={() => handleToggle(slot.hour)}
                    data-testid={`checkbox-hour-${slot.hour}`}
                  />
                </div>
                <div className="font-mono text-sm" data-testid={`text-singapore-${slot.hour}`}>{slot.singapore}</div>
                <div className="font-mono text-sm" data-testid={`text-london-${slot.hour}`}>{slot.london}</div>
                <div className="font-mono text-sm" data-testid={`text-newyork-${slot.hour}`}>{slot.newYork}</div>
              </div>
            ))}
          </div>
          <div className="pt-4 border-t">
            <Badge variant="secondary" data-testid="badge-selected-count">
              {selectedHours.size} hours selected
            </Badge>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
