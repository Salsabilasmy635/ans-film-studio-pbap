"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Clapperboard, Plus, LogOut, Menu, X, ChevronDown, Heart } from "lucide-react";
import { useFavorites } from "../hooks/useFavorites";

interface NavbarProps {
  onAddClick: () => void;
  showForm: boolean;
  onLogout: () => void;
  onMenuClick: () => void;
  totalFilms: number;
}

// Decode JWT payload tanpa library
function getUsername(): string {
  try {
    const token = localStorage.getItem("token");
    if (!token) return "Guest";
    const payload = JSON.parse(atob(token.split(".")[1]));
    return payload.username || payload.name || payload.email?.split("@")[0] || "User";
  } catch {
    return "User";
  }
}

export default function Navbar({ onAddClick, showForm, onLogout, onMenuClick, totalFilms }: NavbarProps) {
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [username, setUsername] = useState("User");

  useEffect(() => {
    setUsername(getUsername());
  }, []);

  const NAV_LINKS = [
    { label: "Home",      href: "/" },
    { label: "Movies",    href: "/movies" },
    { label: "Favorites", href: "/favorites" },
  ];
  const { favorites } = useFavorites();

  return (
    <nav className="sticky top-0 z-50 w-full" style={{
      background: "rgba(10,12,22,0.95)",
      backdropFilter: "blur(20px)",
      borderBottom: "1px solid var(--border-subtle)",
    }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">

          {/* Left: Logo */}
          <div className="flex items-center gap-8">
            <div className="flex items-center gap-2.5 shrink-0">
              <div className="w-9 h-9 rounded-xl flex items-center justify-center"
                style={{ background: "linear-gradient(135deg, #0ea5e9, #6366f1)", boxShadow: "0 0 16px rgba(56,189,248,0.3)" }}>
                <Clapperboard className="w-5 h-5 text-white" />
              </div>
              <span className="font-display text-base" style={{
                letterSpacing: "0.08em",
                background: "linear-gradient(135deg, #f0f4ff, #38bdf8)",
                WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
              }}>FILM STUDIO DB</span>
            </div>

            {/* Desktop nav links */}
            <div className="hidden lg:flex items-center gap-1">
              {NAV_LINKS.map(({ label, href }) => {
                const isActive = typeof window !== "undefined" && window.location.pathname === href;
                return (
                  <button key={label} onClick={() => router.push(href)}
                    className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium transition-colors"
                    style={{ color: label === "Favorites" ? (isActive ? "#fb7185" : "#fb718599") : (isActive ? "#38bdf8" : "var(--text-secondary)") }}
                    onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.color = label === "Favorites" ? "#fb7185" : "#38bdf8"; }}
                    onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.color = label === "Favorites" ? (isActive ? "#fb7185" : "#fb718599") : (isActive ? "#38bdf8" : "var(--text-secondary)"); }}
                  >
                    {label === "Favorites" ? <Heart className="w-3.5 h-3.5" style={{ fill: favorites.length > 0 ? "#fb7185" : "none" }} /> : null}
                    {label}
                    {label === "Favorites" && favorites.length > 0 && (
                      <span className="text-xs px-1.5 py-0.5 rounded-full font-bold" style={{ background: "rgba(251,113,133,0.2)", color: "#fb7185" }}>
                        {favorites.length}
                      </span>
                    )}
                    {label === "Movies" && <ChevronDown className="w-3 h-3 opacity-60" />}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right: actions */}
          <div className="flex items-center gap-2">
{/* User profile pill */}
            <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-xl border"
              style={{ background: "var(--bg-surface)", borderColor: "var(--border-subtle)" }}>
              <div className="w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold"
                style={{ background: "linear-gradient(135deg, #0ea5e9, #6366f1)", color: "#fff" }}>
                {username.charAt(0).toUpperCase()}
              </div>
              <span className="text-sm font-medium max-w-[100px] truncate" style={{ color: "var(--text-secondary)" }}>
                {username}
              </span>
            </div>

            <button onClick={onAddClick} suppressHydrationWarning
              className="flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-bold"
              style={{
                background: showForm ? "rgba(251,113,133,0.15)" : "#0ea5e9",
                color: showForm ? "#fb7185" : "#fff",
                border: showForm ? "1px solid rgba(251,113,133,0.3)" : "none",
              }}>
              {showForm ? <><X className="w-4 h-4" />Close</> : <><Plus className="w-4 h-4" />Add Film</>}
            </button>

            <button onClick={onLogout} suppressHydrationWarning
              className="hidden sm:flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm border"
              style={{ background: "rgba(251,113,133,0.06)", borderColor: "rgba(251,113,133,0.2)", color: "#fb7185" }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = "rgba(251,113,133,0.15)"; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = "rgba(251,113,133,0.06)"; }}>
              <LogOut className="w-4 h-4" />
              <span>Keluar</span>
            </button>

            {/* Mobile hamburger */}
            <button onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden w-9 h-9 flex items-center justify-center rounded-lg border"
              style={{ background: "var(--bg-surface)", borderColor: "var(--border-subtle)", color: "var(--text-secondary)" }}>
              {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Mobile menu dropdown */}
        {mobileOpen && (
          <div className="lg:hidden border-t py-3" style={{ borderColor: "var(--border-subtle)" }}>
            {NAV_LINKS.map(({ label, href }) => (
              <button key={label} className="w-full text-left px-4 py-2.5 text-sm"
                style={{ color: "var(--text-secondary)" }}
                onClick={() => { router.push(href); setMobileOpen(false); }}>
                {label}
              </button>
            ))}
            <div className="border-t mt-2 pt-2" style={{ borderColor: "var(--border-subtle)" }}>
              <button onClick={() => { onLogout(); setMobileOpen(false); }}
                className="w-full text-left px-4 py-2.5 text-sm flex items-center gap-2"
                style={{ color: "#fb7185" }}>
                <LogOut className="w-4 h-4" /> Keluar
              </button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}