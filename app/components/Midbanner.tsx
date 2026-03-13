"use client";
import { Play } from "lucide-react";
import { Film as FilmType } from "../types/film";

interface MidBannerProps {
  film: FilmType | null;
}

export default function MidBanner({ film }: MidBannerProps) {
  if (!film) return null;

  return (
    <div className="relative w-full overflow-hidden my-8" style={{ height: "clamp(260px, 35vw, 380px)" }}>
      <img
        src={film.posterUrl}
        alt={film.title}
        className="absolute inset-0 w-full h-full object-cover"
        onError={(e) => {
          (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=1200&h=400&fit=crop";
        }}
      />
      <div className="absolute inset-0" style={{
        background: "linear-gradient(to right, rgba(5,7,15,0.92) 0%, rgba(5,7,15,0.5) 60%, rgba(5,7,15,0.1) 100%)"
      }} />
      <div className="absolute inset-0" style={{
        background: "linear-gradient(to top, rgba(5,7,15,0.7) 0%, transparent 60%)"
      }} />

      {/* Content */}
      <div className="relative h-full flex flex-col justify-center px-8 sm:px-14 max-w-lg">
        <h2 className="font-display mb-3" style={{
          fontSize: "clamp(1.8rem, 5vw, 3.5rem)",
          letterSpacing: "0.06em",
          color: "#fff",
          textShadow: "0 2px 20px rgba(0,0,0,0.8)",
        }}>
          {film.title.toUpperCase()}
        </h2>

        <div className="flex items-center gap-3 mb-4 text-xs" style={{ color: "rgba(255,255,255,0.6)" }}>
          <span>{film.releaseYear}</span>
          <span className="px-2 py-0.5 rounded font-semibold" style={{ background: "#0ea5e9", color: "#fff" }}>
            {film.genre}
          </span>
          <span className="flex items-center gap-1">
            <span className="w-3.5 h-3.5 text-sky-400">👁</span>
            {Math.floor(Math.random() * 90 + 10)} Views
          </span>
        </div>

        <p className="text-sm mb-5 leading-relaxed" style={{ color: "rgba(255,255,255,0.55)" }}>
          Directed by {film.director}. A cinematic masterpiece with a runtime of {film.duration} minutes.
        </p>

        <div className="flex items-center gap-3">
          <button
            onClick={() => window.open(`https://www.youtube.com/results?search_query=${encodeURIComponent(film.title + " official trailer")}`, "_blank")}
            className="flex items-center gap-2 px-5 py-2.5 rounded text-sm font-bold transition-all"
            style={{ background: "#0ea5e9", color: "#fff" }}
            onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = "#0284c7"; }}
            onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = "#0ea5e9"; }}>
            <Play className="w-4 h-4 fill-white" /> Play Now
          </button>
        </div>
      </div>

      {/* Dot indicators */}
      <div className="absolute bottom-5 left-8 sm:left-14 flex items-center gap-2">
        {[0,1,2].map((i) => (
          <div key={i} className="rounded-full" style={{
            width: i === 1 ? "24px" : "8px",
            height: "4px",
            background: i === 1 ? "#38bdf8" : "rgba(255,255,255,0.3)",
          }} />
        ))}
      </div>
    </div>
  );
}