export type MediaItem = {
  id: string;
  title: string;
  year: number;
  genre: string;
  description: string;
  posterUrl?: string;
};

export type MediaCategory = "Movie" | "Anime" | "Series";
