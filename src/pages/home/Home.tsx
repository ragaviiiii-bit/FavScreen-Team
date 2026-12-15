import CinemaPage, { type CinemaItem } from "../cinema/CinemaPage";

const items: CinemaItem[] = [
  { title: "Emberline", year: 2025, genre: "Adventure", image: "https://image.tmdb.org/t/p/w780/1pdfLvkbY9ohJlCjQH2CZjjYVvJ.jpg" },
  { title: "The Last Light", year: 2024, genre: "Drama", image: "https://image.tmdb.org/t/p/w780/74xTEgt7R36Fpooo50r9T25onhq.jpg" },
  { title: "Little Planet", year: 2025, genre: "Comedy", image: "https://image.tmdb.org/t/p/w780/udDclJoHjfjb8Ekgsd4FDteOkCU.jpg" },
  { title: "Blue Hour", year: 2024, genre: "Mystery", image: "https://image.tmdb.org/t/p/w780/xOMo8BRK7PfcJv9JCnx7s5hj0PX.jpg" },
  { title: "Paper Moons", year: 2025, genre: "Romance", image: "https://image.tmdb.org/t/p/w780/kyeqWdyUXW608qlYkRqosgbbJyK.jpg" },
  { title: "Neon Forest", year: 2023, genre: "Sci-Fi", image: "https://image.tmdb.org/t/p/w780/8Gxv8gSFCU0XGDykEGv7zR1n2ua.jpg" },
];

export default function Home() {
  return (
    <CinemaPage
      eyebrow="Welcome to Lumiere"
      title="Cinema,"
      accentTitle="in a new light."
      description="Blockbusters, festival favourites and binge-worthy stories. Your next great watch starts here."
      accent="#5de0a1"
      items={items}
      heroImage="https://image.tmdb.org/t/p/original/b0PlSFdDwbyK0cf5RxwDpaOJQvQ.jpg"
    />
  );
}
