import { useState } from "react";
import { Property, Badge } from "@/types";
import { MapPin, Bed, Bath, Maximize, Heart, ShieldCheck, Clock } from "lucide-react";
import { motion } from "framer-motion";

const badgeColors: Record<Badge, string> = {
  "Newly Listed": "bg-blue-50 text-blue-700",
  "Great Value": "bg-green-50 text-green-700",
  "Family Friendly": "bg-amber-50 text-amber-700",
  "Premium": "bg-purple-50 text-purple-700",
  "Furnished": "bg-slate-100 text-slate-700",
};

interface PropertyCardProps {
  property: Property;
  index?: number;
}

const PropertyCard = ({ property, index = 0 }: PropertyCardProps) => {
  const [liked, setLiked] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.08 }}
      className="group overflow-hidden rounded-xl border bg-card shadow-sm transition-all duration-300 hover:shadow-lg hover:-translate-y-1"
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={property.image}
          alt={property.name}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

        {/* Heart icon */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            setLiked(!liked);
          }}
          className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 backdrop-blur-sm transition-colors hover:bg-white"
        >
          <Heart
            className={`h-4 w-4 transition-colors ${liked ? "fill-primary text-primary" : "text-muted-foreground"}`}
          />
        </button>

        {/* Badges */}
        {property.badges.length > 0 && (
          <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
            {property.badges.map((badge) => (
              <span
                key={badge}
                className={`rounded-full px-2.5 py-1 text-xs font-medium ${badgeColors[badge]}`}
              >
                {badge}
              </span>
            ))}
          </div>
        )}
      </div>

      <div className="p-5">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-heading text-xl font-semibold text-foreground leading-tight">
            {property.name}
          </h3>
          {property.verified && (
            <span className="flex shrink-0 items-center gap-1 rounded-full bg-green-50 px-2 py-0.5 text-[11px] font-medium text-green-700">
              <ShieldCheck className="h-3 w-3" />
              Verified
            </span>
          )}
        </div>

        <div className="mt-2 flex items-center gap-1 text-sm text-muted-foreground">
          <MapPin className="h-3.5 w-3.5" />
          {property.location}
        </div>

        <div className="mt-4 flex items-center gap-4 text-sm text-muted-foreground">
          <span className="flex items-center gap-1">
            <Bed className="h-4 w-4" /> {property.beds === 0 ? "Studio" : `${property.beds} Bed`}
          </span>
          <span className="flex items-center gap-1">
            <Bath className="h-4 w-4" /> {property.baths} Bath
          </span>
          <span className="flex items-center gap-1">
            <Maximize className="h-4 w-4" /> {property.sqft.toLocaleString()} sqft
          </span>
        </div>

        <div className="mt-4 flex items-end justify-between border-t pt-4">
          <div>
            <span className="font-heading text-2xl font-bold text-foreground">
              {property.price.toLocaleString()} AED
            </span>
            <span className="text-sm text-muted-foreground">/month</span>
          </div>
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            View Details
          </motion.button>
        </div>

        {/* Realism details */}
        <div className="mt-3 flex items-center justify-between text-[11px] text-muted-foreground/70">
          {property.availability && (
            <span className="flex items-center gap-1">
              <span className="h-1.5 w-1.5 rounded-full bg-green-500" />
              {property.availability}
            </span>
          )}
          {property.updatedAgo && (
            <span className="flex items-center gap-1">
              <Clock className="h-3 w-3" />
              {property.updatedAgo}
            </span>
          )}
        </div>
      </div>
    </motion.div>
  );
};

export default PropertyCard;
