import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Download, RefreshCw, Palette, ZoomIn, Undo2, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import BeforeAfterSlider from "./BeforeAfterSlider";

interface ResultViewerProps {
  originalImage: string;
  processedImage: string;
  onReset: () => void;
}

type ImageFormat = "png" | "jpg" | "webp";

const backgroundOptions = [
  { id: "transparent", label: "Transparent", color: "transparent", pattern: true },
  { id: "white", label: "White", color: "#ffffff" },
  { id: "black", label: "Black", color: "#0f172a" },
  { id: "blue", label: "Blue", color: "#2563eb" },
  { id: "green", label: "Green", color: "#22c55e" },
  { id: "pink", label: "Pink", color: "#ec4899" },
];

const ResultViewer = ({ originalImage, processedImage, onReset }: ResultViewerProps) => {
  const [selectedBg, setSelectedBg] = useState("transparent");
  const [selectedFormat, setSelectedFormat] = useState<ImageFormat>("png");
  const [showSlider, setShowSlider] = useState(true);
  const [isDownloading, setIsDownloading] = useState(false);

  const handleDownload = useCallback(async () => {
    setIsDownloading(true);
    
    try {
      // Create a canvas to composite the image with background
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      if (!ctx) throw new Error('Could not get canvas context');

      // Load the processed image
      const img = new Image();
      img.crossOrigin = 'anonymous';
      
      await new Promise<void>((resolve, reject) => {
        img.onload = () => resolve();
        img.onerror = reject;
        img.src = processedImage;
      });

      canvas.width = img.width;
      canvas.height = img.height;

      // Draw background if not transparent (or if format doesn't support transparency)
      const bgOption = backgroundOptions.find(bg => bg.id === selectedBg);
      const needsBackground = selectedBg !== "transparent" || selectedFormat === "jpg";
      
      if (needsBackground) {
        ctx.fillStyle = selectedBg === "transparent" ? "#ffffff" : (bgOption?.color || "#ffffff");
        ctx.fillRect(0, 0, canvas.width, canvas.height);
      }

      // Draw the processed image
      ctx.drawImage(img, 0, 0);

      // Get the appropriate mime type and extension
      const mimeTypes: Record<ImageFormat, string> = {
        png: 'image/png',
        jpg: 'image/jpeg',
        webp: 'image/webp',
      };

      const quality = selectedFormat === 'png' ? undefined : 0.92;
      const dataUrl = canvas.toDataURL(mimeTypes[selectedFormat], quality);

      // Download the image
      const link = document.createElement('a');
      link.href = dataUrl;
      link.download = `bgRemove-result.${selectedFormat}`;
      link.click();
    } catch (error) {
      console.error('Download failed:', error);
    } finally {
      setIsDownloading(false);
    }
  }, [processedImage, selectedBg, selectedFormat]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.5 }}
      className="w-full max-w-5xl mx-auto"
    >
      {/* Action Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="sm" onClick={onReset}>
            <Undo2 className="w-4 h-4 mr-2" />
            New Image
          </Button>
          <Button 
            variant={showSlider ? "secondary" : "ghost"} 
            size="sm"
            onClick={() => setShowSlider(!showSlider)}
          >
            <ZoomIn className="w-4 h-4 mr-2" />
            Compare
          </Button>
        </div>

        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm">
            <RefreshCw className="w-4 h-4 mr-2" />
            Refine
          </Button>
          <Button 
            variant="hero" 
            size="default"
            onClick={handleDownload}
            disabled={isDownloading}
          >
            {isDownloading ? (
              <>
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                >
                  <RefreshCw className="w-4 h-4" />
                </motion.div>
                Downloading...
              </>
            ) : (
              <>
                <Download className="w-4 h-4" />
                Download HD
              </>
            )}
          </Button>
        </div>
      </div>

      {/* Main Viewer */}
      <div className="glass-card p-6 mb-6">
        <AnimatePresence mode="wait">
          {showSlider ? (
            <motion.div
              key="slider"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <BeforeAfterSlider 
                beforeImage={originalImage} 
                afterImage={processedImage} 
              />
            </motion.div>
          ) : (
            <motion.div
              key="result"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="relative aspect-[4/3] max-w-3xl mx-auto rounded-2xl overflow-hidden"
              style={{
                background: selectedBg === "transparent" 
                  ? "repeating-conic-gradient(#e5e5e5 0% 25%, #f5f5f5 0% 50%)"
                  : backgroundOptions.find(bg => bg.id === selectedBg)?.color,
                backgroundSize: selectedBg === "transparent" ? "20px 20px" : undefined,
              }}
            >
              <img
                src={processedImage}
                alt="Result"
                className="w-full h-full object-contain"
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Background Options */}
      <div className="glass-card p-4">
        <div className="flex items-center gap-4 flex-wrap">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Palette className="w-4 h-4" />
            <span>Background:</span>
          </div>
          
          <div className="flex items-center gap-2">
            {backgroundOptions.map((bg) => (
              <button
                key={bg.id}
                onClick={() => setSelectedBg(bg.id)}
                className={`w-8 h-8 rounded-lg border-2 transition-all duration-200 ${
                  selectedBg === bg.id 
                    ? "border-primary ring-2 ring-primary/30 scale-110" 
                    : "border-border hover:border-primary/50"
                }`}
                style={{
                  background: bg.pattern 
                    ? "repeating-conic-gradient(#d4d4d4 0% 25%, #ffffff 0% 50%)"
                    : bg.color,
                  backgroundSize: bg.pattern ? "8px 8px" : undefined,
                }}
                title={bg.label}
              >
                {selectedBg === bg.id && (
                  <Check className="w-4 h-4 mx-auto text-primary-foreground mix-blend-difference" />
                )}
              </button>
            ))}
          </div>

          <div className="ml-auto flex items-center gap-2">
            <span className="text-sm text-muted-foreground">Format:</span>
            <Button 
              variant={selectedFormat === "png" ? "secondary" : "ghost"} 
              size="sm" 
              className="text-xs"
              onClick={() => setSelectedFormat("png")}
            >
              PNG
            </Button>
            <Button 
              variant={selectedFormat === "jpg" ? "secondary" : "ghost"} 
              size="sm" 
              className="text-xs"
              onClick={() => setSelectedFormat("jpg")}
            >
              JPG
            </Button>
            <Button 
              variant={selectedFormat === "webp" ? "secondary" : "ghost"} 
              size="sm" 
              className="text-xs"
              onClick={() => setSelectedFormat("webp")}
            >
              WebP
            </Button>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default ResultViewer;
