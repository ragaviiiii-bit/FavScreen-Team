import { useState } from "react";
import { Link } from "react-router-dom";
import "./Home.css";

type Mood = "Edge of my seat" | "A good cry" | "Laugh out loud" | "Blow my mind";

type Item = {
  id: string;
  title: string;
  year: number;
  genre: string;
  kind: "Movie" | "Anime" | "Web Series";
  moods: Mood[];
  poster_url?: string; // later this will come from Supabase
};

const moods: Mood[] = ["Edge of my seat", "A good cry", "Laugh out loud", "Blow my mind"];

// TEMP sample data. Replace with Supabase data once catalogue CRUD is done.
const sample: Item[] = [
  { id: "1", title: "Dark Knight Rising", year: 2023, genre: "Action", kind: "Movie", moods: ["Edge of my seat"] },
  { id: "2", title: "Silent Letters", year: 2022, genre: "Drama", kind: "Movie", moods: ["A good cry"] },
  { id: "3", title: "Pixel Plumbers", year: 2023, genre: "Comedy", kind: "Movie", moods: ["Laugh out loud"] },
  { id: "4", title: "Mind Maze", year: 2021, genre: "Sci-Fi", kind: "Movie", moods: ["Blow my mind", "Edge of my seat"] },
  { id: "5", title: "Sakura Blade", year: 2024, genre: "Action", kind: "Anime", moods: ["Edge of my seat"] },
  { id: "6", title: "Tears of Spring", year: 2020, genre: "Romance", kind: "Anime", moods: ["A good cry"] },
  { id: "7", title: "Office Chaos", year: 2022, genre: "Comedy", kind: "Web Series", moods: ["Laugh out loud"] },
  { id: "8", title: "Parallel Lines", year: 2023, genre: "Thriller", kind: "Web Series", moods: ["Blow my mind", "Edge of my seat"] },
];

function Poster({ item, index }: { item: Item; index: number }) {
  if (item.poster_url) {
    return <img className="poster" src={item.poster_url} alt={item.title} loading="lazy" />;
  }
  return (
    <div
      className="poster poster-fallback"
      style={{ background: `linear-gradient(160deg, hsl(${(index * 47) % 360} 60% 35%), #111)` }}
      aria-label={item.title}
    >
      <span>{item.title.charAt(0)}</span>
    </div>
  );
}

export default function Home() {
  const [activeMood, setActiveMood] = useState<Mood>(moods[0]);

  const premieres = sample.slice(0, 6);
  const moodPicks = sample.filter((i) => i.moods.includes(activeMood));
  const top10 = sample.slice(0, 10);

  return (
    <main className="home">
      {/* HERO */}
      <section className="hero">
        <div className="hero-content">
          <h1>
            Cinema, in a <em>new light.</em>
          </h1>
          <p>
            Movies, anime and web series in one shared catalogue. Add your
            favourites and build your own list.
          </p>
          <div className="hero-actions">
            <Link to="/movies" className="btn btn-primary">Start browsing</Link>
            <Link to="/register" className="btn btn-ghost">Join free</Link>
          </div>
        </div>
      </section>

      {/* PREMIERES */}
      <section className="section">
        <div className="section-head">
          <h2>Premieres</h2>
          <Link to="/movies">See all</Link>
        </div>
        <div className="row">
          {premieres.map((item, i) => (
            <article className="card card-wide" key={item.id}>
              <Poster item={item} index={i} />
              <h3>{item.title}</h3>
              <p>{item.kind} · {item.year}</p>
            </article>
          ))}
        </div>
      </section>

      {/* MOOD */}
      <section className="section">
        <div className="section-head">
          <h2>What do you <em>feel like</em> watching?</h2>
        </div>
        <div className="moods" role="tablist">
          {moods.map((m) => (
            <button
              key={m}
              role="tab"
              aria-selected={m === activeMood}
              className={m === activeMood ? "mood active" : "mood"}
              onClick={() => setActiveMood(m)}
            >
              {m}
            </button>
          ))}
        </div>
        <div className="row">
          {moodPicks.map((item, i) => (
            <article className="card" key={item.id}>
              <Poster item={item} index={i} />
              <h3>{item.title}</h3>
              <p>{item.genre} · {item.year}</p>
            </article>
          ))}
        </div>
      </section>

      {/* TOP 10 */}
      <section className="section">
        <div className="section-head">
          <h2>Top 10 tonight</h2>
        </div>
        <div className="row">
          {top10.map((item, i) => (
            <article className="card" key={item.id}>
              <Poster item={item} index={i} />
              <div className="rank-line">
                <span className="rank">{String(i + 1).padStart(2, "0")}</span>
                <h3>{item.title}</h3>
              </div>
              <p>{item.kind}</p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}