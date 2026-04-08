import { useState, useCallback } from "react";
import { FilterState } from "@/types";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import HeroSection from "@/components/sections/HeroSection";
import TrustIndicators from "@/components/sections/TrustIndicators";
import StatsTrustBar from "@/components/sections/StatsTrustBar";
import NeighbourhoodFilter from "@/components/sections/NeighbourhoodFilter";
import FeaturedProperties from "@/components/sections/FeaturedProperties";
import WhyChooseUs from "@/components/sections/WhyChooseUs";
import Testimonials from "@/components/sections/Testimonials";
import FinalCTABanner from "@/components/sections/FinalCTABanner";

const defaultFilters: FilterState = {
  location: "all",
  propertyType: "all",
  budget: "all",
  neighbourhood: "all",
};

const Index = () => {
  const [filters, setFilters] = useState<FilterState>(defaultFilters);

  const handleNeighbourhoodSelect = useCallback((id: string) => {
    setFilters((prev) => ({
      ...prev,
      neighbourhood: id,
      location: id === "all" ? "all" : id,
    }));
  }, []);

  return (
    <div className="min-h-screen">
      <Navbar />
      <HeroSection />
      <TrustIndicators />
      <StatsTrustBar />
      <NeighbourhoodFilter
        selected={filters.neighbourhood}
        onSelect={handleNeighbourhoodSelect}
      />
      <FeaturedProperties filters={filters} onFilterChange={setFilters} />
      <WhyChooseUs />
      <Testimonials />
      <FinalCTABanner />
      <Footer />
    </div>
  );
};

export default Index;
