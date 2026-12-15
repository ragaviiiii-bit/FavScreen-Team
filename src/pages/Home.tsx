import { Link } from "react-router-dom";
import MediaCard from "../components/MediaCard";
import { useApp } from "../context/AppContext";
import { anime } from "../data/anime";
import { movies } from "../data/movies";
import { series } from "../data/series";
import type { MediaCategory, MediaItem } from "../data/types";
import "./Home.css";

const allMedia = [
  ...movies.map((item) => ({ item, category: "Movie" as const })),
  ...anime.map((item) => ({ item, category: "Anime" as const })),
  ...series.map((item) => ({ item, category: "Series" as const })),
];
const siteYear = new Date().getFullYear();

function MediaRow({
  title,
  kicker,
  items,
  category,
}: {
  title: string;
  kicker: string;
  items: MediaItem[];
  category: MediaCategory;
}) {
  return (
    <section className="home-section">
      <div className="section-heading">
        <div>
          <p className="eyebrow">{kicker}</p>
          <h2>{title}</h2>
        </div>
        <Link
          to={category === "Movie" ? "/movies" : category === "Anime" ? "/anime" : "/series"}
          className="text-link"
        >
          {category === "Series" ? "See all" : "View all"} <span aria-hidden="true">→</span>
        </Link>
      </div>
      <div className="media-row">
        {items.map((item) => (
          <MediaCard key={item.id} item={item} category={category} />
        ))}
      </div>
    </section>
  );
}

export default function Home() {
  const { user, favorites } = useApp();
  const favoriteItems = allMedia.filter(({ item }) => favorites.includes(item.id));

  return (
    <div className="home-page">
      <section className="home-hero">
        <div className="hero-art" aria-hidden="true">
          <span className="hero-shape hero-shape-one" />
          <span className="hero-shape hero-shape-two" />
          <span className="hero-glow" />
        </div>
        <div className="hero-copy">
          <p className="eyebrow">YOUR NEXT GREAT WATCH STARTS HERE</p>
          <h1>Stories that stay with you.</h1>
          <p>
            Find your next favourite in a world of unforgettable movies and
            anime. Your watchlist starts here.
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
        ) : favoriteItems.length === 0 ? (
          <div className="collection-note">
            <span className="collection-heart" aria-hidden="true">♡</span>
            <p>Your collection is waiting. Tap a heart on any title to save it here.</p>
          </div>
        ) : (
          <div className="media-row">
            {favoriteItems.slice(0, 6).map(({ item, category }) => (
              <MediaCard
                key={item.id}
                item={item}
                category={category}
              />
            ))}
          </div>
        )}
      </section>

      <MediaRow title="Trending Movies" kicker="ON EVERYONE'S WATCHLIST" items={movies.slice(0, 8)} category="Movie" />
      <MediaRow title="Popular Anime" kicker="ANIMATION THAT MOVES YOU" items={anime.slice(0, 8)} category="Anime" />
      <MediaRow title="Popular Series" kicker="YOUR NEXT BINGE STARTS HERE" items={series.slice(0, 8)} category="Series" />

      <footer className="site-footer">
        <Link to="/" className="footer-brand">FavScreen</Link>
        <span>Find a story worth staying in for.</span>
        <span>© {siteYear} FavScreen</span>
      </footer>
    </div>
  );
}
