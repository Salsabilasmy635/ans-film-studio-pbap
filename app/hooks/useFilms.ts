import { useState, useEffect } from "react";
import { Film, FilmFormData } from "../types/film";
import { initialFilms } from "../data/films";

const STORAGE_KEY = "film-studio-data";

export function useFilms() {
  const [films, setFilms] = useState<Film[]>([]);
  const [editingId, setEditingId] = useState<number | null>(null);

  // Load dari localStorage saat pertama kali, fallback ke initialFilms
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        setFilms(JSON.parse(saved));
      } else {
        setFilms(initialFilms);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(initialFilms));
      }
    } catch {
      setFilms(initialFilms);
    }
  }, []);

  // Simpan ke localStorage setiap kali films berubah
  const save = (updated: Film[]) => {
    setFilms(updated);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  };

  const addFilm = (data: FilmFormData) => {
    const newFilm: Film = {
      ...data,
      id: Date.now(),
    };
    save([...films, newFilm]);
  };

  const updateFilm = (id: number, data: FilmFormData) => {
    save(films.map((f) => (f.id === id ? { ...f, ...data } : f)));
  };

  const deleteFilm = (id: number) => {
    save(films.filter((f) => f.id !== id));
  };

  const getFilmById = (id: number) => films.find((f) => f.id === id);

  return { films, editingId, setEditingId, addFilm, updateFilm, deleteFilm, getFilmById };
}