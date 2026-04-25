export const filmsData = [
  { id: 1, title: "Inception", director: "Christopher Nolan", genre: "Sci-Fi", releaseYear: 2010, duration: 148, rating: 8.8, posterUrl: "https://image.tmdb.org/t/p/w500/9gk7adHYeDvHkCSEqAvQNLV5Uge.jpg" },
  { id: 2, title: "Interstellar", director: "Christopher Nolan", genre: "Sci-Fi", releaseYear: 2014, duration: 169, rating: 8.6, posterUrl: "https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg" },
  { id: 3, title: "The Dark Knight", director: "Christopher Nolan", genre: "Action", releaseYear: 2008, duration: 152, rating: 9.0, posterUrl: "https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg" },
  { id: 4, title: "Parasite", director: "Bong Joon-ho", genre: "Thriller", releaseYear: 2019, duration: 132, rating: 8.5, posterUrl: "https://image.tmdb.org/t/p/w500/7IiTTgloJzvGI1TAYymCfbfl3vT.jpg" },
  { id: 5, title: "Avengers: Endgame", director: "Russo Brothers", genre: "Action", releaseYear: 2019, duration: 181, rating: 8.4, posterUrl: "https://image.tmdb.org/t/p/w500/or06FN3Dka5tukK1e9sl16pB3iy.jpg" },
  { id: 6, title: "Your Name", director: "Makoto Shinkai", genre: "Animation", releaseYear: 2016, duration: 106, rating: 8.4, posterUrl: "https://image.tmdb.org/t/p/w500/q719jXXEzOoYaps6babgKnONONX.jpg" },
];

// Shared store — satu array dipakai semua route
const g = global as any;
if (!g.__films__) g.__films__ = [...filmsData];

export const films: typeof filmsData = g.__films__;