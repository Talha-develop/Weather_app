import React, { useEffect, useRef, useState } from "react";
import type { GeoLocation } from "../types";
import { AnimatePresence, motion } from "framer-motion";

type Props = {
  suggestions: GeoLocation[];
  onSelect: (g: GeoLocation) => void;
  visible: boolean;
  loading?: boolean;
};

export default function AutoComplete({
  suggestions,
  onSelect,
  visible,
  loading,
}: Props) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [active, setActive] = useState(-1);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        // click outside hides suggestions (parent should control visible)
      }
    };
    window.addEventListener("click", handler);
    return () => window.removeEventListener("click", handler);
  }, []);

  useEffect(() => setActive(-1), [suggestions, visible]);

  if (!visible) return null;

  return (
    <div ref={ref} className="max-w-3xl mx-auto mt-2">
      <AnimatePresence>
        <motion.div
          initial={{ opacity: 0, y: -6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          className="bg-white rounded-xl shadow overflow-hidden"
        >
          {loading ? (
            <div className="p-3 text-sm text-slate-500">Searching...</div>
          ) : (
            <ul>
              {suggestions.map((s, i) => (
                <li
                  key={`${s.name}-${s.lat}-${i}`}
                  onClick={() => onSelect(s)}
                  onMouseEnter={() => setActive(i)}
                  className={`px-4 py-3 hover:bg-slate-50 cursor-pointer flex justify-between items-center ${
                    i === active ? "bg-slate-50" : ""
                  }`}
                >
                  <div>
                    <div className="font-medium">
                      {s.name}
                      {s.state ? `, ${s.state}` : ""}
                    </div>
                    <div className="text-sm text-slate-500">
                      {s.country ?? ""}
                    </div>
                  </div>
                  <div className="text-sm text-slate-400">
                    {s.lat.toFixed(2)}, {s.lon.toFixed(2)}
                  </div>
                </li>
              ))}
              {suggestions.length === 0 && (
                <li className="px-4 py-3 text-sm text-slate-500">No results</li>
              )}
            </ul>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
