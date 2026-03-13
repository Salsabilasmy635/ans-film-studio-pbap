export interface Film {
  id: number;
  title: string;
  director: string;
  genre: string;
  releaseYear: number;
  duration: number;
  rating: number;
  posterUrl: string;
}

export type FilmFormData = Omit<Film, "id">;
