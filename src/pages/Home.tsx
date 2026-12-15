
import "./Home.css";

const categories = [
  {
    title: "Movies",
    description: "Discover blockbuster movies and timeless classics.",
    image:
      "https://image.tmdb.org/t/p/w500/8Gxv8gSFCU0XGDykEGv7zR1n2ua.jpg",
    link: "/movies",
  },
  {
    title: "Anime",
    description: "Explore amazing anime worlds and adventures.",
    image:
      "https://image.tmdb.org/t/p/w500/8Gxv8gSFCU0XGDykEGv7zR1n2ua.jpg",
    link: "/anime",
  },
  {
    title: "Web Series",
    description: "Find your next favourite series to binge-watch.",
    image:
      "https://image.tmdb.org/t/p/w500/1pdfLvkbY9ohJlCjQH2CZjjYVvJ.jpg",
    link: "/web-series",
  },
];

function Home() {
  return (
    <main className="home-page">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-overlay">
          <div className="hero-content">
            <span className="hero-tag">YOUR ENTERTAINMENT WORLD</span>

            <h1>
              Unlimited Stories.
              <br />
              Endless <span>Entertainment.</span>
            </h1>

            <p>
              Discover your next obsession. Explore movies, anime
              and web series all in one place.
            </p>

            <div className="hero-buttons">
              <a href="/movies" className="primary-btn">
                ▶ Explore Movies
              </a>

              <a href="/anime" className="secondary-btn">
                Explore Anime
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Category Section */}
      <section className="category-section">
        <div className="section-heading">
          <div>
            <span className="section-label">EXPLORE YOUR WORLD</span>
            <h2>What are you watching today?</h2>
          </div>
        </div>

        <div className="category-grid">
          {categories.map((category) => (
            <a
              href={category.link}
              className="category-card"
              key={category.title}
            >
              <img src={category.image} alt={category.title} />

              <div className="category-overlay">
                <h3>{category.title}</h3>
                <p>{category.description}</p>
                <span>Explore Now →</span>
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* Welcome Section */}
      <section className="welcome-section">
        <span>MADE FOR ENTERTAINMENT LOVERS</span>
        <h2>Your favourites. Your collection.</h2>
        <p>
          Build your personal collection, save your favourite titles
          and discover something new every day with FavScreen.
        </p>
      </section>

      {/* Footer */}
      <footer className="home-footer">
        <h2>FAV<span>SCREEN</span></h2>
        <p>Your world of movies, anime and web series.</p>
        <p>© 2026 FavScreen. All rights reserved.</p>
      </footer>
    </main>
  );
}

export default Home;
