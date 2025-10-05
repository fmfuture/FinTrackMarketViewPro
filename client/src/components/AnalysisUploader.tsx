import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Upload, X, ZoomIn } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

const TIMEFRAMES = [
  "Monthly",
  "Weekly", 
  "Daily",
  "4-Hour",
  "1-Hour",
  "15-Minute",
  "5-Minute",
  "3-Minute",
  "1-Minute"
];

interface UploadedImage {
  timeframe: string;
  url: string;
}

export function AnalysisUploader() {
  const [uploads, setUploads] = useState<UploadedImage[]>([]);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const handleUpload = (timeframe: string) => {
    console.log(`Upload triggered for ${timeframe}`);
    setUploads([...uploads, { timeframe, url: `https://via.placeholder.com/400x300?text=${timeframe}` }]);
  };

  const handleRemove = (index: number) => {
    setUploads(uploads.filter((_, i) => i !== index));
  };

  return (
    <>
      <Card data-testid="card-analysis-uploader">
        <CardHeader>
          <CardTitle>Pre & Post Trade Analysis</CardTitle>
          <p className="text-sm text-muted-foreground">
            Upload screenshots of your market analysis for different timeframes
          </p>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {TIMEFRAMES.map((timeframe) => {
              const uploaded = uploads.find(u => u.timeframe === timeframe);
              return (
                <div key={timeframe} className="space-y-2">
                  <div className="text-xs font-medium text-muted-foreground">{timeframe}</div>
                  {uploaded ? (
                    <div className="relative group rounded-md overflow-hidden border aspect-video">
                      <img src={uploaded.url} alt={timeframe} className="w-full h-full object-cover" />
                      <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                        <Button
                          size="icon"
                          variant="secondary"
                          onClick={() => setSelectedImage(uploaded.url)}
                          data-testid={`button-zoom-${timeframe}`}
                        >
                          <ZoomIn className="h-4 w-4" />
                        </Button>
                        <Button
                          size="icon"
                          variant="destructive"
                          onClick={() => handleRemove(uploads.indexOf(uploaded))}
                          data-testid={`button-remove-${timeframe}`}
                        >
                          <X className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  ) : (
                    <Button
                      variant="outline"
                      className="w-full aspect-video flex flex-col gap-2"
                      onClick={() => handleUpload(timeframe)}
                      data-testid={`button-upload-${timeframe}`}
                    >
                      <Upload className="h-5 w-5" />
                      <span className="text-xs">Upload</span>
                    </Button>
                  )}
                </div>
              );
            })}
          </div>
          <div className="pt-2 border-t">
            <Badge variant="secondary" data-testid="badge-upload-count">
              {uploads.length} of {TIMEFRAMES.length} uploaded
            </Badge>
          </div>
        </CardContent>
      </Card>

      {selectedImage && (
        <div
          className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
          data-testid="modal-image-preview"
        >
          <div className="relative max-w-4xl w-full">
            <Button
              size="icon"
              variant="secondary"
              className="absolute top-2 right-2"
              onClick={() => setSelectedImage(null)}
              data-testid="button-close-preview"
            >
              <X className="h-4 w-4" />
            </Button>
            <img src={selectedImage} alt="Preview" className="w-full rounded-md" />
          </div>
        </div>
      )}
    </>
  );
}
