import CinemaPage, { type CinemaItem } from "../cinema/CinemaPage";

const series: CinemaItem[] = [
  { title: "Blue Hour", year: 2024, genre: "Mystery", image: "https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&w=900&q=88" },
  { title: "The Weekend Plan", year: 2025, genre: "Comedy", image: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=900&q=88" },
  { title: "Odd Hours", year: 2024, genre: "Comedy", image: "https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?auto=format&fit=crop&w=900&q=88" },
  { title: "Glass Harbour", year: 2025, genre: "Drama", image: "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=900&q=88" },
  { title: "Night Shift", year: 2023, genre: "Thriller", image: "https://images.unsplash.com/photo-1519608487953-e999c86e7455?auto=format&fit=crop&w=900&q=88" },
  { title: "Second Life", year: 2025, genre: "Sci-Fi", image: "https://images.unsplash.com/photo-1440404653325-ab127d49abc1?auto=format&fit=crop&w=900&q=88" },
  { title: "The Long Road", year: 2024, genre: "Adventure", image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=88" },
  { title: "Red Island", year: 2023, genre: "Crime", image: "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=900&q=88" },
];

export default function WebSeries() {
  return (
    <CinemaPage
      eyebrow="Explore web series"
      title="Web series"
      accentTitle="stay for the next episode."
      description="Addictive seasons, limited stories and binge-worthy premieres."
      accent="#67dfad"
      items={series}
      heroImage="https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&w=1800&q=90"
    />
  );
}
