import { motion } from "framer-motion";
import { Zap, Shield, Wand2, Users, Download, Palette } from "lucide-react";

const features = [
  {
    icon: Zap,
    title: "Lightning Fast",
    description: "Remove backgrounds in under 5 seconds with our advanced AI technology.",
  },
  {
    icon: Shield,
    title: "Privacy First",
    description: "Your images are processed securely and deleted after 24 hours.",
  },
  {
    icon: Wand2,
    title: "AI-Powered",
    description: "Smart edge detection that handles hair, fur, and complex objects.",
  },
  {
    icon: Palette,
    title: "Custom Backgrounds",
    description: "Replace backgrounds with colors, gradients, or your own images.",
  },
  {
    icon: Download,
    title: "HD Downloads",
    description: "Export in full resolution PNG, JPG, or WebP format.",
  },
  {
    icon: Users,
    title: "Batch Processing",
    description: "Process up to 1000 images at once with our batch tool.",
  },
];

const FeatureCards = () => {
  return (
    <section className="py-24 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Why choose <span className="text-primary">bgRemove</span>?
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Professional background removal made simple. Trusted by millions of creators worldwide.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="glass-card p-6 hover-lift"
            >
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                <feature.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">
                {feature.title}
              </h3>
              <p className="text-muted-foreground">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeatureCards;
