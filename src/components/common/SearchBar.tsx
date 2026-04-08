import { FilterState } from "@/types";
import { LOCATIONS, PROPERTY_TYPES, BUDGET_OPTIONS } from "@/data/constants";
import { Search } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";

interface SearchBarProps {
  filters: FilterState;
  onFilterChange: (filters: FilterState) => void;
}

const SearchBar = ({ filters, onFilterChange }: SearchBarProps) => {
  const update = (key: keyof FilterState, value: string) => {
    onFilterChange({ ...filters, [key]: value });
  };

  return (
    <div className="flex flex-col gap-3 rounded-xl border bg-card p-4 shadow-md md:flex-row md:items-center md:gap-2">
      <Select value={filters.location} onValueChange={(v) => update("location", v)}>
        <SelectTrigger className="flex-1 min-h-[44px] md:min-h-[40px]">
          <SelectValue placeholder="Location" />
        </SelectTrigger>
        <SelectContent>
          {LOCATIONS.map((l) => (
            <SelectItem key={l.value} value={l.value}>{l.label}</SelectItem>
          ))}
        </SelectContent>
      </Select>

      <Select value={filters.propertyType} onValueChange={(v) => update("propertyType", v)}>
        <SelectTrigger className="flex-1 min-h-[44px] md:min-h-[40px]">
          <SelectValue placeholder="Property Type" />
        </SelectTrigger>
        <SelectContent>
          {PROPERTY_TYPES.map((t) => (
            <SelectItem key={t.value} value={t.value}>{t.label}</SelectItem>
          ))}
        </SelectContent>
      </Select>

      <Select value={filters.budget} onValueChange={(v) => update("budget", v)}>
        <SelectTrigger className="flex-1 min-h-[44px] md:min-h-[40px]">
          <SelectValue placeholder="Budget" />
        </SelectTrigger>
        <SelectContent>
          {BUDGET_OPTIONS.map((b) => (
            <SelectItem key={b.value} value={b.value}>{b.label}</SelectItem>
          ))}
        </SelectContent>
      </Select>

      <Button className="gap-2 rounded-lg min-h-[44px] md:min-h-[40px]" size="lg">
        <Search className="h-4 w-4" />
        Search
      </Button>
    </div>
  );
};

export default SearchBar;
