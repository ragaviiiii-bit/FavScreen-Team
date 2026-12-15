import { useState } from "react";
import { Link } from "react-router-dom";
import Poster from "../components/Poster";
import { catalogue, moods } from "../lib/catalogue";
import "./Home.css";

type Mood = (typeof moods)[number];

export default function Home() {
  const [activeMood, setActiveMood] = useState<Mood>(moods[0]);
  const premieres = catalogue.slice(0, 6);
  const moodPicks = catalogue.filter((item) => item.moods.includes(activeMood));
  const topPicks = catalogue.slice(0, 10);
  const featured = catalogue[0];
  const spotlight = catalogue.find((item) => item.title === 'Interstellar') ?? catalogue[0];

  return (
    <div className="home">
      <section className="hero">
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
            <Poster item={featured} />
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
                <Poster item={item} wide />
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
          {moodPicks.map((item) => (
            <article className="card" key={item.id}>
              <Poster item={item} />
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
          {topPicks.map((item, index) => (
            <article className="card" key={item.id}>
              <Poster item={item} />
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
            <Poster item={spotlight} wide />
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

      <section className="section browse-section">
        <div className="section-head">
          <div>
            <p className="section-kicker">FIND YOUR NEXT OBSESSION</p>
            <h2>Explore the collection</h2>
          </div>
        </div>
        <div className="browse-grid">
          <Link className="browse-card browse-movies" to="/movies">
            <span>01 / FEATURE FILMS</span><strong>Movies</strong><i aria-hidden="true">↗</i>
          </Link>
          <Link className="browse-card browse-anime" to="/anime">
            <span>02 / ANIMATION</span><strong>Anime</strong><i aria-hidden="true">↗</i>
          </Link>
          <Link className="browse-card browse-series" to="/web-series">
            <span>03 / FOR THE LONG HAUL</span><strong>Web series</strong><i aria-hidden="true">↗</i>
          </Link>
        </div>
      </section>
    </div>
  );
}
