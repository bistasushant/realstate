import { motion } from "framer-motion";

interface NeighbourhoodPillProps {
  name: string;
  count: number;
  isActive: boolean;
  onClick: () => void;
}

const NeighbourhoodPill = ({ name, count, isActive, onClick }: NeighbourhoodPillProps) => (
  <motion.button
    whileHover={{ scale: 1.02 }}
    whileTap={{ scale: 0.98 }}
    onClick={onClick}
    className={`inline-flex items-center gap-2 whitespace-nowrap rounded-full px-5 py-2.5 text-sm font-medium transition-colors ${
      isActive
        ? "bg-primary text-primary-foreground shadow-sm"
        : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
    }`}
  >
    {name}
    <span className={`text-xs ${isActive ? "text-primary-foreground/70" : "text-muted-foreground"}`}>
      {count}
    </span>
  </motion.button>
);

export default NeighbourhoodPill;
