import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";

interface ProcessingOverlayProps {
  progress: number;
}

const ProcessingOverlay = ({ progress }: ProcessingOverlayProps) => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-sm"
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="glass-card p-8 max-w-md w-full mx-4 text-center"
      >
        {/* Animated Icon */}
        <div className="relative w-24 h-24 mx-auto mb-6">
          <motion.div
            animate={{ 
              rotate: 360,
              scale: [1, 1.1, 1]
            }}
            transition={{ 
              rotate: { duration: 3, repeat: Infinity, ease: "linear" },
              scale: { duration: 1.5, repeat: Infinity }
            }}
            className="w-24 h-24 rounded-full bg-primary/10 flex items-center justify-center"
          >
            <Sparkles className="w-10 h-10 text-primary" />
          </motion.div>
          
          {/* Orbiting dots */}
          {[0, 1, 2].map((i) => (
            <motion.div
              key={i}
              className="absolute w-3 h-3 rounded-full bg-primary"
              animate={{
                rotate: 360,
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "linear",
                delay: i * 0.3,
              }}
              style={{
                top: "50%",
                left: "50%",
                marginTop: "-6px",
                marginLeft: "-6px",
                transformOrigin: "6px 40px",
              }}
            />
          ))}
        </div>

        <h3 className="text-xl font-bold text-foreground mb-2">
          Removing Background...
        </h3>
        <p className="text-muted-foreground mb-6">
          Our AI is analyzing your image
        </p>

        {/* Progress Bar */}
        <div className="w-full h-2 bg-muted rounded-full overflow-hidden mb-2">
          <motion.div
            className="h-full bg-primary rounded-full"
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.3 }}
          />
        </div>
        <p className="text-sm text-muted-foreground">{Math.round(progress)}%</p>
      </motion.div>
    </motion.div>
  );
};

export default ProcessingOverlay;
