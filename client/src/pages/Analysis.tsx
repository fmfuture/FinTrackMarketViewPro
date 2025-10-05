import { AnalysisUploader } from "@/components/AnalysisUploader";
import { Button } from "@/components/ui/button";
import { Save } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function Analysis() {
  const { toast } = useToast();

  const handleSave = () => {
    console.log("Analysis saved");
    toast({
      title: "Analysis Saved",
      description: "Your trade analysis has been saved successfully.",
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-semibold" data-testid="text-analysis-title">Trade Analysis</h1>
          <p className="text-muted-foreground">Upload pre and post trade analysis screenshots</p>
        </div>
        <Button onClick={handleSave} data-testid="button-save-analysis">
          <Save className="h-4 w-4 mr-2" />
          Save Analysis
        </Button>
      </div>

      <AnalysisUploader />
    </div>
  );
}
