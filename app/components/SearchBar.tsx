"use client";
import { Search, SlidersHorizontal, ChevronDown } from "lucide-react";

interface SearchBarProps {
  searchTerm: string;
  onSearchChange: (value: string) => void;
  selectedGenre: string;
  onGenreChange: (value: string) => void;
  genres: string[];
}

export default function SearchBar({
  searchTerm,
  onSearchChange,
  selectedGenre,
  onGenreChange,
  genres,
}: SearchBarProps) {
  return (
    <div
      className="rounded-2xl border p-3 sm:p-4 flex flex-col sm:flex-row gap-3"
      style={{
        background: "var(--bg-card)",
        borderColor: "var(--border-subtle)",
      }}
    >
      {/* Search input */}
      <div className="relative flex-1 group">
        <Search
          className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 pointer-events-none transition-colors duration-200"
          style={{ color: "var(--text-muted)" }}
        />
        <input
          type="text"
          placeholder="Search films or directors..."
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
          suppressHydrationWarning
          className="input-dark w-full pl-11 pr-4 py-3 rounded-xl text-sm"
          style={{ fontSize: "0.875rem" }}
        />
        {/* focus underline */}
        <div
          className="absolute bottom-0 left-4 right-4 h-px scale-x-0 group-focus-within:scale-x-100 transition-transform duration-300"
          style={{ background: "var(--accent-cyan)" }}
        />
      </div>

      {/* Divider (desktop) */}
      <div
        className="hidden sm:block w-px my-1 self-stretch"
        style={{ background: "var(--border-subtle)" }}
      />

      {/* Genre select */}
      <div className="relative group w-full sm:w-auto">
        <SlidersHorizontal
          className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 pointer-events-none"
          style={{ color: "var(--text-muted)" }}
        />
        <select
          value={selectedGenre}
          onChange={(e) => onGenreChange(e.target.value)}
          suppressHydrationWarning
          className="input-dark w-full sm:min-w-[180px] pl-11 pr-10 py-3 rounded-xl text-sm appearance-none cursor-pointer"
        >
          {genres.map((g) => (
            <option key={g} value={g} className="bg-[#0c0f1e]">
              {g === "All" ? "All Genres" : g}
            </option>
          ))}
        </select>
        <ChevronDown
          className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 pointer-events-none"
          style={{ color: "var(--text-muted)" }}
        />
      </div>
    </div>
  );
}