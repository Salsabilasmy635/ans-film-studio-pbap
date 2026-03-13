import { Film, Clock, Star, Calendar } from "lucide-react";
import { Film as FilmType } from "../types/film";

interface FilmStatsProps {
  films: FilmType[];
}

const STAT_CONFIG = [
  {
    key: "totalFilms",
    label: "Total Films",
    Icon: Film,
    accent: "#38bdf8",
    glow: "rgba(56,189,248,0.2)",
    bg: "rgba(56,189,248,0.08)",
  },
  {
    key: "totalDuration",
    label: "Total Duration",
    Icon: Clock,
    accent: "#a78bfa",
    glow: "rgba(167,139,250,0.2)",
    bg: "rgba(167,139,250,0.08)",
  },
  {
    key: "avgRating",
    label: "Avg Rating",
    Icon: Star,
    accent: "#f59e0b",
    glow: "rgba(245,158,11,0.25)",
    bg: "rgba(245,158,11,0.08)",
  },
  {
    key: "latestYear",
    label: "Latest Year",
    Icon: Calendar,
    accent: "#34d399",
    glow: "rgba(52,211,153,0.2)",
    bg: "rgba(52,211,153,0.08)",
  },
];

export default function FilmStats({ films }: FilmStatsProps) {
  const totalDuration = films.reduce((s, f) => s + f.duration, 0);
  const avgRating =
    films.length > 0
      ? (films.reduce((s, f) => s + f.rating, 0) / films.length).toFixed(1)
      : "—";
  const latestYear =
    films.length > 0 ? Math.max(...films.map((f) => f.releaseYear)) : "—";

  const values: Record<string, string | number> = {
    totalFilms: films.length,
    totalDuration: `${totalDuration}`,
    avgRating,
    latestYear,
  };

  const units: Record<string, string> = {
    totalDuration: " min",
  };

  return (
    <div className="stats-grid grid gap-4 sm:gap-5 mt-8 mb-8 w-full">
      {STAT_CONFIG.map(({ key, label, Icon, accent, glow, bg }) => (
        <div
          key={key}
          className="relative rounded-2xl p-4 sm:p-5 border overflow-hidden group cursor-default"
          style={{
            background: "var(--bg-card)",
            borderColor: "var(--border-subtle)",
          }}
        >
          {/* Hover glow fill */}
          <div
            className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
            style={{ background: `radial-gradient(circle at 50% 50%, ${glow}, transparent 70%)` }}
          />

          {/* Top row */}
          <div className="relative flex items-start justify-between mb-3">
            <span
              className="text-xs font-medium uppercase tracking-widest"
              style={{ color: "var(--text-muted)" }}
            >
              {label}
            </span>
            <div
              className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0"
              style={{ background: bg, color: accent }}
            >
              <Icon className="w-4 h-4" />
            </div>
          </div>

          {/* Value */}
          <div
            className="relative font-display leading-none"
            style={{
              fontSize: "clamp(1.6rem, 3.5vw, 2.4rem)",
              color: accent,
              textShadow: `0 0 20px ${glow}`,
              letterSpacing: "0.03em",
            }}
          >
            {values[key]}
            {units[key] && (
              <span
                className="text-xs font-mono ml-1"
                style={{ color: "var(--text-muted)" }}
              >
                {units[key]}
              </span>
            )}
          </div>

          {/* Bottom accent line */}
          <div
            className="absolute bottom-0 left-0 h-[2px] w-0 group-hover:w-full transition-all duration-500"
            style={{ background: `linear-gradient(90deg, ${accent}, transparent)` }}
          />
        </div>
      ))}
    </div>
  );
}