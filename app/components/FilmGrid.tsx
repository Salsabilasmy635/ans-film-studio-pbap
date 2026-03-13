import { Clapperboard } from "lucide-react";
import { Film as FilmType } from "../types/film";
import FilmCard from "./FilmCard";

interface FilmGridProps {
  films: FilmType[];
  onEdit: (film: FilmType) => void;
  onDelete: (id: number) => void;
}

export default function FilmGrid({ films, onEdit, onDelete }: FilmGridProps) {
  if (films.length === 0) {
    return (
      <div className="flex items-center justify-center py-24">
        <div
          className="text-center p-10 rounded-3xl border max-w-sm mx-auto"
          style={{
            background: "var(--bg-card)",
            borderColor: "var(--border-subtle)",
          }}
        >
          <div
            className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-5"
            style={{ background: "rgba(56,189,248,0.08)", border: "1px solid rgba(56,189,248,0.15)" }}
          >
            <Clapperboard className="w-8 h-8" style={{ color: "var(--text-muted)" }} />
          </div>
          <p className="font-semibold text-lg mb-2" style={{ color: "var(--text-secondary)" }}>
            No films found
          </p>
          <p className="text-sm" style={{ color: "var(--text-muted)" }}>
            Try adjusting your search or filter criteria
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7 lg:gap-8">
      {films.map((film) => (
        <FilmCard key={film.id} film={film} onEdit={onEdit} onDelete={onDelete} />
      ))}
    </div>
  );
}