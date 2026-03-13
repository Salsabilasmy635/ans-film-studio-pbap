"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, Heart, Star, Clock, Film, Theater } from "lucide-react";
import { useFilms } from "../hooks/useFilms";
import { useFavorites } from "../hooks/useFavorites";
import { Film as FilmType } from "../types/film";

export default function FavoritesPage() {
  const router = useRouter();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const { films } = useFilms();
  const { favorites, toggleFavorite, isFavorite } = useFavorites();

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) router.push("/login");
    else setIsAuthenticated(true);
  }, [router]);

  if (!isAuthenticated) return null;

  const favoriteFilms = films.filter((f) => favorites.includes(f.id));

  return (
    <div className="min-h-screen" style={{ background: "var(--bg-void)" }}>
      {/* Ambient orb */}
      <div className="pointer-events-none fixed top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] opacity-10 rounded-full"
        style={{ background: "radial-gradient(circle, #fb7185, transparent 70%)", filter: "blur(80px)" }} />

      {/* Navbar */}
      <nav className="sticky top-0 z-50 w-full"
        style={{ background: "rgba(10,12,22,0.95)", backdropFilter: "blur(20px)", borderBottom: "1px solid var(--border-subtle)" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-8 h-16 flex items-center justify-between gap-4">
          <button onClick={() => router.push("/")}
            className="flex items-center gap-2 px-3 py-2 rounded-xl border text-sm font-medium shrink-0 transition-all"
            style={{ background: "var(--bg-surface)", borderColor: "var(--border-subtle)", color: "var(--text-secondary)" }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.borderColor = "#fb7185";
              (e.currentTarget as HTMLElement).style.color = "#fb7185";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.borderColor = "var(--border-subtle)";
              (e.currentTarget as HTMLElement).style.color = "var(--text-secondary)";
            }}>
            <ArrowLeft className="w-4 h-4" />
            <span className="hidden sm:inline">Home</span>
          </button>

          <span className="font-display text-base shrink-0" style={{
            letterSpacing: "0.08em",
            background: "linear-gradient(135deg, #f0f4ff, #fb7185)",
            WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
          }}>
            ❤️ MY FAVORITES
          </span>

          <span className="font-mono text-xs px-2.5 py-1 rounded-lg shrink-0"
            style={{ background: "rgba(251,113,133,0.1)", border: "1px solid rgba(251,113,133,0.2)", color: "#fb7185" }}>
            {favoriteFilms.length} films
          </span>
        </div>
      </nav>

      {/* Hero */}
      <div className="relative py-14 text-center overflow-hidden">
        <div className="absolute inset-0 pointer-events-none"
          style={{ background: "radial-gradient(ellipse at 50% 0%, rgba(251,113,133,0.08) 0%, transparent 70%)" }} />
        <div className="relative">
          <h1 className="font-display mb-2" style={{
            fontSize: "clamp(2rem, 5vw, 3.5rem)",
            letterSpacing: "0.06em",
            background: "linear-gradient(135deg, #ffffff, #fb7185)",
            WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
          }}>MY FAVORITES</h1>
          <p className="text-sm sm:text-base max-w-md mx-auto" style={{ color: "var(--text-muted)" }}>
            {favoriteFilms.length > 0 ? "Film-film pilihan yang kamu suka" : "Belum ada film favorit — klik ❤️ di film manapun!"}
          </p>
          <div className="w-16 h-0.5 rounded-full mx-auto mt-4"
            style={{ background: "linear-gradient(90deg, transparent, #fb7185, transparent)" }} />
        </div>
      </div>

      {/* Grid */}
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-14 pb-16">
        {favoriteFilms.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-6xl mb-5">🎭</p>
            <p className="font-semibold text-xl mb-2" style={{ color: "var(--text-secondary)" }}>Belum ada favorit</p>
            <p className="text-sm mb-6" style={{ color: "var(--text-muted)" }}>
              Hover film di halaman utama lalu klik ❤️ untuk menambahkan
            </p>
            <button onClick={() => router.push("/")}
              className="px-6 py-3 rounded-xl text-sm font-semibold text-white"
              style={{ background: "linear-gradient(135deg, #fb7185, #f43f5e)" }}>
              Cari Film
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {favoriteFilms.map((film) => (
              <FavCard key={film.id} film={film} onUnfavorite={() => toggleFavorite(film.id)} isFav={isFavorite(film.id)} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function FavCard({ film, onUnfavorite }: { film: FilmType; onUnfavorite: () => void; isFav: boolean }) {
  return (
    <div className="group rounded-2xl border overflow-hidden"
      style={{ background: "var(--bg-card)", borderColor: "var(--border-subtle)", transition: "transform 0.25s, box-shadow 0.25s, border-color 0.25s" }}
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLElement).style.transform = "translateY(-5px)";
        (e.currentTarget as HTMLElement).style.boxShadow = "0 20px 50px rgba(0,0,0,0.5), 0 0 20px rgba(251,113,133,0.1)";
        (e.currentTarget as HTMLElement).style.borderColor = "rgba(251,113,133,0.3)";
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLElement).style.transform = "translateY(0)";
        (e.currentTarget as HTMLElement).style.boxShadow = "none";
        (e.currentTarget as HTMLElement).style.borderColor = "var(--border-subtle)";
      }}>

      <div className="relative overflow-hidden" style={{ aspectRatio: "16/9" }}>
        <img src={film.posterUrl} alt={film.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          onError={(e) => { (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1440404653325-ab127d49abc1?w=400&h=250&fit=crop"; }} />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />

        {/* Rating */}
        <div className="absolute top-2.5 right-2.5 flex items-center gap-1 px-2 py-1 rounded-lg"
          style={{ background: "rgba(5,7,15,0.88)", border: "1px solid rgba(245,158,11,0.3)", backdropFilter: "blur(8px)" }}>
          <span className="font-display text-xs" style={{ color: "#f59e0b" }}>{film.rating}</span>
          <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
        </div>

        {/* Unfavorite button */}
        <button onClick={onUnfavorite}
          className="absolute top-2.5 left-2.5 w-8 h-8 rounded-full flex items-center justify-center transition-all opacity-0 group-hover:opacity-100"
          style={{ background: "rgba(251,113,133,0.25)", border: "1px solid rgba(251,113,133,0.5)" }}
          title="Hapus dari favorit">
          <Heart className="w-4 h-4 fill-rose-400 text-rose-400" />
        </button>
      </div>

      <div className="p-4">
        <h3 className="font-semibold text-sm line-clamp-1 mb-1 group-hover:text-rose-400 transition-colors"
          style={{ color: "var(--text-primary)" }}>{film.title}</h3>
        <p className="text-xs flex items-center gap-1.5 mb-3" style={{ color: "var(--text-muted)" }}>
          <Film className="w-3 h-3 shrink-0" />{film.director}
        </p>
        <div className="flex items-center justify-between">
          <span className="flex items-center gap-1.5 text-xs px-2.5 py-1 rounded-lg"
            style={{ background: "rgba(251,113,133,0.1)", color: "#fb7185", border: "1px solid rgba(251,113,133,0.2)" }}>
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