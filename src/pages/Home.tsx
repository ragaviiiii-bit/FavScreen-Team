import { useState } from "react";
import { Link } from "react-router-dom";
import "./Home.css";

type Mood = "Edge of my seat" | "A good cry" | "Laugh out loud" | "Blow my mind";
type Kind = "Movie" | "Anime" | "Web Series";

type CatalogueItem = {
  id: string;
  title: string;
  year: number;
  genre: string;
  kind: Kind;
  moods: Mood[];
  poster_url?: string;
};

const moods: Mood[] = [
  "Edge of my seat",
  "A good cry",
  "Laugh out loud",
  "Blow my mind",
];

const catalogue: CatalogueItem[] = [
  { id: "emberline", title: "Emberline", year: 2025, genre: "Adventure", kind: "Movie", moods: ["Edge of my seat", "Blow my mind"] },
  { id: "last-light", title: "The Last Light", year: 2024, genre: "Drama", kind: "Movie", moods: ["A good cry"] },
  { id: "little-planet", title: "Little Planet", year: 2025, genre: "Comedy", kind: "Movie", moods: ["Laugh out loud"] },
  { id: "blue-hour", title: "Blue Hour", year: 2024, genre: "Mystery", kind: "Web Series", moods: ["Edge of my seat", "Blow my mind"] },
  { id: "paper-moons", title: "Paper Moons", year: 2025, genre: "Romance", kind: "Anime", moods: ["A good cry"] },
  { id: "neon-forest", title: "Neon Forest", year: 2023, genre: "Sci-Fi", kind: "Anime", moods: ["Blow my mind", "Edge of my seat"] },
  { id: "weekend-plan", title: "The Weekend Plan", year: 2024, genre: "Comedy", kind: "Web Series", moods: ["Laugh out loud"] },
  { id: "northbound", title: "Northbound", year: 2025, genre: "Thriller", kind: "Movie", moods: ["Edge of my seat"] },
  { id: "tide-song", title: "A Tide-Song Summer", year: 2023, genre: "Drama", kind: "Movie", moods: ["A good cry", "Blow my mind"] },
  { id: "odd-hours", title: "Odd Hours", year: 2024, genre: "Comedy", kind: "Web Series", moods: ["Laugh out loud", "Blow my mind"] },
];

function Poster({
  item,
  index,
  wide = false,
}: {
  item: CatalogueItem;
  index: number;
  wide?: boolean;
}) {
  const className = wide ? "poster poster-wide" : "poster";

  if (item.poster_url) {
    return (
      <img
        className={className}
        src={item.poster_url}
        alt={item.title}
        loading="lazy"
      />
    );
  }

  return (
    <div
      className={`${className} poster-fallback`}
      style={{
        background: `linear-gradient(155deg, hsl(${(index * 43 + 14) % 360} 58% 36%), #101014 78%)`,
      }}
      role="img"
      aria-label={item.title}
    >
      <span aria-hidden="true">{item.title.charAt(0)}</span>
    </div>
  );
}

export default function Home() {
  const [activeMood, setActiveMood] = useState<Mood>(moods[0]);
  const premieres = catalogue.slice(0, 6);
  const moodPicks = catalogue.filter((item) => item.moods.includes(activeMood));
  const featured = catalogue[0];
  const spotlight = catalogue[8];

  return (
    <div className="home">
      <section className="hero">
        <Link to="/login" className="hero-favorites">
          <span aria-hidden="true">♡</span> Favorites
        </Link>
        <div className="hero-content">
          <p className="hero-eyebrow">YOUR NEXT GREAT WATCH STARTS HERE</p>
          <h1>
            Cinema, in a <em>new light.</em>
          </h1>
          <p className="hero-description">
            Discover movies, anime and series worth staying in for. Find your
            next favourite, all in one place.
          </p>
          <div className="hero-actions">
            <Link to="/movies" className="btn btn-primary">
              Start browsing <span aria-hidden="true">→</span>
            </Link>
            <Link to="/login" className="btn btn-ghost">
              Join free
            </Link>
          </div>
        </div>

        <div className="hero-now">
          <div className="hero-now-thumb">
            <Poster item={featured} index={0} />
          </div>
          <div className="hero-now-copy">
            <small>Now featured</small>
            <strong>{featured.title}</strong>
            <span>{featured.genre} · {featured.year}</span>
          </div>
          <span className="hero-now-play" aria-hidden="true">▶</span>
        </div>
        <span className="hero-orb hero-orb-one" aria-hidden="true" />
        <span className="hero-orb hero-orb-two" aria-hidden="true" />
      </section>

      <section className="section">
        <div className="section-head">
          <div>
            <p className="section-kicker">JUST DROPPED</p>
            <h2>Premieres</h2>
          </div>
          <Link to="/movies">See all <span aria-hidden="true">→</span></Link>
        </div>
        <div className="row">
          {premieres.map((item, index) => (
            <article className="card card-wide" key={item.id}>
              <div className="poster-box">
                <Poster item={item} index={index} wide />
                <span className="badge">{String(index + 1).padStart(2, "0")}</span>
              </div>
              <h3>{item.title}</h3>
              <p>{item.kind} <span aria-hidden="true">·</span> {item.year}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="section-head">
          <div>
            <p className="section-kicker">PICK YOUR VIBE</p>
            <h2>What do you feel like watching?</h2>
          </div>
        </div>
        <div className="moods" aria-label="Filter by mood">
          {moods.map((mood, index) => (
            <button
              key={mood}
              type="button"
              aria-pressed={mood === activeMood}
              className={mood === activeMood ? "mood active" : "mood"}
              onClick={() => setActiveMood(mood)}
            >
              <span className="mood-icon" aria-hidden="true">
                {["↗", "♡", "☺", "✦"][index]}
              </span>
              <span>
                <small>MOOD {String(index + 1).padStart(2, "0")}</small>
                {mood}
              </span>
            </button>
          ))}
        </div>
        <div className="row">
          {moodPicks.map((item, index) => (
            <article className="card" key={item.id}>
              <Poster item={item} index={index + 2} />
              <h3>{item.title}</h3>
              <p>{item.genre} <span aria-hidden="true">·</span> {item.year}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="section-head">
          <div>
            <p className="section-kicker">THE CROWD HAS SPOKEN</p>
            <h2>Top 10 tonight</h2>
          </div>
          <Link to="/movies">See the full list <span aria-hidden="true">→</span></Link>
        </div>
        <div className="row">
          {catalogue.map((item, index) => (
            <article className="card" key={item.id}>
              <Poster item={item} index={index + 4} />
              <div className="rank-line">
                <span className="rank">{String(index + 1).padStart(2, "0")}</span>
                <h3>{item.title}</h3>
              </div>
              <p>{item.kind}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section spotlight-section">
        <article className="spotlight">
          <div className="spotlight-img">
            <Poster item={spotlight} index={8} wide />
          </div>
          <div className="spotlight-info">
            <p className="section-kicker">A FAVSCREEN PICK</p>
            <small>Spotlight of the month</small>
            <h2>{spotlight.title}</h2>
            <p className="spotlight-meta">
              {spotlight.genre} <span aria-hidden="true">·</span> {spotlight.year}{" "}
              <span aria-hidden="true">·</span> {spotlight.kind}
            </p>
            <p className="spotlight-description">
              Some stories stay with you long after the credits. Make room for
              this month's hand-picked discovery.
            </p>
            <Link to="/movies" className="btn btn-primary">
              Explore catalogue <span aria-hidden="true">→</span>
            </Link>
          </div>
        </article>
      </section>

      <footer className="home-footer">happiness movies</footer>
    </div>
  );
}
