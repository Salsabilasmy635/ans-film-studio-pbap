"use client";
import { X, Home, Film, Star, Clock, TrendingUp, Info, ChevronRight } from "lucide-react";
import { useEffect } from "react";

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
  onFilterGenre: (genre: string) => void;
  genres: string[];
  activeGenre: string;
}

const NAV_ITEMS = [
  { label: "Home", icon: Home, genre: "All" },
  { label: "All Movies", icon: Film, genre: "All" },
  { label: "Top Rated", icon: Star, genre: "All" },
  { label: "Trending", icon: TrendingUp, genre: "All" },
];

export default function Sidebar({ isOpen, onClose, onFilterGenre, genres, activeGenre }: SidebarProps) {
  // Close on ESC
  useEffect(() => {
    const handler = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [onClose]);

  // Lock body scroll when open
  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [isOpen]);

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 z-40 transition-all duration-300"
        style={{
          background: "rgba(5,7,15,0.75)",
          backdropFilter: "blur(4px)",
          opacity: isOpen ? 1 : 0,
          pointerEvents: isOpen ? "auto" : "none",
        }}
        onClick={onClose}
      />

      {/* Drawer */}
      <aside
        className="fixed top-0 left-0 h-full z-50 flex flex-col"
        style={{
          width: "280px",
          background: "var(--bg-card)",
          borderRight: "1px solid var(--border-subtle)",
          transform: isOpen ? "translateX(0)" : "translateX(-100%)",
          transition: "transform 0.35s cubic-bezier(0.4,0,0.2,1)",
          boxShadow: isOpen ? "8px 0 40px rgba(0,0,0,0.6)" : "none",
        }}
      >
        {/* Header */}
        <div
          className="flex items-center justify-between px-5 py-4 border-b"
          style={{ borderColor: "var(--border-subtle)" }}
        >
          <div className="flex items-center gap-3">
            <div
              className="w-8 h-8 rounded-lg flex items-center justify-center"
              style={{ background: "linear-gradient(135deg, #0ea5e9, #6366f1)" }}
            >
              <Film className="w-4 h-4 text-white" />
            </div>
            <span
              className="font-display text-base"
              style={{
                letterSpacing: "0.08em",
                background: "linear-gradient(135deg, #f0f4ff, #38bdf8)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              MENU
            </span>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-lg flex items-center justify-center"
            style={{ background: "var(--bg-surface)", color: "var(--text-muted)" }}
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Nav items */}
        <div className="px-3 py-4">
          <p className="text-xs font-semibold uppercase tracking-widest px-3 mb-3" style={{ color: "var(--text-muted)" }}>
            Navigate
          </p>
          {NAV_ITEMS.map(({ label, icon: Icon, genre }) => (
            <button
              key={label}
              onClick={() => { onFilterGenre(genre); onClose(); }}
              className="w-full flex items-center justify-between px-3 py-3 rounded-xl mb-1 group"
              style={{
                background: activeGenre === genre && label === "All Movies" ? "rgba(56,189,248,0.1)" : "transparent",
                color: "var(--text-secondary)",
              }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = "var(--bg-surface)"; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = "transparent"; }}
            >
              <span className="flex items-center gap-3 text-sm font-medium">
                <Icon className="w-4 h-4" style={{ color: "#38bdf8" }} />
                {label}
              </span>
              <ChevronRight className="w-3.5 h-3.5 opacity-40" />
            </button>
          ))}
        </div>

        {/* Genre filter */}
        <div className="px-3 py-2 border-t" style={{ borderColor: "var(--border-subtle)" }}>
          <p className="text-xs font-semibold uppercase tracking-widest px-3 mb-3 mt-3" style={{ color: "var(--text-muted)" }}>
            Filter by Genre
          </p>
          <div className="flex flex-wrap gap-2 px-3">
            {genres.map((g) => (
              <button
                key={g}
                onClick={() => { onFilterGenre(g); onClose(); }}
                className="px-3 py-1.5 rounded-lg text-xs font-medium border transition-all"
                style={{
                  background: activeGenre === g ? "rgba(56,189,248,0.15)" : "var(--bg-surface)",
                  borderColor: activeGenre === g ? "rgba(56,189,248,0.4)" : "var(--border-subtle)",
                  color: activeGenre === g ? "#38bdf8" : "var(--text-muted)",
                }}
              >
                {g}
              </button>
            ))}
          </div>
        </div>

        {/* About section */}
        <div className="mt-auto px-5 py-5 border-t" style={{ borderColor: "var(--border-subtle)" }}>
          <div className="flex items-start gap-3">
            <Info className="w-4 h-4 mt-0.5 shrink-0" style={{ color: "var(--text-muted)" }} />
            <div>
              <p className="text-xs font-semibold mb-1" style={{ color: "var(--text-secondary)" }}>Film Studio DB</p>
              <p className="text-xs leading-relaxed" style={{ color: "var(--text-muted)" }}>
                Manage and organize your cinematic collection with ease.
              </p>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}