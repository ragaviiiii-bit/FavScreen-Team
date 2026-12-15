import { useMemo, useState } from "react";
import "./Movies.css";

type Movie = {
  title: string;
  year: number;
  genre: string;
};

const movies: Movie[] = [
  { title: "Emberline", year: 2025, genre: "Adventure" },
  { title: "The Last Light", year: 2024, genre: "Drama" },
  { title: "Little Planet", year: 2025, genre: "Comedy" },
  { title: "Northbound", year: 2025, genre: "Thriller" },
  { title: "A Tide-Song Summer", year: 2023, genre: "Drama" },
  { title: "Beyond the Pines", year: 2024, genre: "Mystery" },
];

export default function Movies() {
  const [query, setQuery] = useState("");
  const filteredMovies = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    if (!normalizedQuery) return movies;
    return movies.filter((movie) =>
      `${movie.title} ${movie.genre} ${movie.year}`.toLowerCase().includes(normalizedQuery),
    );
  }, [query]);

  return (
    <main className="movies-page">
      <section className="movies-hero">
        <div>
          <p>Explore movies</p>
          <h1>Movies</h1>
          <span>Blockbusters, festival favourites and stories worth staying for.</span>
        </div>
      </section>
      <section className="movies-content">
        <div className="movies-heading">
          <h2>All movies</h2>
          <label className="movie-search">
            <span>Search</span>
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search movies..."
            />
          </label>
        </div>
        <div className="movie-grid">
          {filteredMovies.map((movie, index) => (
            <article className="movie-card" key={movie.title}>
              <div
                className="movie-cover"
                style={{
                  background: `linear-gradient(155deg, hsl(${(index * 47 + 12) % 360} 54% 38%), #111216 78%)`,
                }}
              >
                <small>{String(index + 1).padStart(2, "0")}</small>
                <strong>{movie.title.charAt(0)}</strong>
              </div>
              <h3>{movie.title}</h3>
              <p>{movie.genre} · {movie.year}</p>
            </article>
          ))}
          {filteredMovies.length === 0 && (
            <p className="movie-empty">No movies match your search.</p>
          )}
        </div>
      </section>
    </main>
  );
}
