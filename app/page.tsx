"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useFilms } from "./hooks/useFilms";
import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import HeroBanner from "./components/Herobanner";
import FilmStats from "./components/FilmStats";
import SearchBar from "./components/SearchBar";
import FilmForm from "./components/FilmForm";
import FilmRow from "./components/FilmRow";
import MidBanner from "./components/Midbanner";
import Footer from "./components/Footer";
import { Film as FilmType, FilmFormData } from "./types/film";

export default function Home() {
  const router = useRouter();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) router.push("/login");
    else setIsAuthenticated(true);
  }, [router]);

  const { films, editingId, setEditingId, addFilm, updateFilm, deleteFilm } = useFilms();
  const [searchTerm, setSearchTerm] = useState("");
  const [filterGenre, setFilterGenre] = useState("All");
  const [showForm, setShowForm] = useState(false);
  const [editingFilm, setEditingFilm] = useState<FilmFormData | undefined>();

  const handleLogout = () => { localStorage.removeItem("token"); router.push("/login"); };

  const handleAddClick = () => {
    setEditingId(null); setEditingFilm(undefined); setShowForm((p) => !p);
    if (!showForm) setTimeout(() => document.getElementById("form-section")?.scrollIntoView({ behavior: "smooth" }), 100);
  };

  const handleEdit = (film: FilmType) => {
    setEditingId(film.id);
    setEditingFilm({ title: film.title, director: film.director, genre: film.genre, releaseYear: film.releaseYear, duration: film.duration, rating: film.rating, posterUrl: film.posterUrl });
    setShowForm(true);
    setTimeout(() => document.getElementById("form-section")?.scrollIntoView({ behavior: "smooth" }), 100);
  };

  const handleSubmit = (formData: FilmFormData) => {
    if (editingId) updateFilm(editingId, formData); else addFilm(formData);
    setShowForm(false); setEditingId(null); setEditingFilm(undefined);
  };

  const genres = ["All", ...Array.from(new Set(films.map((f) => f.genre)))];

  const filteredFilms = films.filter((f) => {
    const q = searchTerm.toLowerCase();
    return (f.title.toLowerCase().includes(q) || f.director.toLowerCase().includes(q)) && (filterGenre === "All" || f.genre === filterGenre);
  });

  // Sections like Streamlab
  const topRated   = [...films].sort((a, b) => b.rating - a.rating);
  const allTimeHits = [...films].sort((a, b) => a.releaseYear - b.releaseYear);
  const mostLiked  = [...films].sort((a, b) => b.duration - a.duration);
  const midFilm    = films.find(f => f.genre === "Sci-Fi") || films[Math.floor(films.length / 2)] || null;

  if (!isAuthenticated) return null;

  return (
    <div className="min-h-screen overflow-x-hidden" style={{ background: "var(--bg-void)" }}>

      {/* Ambient orbs */}
      <div className="animate-blob pointer-events-none fixed -top-40 -left-40 w-[500px] h-[500px] rounded-full opacity-10"
        style={{ background: "radial-gradient(circle, #0ea5e9, transparent 70%)", filter: "blur(100px)" }} />
      <div className="animate-blob delay-2000 pointer-events-none fixed -bottom-40 right-0 w-[400px] h-[400px] rounded-full opacity-8"
        style={{ background: "radial-gradient(circle, #6366f1, transparent 70%)", filter: "blur(100px)" }} />

      {/* ── NAVBAR ── */}
      <Navbar onAddClick={handleAddClick} showForm={showForm} onLogout={handleLogout}
        onMenuClick={() => setSidebarOpen(true)} totalFilms={films.length} />

      {/* ── SIDEBAR ── */}
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)}
        onFilterGenre={setFilterGenre} genres={genres} activeGenre={filterGenre} />

      {/* ── HERO SLIDER ── */}
      <HeroBanner films={topRated.slice(0, 5)} />

      {/* ── STATS + SEARCH ── */}
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-14 pt-10">
        <FilmStats films={films} />

        {/* Search bar */}
        <div className="mb-8">
          <SearchBar searchTerm={searchTerm} onSearchChange={setSearchTerm}
            selectedGenre={filterGenre} onGenreChange={setFilterGenre} genres={genres} />
        </div>
      </div>

      {/* ── ADD/EDIT FORM ── */}
      {showForm && (
        <div id="form-section" className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-14 mb-8">
          <FilmForm initialData={editingFilm} onSubmit={handleSubmit}
            onCancel={() => { setShowForm(false); setEditingId(null); setEditingFilm(undefined); }}
            isEditing={!!editingId} />
        </div>
      )}

      {/* ── TRENDING (filtered result) ── */}
      <FilmRow title={filterGenre === "All" && !searchTerm ? "Trending Films" : `Results (${filteredFilms.length})`}
        films={filterGenre === "All" && !searchTerm ? topRated : filteredFilms}
        onEdit={handleEdit} onDelete={deleteFilm} accentColor="#0ea5e9" />

      {/* ── ALL TIME HITS ── */}
      {!searchTerm && filterGenre === "All" && (
        <FilmRow title="All Time Hits" films={allTimeHits}
          onEdit={handleEdit} onDelete={deleteFilm} accentColor="#6366f1" />
      )}

      {/* ── MID BANNER ── */}
      {!searchTerm && filterGenre === "All" && (
        <MidBanner film={midFilm} />
      )}

      {/* ── MOST LIKED ── */}
      {!searchTerm && filterGenre === "All" && (
        <FilmRow title="Most Liked Films" films={mostLiked}
          onEdit={handleEdit} onDelete={deleteFilm} accentColor="#f59e0b" />
      )}

      {/* ── FOOTER ── */}
      <Footer />
    </div>
  );
}