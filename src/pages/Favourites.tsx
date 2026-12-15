import { Navigate } from "react-router-dom";
import MediaCard from "../components/MediaCard";
import { useApp } from "../context/AppContext";
import { getMediaKindLabel } from "../services/api";

export default function Favourites() {
  const { user, favoriteItems } = useApp();
  if (!user) return <Navigate to="/login" replace />;

  const favoriteMovies = favoriteItems.filter((item) => item.kind === "movie");
  const favoriteAnime = favoriteItems.filter((item) => item.kind === "anime");
  const favoriteSeries = favoriteItems.filter((item) => item.kind === "series");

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
            {favoriteMovies.map((item) => <MediaCard key={item.id} item={item} category={getMediaKindLabel(item.kind)} />)}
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
            {favoriteAnime.map((item) => <MediaCard key={item.id} item={item} category={getMediaKindLabel(item.kind)} />)}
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
            {favoriteSeries.map((item) => <MediaCard key={item.id} item={item} category={getMediaKindLabel(item.kind)} />)}
          </div>
        ) : (
          <p className="empty-state">No series saved yet.</p>
        )}
      </section>
    </section>
  );
}
