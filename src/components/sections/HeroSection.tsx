import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const HeroSection = () => (
  <section className="relative flex min-h-[85vh] items-center overflow-hidden">
    <div
      className="absolute inset-0 bg-cover bg-center"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=1600&q=80')",
      }}
    />
    <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-black/30" />

    <div className="container relative mx-auto px-4">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="max-w-2xl"
      >
        <h1 className="font-heading text-4xl font-bold leading-tight text-white md:text-5xl lg:text-6xl">
          Find Your Perfect
          <br />
          Home in Dubai
        </h1>
        <p className="mt-6 max-w-lg text-lg leading-relaxed text-white/80">
          Verified rentals across Dubai's best neighbourhoods. Transparent
          pricing, fast move-in, and zero hidden fees.
        </p>
        <div className="mt-8 flex flex-wrap gap-4">
          <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
            <Button size="lg" className="gap-2 rounded-lg text-base">
              Browse Properties <ArrowRight className="h-4 w-4" />
            </Button>
          </motion.div>
          <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
            <Button
              size="lg"
              variant="outline"
              className="rounded-lg border-white/30 text-base hover:bg-white/10 hover:text-white transition-colors duration-300"
            >
              List Your Property
            </Button>
          </motion.div>
        </div>
      </motion.div>
    </div>
  </section>
);

export default HeroSection;
