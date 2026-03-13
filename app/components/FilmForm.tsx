"use client";
import { useState } from "react";
import { FilmFormData } from "../types/film";
import { Film, User, Palette, Calendar, Clock, Star, Image, Save, X } from "lucide-react";

interface FilmFormProps {
  initialData?: FilmFormData;
  onSubmit: (data: FilmFormData) => void;
  onCancel: () => void;
  isEditing: boolean;
}

const FIELDS = [
  { label: "Film Title", name: "title", type: "text", placeholder: "e.g. Oppenheimer", Icon: Film },
  { label: "Director", name: "director", type: "text", placeholder: "e.g. Christopher Nolan", Icon: User },
  { label: "Genre", name: "genre", type: "text", placeholder: "e.g. Drama, Action, Sci-Fi", Icon: Palette },
  { label: "Release Year", name: "releaseYear", type: "number", placeholder: "e.g. 2024", Icon: Calendar },
  { label: "Duration (min)", name: "duration", type: "number", placeholder: "e.g. 120", Icon: Clock },
  { label: "Rating (0–10)", name: "rating", type: "number", placeholder: "e.g. 8.5", step: "0.1", Icon: Star },
  { label: "Poster URL", name: "posterUrl", type: "url", placeholder: "https://...", Icon: Image, wide: true },
];

export default function FilmForm({ initialData, onSubmit, onCancel, isEditing }: FilmFormProps) {
  const [formData, setFormData] = useState<FilmFormData>(
    initialData ?? {
      title: "",
      director: "",
      genre: "",
      releaseYear: new Date().getFullYear(),
      duration: 0,
      rating: 0,
      posterUrl: "",
    }
  );

  const update = (field: keyof FilmFormData, value: string | number) =>
    setFormData((prev) => ({ ...prev, [field]: value }));

  const handleSubmit = () => {
    const { title, director, genre, releaseYear, duration, rating, posterUrl } = formData;
    if (!title || !director || !genre || releaseYear <= 1800 || duration <= 0 || rating < 0 || rating > 10 || !posterUrl) {
      alert("Please fill in all fields correctly!");
      return;
    }
    onSubmit(formData);
  };

  return (
    <div className="relative mb-8">
      {/* Glow behind form */}
      <div
        className="absolute inset-0 rounded-3xl pointer-events-none"
        style={{
          background: "radial-gradient(ellipse at 50% 0%, rgba(56,189,248,0.07) 0%, transparent 70%)",
          filter: "blur(24px)",
        }}
      />

      <div
        className="relative rounded-2xl border p-6 sm:p-8"
        style={{
          background: "var(--bg-card)",
          borderColor: "rgba(56,189,248,0.2)",
          boxShadow: "0 0 40px rgba(56,189,248,0.05)",
        }}
      >
        {/* Header */}
        <div className="flex items-center gap-3 mb-8">
          <div
            className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
            style={{ background: "linear-gradient(135deg, #0ea5e9, #6366f1)" }}
          >
            <Film className="w-5 h-5 text-white" />
          </div>
          <h2
            className="font-display text-xl sm:text-2xl"
            style={{
              letterSpacing: "0.06em",
              background: "linear-gradient(135deg, #f0f4ff, #38bdf8)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            {isEditing ? "EDIT FILM" : "ADD NEW FILM"}
          </h2>
        </div>

        {/* Fields grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6">
          {FIELDS.map((field) => (
            <div key={field.name} className={field.wide ? "sm:col-span-2" : ""}>
              {/* Label */}
              <label
                className="flex items-center gap-2 text-xs font-semibold mb-2.5 uppercase tracking-widest"
                style={{ color: "var(--text-muted)" }}
              >
                <field.Icon className="w-3.5 h-3.5" />
                {field.label}
              </label>

              {/* Input */}
              <input
                type={field.type}
                step={(field as { step?: string }).step}
                value={formData[field.name as keyof FilmFormData] || ""}
                onChange={(e) =>
                  update(
                    field.name as keyof FilmFormData,
                    field.type === "number" ? Number(e.target.value) : e.target.value
                  )
                }
                placeholder={field.placeholder}
                suppressHydrationWarning
                className="w-full px-4 py-3.5 rounded-xl text-sm outline-none transition-all duration-200"
                style={{
                  background: "var(--bg-surface)",
                  border: "1px solid var(--border-subtle)",
                  color: "var(--text-primary)",
                  fontSize: "0.875rem",
                }}
                onFocus={(e) => {
                  e.currentTarget.style.borderColor = "rgba(56,189,248,0.5)";
                  e.currentTarget.style.boxShadow = "0 0 0 3px rgba(56,189,248,0.08)";
                  e.currentTarget.style.background = "var(--bg-elevated)";
                }}
                onBlur={(e) => {
                  e.currentTarget.style.borderColor = "var(--border-subtle)";
                  e.currentTarget.style.boxShadow = "none";
                  e.currentTarget.style.background = "var(--bg-surface)";
                }}
              />
            </div>
          ))}
        </div>

        {/* Divider */}
        <div className="my-7" style={{ borderTop: "1px solid var(--border-subtle)" }} />

        {/* Action buttons */}
        <div className="flex flex-col sm:flex-row gap-3">
          <button
            onClick={handleSubmit}
            suppressHydrationWarning
            className="flex-1 flex items-center justify-center gap-2 py-3.5 rounded-xl font-semibold text-sm text-white"
            style={{
              background: "linear-gradient(135deg, #0ea5e9, #6366f1)",
              boxShadow: "0 4px 20px rgba(56,189,248,0.25)",
              transition: "box-shadow 0.2s, transform 0.2s",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.boxShadow = "0 4px 30px rgba(56,189,248,0.45)";
              (e.currentTarget as HTMLElement).style.transform = "scale(1.02)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.boxShadow = "0 4px 20px rgba(56,189,248,0.25)";
              (e.currentTarget as HTMLElement).style.transform = "scale(1)";
            }}
          >
            <Save className="w-4 h-4" />
            {isEditing ? "Save Changes" : "Add Film"}
          </button>

          <button
            onClick={onCancel}
            suppressHydrationWarning
            className="sm:w-auto flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl font-semibold text-sm border"
            style={{
              background: "transparent",
              borderColor: "var(--border-subtle)",
              color: "var(--text-secondary)",
              transition: "background 0.2s, border-color 0.2s",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.background = "var(--bg-surface)";
              (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,255,255,0.12)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.background = "transparent";
              (e.currentTarget as HTMLElement).style.borderColor = "var(--border-subtle)";
            }}
          >
            <X className="w-4 h-4" /> Cancel
          </button>
        </div>
      </div>
    </div>
  );
}