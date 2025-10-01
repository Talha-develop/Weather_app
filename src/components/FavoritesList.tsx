import React from "react";
import { motion } from "framer-motion";
import type { GeoLocation } from "../types";

type Props = {
  favorites: GeoLocation[];
  onSelect: (g: GeoLocation) => void;
  onRemove: (g: GeoLocation) => void;
};

export default function FavoritesList({
  favorites,
  onSelect,
  onRemove,
}: Props) {
  if (!favorites.length) return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="max-w-3xl mx-auto mt-8"
    >
      <h3 className="text-xl font-semibold mb-3">Favorites</h3>
      <div className="flex flex-wrap gap-2">
        {favorites.map((f, i) => (
          <div key={`${f.name}-${i}`} className="flex items-center gap-2">
            <button
              onClick={() => onSelect(f)}
              className="px-3 py-2 rounded-xl bg-slate-200 hover:bg-slate-300"
            >
              {f.name}
              {f.country ? `, ${f.country}` : ""}
            </button>
            <button
              onClick={() => onRemove(f)}
              className="px-2 py-1 rounded-full bg-red-100 text-red-600 text-sm"
              title="Remove"
            >
              ✕
            </button>
          </div>
        ))}
      </div>
    </motion.div>
  );
}
