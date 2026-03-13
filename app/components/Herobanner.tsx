"use client";
import { useState } from "react";
import { ChevronLeft, ChevronRight, Star, Clock, Film } from "lucide-react";
import { Film as FilmType } from "../types/film";

interface HeroBannerProps {
  films: FilmType[];
}

export default function HeroBanner({ films }: HeroBannerProps) {
  const [current, setCurrent] = useState(0);
  if (!films.length) return null;

  const film = films[current];
  const prev = () => setCurrent((c) => (c - 1 + films.length) % films.length);
  const next = () => setCurrent((c) => (c + 1) % films.length);

  return (
    <div className="relative w-full overflow-hidden" style={{ height: "clamp(360px, 52vw, 540px)" }}>
      {/* BG image */}
      <img src={film.posterUrl} alt={film.title}
        className="absolute inset-0 w-full h-full object-cover transition-opacity duration-700"
        onError={(e) => {
          (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=1400&h=600&fit=crop";
        }}
      />

      {/* Overlays */}
      <div className="absolute inset-0" style={{ background: "linear-gradient(to right, rgba(5,7,15,0.92) 0%, rgba(5,7,15,0.55) 50%, rgba(5,7,15,0.15) 100%)" }} />
      <div className="absolute inset-0" style={{ background: "linear-gradient(to top, rgba(5,7,15,1) 0%, rgba(5,7,15,0.2) 50%, transparent 100%)" }} />

      {/* Hover overlay */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
        style={{ background: "rgba(56,189,248,0.06)" }} />

      {/* Scanline */}
      <div className="absolute inset-0 opacity-[0.05] pointer-events-none"
        style={{ backgroundImage: "repeating-linear-gradient(0deg, transparent, transparent 3px, rgba(0,0,0,1) 3px, rgba(0,0,0,1) 4px)" }} />

      {/* Prev/Next arrows */}
      <button onClick={prev}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full flex items-center justify-center border transition-all"
        style={{ background: "rgba(5,7,15,0.7)", borderColor: "rgba(255,255,255,0.15)", color: "#fff" }}
        onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = "rgba(56,189,248,0.2)"; }}
        onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = "rgba(5,7,15,0.7)"; }}>
        <ChevronLeft className="w-5 h-5" />
      </button>
      <button onClick={next}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full flex items-center justify-center border transition-all"
        style={{ background: "rgba(5,7,15,0.7)", borderColor: "rgba(255,255,255,0.15)", color: "#fff" }}
        onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = "rgba(56,189,248,0.2)"; }}
        onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = "rgba(5,7,15,0.7)"; }}>
        <ChevronRight className="w-5 h-5" />
      </button>

      {/* Content — klik buka trailer YouTube */}
      <div
        className="relative h-full flex flex-col items-center justify-center text-center px-12 cursor-pointer group/hero"
        onClick={() => window.open(`https://www.youtube.com/results?search_query=${encodeURIComponent(film.title + " official trailer")}`, "_blank")}
        title="Watch trailer on YouTube"
      >

        {/* Title */}
        <h1 className="font-display mb-3 leading-none" style={{
          fontSize: "clamp(2.2rem, 6vw, 4.5rem)",
          letterSpacing: "0.05em",
          color: "#fff",
          textShadow: "0 2px 20px rgba(0,0,0,0.8)",
        }}>
          {film.title}
        </h1>

        {/* Meta */}
        <div className="flex items-center justify-center flex-wrap gap-3 mb-3">
          <span style={{ color: "rgba(255,255,255,0.5)", fontSize: "0.85rem" }}>{film.releaseYear}</span>
          <span className="px-2.5 py-0.5 rounded text-xs font-semibold" style={{
            background: "#0ea5e9", color: "#fff",
          }}>{film.genre}</span>
          <span className="flex items-center gap-1 text-sm" style={{ color: "rgba(255,255,255,0.5)" }}>
            <Star className="w-3.5 h-3.5 fill-yellow-400 text-yellow-400" />{film.rating}
          </span>
        </div>

        {/* Director */}
        <p className="text-sm max-w-md" style={{ color: "rgba(255,255,255,0.5)" }}>
          <Film className="w-3.5 h-3.5 inline mr-1.5 opacity-60" />{film.director} · {film.duration} min
        </p>
      </div>

      {/* YouTube hint */}
      <div className="absolute top-5 left-1/2 -translate-x-1/2 flex items-center gap-2.5 px-5 py-3 rounded-full font-bold pointer-events-none whitespace-nowrap"
        style={{ background: "rgba(5,7,15,0.75)", border: "1px solid rgba(56,189,248,0.35)", color: "#38bdf8", backdropFilter: "blur(12px)", fontSize: "1rem", letterSpacing: "0.04em", boxShadow: "0 0 20px rgba(56,189,248,0.15)" }}>
        <span style={{ fontSize: "1.1rem" }}>▶</span> Click to watch trailer
      </div>

      {/* Dot indicators */}
      <div className="absolute bottom-5 left-1/2 -translate-x-1/2 flex items-center gap-2">
        {films.slice(0, 5).map((_, i) => (
          <button key={i} onClick={() => setCurrent(i)}
            className="rounded-full transition-all"
            style={{
              width: i === current ? "24px" : "8px",
              height: "8px",
              background: i === current ? "#38bdf8" : "rgba(255,255,255,0.3)",
            }} />
        ))}
      </div>
    </div>
  );
}