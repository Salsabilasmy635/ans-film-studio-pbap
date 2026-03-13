"use client";

import { useState } from "react";

interface Film {
  id: number;
  title: string;
  director: string;
  genre: string;
  releaseYear: number;
  duration: number;
  rating: number;
}

export default function Home() {
  const [films, setFilms] = useState<Film[]>([
    { id: 1, title: "The Shawshank Redemption", director: "Frank Darabont", genre: "Drama", releaseYear: 1994, duration: 142, rating: 9.3 },
    { id: 2, title: "The Dark Knight", director: "Christopher Nolan", genre: "Action", releaseYear: 2008, duration: 152, rating: 9.0 },
    { id: 3, title: "Pulp Fiction", director: "Quentin Tarantino", genre: "Crime", releaseYear: 1994, duration: 154, rating: 8.9 },
    { id: 4, title: "Inception", director: "Christopher Nolan", genre: "Sci-Fi", releaseYear: 2010, duration: 148, rating: 8.8 },
    { id: 5, title: "Forrest Gump", director: "Robert Zemeckis", genre: "Drama", releaseYear: 1994, duration: 142, rating: 8.8 },
    { id: 6, title: "The Matrix", director: "Wachowski", genre: "Sci-Fi", releaseYear: 1999, duration: 136, rating: 8.7 },
    { id: 7, title: "Interstellar", director: "Christopher Nolan", genre: "Sci-Fi", releaseYear: 2014, duration: 169, rating: 8.6 },
    { id: 8, title: "Parasite", director: "Bong Joon-ho", genre: "Thriller", releaseYear: 2019, duration: 132, rating: 8.5 },
  ]);

  const [formData, setFormData] = useState<Omit<Film, "id">>({
    title: "",
    director: "",
    genre: "",
    releaseYear: new Date().getFullYear(),
    duration: 0,
    rating: 0,
  });

  const [editingId, setEditingId] = useState<number | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [filterGenre, setFilterGenre] = useState<string>("All");

  const handleCreate = () => {
    if (!formData.title || !formData.director || !formData.genre || formData.releaseYear <= 1800 || formData.duration <= 0 || formData.rating < 0 || formData.rating > 10) {
      alert("Please fill in all fields correctly!");
      return;
    }

    const newFilm: Film = {
      id: films.length > 0 ? Math.max(...films.map(f => f.id)) + 1 : 1,
      ...formData,
    };
    setFilms([...films, newFilm]);
    resetForm();
  };

  const handleUpdate = () => {
    if (!formData.title || !formData.director || !formData.genre || formData.releaseYear <= 1800 || formData.duration <= 0 || formData.rating < 0 || formData.rating > 10) {
      alert("Please fill in all fields correctly!");
      return;
    }

    setFilms(films.map(f => 
      f.id === editingId ? { ...f, ...formData } : f
    ));
    resetForm();
  };

  const handleDelete = (id: number) => {
    if (confirm("Are you sure you want to delete this film?")) {
      setFilms(films.filter(f => f.id !== id));
    }
  };

  const handleEdit = (film: Film) => {
    setEditingId(film.id);
    setFormData({
      title: film.title,
      director: film.director,
      genre: film.genre,
      releaseYear: film.releaseYear,
      duration: film.duration,
      rating: film.rating,
    });
    setShowForm(true);
  };

  const resetForm = () => {
    setFormData({ 
      title: "", 
      director: "", 
      genre: "", 
      releaseYear: new Date().getFullYear(), 
      duration: 0, 
      rating: 0 
    });
    setEditingId(null);
    setShowForm(false);
  };

  const filteredFilms = films.filter(f => {
    const matchesSearch = f.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      f.director.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesGenre = filterGenre === "All" || f.genre === filterGenre;
    return matchesSearch && matchesGenre;
  });

  const genres = ["All", ...Array.from(new Set(films.map(f => f.genre)))];

  const averageRating = films.length > 0 
    ? (films.reduce((sum, f) => sum + f.rating, 0) / films.length).toFixed(1)
    : "0.0";

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-sky-50 to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        
        {/* Header Section */}
        <div className="mb-10">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold text-slate-900 mb-2">Film Studio Database</h1>
              <p className="text-slate-600">Manage and organize your film collection</p>
            </div>
            <button
              onClick={() => {
                resetForm();
                setShowForm(!showForm);
              }}
              className="px-6 py-3 bg-sky-600 text-white font-medium rounded-lg hover:bg-sky-700 transition-colors shadow-sm"
            >
              {showForm ? "Close Form" : "+ Add New Film"}
            </button>
          </div>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-5 mb-8">
          <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200">
            <div className="text-sm text-slate-600 mb-1">Total Films</div>
            <div className="text-3xl font-bold text-slate-900">{films.length}</div>
          </div>
          <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200">
            <div className="text-sm text-slate-600 mb-1">Total Duration</div>
            <div className="text-3xl font-bold text-slate-900">{films.reduce((sum, f) => sum + f.duration, 0)} min</div>
          </div>
          <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200">
            <div className="text-sm text-slate-600 mb-1">Average Rating</div>
            <div className="text-3xl font-bold text-slate-900">{averageRating}</div>
          </div>
          <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200">
            <div className="text-sm text-slate-600 mb-1">Latest Year</div>
            <div className="text-3xl font-bold text-slate-900">{Math.max(...films.map(f => f.releaseYear))}</div>
          </div>
        </div>

        {/* Search and Filter Bar */}
        <div className="bg-white rounded-xl p-5 shadow-sm border border-slate-200 mb-8">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <input
                type="text"
                placeholder="Search films or directors..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full px-4 py-2.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-transparent"
              />
            </div>
            <select
              value={filterGenre}
              onChange={(e) => setFilterGenre(e.target.value)}
              className="px-4 py-2.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-transparent bg-white"
            >
              {genres.map((genre) => (
                <option key={genre} value={genre}>
                  {genre === "All" ? "All Genres" : genre}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Form Section */}
        {showForm && (
          <div className="bg-white rounded-xl p-8 shadow-sm border border-slate-200 mb-8">
            <h2 className="text-2xl font-bold text-slate-900 mb-6">
              {editingId ? "Edit Film" : "Add New Film"}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Film Title
                </label>
                <input
                  type="text"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  placeholder="Enter film title"
                  className="w-full px-4 py-2.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Director
                </label>
                <input
                  type="text"
                  value={formData.director}
                  onChange={(e) => setFormData({ ...formData, director: e.target.value })}
                  placeholder="Enter director name"
                  className="w-full px-4 py-2.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Genre
                </label>
                <input
                  type="text"
                  value={formData.genre}
                  onChange={(e) => setFormData({ ...formData, genre: e.target.value })}
                  placeholder="e.g., Drama, Action, Sci-Fi"
                  className="w-full px-4 py-2.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Release Year
                </label>
                <input
                  type="number"
                  value={formData.releaseYear || ""}
                  onChange={(e) => setFormData({ ...formData, releaseYear: Number(e.target.value) })}
                  placeholder="e.g., 2024"
                  className="w-full px-4 py-2.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Duration (minutes)
                </label>
                <input
                  type="number"
                  value={formData.duration || ""}
                  onChange={(e) => setFormData({ ...formData, duration: Number(e.target.value) })}
                  placeholder="e.g., 120"
                  className="w-full px-4 py-2.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Rating (0-10)
                </label>
                <input
                  type="number"
                  step="0.1"
                  value={formData.rating || ""}
                  onChange={(e) => setFormData({ ...formData, rating: Number(e.target.value) })}
                  placeholder="e.g., 8.5"
                  className="w-full px-4 py-2.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-transparent"
                />
              </div>
            </div>
            <div className="flex gap-4 mt-8">
              <button
                onClick={editingId ? handleUpdate : handleCreate}
                className="px-6 py-2.5 bg-sky-600 text-white font-medium rounded-lg hover:bg-sky-700 transition-colors"
              >
                {editingId ? "Save Changes" : "Add Film"}
              </button>
              <button
                onClick={resetForm}
                className="px-6 py-2.5 bg-slate-200 text-slate-700 font-medium rounded-lg hover:bg-slate-300 transition-colors"
              >
                Cancel
              </button>
            </div>
          </div>
        )}

        {/* Films Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredFilms.length === 0 ? (
            <div className="col-span-full text-center py-16">
              <div className="text-slate-400 text-lg">No films found</div>
              <p className="text-slate-500 text-sm mt-2">Try adjusting your search or filter</p>
            </div>
          ) : (
            filteredFilms.map((film) => (
              <div
                key={film.id}
                className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 hover:shadow-md transition-shadow"
              >
                <div className="flex justify-between items-start mb-4">
                  <div className="flex-1">
                    <h3 className="text-lg font-bold text-slate-900 mb-1 line-clamp-2">
                      {film.title}
                    </h3>
                    <p className="text-sm text-slate-600">Directed by {film.director}</p>
                  </div>
                  <div className="flex items-center gap-1 bg-yellow-100 px-2 py-1 rounded-lg">
                    <span className="text-yellow-600 font-bold text-sm">{film.rating}</span>
                    <span className="text-yellow-600 text-xs">★</span>
                  </div>
                </div>
                
                <div className="space-y-2 mb-4">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-slate-600">Genre:</span>
                    <span className="font-medium text-slate-900">{film.genre}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-slate-600">Release Year:</span>
                    <span className="font-medium text-slate-900">{film.releaseYear}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-slate-600">Duration:</span>
                    <span className="font-medium text-slate-900">{film.duration} min</span>
                  </div>
                </div>

                <div className="flex gap-2 pt-4 border-t border-slate-200">
                  <button
                    onClick={() => handleEdit(film)}
                    className="flex-1 px-4 py-2 bg-blue-50 text-blue-700 font-medium text-sm rounded-lg hover:bg-blue-100 transition-colors"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(film.id)}
                    className="flex-1 px-4 py-2 bg-red-50 text-red-700 font-medium text-sm rounded-lg hover:bg-red-100 transition-colors"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {filteredFilms.length > 0 && (
          <div className="mt-8 text-center text-slate-600 text-sm">
            Showing {filteredFilms.length} of {films.length} films
          </div>
        )}
      </div>
    </div>
  );
}
