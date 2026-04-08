import { ShieldCheck, Eye, Users } from "lucide-react";
import { motion } from "framer-motion";

const indicators = [
  { icon: ShieldCheck, text: "Verified listings only" },
  { icon: Eye, text: "No hidden fees" },
  { icon: Users, text: "Trusted by 2,000+ renters" },
];

const TrustIndicators = () => (
  <section className="border-b bg-background py-4">
    <div className="container mx-auto px-4">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.3 }}
        className="flex flex-wrap items-center justify-center gap-6 md:gap-10"
      >
        {indicators.map((item) => (
          <div key={item.text} className="flex items-center gap-2 text-sm text-muted-foreground">
            <item.icon className="h-4 w-4 text-green-600" />
            <span>{item.text}</span>
          </div>
        ))}
      </motion.div>
    </div>
  </section>
);

export default TrustIndicators;
