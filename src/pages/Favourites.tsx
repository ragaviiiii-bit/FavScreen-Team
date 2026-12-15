import { Navigate } from "react-router-dom";
import MediaCard from "../components/MediaCard";
import { useApp } from "../context/AppContext";
import { anime } from "../data/anime";
import { movies } from "../data/movies";
import { series } from "../data/series";

export default function Favourites() {
  const { user, favorites } = useApp();
  if (!user) return <Navigate to="/login" replace />;

  const favoriteMovies = movies.filter((item) => favorites.includes(item.id));
  const favoriteAnime = anime.filter((item) => favorites.includes(item.id));
  const favoriteSeries = series.filter((item) => favorites.includes(item.id));

  return (
    <section className="catalog-page favourites-page">
      <header className="catalog-heading">
        <p className="eyebrow">SAVED FOR LATER</p>
        <h1>Your Favourites</h1>
        <p>Your personal collection, ready whenever you are.</p>
      </header>
      <section className="favorite-group">
        <div className="section-heading">
          <h2>Movies <span className="count-badge">{favoriteMovies.length}</span></h2>
        </div>
        {favoriteMovies.length ? (
          <div className="media-grid">
            {favoriteMovies.map((item) => <MediaCard key={item.id} item={item} category="Movie" />)}
          </div>
        ) : (
          <p className="empty-state">No movies saved yet.</p>
        )}
      </section>
      <section className="favorite-group">
        <div className="section-heading">
          <h2>Anime <span className="count-badge">{favoriteAnime.length}</span></h2>
        </div>
        {favoriteAnime.length ? (
          <div className="media-grid">
            {favoriteAnime.map((item) => <MediaCard key={item.id} item={item} category="Anime" />)}
          </div>
        ) : (
          <p className="empty-state">No anime saved yet.</p>
        )}
      </section>
      <section className="favorite-group">
        <div className="section-heading">
          <h2>Series <span className="count-badge">{favoriteSeries.length}</span></h2>
        </div>
        {favoriteSeries.length ? (
          <div className="media-grid">
            {favoriteSeries.map((item) => <MediaCard key={item.id} item={item} category="Series" />)}
          </div>
        ) : (
          <p className="empty-state">No series saved yet.</p>
        )}
      </section>
    </section>
  );
}
