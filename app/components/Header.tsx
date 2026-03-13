"use client";
import { Plus, X, Clapperboard } from "lucide-react";

interface HeaderProps {
  onAddClick: () => void;
  showForm: boolean;
}

export default function Header({ onAddClick, showForm }: HeaderProps) {
  return (
    <header className="relative mb-8">
      {/* Top filmstrip decoration */}
      <div className="filmstrip-border w-full mb-4 opacity-40" />

      <div
        className="glass rounded-2xl border px-5 py-4 sm:px-8 sm:py-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
        style={{ borderColor: "var(--border-subtle)" }}
      >
        {/* Brand */}
        <div className="flex items-center gap-4">
          {/* Icon box */}
          <div
            className="relative w-12 h-12 sm:w-14 sm:h-14 rounded-xl flex items-center justify-center shrink-0"
            style={{
              background: "linear-gradient(135deg, #0ea5e9 0%, #6366f1 100%)",
              boxShadow: "0 0 24px rgba(56,189,248,0.35)",
            }}
          >
            <Clapperboard className="w-6 h-6 sm:w-7 sm:h-7 text-white" />
            {/* Corner clips — cinematic detail */}
            <span className="absolute top-1 left-1 w-2 h-2 border-t-2 border-l-2 border-white/40 rounded-tl" />
            <span className="absolute bottom-1 right-1 w-2 h-2 border-b-2 border-r-2 border-white/40 rounded-br" />
          </div>

          <div>
            <h1
              className="font-display gradient-title leading-none"
              style={{ fontSize: "clamp(1.5rem, 4vw, 2.2rem)", letterSpacing: "0.04em" }}
            >
              Film Studio DB
            </h1>
            <p
              className="text-xs sm:text-sm mt-1 flex items-center gap-2"
              style={{ color: "var(--text-secondary)" }}
            >
              <span
                className="pulse-glow inline-block w-2 h-2 rounded-full bg-green-400 shrink-0"
              />
              Manage and organize your cinematic collection
            </p>
          </div>
        </div>

        {/* CTA Button */}
        <button
          onClick={onAddClick}
          suppressHydrationWarning
          className="group relative w-full sm:w-auto flex items-center justify-center gap-2 px-5 py-3 rounded-xl font-semibold text-sm overflow-hidden"
          style={{
            background: showForm
              ? "rgba(251,113,133,0.15)"
              : "linear-gradient(135deg, #0ea5e9, #6366f1)",
            border: showForm ? "1px solid rgba(251,113,133,0.4)" : "none",
            color: showForm ? "#fb7185" : "#fff",
            boxShadow: showForm ? "none" : "0 4px 20px rgba(56,189,248,0.3)",
          }}
        >
          {/* shimmer layer */}
          {!showForm && (
            <span
              className="absolute inset-0 opacity-0 group-hover:opacity-100"
              style={{
                background:
                  "linear-gradient(90deg, transparent, rgba(255,255,255,0.12), transparent)",
                animation: "shimmer 1.5s infinite",
              }}
            />
          )}
          {showForm ? (
            <>
              <X className="w-4 h-4 group-hover:rotate-90 transition-transform duration-300" />
              Close Form
            </>
          ) : (
            <>
              <Plus className="w-4 h-4 group-hover:rotate-90 transition-transform duration-300" />
              Add New Film
            </>
          )}
        </button>
      </div>

      {/* Bottom filmstrip */}
      <div className="filmstrip-border w-full mt-4 opacity-40" />
    </header>
  );
}