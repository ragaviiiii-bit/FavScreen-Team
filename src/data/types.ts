export type MediaItem = {
  id: string;
  title: string;
  year: number | null;
  genre: string;
  description: string;
  posterUrl?: string | null;
  kind: MediaKind;
};

export type MediaCategory = "Movie" | "Anime" | "Series";
export type MediaKind = "movie" | "series" | "anime";

export function getMediaCategory(kind: MediaKind): MediaCategory {
  if (kind === "movie") return "Movie";
  if (kind === "series") return "Series";
  return "Anime";
}
