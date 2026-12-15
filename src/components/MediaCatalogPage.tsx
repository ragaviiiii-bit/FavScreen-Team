import { useEffect, useMemo, useState } from "react";
import MediaCard from "./MediaCard";
import type { MediaCategory, MediaItem } from "../data/types";
import {
  getPopularMovies,
  getPopularSeries,
  getTopAnime,
  searchAnime,
  searchMovies,
  searchSeries,
} from "../services/api";

type MediaCatalogPageProps = {
  category: MediaCategory;
  title: string;
  description: string;
};

export default function MediaCatalogPage({
  category,
  title,
  description,
}: MediaCatalogPageProps) {
  const [query, setQuery] = useState("");
  const [genre, setGenre] = useState("All genres");
  const [items, setItems] = useState<MediaItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    const controller = new AbortController();
    const searchTerm = query.trim();
    const timeout = window.setTimeout(() => {
      setLoading(true);
      setError("");

      const request =
        category === "Movie"
          ? searchTerm
            ? searchMovies(searchTerm, controller.signal)
            : getPopularMovies(controller.signal)
          : category === "Series"
            ? searchTerm
              ? searchSeries(searchTerm, controller.signal)
              : getPopularSeries(controller.signal)
            : searchTerm
              ? searchAnime(searchTerm, controller.signal)
              : getTopAnime(controller.signal);

      request
        .then((results) => {
          if (active) setItems(results);
        })
        .catch((cause: unknown) => {
          if (active && !(cause instanceof DOMException && cause.name === "AbortError")) {
            setItems([]);
            setError(cause instanceof Error ? cause.message : "Could not load titles.");
          }
        })
        .finally(() => {
          if (active) setLoading(false);
        });
    }, searchTerm ? 350 : 0);

    return () => {
      active = false;
      window.clearTimeout(timeout);
      controller.abort();
    };
  }, [category, query]);

  const genres = useMemo(
    () => ["All genres", ...Array.from(new Set(items.map((item) => item.genre))).sort()],
    [items],
  );
  const filteredItems = items.filter((item) => {
    const matchesGenre = genre === "All genres" || item.genre === genre;
    const searchText = `${item.title} ${item.genre} ${item.year}`.toLowerCase();
    return matchesGenre && searchText.includes(query.trim().toLowerCase());
  });

  return (
    <section className="catalog-page">
      <header className="catalog-heading">
        <p className="eyebrow">EXPLORE FAVSCREEN</p>
        <h1>{title}</h1>
        <p>{description}</p>
      </header>
      <div className="catalog-controls">
        <label className="search-control">
          <span className="sr-only">Search {title.toLowerCase()}</span>
          <span aria-hidden="true">⌕</span>
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={`Search ${title.toLowerCase()}...`}
          />
        </label>
        <label className="genre-control">
          <span className="sr-only">Filter by genre</span>
          <select value={genre} onChange={(event) => setGenre(event.target.value)}>
            {genres.map((itemGenre) => (
              <option key={itemGenre} value={itemGenre}>{itemGenre}</option>
            ))}
          </select>
        </label>
      </div>
      {loading ? (
        <p className="loading-state" role="status">Loading {title.toLowerCase()}…</p>
      ) : error ? (
        <p className="error-state" role="alert">{error}</p>
      ) : filteredItems.length ? (
        <div className="media-grid">
          {filteredItems.map((item) => (
            <MediaCard key={item.id} item={item} category={category} />
          ))}
        </div>
      ) : (
        <p className="empty-state">No titles match your search. Try another title or genre.</p>
      )}
    </section>
  );
}
