import { useMemo, useState } from "react";
import type { CSSProperties } from "react";
import { Link } from "react-router-dom";
import "./CinemaPage.css";

export type CinemaItem = {
  title: string;
  year: number;
  genre: string;
  image?: string;
};

type CinemaPageProps = {
  eyebrow: string;
  title: string;
  accentTitle: string;
  description: string;
  accent: string;
  items: CinemaItem[];
  heroImage: string;
};

const moods = [
  { title: "Edge of my seat", icon: "↗", note: "Thrillers" },
  { title: "A good cry", icon: "♡", note: "Drama" },
  { title: "Laugh out loud", icon: "☺", note: "Comedy" },
  { title: "Blow my mind", icon: "✦", note: "Sci-Fi" },
];

function Card({ item, index, wide = false }: { item: CinemaItem; index: number; wide?: boolean }) {
  return (
    <article className={wide ? "cinema-card cinema-card-wide" : "cinema-card"}>
      <div
        className={wide ? "cinema-poster cinema-poster-wide" : "cinema-poster"}
        style={{ backgroundImage: item.image ? `url("${item.image}")` : undefined }}
      >
        {!item.image && (
          <>
            <span className="poster-number">{String(index + 1).padStart(2, "0")}</span>
            <strong>{item.title.charAt(0)}</strong>
          </>
        )}
        {item.image && <span className="poster-number">{String(index + 1).padStart(2, "0")}</span>}
      </div>
      <h3>{item.title}</h3>
      <p>{item.genre} · {item.year}</p>
    </article>
  );
}

export default function CinemaPage({
  eyebrow,
  title,
  accentTitle,
  description,
  accent,
  items,
  heroImage,
}: CinemaPageProps) {
  const [query, setQuery] = useState("");
  const [activeMood, setActiveMood] = useState(moods[0].title);
  const [trailerOpen, setTrailerOpen] = useState(false);
  const filtered = useMemo(() => {
    const term = query.trim().toLowerCase();
    if (!term) return items;
    return items.filter((item) => `${item.title} ${item.genre} ${item.year}`.toLowerCase().includes(term));
  }, [items, query]);
  const featured = items[0];
  const spotlight = items[items.length - 1] ?? featured;

  const scrollRow = (rowId: string, direction: number) => {
    const row = document.getElementById(rowId);
    row?.scrollBy({ left: direction * Math.min(row.clientWidth * 0.75, 520), behavior: "smooth" });
  };

  return (
    <main className="cinema-page" style={{ "--cinema-accent": accent } as CSSProperties}>
      <section
        className="cinema-hero"
        style={{ "--hero-image": `url("${heroImage}")` } as CSSProperties}
      >
        <div className="cinema-hero-copy">
          <p>{eyebrow}</p>
          <h1>{title}<br /><em>{accentTitle}</em></h1>
          <span>{description}</span>
          <div className="cinema-actions">
            <Link className="cinema-primary" to="/login">Start your free week <b>→</b></Link>
            <button type="button" className="cinema-ghost" onClick={() => setTrailerOpen(true)}><span>▶</span> Watch trailer</button>
          </div>
        </div>
        {featured && (
          <div className="cinema-now">
            <div
              className="cinema-now-cover"
              style={{ backgroundImage: featured.image ? `url("${featured.image}")` : undefined }}
            />
            <div>
              <small>Now featured</small>
              <strong>{featured.title}</strong>
              <span>{featured.genre} · {featured.year}</span>
            </div>
            <i>▶</i>
          </div>
        )}
      </section>

      <div className="cinema-shell">
        <section className="cinema-section">
          <div className="cinema-heading">
            <div><small>JUST DROPPED</small><h2>Premieres</h2></div>
            <div className="cinema-heading-tools">
              <label>
                <span>Search</span>
                <input
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  type="search"
                  placeholder={`Search ${title.toLowerCase()}...`}
                />
              </label>
              <button type="button" onClick={() => scrollRow("cinema-premieres", -1)} aria-label="Previous premieres">←</button>
              <button type="button" onClick={() => scrollRow("cinema-premieres", 1)} aria-label="Next premieres">→</button>
            </div>
          </div>
          <div className="cinema-row" id="cinema-premieres">
            {filtered.slice(0, 6).map((item, index) => <Card key={item.title} item={item} index={index} wide />)}
            {filtered.length === 0 && <p className="cinema-empty">No titles match your search.</p>}
          </div>
        </section>

        <section className="cinema-section">
          <div className="cinema-heading">
            <div><small>PICK YOUR VIBE</small><h2>What do you feel like watching?</h2></div>
          </div>
          <div className="cinema-moods">
            {moods.map((mood) => (
              <button
                type="button"
                className={activeMood === mood.title ? "active" : ""}
                aria-pressed={activeMood === mood.title}
                onClick={() => setActiveMood(mood.title)}
                key={mood.title}
              >
                <i>{mood.icon}</i>
                <span><small>{mood.note}</small>{mood.title}</span>
              </button>
            ))}
          </div>
          <div className="cinema-row cinema-poster-row">
            {filtered.slice(0, 6).map((item, index) => <Card key={item.title} item={item} index={index + 6} />)}
          </div>
        </section>

        <section className="cinema-section">
          <div className="cinema-heading">
            <div><small>THE CROWD HAS SPOKEN</small><h2>Top 10 tonight</h2></div>
            <div className="cinema-heading-tools">
              <Link to="/login">See the full list →</Link>
              <button type="button" onClick={() => scrollRow("cinema-ranking", -1)} aria-label="Previous ranking">←</button>
              <button type="button" onClick={() => scrollRow("cinema-ranking", 1)} aria-label="Next ranking">→</button>
            </div>
          </div>
          <div className="cinema-row cinema-ranking-row" id="cinema-ranking">
            {items.slice(0, 10).map((item, index) => (
              <article className="cinema-rank" key={item.title}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <div
                  className="cinema-rank-cover"
                  style={{ backgroundImage: item.image ? `url("${item.image}")` : undefined }}
                >
                  {!item.image && <strong>{item.title.charAt(0)}</strong>}
                </div>
                <h3>{item.title}</h3>
                <p>{item.genre} · {item.year}</p>
              </article>
            ))}
          </div>
        </section>

        {spotlight && (
          <section className="cinema-featured">
            <div
              className="cinema-featured-art"
              style={{ backgroundImage: spotlight.image ? `url("${spotlight.image}")` : undefined }}
            />
            <div className="cinema-featured-copy">
              <small>FEATURED COLLECTION</small>
              <h2>Stories beyond<br />the ordinary</h2>
              <p>Discover an award-winning selection of {title.toLowerCase()}, hand-picked for your next great night in.</p>
              <Link to="/login">Explore collection →</Link>
            </div>
          </section>
        )}
      </div>
      {trailerOpen && (
        <div className="cinema-modal" role="dialog" aria-modal="true" aria-label="Trailer">
          <button type="button" className="cinema-modal-backdrop" aria-label="Close trailer" onClick={() => setTrailerOpen(false)} />
          <div className="cinema-modal-card">
            <button type="button" className="cinema-modal-close" aria-label="Close trailer" onClick={() => setTrailerOpen(false)}>×</button>
            <span className="cinema-modal-play">▶</span>
            <h2>{featured?.title}</h2>
            <p>Official trailer</p>
          </div>
        </div>
      )}
    </main>
  );
}
