import { FEATURES } from "@/data/constants";
import FeatureCard from "@/components/cards/FeatureCard";
import SectionHeading from "@/components/common/SectionHeading";

const WhyChooseUs = () => (
  <section id="why-us" className="bg-background py-20">
    <div className="container mx-auto px-4">
      <SectionHeading
        title="Why Choose DubaiNest"
        subtitle="We do things differently — because renting a home shouldn't be stressful."
      />
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {FEATURES.map((feature, i) => (
          <FeatureCard key={feature.title} feature={feature} index={i} />
        ))}
      </div>
    </div>
  </section>
);

export default WhyChooseUs;
