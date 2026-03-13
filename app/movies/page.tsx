"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, Star, Clock, Film, Theater, Search } from "lucide-react";
import { useFilms } from "../hooks/useFilms";
import { Film as FilmType } from "../types/film";

export default function MoviesPage() {
  const router = useRouter();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedGenre, setSelectedGenre] = useState("All");
  const { films } = useFilms();

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) router.push("/login");
    else setIsAuthenticated(true);
  }, [router]);

  if (!isAuthenticated) return null;

  const genres = ["All", ...Array.from(new Set(films.map((f) => f.genre)))];

  const filtered = films.filter((f) => {
    const q = searchTerm.toLowerCase();
    return (
      (f.title.toLowerCase().includes(q) || f.director.toLowerCase().includes(q)) &&
      (selectedGenre === "All" || f.genre === selectedGenre)
    );
  });

  const sorted = [...filtered].sort((a, b) => b.rating - a.rating);

  return (
    <div className="min-h-screen" style={{ background: "var(--bg-void)" }}>

      {/* Ambient orb */}
      <div className="pointer-events-none fixed top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] opacity-10 rounded-full"
        style={{ background: "radial-gradient(circle, #0ea5e9, transparent 70%)", filter: "blur(80px)" }} />

      {/* ── Navbar ── */}
      <nav className="sticky top-0 z-50 w-full"
        style={{ background: "rgba(10,12,22,0.95)", backdropFilter: "blur(20px)", borderBottom: "1px solid var(--border-subtle)" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-8 h-16 flex items-center justify-between gap-4">
          {/* Back button */}
          <button onClick={() => router.push("/")}
            className="flex items-center gap-2 px-3 py-2 rounded-xl border text-sm font-medium shrink-0 transition-all"
            style={{ background: "var(--bg-surface)", borderColor: "var(--border-subtle)", color: "var(--text-secondary)" }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.borderColor = "#38bdf8";
              (e.currentTarget as HTMLElement).style.color = "#38bdf8";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.borderColor = "var(--border-subtle)";
              (e.currentTarget as HTMLElement).style.color = "var(--text-secondary)";
            }}>
            <ArrowLeft className="w-4 h-4" />
            <span className="hidden sm:inline">Home</span>
          </button>

          {/* Title */}
          <span className="font-display text-base shrink-0" style={{
            letterSpacing: "0.08em",
            background: "linear-gradient(135deg, #f0f4ff, #38bdf8)",
            WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
          }}>
            🎬 MOVIES
          </span>

          {/* Film count */}
          <span className="font-mono text-xs px-2.5 py-1 rounded-lg shrink-0"
            style={{ background: "rgba(56,189,248,0.1)", border: "1px solid rgba(56,189,248,0.2)", color: "#38bdf8" }}>
            {sorted.length} films
          </span>
        </div>
      </nav>

      {/* ── Hero banner ── */}
      <div className="relative py-14 text-center overflow-hidden">
        <div className="absolute inset-0 pointer-events-none"
          style={{ background: "radial-gradient(ellipse at 50% 0%, rgba(56,189,248,0.08) 0%, transparent 70%)" }} />
        <div className="relative">
          <p className="text-5xl mb-4">🎬</p>
          <h1 className="font-display mb-2" style={{
            fontSize: "clamp(2rem, 5vw, 3.5rem)",
            letterSpacing: "0.06em",
            background: "linear-gradient(135deg, #ffffff, #38bdf8)",
            WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
          }}>
            ALL MOVIES
          </h1>
          <p className="text-sm sm:text-base max-w-md mx-auto" style={{ color: "var(--text-muted)" }}>
            Browse our complete collection of cinematic masterpieces
          </p>
          <div className="w-16 h-0.5 rounded-full mx-auto mt-4"
            style={{ background: "linear-gradient(90deg, transparent, #38bdf8, transparent)" }} />
        </div>
      </div>

      {/* ── Search + Genre filter ── */}
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-14 mb-8">
        <div className="flex flex-col sm:flex-row gap-3 p-3 rounded-2xl border"
          style={{ background: "var(--bg-card)", borderColor: "var(--border-subtle)" }}>
          {/* Search */}
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 pointer-events-none"
              style={{ color: "var(--text-muted)" }} />
            <input type="text" placeholder="Search films or directors..."
              value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-11 pr-4 py-3 rounded-xl text-sm outline-none"
              style={{ background: "var(--bg-surface)", border: "1px solid var(--border-subtle)", color: "var(--text-primary)" }}
              onFocus={(e) => { e.currentTarget.style.borderColor = "rgba(56,189,248,0.5)"; }}
              onBlur={(e) => { e.currentTarget.style.borderColor = "var(--border-subtle)"; }} />
          </div>

          {/* Genre pills */}
          <div className="flex flex-wrap gap-2 items-center">
            {genres.map((g) => (
              <button key={g} onClick={() => setSelectedGenre(g)}
                className="px-3 py-2 rounded-xl text-xs font-semibold border transition-all"
                style={{
                  background: selectedGenre === g ? "rgba(56,189,248,0.15)" : "var(--bg-surface)",
                  borderColor: selectedGenre === g ? "rgba(56,189,248,0.5)" : "var(--border-subtle)",
                  color: selectedGenre === g ? "#38bdf8" : "var(--text-muted)",
                }}>
                {g}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* ── Film Grid ── */}
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-14 pb-16">
        {sorted.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-4xl mb-4">🎭</p>
            <p className="font-semibold text-lg mb-2" style={{ color: "var(--text-secondary)" }}>No films found</p>
            <p className="text-sm mb-5" style={{ color: "var(--text-muted)" }}>Try adjusting your search or filter</p>
            <button onClick={() => { setSearchTerm(""); setSelectedGenre("All"); }}
              className="px-5 py-2.5 rounded-xl text-sm font-semibold text-white"
              style={{ background: "linear-gradient(135deg, #0ea5e9, #6366f1)" }}>
              Reset Filter
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {sorted.map((film) => (
              <FilmCard key={film.id} film={film} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function FilmCard({ film }: { film: FilmType }) {
  return (
    <div className="group rounded-2xl border overflow-hidden"
      style={{ background: "var(--bg-card)", borderColor: "var(--border-subtle)", transition: "transform 0.25s, box-shadow 0.25s, border-color 0.25s" }}
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLElement).style.transform = "translateY(-5px)";
        (e.currentTarget as HTMLElement).style.boxShadow = "0 20px 50px rgba(0,0,0,0.5), 0 0 20px rgba(56,189,248,0.1)";
        (e.currentTarget as HTMLElement).style.borderColor = "rgba(56,189,248,0.3)";
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLElement).style.transform = "translateY(0)";
        (e.currentTarget as HTMLElement).style.boxShadow = "none";
        (e.currentTarget as HTMLElement).style.borderColor = "var(--border-subtle)";
      }}>

      {/* Poster */}
      <div className="relative overflow-hidden" style={{ aspectRatio: "16/9" }}>
        <img src={film.posterUrl} alt={film.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          onError={(e) => { (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1440404653325-ab127d49abc1?w=400&h=250&fit=crop"; }} />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />

        {/* Rating badge */}
        <div className="absolute top-2.5 right-2.5 flex items-center gap-1 px-2 py-1 rounded-lg"
          style={{ background: "rgba(5,7,15,0.88)", border: "1px solid rgba(245,158,11,0.3)", backdropFilter: "blur(8px)" }}>
          <span className="font-display text-xs" style={{ color: "#f59e0b" }}>{film.rating}</span>
          <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
        </div>

        {/* Year badge */}
        <div className="absolute bottom-2.5 left-2.5 px-2 py-0.5 rounded text-xs font-mono"
          style={{ background: "rgba(5,7,15,0.8)", color: "rgba(255,255,255,0.7)", border: "1px solid rgba(255,255,255,0.08)" }}>
          {film.releaseYear}
        </div>
      </div>

      {/* Info */}
      <div className="p-4">
        <h3 className="font-semibold text-sm leading-snug line-clamp-1 mb-1 group-hover:text-sky-300 transition-colors"
          style={{ color: "var(--text-primary)" }}>
          {film.title}
        </h3>
        <p className="text-xs flex items-center gap-1.5 mb-3" style={{ color: "var(--text-muted)" }}>
          <Film className="w-3 h-3 shrink-0" />{film.director}
        </p>
        <div className="flex items-center justify-between">
          <span className="flex items-center gap-1.5 text-xs px-2.5 py-1 rounded-lg"
            style={{ background: "rgba(56,189,248,0.1)", color: "#38bdf8", border: "1px solid rgba(56,189,248,0.2)" }}>
            <Theater className="w-3 h-3" />{film.genre}
          </span>
          <span className="flex items-center gap-1 text-xs" style={{ color: "var(--text-muted)" }}>
            <Clock className="w-3 h-3" />{film.duration}m
          </span>
        </div>
      </div>
    </div>
  );
}