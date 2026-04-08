import { motion } from "framer-motion";

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  align?: "left" | "center";
}

const SectionHeading = ({ title, subtitle, align = "center" }: SectionHeadingProps) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5 }}
    className={`mb-12 ${align === "center" ? "text-center" : "text-left"}`}
  >
    <h2 className="font-heading text-3xl font-semibold tracking-tight text-foreground md:text-4xl lg:text-5xl">
      {title}
    </h2>
    {subtitle && (
      <p className="mt-4 max-w-2xl text-lg text-muted-foreground mx-auto">
        {subtitle}
      </p>
    )}
  </motion.div>
);

export default SectionHeading;
