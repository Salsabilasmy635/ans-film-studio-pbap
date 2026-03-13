"use client";
import { Film, Theater, Clock, Edit2, Trash2, Star } from "lucide-react";
import { Film as FilmType } from "../types/film";

interface FilmCardProps {
  film: FilmType;
  onEdit: (film: FilmType) => void;
  onDelete: (id: number) => void;
}

export default function FilmCard({ film, onEdit, onDelete }: FilmCardProps) {
  const handleDelete = () => {
    if (confirm(`Delete "${film.title}"?`)) onDelete(film.id);
  };

  return (
    <article
      className="group relative rounded-2xl border flex flex-col"
      style={{
        background: "var(--bg-card)",
        borderColor: "var(--border-subtle)",
        transition: "transform 0.3s cubic-bezier(0.4,0,0.2,1), box-shadow 0.3s ease, border-color 0.3s ease",
        overflow: "hidden",
      }}
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLElement).style.transform = "translateY(-6px)";
        (e.currentTarget as HTMLElement).style.boxShadow = "0 24px 60px rgba(0,0,0,0.6), 0 0 30px rgba(56,189,248,0.1)";
        (e.currentTarget as HTMLElement).style.borderColor = "rgba(56,189,248,0.3)";
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLElement).style.transform = "translateY(0)";
        (e.currentTarget as HTMLElement).style.boxShadow = "none";
        (e.currentTarget as HTMLElement).style.borderColor = "var(--border-subtle)";
      }}
    >
      {/* ── Poster ── */}
      <div className="relative w-full overflow-hidden bg-slate-900" style={{ aspectRatio: "16/9" }}>
        <img
          src={film.posterUrl}
          alt={film.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
          onError={(e) => {
            (e.target as HTMLImageElement).src =
              "https://images.unsplash.com/photo-1440404653325-ab127d49abc1?w=400&h=250&fit=crop";
          }}
        />

        {/* Vignette */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0c0f1e] via-transparent to-transparent opacity-90" />

        {/* Scan-line on hover */}
        <div
          className="absolute inset-0 opacity-0 group-hover:opacity-20 transition-opacity duration-300 pointer-events-none"
          style={{
            backgroundImage: "repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.5) 2px, rgba(0,0,0,0.5) 4px)",
          }}
        />

        {/* Rating badge */}
        <div
          className="absolute top-3 right-3 flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg"
          style={{
            background: "rgba(5,7,15,0.88)",
            border: "1px solid rgba(245,158,11,0.4)",
            backdropFilter: "blur(10px)",
          }}
        >
          <span className="font-display text-sm leading-none" style={{ color: "#f59e0b" }}>
            {film.rating}
          </span>
          <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
        </div>

        {/* Year badge */}
        <div
          className="absolute bottom-3 left-3 px-2.5 py-1 rounded-md text-xs font-mono font-medium"
          style={{
            background: "rgba(5,7,15,0.8)",
            color: "rgba(255,255,255,0.7)",
            border: "1px solid rgba(255,255,255,0.08)",
            backdropFilter: "blur(8px)",
          }}
        >
          {film.releaseYear}
        </div>
      </div>

      {/* ── Content area ── */}
      <div className="flex flex-col flex-1 p-5">

        {/* Title */}
        <h3
          className="font-semibold text-base sm:text-lg leading-snug line-clamp-2 group-hover:text-sky-300 transition-colors duration-200 mb-1"
          style={{ color: "var(--text-primary)" }}
        >
          {film.title}
        </h3>

        {/* Director */}
        <p
          className="text-xs flex items-center gap-1.5 mb-5"
          style={{ color: "var(--text-muted)" }}
        >
          <Film className="w-3.5 h-3.5 shrink-0" />
          {film.director}
        </p>

        {/* Genre & Duration rows */}
        <div className="flex flex-col gap-2.5 mb-5">
          {/* Genre */}
          <div
            className="flex items-center justify-between px-3.5 py-2.5 rounded-xl"
            style={{
              background: "var(--bg-surface)",
              border: "1px solid var(--border-subtle)",
            }}
          >
            <span className="text-xs flex items-center gap-2" style={{ color: "var(--text-muted)" }}>
              <Theater className="w-3.5 h-3.5 text-purple-400 shrink-0" />
              Genre
            </span>
            <span
              className="text-xs font-semibold font-mono px-2.5 py-1 rounded-lg"
              style={{
                background: "rgba(167,139,250,0.1)",
                color: "#a78bfa",
                border: "1px solid rgba(167,139,250,0.2)",
              }}
            >
              {film.genre}
            </span>
          </div>

          {/* Duration */}
          <div
            className="flex items-center justify-between px-3.5 py-2.5 rounded-xl"
            style={{
              background: "var(--bg-surface)",
              border: "1px solid var(--border-subtle)",
            }}
          >
            <span className="text-xs flex items-center gap-2" style={{ color: "var(--text-muted)" }}>
              <Clock className="w-3.5 h-3.5 text-sky-400 shrink-0" />
              Duration
            </span>
            <span
              className="text-xs font-semibold font-mono px-2.5 py-1 rounded-lg"
              style={{
                background: "rgba(56,189,248,0.1)",
                color: "#38bdf8",
                border: "1px solid rgba(56,189,248,0.2)",
              }}
            >
              {film.duration} min
            </span>
          </div>
        </div>

        {/* Spacer push buttons to bottom */}
        <div className="flex-1" />

        {/* Action buttons */}
        <div
          className="flex gap-2.5 pt-4 border-t"
          style={{ borderColor: "var(--border-subtle)" }}
        >
          <button
            onClick={() => onEdit(film)}
            suppressHydrationWarning
            className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-medium border"
            style={{
              background: "rgba(56,189,248,0.07)",
              borderColor: "rgba(56,189,248,0.22)",
              color: "#38bdf8",
              transition: "background 0.2s, box-shadow 0.2s",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.background = "rgba(56,189,248,0.16)";
              (e.currentTarget as HTMLElement).style.boxShadow = "0 0 14px rgba(56,189,248,0.18)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.background = "rgba(56,189,248,0.07)";
              (e.currentTarget as HTMLElement).style.boxShadow = "none";
            }}
          >
            <Edit2 className="w-3.5 h-3.5" />
            Edit
          </button>

          <button
            onClick={handleDelete}
            suppressHydrationWarning
            className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-medium border"
            style={{
              background: "rgba(251,113,133,0.07)",
              borderColor: "rgba(251,113,133,0.22)",
              color: "#fb7185",
              transition: "background 0.2s, box-shadow 0.2s",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.background = "rgba(251,113,133,0.16)";
              (e.currentTarget as HTMLElement).style.boxShadow = "0 0 14px rgba(251,113,133,0.18)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.background = "rgba(251,113,133,0.07)";
              (e.currentTarget as HTMLElement).style.boxShadow = "none";
            }}
          >
            <Trash2 className="w-3.5 h-3.5" />
            Delete
          </button>
        </div>
      </div>
    </article>
  );
}