import { STATS } from "@/data/constants";
import StatItem from "@/components/common/StatItem";

const StatsTrustBar = () => (
  <section className="border-b bg-secondary/50 py-16">
    <div className="container mx-auto grid grid-cols-2 gap-8 px-4 md:grid-cols-4">
      {STATS.map((stat) => (
        <StatItem key={stat.label} {...stat} />
      ))}
    </div>
  </section>
);

export default StatsTrustBar;
