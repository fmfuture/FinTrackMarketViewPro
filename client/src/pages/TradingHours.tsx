import { TradingHoursPlanner } from "@/components/TradingHoursPlanner";
import { Button } from "@/components/ui/button";
import { Save } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function TradingHours() {
  const { toast } = useToast();

  const handleSave = () => {
    console.log("Trading hours saved");
    toast({
      title: "Hours Saved",
      description: "Your trading hours have been saved successfully.",
    });
  };

  return (
    <div className="space-y-6 max-w-5xl">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-semibold" data-testid="text-trading-hours-title">Trading Hours</h1>
          <p className="text-muted-foreground">Set your intended trading hours across different timezones</p>
        </div>
        <Button onClick={handleSave} data-testid="button-save-hours">
          <Save className="h-4 w-4 mr-2" />
          Save Hours
        </Button>
      </div>

      <TradingHoursPlanner />
    </div>
  );
}
