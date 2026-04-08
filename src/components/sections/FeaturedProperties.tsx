import { useMemo, useState, useEffect } from "react";
import { Property, FilterState, SortOption } from "@/types";
import { PROPERTIES, SORT_OPTIONS } from "@/data/constants";
import PropertyCard from "@/components/cards/PropertyCard";
import SearchBar from "@/components/common/SearchBar";
import SectionHeading from "@/components/common/SectionHeading";
import { Skeleton } from "@/components/ui/skeleton";
import { SearchX, SlidersHorizontal } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface FeaturedPropertiesProps {
  filters: FilterState;
  onFilterChange: (filters: FilterState) => void;
}

const parseBudget = (budget: string): [number, number] => {
  if (budget === "all") return [0, Infinity];
  if (budget === "20000+") return [20000, Infinity];
  const [min, max] = budget.split("-").map(Number);
  return [min, max];
};

const FeaturedProperties = ({ filters, onFilterChange }: FeaturedPropertiesProps) => {
  const [loading, setLoading] = useState(true);
  const [sort, setSort] = useState<SortOption>("default");

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 600);
    return () => clearTimeout(t);
  }, []);

  const filtered = useMemo(() => {
    let results = PROPERTIES.filter((p: Property) => {
      if (filters.location !== "all" && p.neighbourhood !== filters.location) return false;
      if (filters.propertyType !== "all" && p.type !== filters.propertyType) return false;
      if (filters.neighbourhood !== "all" && p.neighbourhood !== filters.neighbourhood) return false;
      const [min, max] = parseBudget(filters.budget);
      if (p.price < min || p.price > max) return false;
      return true;
    });

    switch (sort) {
      case "price-asc":
        results = [...results].sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        results = [...results].sort((a, b) => b.price - a.price);
        break;
      case "newest":
        results = [...results].sort((a, b) =>
          a.badges.includes("Newly Listed") ? -1 : b.badges.includes("Newly Listed") ? 1 : 0
        );
        break;
      case "best-value":
        results = [...results].sort((a, b) =>
          a.badges.includes("Great Value") ? -1 : b.badges.includes("Great Value") ? 1 : 0
        );
        break;
    }

    return results;
  }, [filters, sort]);

  const handleClearFilters = () => {
    onFilterChange({
      location: "all",
      propertyType: "all",
      budget: "all",
      neighbourhood: "all",
    });
  };

  return (
    <section id="properties" className="bg-secondary/30 py-20">
      <div className="container mx-auto px-4">
        <SectionHeading
          title="Featured Properties"
          subtitle="Hand-picked rentals across Dubai's most sought-after locations."
        />

        {/* Search bar - sticky on mobile */}
        <div className="mb-6 md:mb-10 sticky top-16 z-30 -mx-4 px-4 py-3 bg-secondary/30 backdrop-blur-sm md:static md:mx-0 md:px-0 md:py-0 md:bg-transparent md:backdrop-blur-none">
          <SearchBar filters={filters} onFilterChange={onFilterChange} />
        </div>

        {/* Sort & count row */}
        {!loading && (
          <div className="mb-6 flex items-center justify-between">
            <p className="text-sm text-muted-foreground">
              {filtered.length} {filtered.length === 1 ? "property" : "properties"} found
            </p>
            <div className="flex items-center gap-2">
              <SlidersHorizontal className="h-4 w-4 text-muted-foreground" />
              <Select value={sort} onValueChange={(v) => setSort(v as SortOption)}>
                <SelectTrigger className="h-9 w-[180px] text-sm">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {SORT_OPTIONS.map((opt) => (
                    <SelectItem key={opt.value} value={opt.value}>
                      {opt.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        )}

        {loading ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="overflow-hidden rounded-xl border bg-card">
                <Skeleton className="aspect-[4/3] w-full" />
                <div className="p-5 space-y-3">
                  <Skeleton className="h-6 w-3/4" />
                  <Skeleton className="h-4 w-1/2" />
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-10 w-full" />
                </div>
              </div>
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <SearchX className="h-12 w-12 text-muted-foreground/50" />
            <h3 className="mt-4 font-heading text-2xl font-semibold text-foreground">
              No homes match your filters
            </h3>
            <p className="mt-3 max-w-sm text-sm text-muted-foreground leading-relaxed">
              Try these suggestions:
            </p>
            <ul className="mt-2 space-y-1 text-sm text-muted-foreground">
              <li>• Increase your budget range</li>
              <li>• Change the location</li>
              <li>• Try a different property type</li>
            </ul>
            <button
              onClick={handleClearFilters}
              className="mt-6 rounded-lg bg-primary px-6 py-2.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
            >
              Clear all filters
            </button>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((property, i) => (
              <PropertyCard key={property.id} property={property} index={i} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default FeaturedProperties;
