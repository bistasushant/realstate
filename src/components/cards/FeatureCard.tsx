import { Feature } from "@/types";
import { ShieldCheck, BadgeDollarSign, Zap, Map } from "lucide-react";
import { motion } from "framer-motion";

const iconMap: Record<string, React.ElementType> = {
  ShieldCheck,
  BadgeDollarSign,
  Zap,
  Map,
};

interface FeatureCardProps {
  feature: Feature;
  index?: number;
}

const FeatureCard = ({ feature, index = 0 }: FeatureCardProps) => {
  const Icon = iconMap[feature.icon] || ShieldCheck;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      className="rounded-xl border bg-card p-6"
    >
      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
        <Icon className="h-6 w-6 text-primary" />
      </div>
      <h3 className="mt-4 font-heading text-xl font-semibold text-foreground">{feature.title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{feature.description}</p>
    </motion.div>
  );
};

export default FeatureCard;
