import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const FinalCTABanner = () => (
  <section className="bg-primary py-20">
    <div className="container mx-auto px-4 text-center">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <h2 className="font-heading text-3xl font-bold text-primary-foreground md:text-4xl lg:text-5xl">
          Ready to Find Your Home?
        </h2>
        <p className="mx-auto mt-4 max-w-lg text-lg text-primary-foreground/80">
          Join thousands of happy tenants who found their perfect rental in
          Dubai.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
            <Button
              size="lg"
              variant="secondary"
              className="gap-2 rounded-lg text-base"
            >
              Browse Properties <ArrowRight className="h-4 w-4" />
            </Button>
          </motion.div>
          <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
            <Button
              size="lg"
              variant="outline"
              className="rounded-lg border-primary-foreground/30 text-base hover:bg-primary-foreground/10 hover:text-primary-foreground transition-colors duration-300"
            >
              Contact Us
            </Button>
          </motion.div>
        </div>
      </motion.div>
    </div>
  </section>
);

export default FinalCTABanner;
