import { useState, useCallback } from "react";
import { AnimatePresence } from "framer-motion";
import { motion } from "framer-motion";
import { removeBackground } from "@imgly/background-removal";
import Navbar from "@/components/Navbar";
import UploadDropzone from "@/components/UploadDropzone";
import BeforeAfterSlider from "@/components/BeforeAfterSlider";
import ResultViewer from "@/components/ResultViewer";
import ProcessingOverlay from "@/components/ProcessingOverlay";
import FeatureCards from "@/components/FeatureCards";
import Footer from "@/components/Footer";

import demoBefore from "@/assets/demo-before.jpg";
import demoAfter from "@/assets/demo-after.png";

type AppState = "idle" | "processing" | "result";

const Index = () => {
  const [appState, setAppState] = useState<AppState>("idle");
  const [progress, setProgress] = useState(0);
  const [originalImage, setOriginalImage] = useState<string | null>(null);
  const [processedImage, setProcessedImage] = useState<string | null>(null);

  const handleFileSelect = useCallback(async (file: File) => {
    // Read the original image for display
    const reader = new FileReader();
    reader.onload = (e) => {
      const imageUrl = e.target?.result as string;
      setOriginalImage(imageUrl);
    };
    reader.readAsDataURL(file);

    setAppState("processing");
    setProgress(0);

    try {
      // Use the real background removal library
      const blob = await removeBackground(file, {
        progress: (key, current, total) => {
          // Calculate overall progress based on the processing stages
          const percentage = Math.round((current / total) * 100);
          setProgress(percentage);
        },
      });

      // Convert the resulting blob to a data URL
      const resultUrl = URL.createObjectURL(blob);
      setProcessedImage(resultUrl);
      setAppState("result");
    } catch (error) {
      console.error("Background removal failed:", error);
      // Reset to idle state on error
      setAppState("idle");
      setOriginalImage(null);
      setProgress(0);
    }
  }, []);

  const handleReset = useCallback(() => {
    // Clean up object URLs to prevent memory leaks
    if (processedImage && processedImage.startsWith("blob:")) {
      URL.revokeObjectURL(processedImage);
    }
    setAppState("idle");
    setOriginalImage(null);
    setProcessedImage(null);
    setProgress(0);
  }, [processedImage]);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section */}
      <main className="pt-32 pb-16 px-4">
        <div className="max-w-6xl mx-auto">
          {/* Hero Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-4 leading-tight">
              Remove Backgrounds
              <br />
              <span className="text-primary">in Seconds</span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
              100% automatic, AI-powered background removal. No clicks, no editing — just magic.
            </p>
          </motion.div>

          {/* Main Content Area */}
          <AnimatePresence mode="wait">
            {appState === "idle" && (
              <motion.div
                key="idle"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <UploadDropzone onFileSelect={handleFileSelect} />

                {/* Demo Section */}
                <motion.div
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.3 }}
                  className="mt-20"
                >
                  <div className="text-center mb-8">
                    <p className="text-sm font-medium text-muted-foreground uppercase tracking-wide">
                      See the magic
                    </p>
                    <h2 className="text-2xl font-bold text-foreground mt-2">
                      Drag the slider to compare
                    </h2>
                  </div>
                  <BeforeAfterSlider 
                    beforeImage={demoBefore} 
                    afterImage={demoAfter} 
                  />
                </motion.div>
              </motion.div>
            )}

            {appState === "result" && originalImage && processedImage && (
              <ResultViewer
                originalImage={originalImage}
                processedImage={processedImage}
                onReset={handleReset}
              />
            )}
          </AnimatePresence>
        </div>
      </main>

      {/* Processing Overlay */}
      <AnimatePresence>
        {appState === "processing" && (
          <ProcessingOverlay progress={Math.min(progress, 100)} />
        )}
      </AnimatePresence>

      {/* Features Section */}
      {appState === "idle" && <FeatureCards />}

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default Index;
