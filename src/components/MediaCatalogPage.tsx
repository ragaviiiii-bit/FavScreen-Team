import { useMemo, useState } from "react";
import MediaCard from "./MediaCard";
import type { MediaCategory, MediaItem } from "../data/types";

type MediaCatalogPageProps = {
  items: MediaItem[];
  category: MediaCategory;
  title: string;
  description: string;
};

export default function MediaCatalogPage({
  items,
  category,
  title,
  description,
}: MediaCatalogPageProps) {
  const [query, setQuery] = useState("");
  const [genre, setGenre] = useState("All genres");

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
      {filteredItems.length ? (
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
