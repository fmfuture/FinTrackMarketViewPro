import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];
const TRADE_TYPES = ["Buy", "Sell"];

export function TradeEntryForm() {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    day: "",
    ticket: "",
    openTime: "",
    type: "",
    size: "",
    item: "",
    openPrice: "",
    stopLoss: "",
    takeProfit: "",
    closeTime: "",
    closePrice: "",
    commission: "",
    swap: "",
    profitLoss: "",
    pips: "",
    duration: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Trade entry submitted:", formData);
    toast({
      title: "Trade Logged",
      description: "Your trade has been successfully recorded.",
    });
  };

  const handleChange = (field: string, value: string) => {
    setFormData({ ...formData, [field]: value });
  };

  return (
    <Card data-testid="card-trade-entry">
      <CardHeader>
        <CardTitle>Log Trade Entry</CardTitle>
        <p className="text-sm text-muted-foreground">
          Record details of your daily trades
        </p>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="day">Day of Week</Label>
              <Select value={formData.day} onValueChange={(value) => handleChange("day", value)}>
                <SelectTrigger id="day" data-testid="select-day">
                  <SelectValue placeholder="Select day" />
                </SelectTrigger>
                <SelectContent>
                  {DAYS.map((day) => (
                    <SelectItem key={day} value={day}>{day}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="ticket">Ticket Number</Label>
              <Input
                id="ticket"
                value={formData.ticket}
                onChange={(e) => handleChange("ticket", e.target.value)}
                placeholder="e.g., 123456"
                data-testid="input-ticket"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="openTime">Open Time</Label>
              <Input
                id="openTime"
                type="time"
                value={formData.openTime}
                onChange={(e) => handleChange("openTime", e.target.value)}
                data-testid="input-open-time"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="type">Type</Label>
              <Select value={formData.type} onValueChange={(value) => handleChange("type", value)}>
                <SelectTrigger id="type" data-testid="select-type">
                  <SelectValue placeholder="Select type" />
                </SelectTrigger>
                <SelectContent>
                  {TRADE_TYPES.map((type) => (
                    <SelectItem key={type} value={type}>{type}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="size">Position Size</Label>
              <Input
                id="size"
                type="number"
                step="0.01"
                value={formData.size}
                onChange={(e) => handleChange("size", e.target.value)}
                placeholder="0.00"
                data-testid="input-size"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="item">Instrument</Label>
              <Input
                id="item"
                value={formData.item}
                onChange={(e) => handleChange("item", e.target.value)}
                placeholder="e.g., EUR/USD"
                data-testid="input-item"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="openPrice">Open Price</Label>
              <Input
                id="openPrice"
                type="number"
                step="0.00001"
                value={formData.openPrice}
                onChange={(e) => handleChange("openPrice", e.target.value)}
                placeholder="0.00000"
                data-testid="input-open-price"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="stopLoss">Stop Loss (Optional)</Label>
              <Input
                id="stopLoss"
                type="number"
                step="0.00001"
                value={formData.stopLoss}
                onChange={(e) => handleChange("stopLoss", e.target.value)}
                placeholder="0.00000"
                data-testid="input-stop-loss"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="takeProfit">Take Profit (Optional)</Label>
              <Input
                id="takeProfit"
                type="number"
                step="0.00001"
                value={formData.takeProfit}
                onChange={(e) => handleChange("takeProfit", e.target.value)}
                placeholder="0.00000"
                data-testid="input-take-profit"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="closeTime">Close Time</Label>
              <Input
                id="closeTime"
                type="time"
                value={formData.closeTime}
                onChange={(e) => handleChange("closeTime", e.target.value)}
                data-testid="input-close-time"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="closePrice">Close Price</Label>
              <Input
                id="closePrice"
                type="number"
                step="0.00001"
                value={formData.closePrice}
                onChange={(e) => handleChange("closePrice", e.target.value)}
                placeholder="0.00000"
                data-testid="input-close-price"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="commission">Commission</Label>
              <Input
                id="commission"
                type="number"
                step="0.01"
                value={formData.commission}
                onChange={(e) => handleChange("commission", e.target.value)}
                placeholder="0.00"
                data-testid="input-commission"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="swap">Rollover Swap</Label>
              <Input
                id="swap"
                type="number"
                step="0.01"
                value={formData.swap}
                onChange={(e) => handleChange("swap", e.target.value)}
                placeholder="0.00"
                data-testid="input-swap"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="profitLoss">Trade P/L</Label>
              <Input
                id="profitLoss"
                type="number"
                step="0.01"
                value={formData.profitLoss}
                onChange={(e) => handleChange("profitLoss", e.target.value)}
                placeholder="0.00"
                data-testid="input-profit-loss"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="pips">Pips</Label>
              <Input
                id="pips"
                type="number"
                step="0.1"
                value={formData.pips}
                onChange={(e) => handleChange("pips", e.target.value)}
                placeholder="0.0"
                data-testid="input-pips"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="duration">Duration (seconds)</Label>
              <Input
                id="duration"
                type="number"
                value={formData.duration}
                onChange={(e) => handleChange("duration", e.target.value)}
                placeholder="0"
                data-testid="input-duration"
              />
            </div>
          </div>

          <Button type="submit" className="w-full" data-testid="button-submit-trade">
            Log Trade
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
