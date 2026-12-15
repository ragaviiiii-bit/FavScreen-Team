import CinemaPage, { type CinemaItem } from "../cinema/CinemaPage";

const movies: CinemaItem[] = [
  { title: "The Batman", year: 2022, genre: "Crime", image: "https://image.tmdb.org/t/p/w780/74xTEgt7R36Fpooo50r9T25onhq.jpg" },
  { title: "Dune: Part Two", year: 2024, genre: "Sci-Fi", image: "https://image.tmdb.org/t/p/w780/1pdfLvkbY9ohJlCjQH2CZjjYVvJ.jpg" },
  { title: "Top Gun: Maverick", year: 2022, genre: "Action", image: "https://image.tmdb.org/t/p/w780/62HCnUTziyWcpDaBO2i1DX17ljH.jpg" },
  { title: "Joker", year: 2019, genre: "Drama", image: "https://image.tmdb.org/t/p/w780/udDclJoHjfjb8Ekgsd4FDteOkCU.jpg" },
  { title: "Oppenheimer", year: 2023, genre: "History", image: "https://image.tmdb.org/t/p/w780/8Gxv8gSFCU0XGDykEGv7zR1n2ua.jpg" },
  { title: "The Last Light", year: 2024, genre: "Thriller", image: "https://image.tmdb.org/t/p/w780/xOMo8BRK7PfcJv9JCnx7s5hj0PX.jpg" },
  { title: "Northbound", year: 2025, genre: "Mystery", image: "https://image.tmdb.org/t/p/w780/kyeqWdyUXW608qlYkRqosgbbJyK.jpg" },
  { title: "Little Planet", year: 2025, genre: "Comedy", image: "https://image.tmdb.org/t/p/w780/cyT9CxcRjzZgQqMZsS8I3dR4h8p.jpg" },
  { title: "Emberline", year: 2025, genre: "Adventure", image: "https://image.tmdb.org/t/p/w780/6oom5QYQ2yQTMJIbnvbkBL9cHo6.jpg" },
  { title: "The Bridge", year: 2024, genre: "Drama", image: "https://image.tmdb.org/t/p/w780/q4pdQdI3K0pZ4WkZgLz7cQH6c5c.jpg" },
];

export default function Movies() {
  return (
    <CinemaPage
      eyebrow="Explore movies"
      title="Movies"
      accentTitle="made for movie night."
      description="Blockbusters, festival favourites and stories worth staying in for."
      accent="#e2ff4f"
      items={movies}
      heroImage="https://image.tmdb.org/t/p/original/8rpDcsfLJypbO6vREc0547VKqfm.jpg"
    />
  );
}
