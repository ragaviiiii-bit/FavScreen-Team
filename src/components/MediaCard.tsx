import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useApp } from "../context/AppContext";
import type { MediaCategory, MediaItem } from "../data/types";

type MediaCardProps = {
  item: MediaItem;
  category: MediaCategory;
};

function titleHue(title: string): number {
  return title.split("").reduce((total, character) => total + character.charCodeAt(0), 0) % 360;
}

export default function MediaCard({ item, category }: MediaCardProps) {
  const { user, isFavorite, toggleFavorite } = useApp();
  const navigate = useNavigate();
  const [detailsOpen, setDetailsOpen] = useState(false);
  const [imageFailed, setImageFailed] = useState(false);

  useEffect(() => {
    if (!detailsOpen) return;
    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === "Escape") setDetailsOpen(false);
    }
    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, [detailsOpen]);

  const favorite = isFavorite(item.id);
  const posterStyle = {
    backgroundImage: `linear-gradient(155deg, hsl(${titleHue(item.title)} 58% 36%), #101014 78%)`,
  };

  function handleFavorite() {
    if (!user) {
      navigate("/login");
      return;
    }
    toggleFavorite(item);
  }

  return (
    <>
      <article className="media-card">
        <button
          type="button"
          className="media-card__open"
          onClick={() => setDetailsOpen(true)}
          aria-label={`View details for ${item.title}`}
        >
          <span className="poster-frame">
            {item.posterUrl && !imageFailed ? (
              <img
                className="poster-image"
                src={item.posterUrl}
                alt=""
                loading="lazy"
                onError={() => setImageFailed(true)}
              />
            ) : (
              <span className="poster-placeholder" style={posterStyle} aria-hidden="true">
                {item.title.charAt(0)}
              </span>
            )}
            <span className="poster-shade" />
          </span>
          <span className="media-card__title">{item.title}</span>
          <span className="media-card__meta">{item.year ?? "—"} <span aria-hidden="true">·</span> {item.genre}</span>
        </button>
        <button
          type="button"
          className={favorite ? "favorite-button is-favorite" : "favorite-button"}
          onClick={handleFavorite}
          aria-label={`${favorite ? "Remove from" : "Add to"} favourites: ${item.title}`}
          aria-pressed={favorite}
        >
          {favorite ? "♥" : "♡"}
        </button>
      </article>

      {detailsOpen && (
        <div
          className="details-backdrop"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setDetailsOpen(false);
          }}
        >
          <section className="details-dialog" role="dialog" aria-modal="true" aria-labelledby={`details-${item.id}`}>
            <button
              type="button"
              className="details-close"
              onClick={() => setDetailsOpen(false)}
              aria-label="Close details"
            >
              ×
            </button>
            <div className="details-poster">
              {item.posterUrl && !imageFailed ? (
                <img src={item.posterUrl} alt="" onError={() => setImageFailed(true)} />
              ) : (
                <span style={posterStyle} aria-hidden="true">{item.title.charAt(0)}</span>
              )}
            </div>
            <div className="details-copy">
              <p className="eyebrow">{category}</p>
              <h2 id={`details-${item.id}`}>{item.title}</h2>
              <p className="details-meta">{item.year ?? "—"} <span aria-hidden="true">·</span> {item.genre}</p>
              <p>{item.description}</p>
              <button
                type="button"
                className={favorite ? "button button-outline is-favorite" : "button button-outline"}
                onClick={handleFavorite}
              >
                {favorite ? "♥ Remove from favourites" : "♡ Add to favourites"}
              </button>
            </div>
          </section>
        </div>
      )}
    </>
  );
}
