export type MediaItem = {
  id: string;
  title: string;
  year: number | null;
  genre: string;
  description: string;
  posterUrl: string | null;
  kind: MediaKind;
  backdropUrl?: string | null;
};

export type MediaCategory = "Movie" | "Anime" | "Series";
export type MediaKind = "movie" | "series" | "anime";
