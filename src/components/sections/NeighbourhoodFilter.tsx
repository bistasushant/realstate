import { NEIGHBOURHOODS } from "@/data/constants";
import NeighbourhoodPill from "@/components/common/NeighbourhoodPill";
import SectionHeading from "@/components/common/SectionHeading";

interface NeighbourhoodFilterProps {
  selected: string;
  onSelect: (id: string) => void;
}

const NeighbourhoodFilter = ({ selected, onSelect }: NeighbourhoodFilterProps) => (
  <section id="neighbourhoods" className="bg-background py-20">
    <div className="container mx-auto px-4">
      <SectionHeading
        title="Explore by Neighbourhood"
        subtitle="Find the area that fits your lifestyle — from buzzing marina fronts to quiet family communities."
      />
      <div className="flex flex-wrap justify-center gap-3">
        {NEIGHBOURHOODS.map((n) => (
          <NeighbourhoodPill
            key={n.id}
            name={n.name}
            count={n.count}
            isActive={selected === n.id}
            onClick={() => onSelect(n.id)}
          />
        ))}
      </div>
    </div>
  </section>
);

export default NeighbourhoodFilter;
