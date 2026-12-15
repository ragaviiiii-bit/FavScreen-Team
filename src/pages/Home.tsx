import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import MediaCard from "../components/MediaCard";
import { useApp } from "../context/AppContext";
import type { MediaCategory, MediaItem } from "../data/types";
import {
  getMediaKindLabel,
  getPopularMovies,
  getPopularSeries,
  getTopAnime,
} from "../services/api";
import "./Home.css";

type HomeSection = "movies" | "series" | "anime";
type HomeData = Record<HomeSection, MediaItem[]>;
type SectionStatus = Record<HomeSection, boolean>;
type SectionErrors = Record<HomeSection, string>;

function MediaRow({
  title,
  kicker,
  items,
  category,
  loading,
  error,
}: {
  title: string;
  kicker: string;
  items: MediaItem[];
  category: MediaCategory;
  loading: boolean;
  error: string;
}) {
  const route = category === "Movie" ? "/movies" : category === "Anime" ? "/anime" : "/series";

  return (
    <section className="home-section">
      <div className="section-heading">
        <div>
          <p className="eyebrow">{kicker}</p>
          <h2>{title}</h2>
        </div>
        <Link to={route} className="text-link">
          {category === "Series" ? "See all" : "View all"} <span aria-hidden="true">→</span>
        </Link>
      </div>
      {loading ? (
        <p className="loading-state" role="status">Loading {title.toLowerCase()}…</p>
      ) : error ? (
        <p className="error-state" role="alert">{error}</p>
      ) : items.length ? (
        <div className="media-row">
          {items.slice(0, 8).map((item) => (
            <MediaCard key={item.id} item={item} category={category} />
          ))}
        </div>
      ) : (
        <p className="empty-state">No titles are available right now.</p>
      )}
    </section>
  );
}

export default function Home() {
  const { user, favorites, favoriteItems } = useApp();
  const [data, setData] = useState<HomeData>({ movies: [], series: [], anime: [] });
  const [loading, setLoading] = useState<SectionStatus>({ movies: true, series: true, anime: true });
  const [errors, setErrors] = useState<SectionErrors>({ movies: "", series: "", anime: "" });

  useEffect(() => {
    let active = true;
    const controller = new AbortController();
    const requests = [
      ["movies", getPopularMovies],
      ["series", getPopularSeries],
      ["anime", getTopAnime],
    ] as const;

    requests.forEach(([section, load]) => {
      void load(controller.signal)
        .then((items) => {
          if (active) setData((current) => ({ ...current, [section]: items }));
        })
        .catch((cause: unknown) => {
          if (active && !(cause instanceof DOMException && cause.name === "AbortError")) {
            setErrors((current) => ({
              ...current,
              [section]: cause instanceof Error ? cause.message : "Could not load titles.",
            }));
          }
        })
        .finally(() => {
          if (active) setLoading((current) => ({ ...current, [section]: false }));
        });
    });

    return () => {
      active = false;
      controller.abort();
    };
  }, []);

  const featuredBackdrop = data.movies[0]?.backdropUrl;
  const savedTitles = favoriteItems.filter((item) => favorites.includes(item.id));

  return (
    <div className="home-page">
      <section className="home-hero">
        <div
          className="hero-art"
          aria-hidden="true"
          style={featuredBackdrop
            ? {
                backgroundImage: `linear-gradient(90deg, rgba(7, 7, 9, 0.96) 0%, rgba(7, 7, 9, 0.76) 44%, rgba(7, 7, 9, 0.1) 100%), linear-gradient(0deg, #0b0b0d 0%, transparent 28%), url("${featuredBackdrop}")`,
              }
            : undefined}
        >
          <span className="hero-shape hero-shape-one" />
          <span className="hero-shape hero-shape-two" />
          <span className="hero-glow" />
        </div>
        <div className="hero-copy">
          <p className="eyebrow">YOUR NEXT GREAT WATCH STARTS HERE</p>
          <h1>Stories that stay with you.</h1>
          <p>
            Find your next favourite in a world of unforgettable movies, anime
            and series. Your watchlist starts here.
          </p>
          <div className="hero-actions">
            <Link to="/movies" className="button button-primary">Browse Movies</Link>
            <Link to="/anime" className="button button-outline">Browse Anime</Link>
          </div>
        </div>
        <div className="hero-caption">
          <span className="caption-dot" />
          <span>Stories for every kind of night</span>
        </div>
      </section>

      <section className="join-banner">
        <div>
          <p className="eyebrow">MAKE IT YOURS</p>
          <h2>One place for everything you love.</h2>
          <p>Join free to save favourites and build a collection that feels like you.</p>
        </div>
        <Link to={user ? "/favourites" : "/login"} className="button button-primary">
          {user ? "View your favourites" : "Login / Join free"}
        </Link>
      </section>

      <section className="home-section favorites-preview">
        <div className="section-heading">
          <div>
            <p className="eyebrow">YOUR PERSONAL COLLECTION</p>
            <h2>Your Favourites</h2>
          </div>
          {user && favorites.length > 0 && (
            <Link to="/favourites" className="text-link">See all <span aria-hidden="true">→</span></Link>
          )}
        </div>
        {!user ? (
          <div className="collection-note">
            <span className="collection-heart" aria-hidden="true">♡</span>
            <p>Log in to save the movies, anime and series you love.</p>
            <Link to="/login" className="text-link">Login / Join free <span aria-hidden="true">→</span></Link>
          </div>
        ) : savedTitles.length === 0 ? (
          <div className="collection-note">
            <span className="collection-heart" aria-hidden="true">♡</span>
            <p>Your collection is waiting. Tap a heart on any title to save it here.</p>
          </div>
        ) : (
          <div className="media-row">
            {savedTitles.slice(0, 6).map((item) => (
              <MediaCard key={item.id} item={item} category={getMediaKindLabel(item.kind)} />
            ))}
          </div>
        )}
      </section>

      <MediaRow
        title="Trending Movies"
        kicker="ON EVERYONE'S WATCHLIST"
        items={data.movies}
        category="Movie"
        loading={loading.movies}
        error={errors.movies}
      />
      <MediaRow
        title="Popular Anime"
        kicker="ANIMATION THAT MOVES YOU"
        items={data.anime}
        category="Anime"
        loading={loading.anime}
        error={errors.anime}
      />
      <MediaRow
        title="Popular Series"
        kicker="YOUR NEXT BINGE STARTS HERE"
        items={data.series}
        category="Series"
        loading={loading.series}
        error={errors.series}
      />
    </div>
  );
}
