import CinemaPage, { type CinemaItem } from "../cinema/CinemaPage";

const anime: CinemaItem[] = [
  { title: "Paper Moons", year: 2025, genre: "Romance", image: "https://images.unsplash.com/photo-1578632767115-351597cf2477?auto=format&fit=crop&w=900&q=88" },
  { title: "Neon Forest", year: 2024, genre: "Sci-Fi", image: "https://images.unsplash.com/photo-1549692520-acc6669e2f0c?auto=format&fit=crop&w=900&q=88" },
  { title: "Skyward Letters", year: 2023, genre: "Fantasy", image: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=900&q=88" },
  { title: "Moonlit Kitchen", year: 2025, genre: "Slice of Life", image: "https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&w=900&q=88" },
  { title: "Red Signal", year: 2024, genre: "Action", image: "https://images.unsplash.com/photo-1536240478700-b869070f9279?auto=format&fit=crop&w=900&q=88" },
  { title: "Cloud Harbor", year: 2023, genre: "Adventure", image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=88" },
  { title: "Starlight Club", year: 2025, genre: "Comedy", image: "https://images.unsplash.com/photo-1519608487953-e999c86e7455?auto=format&fit=crop&w=900&q=88" },
  { title: "The Quiet Shrine", year: 2024, genre: "Drama", image: "https://images.unsplash.com/photo-1528360983277-13d401cdc186?auto=format&fit=crop&w=900&q=88" },
];

export default function Anime() {
  return (
    <CinemaPage
      eyebrow="Discover anime"
      title="Anime"
      accentTitle="from another world."
      description="Original worlds, unforgettable characters and adventures beyond imagination."
      accent="#ff9c66"
      items={anime}
      heroImage="https://images.unsplash.com/photo-1578632767115-351597cf2477?auto=format&fit=crop&w=1800&q=90"
    />
  );
}
