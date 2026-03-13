"use client";
import { useRef } from "react";
import { ChevronRight, Star, Heart, Plus, Clock } from "lucide-react";
import { Film as FilmType } from "../types/film";
import { useFavorites } from "../hooks/useFavorites";

interface FilmRowProps {
  title: string;
  films: FilmType[];
  onEdit: (film: FilmType) => void;
  onDelete: (id: number) => void;
  accentColor?: string;
}

export default function FilmRow({ title, films, onEdit, onDelete, accentColor = "#38bdf8" }: FilmRowProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const { toggleFavorite, isFavorite } = useFavorites();

  const scrollRight = () => scrollRef.current?.scrollBy({ left: 320, behavior: "smooth" });

  if (!films.length) return null;

  return (
    <div className="mb-12">
      {/* Section header */}
      <div className="flex items-center justify-between mb-5 px-6 sm:px-10 lg:px-14">
        <h2 className="text-lg sm:text-xl font-bold" style={{ color: "var(--text-primary)" }}>{title}</h2>
        <button onClick={scrollRight}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded text-xs font-bold uppercase tracking-wider"
          style={{ background: accentColor, color: "#fff" }}>
          More <ChevronRight className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Horizontal scroll */}
      <div ref={scrollRef} className="flex gap-4 overflow-x-auto pb-3 px-6 sm:px-10 lg:px-14"
        style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}>
        {films.map((film) => (
          <div key={film.id} className="group relative shrink-0 rounded-xl overflow-hidden cursor-pointer"
            style={{
              width: "clamp(150px, 22vw, 200px)",
              background: "var(--bg-card)",
              border: "1px solid var(--border-subtle)",
              transition: "transform 0.2s, box-shadow 0.2s",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.transform = "translateY(-4px)";
              (e.currentTarget as HTMLElement).style.boxShadow = `0 12px 40px rgba(0,0,0,0.5), 0 0 20px ${accentColor}22`;
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.transform = "translateY(0)";
              (e.currentTarget as HTMLElement).style.boxShadow = "none";
            }}>

            {/* Poster */}
            <div className="relative overflow-hidden" style={{ aspectRatio: "16/10" }}>
              <img src={film.posterUrl} alt={film.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                onError={(e) => { (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1440404653325-ab127d49abc1?w=300&h=200&fit=crop"; }} />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />

              {/* Hover action icons */}
              <div className="absolute inset-0 flex items-center justify-center gap-3 opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                style={{ background: "rgba(5,7,15,0.5)" }}>
                {/* Love button */}
                <button
                  onClick={(e) => { e.stopPropagation(); toggleFavorite(film.id); }}
                  className="w-8 h-8 rounded-full flex items-center justify-center transition-all"
                  style={{
                    background: isFavorite(film.id) ? "rgba(251,113,133,0.3)" : "rgba(255,255,255,0.15)",
                    border: isFavorite(film.id) ? "1px solid rgba(251,113,133,0.5)" : "none",
                  }}>
                  <Heart className="w-4 h-4"
                    style={{ color: isFavorite(film.id) ? "#fb7185" : "#fff", fill: isFavorite(film.id) ? "#fb7185" : "none" }} />
                </button>
                {/* Edit button */}
                <button onClick={(e) => { e.stopPropagation(); onEdit(film); }}
                  className="w-8 h-8 rounded-full flex items-center justify-center"
                  style={{ background: "rgba(255,255,255,0.15)", color: "#fff" }}>
                  <Plus className="w-4 h-4" />
                </button>

               {/* Delete button */}
                <button 
                    onClick={(e) => { 
                        e.stopPropagation(); 
                        if(confirm("Apakah Anda yakin ingin menghapus film ini?")) onDelete(film.id); 
                    }}
                    className="w-8 h-8 rounded-full flex items-center justify-center transition-all hover:scale-110"
                    style={{ background: "rgba(239,68,68,0.3)", color: "#ef4444", border: "1px solid rgba(239,68,68,0.5)" }}>
                    {/* Ganti Clock jadi Trash2 (pastikan sudah di-import di atas ya!) */}
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/><line x1="10" y1="11" x2="10" y2="17"/><line x1="14" y1="11" x2="14" y2="17"/></svg>
                </button>
              </div>
            </div>

            {/* Info */}
            <div className="p-3">
              <p className="text-sm font-semibold line-clamp-1 mb-1" style={{ color: "var(--text-primary)" }}>{film.title}</p>
              <div className="flex items-center gap-2 text-xs" style={{ color: "var(--text-muted)" }}>
                <span>{film.releaseYear}</span>
                <span>·</span>
                <span className="font-semibold" style={{ color: accentColor }}>{film.genre}</span>
              </div>
              <div className="flex items-center justify-between mt-2">
                <span className="flex items-center gap-1 text-xs" style={{ color: "#f59e0b" }}>
                  <Star className="w-3 h-3 fill-yellow-400" />{film.rating}
                </span>
                <span className="flex items-center gap-1 text-xs" style={{ color: "var(--text-muted)" }}>
                  <Clock className="w-3 h-3" />{film.duration}m
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}