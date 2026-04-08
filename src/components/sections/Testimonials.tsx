import { TESTIMONIALS } from "@/data/constants";
import TestimonialCard from "@/components/cards/TestimonialCard";
import SectionHeading from "@/components/common/SectionHeading";

const Testimonials = () => (
  <section id="reviews" className="bg-secondary/30 py-20">
    <div className="container mx-auto px-4">
      <SectionHeading
        title="What Tenants Say"
        subtitle="Real stories from real people who found their home through DubaiNest."
      />
      <div className="grid gap-6 md:grid-cols-3">
        {TESTIMONIALS.map((t, i) => (
          <TestimonialCard key={t.id} testimonial={t} index={i} />
        ))}
      </div>
    </div>
  </section>
);

export default Testimonials;
