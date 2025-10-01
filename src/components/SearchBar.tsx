import React from "react";
import { motion } from "framer-motion";

type Props = {
  value: string;
  onChange: (v: string) => void;
  onSubmit: () => void;
};

export default function SearchBar({ value, onChange, onSubmit }: Props) {
  return (
    <motion.form
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit();
      }}
      className="w-full max-w-3xl mx-auto flex items-center gap-3"
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
    >
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Search city (e.g. Lahore, London, New York)"
        className="flex-1 rounded-xl p-3 shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-400 bg-white"
      />
      <button
        type="submit"
        className="px-4 py-2 rounded-xl bg-indigo-600 text-white font-semibold shadow hover:bg-indigo-700"
      >
        Search
      </button>
    </motion.form>
  );
}
