import type { MediaCategory, MediaItem, MediaKind } from "../data/types";

const TMDB_API_BASE = "https://api.themoviedb.org/3";
const TMDB_IMAGE_BASE = "https://image.tmdb.org/t/p";
const JIKAN_API_BASE = "https://api.jikan.moe/v4";

type TmdbMovieResult = {
  id: number;
  original_title: string;
  title: string;
  release_date: string;
  overview: string;
  poster_path: string | null;
  backdrop_path: string | null;
  genre_ids: number[];
};

type TmdbSeriesResult = {
  id: number;
  original_name: string;
  name: string;
  first_air_date: string;
  overview: string;
  poster_path: string | null;
  backdrop_path: string | null;
  genre_ids: number[];
};

type TmdbResponse<T> = {
  results: T[];
};

type JikanAnimeResult = {
  mal_id: number;
  title: string;
  year: number | null;
  aired: {
    from: string | null;
  };
  synopsis: string | null;
  images: {
    jpg: {
      large_image_url: string | null;
    };
  };
  genres: Array<{
    mal_id: number;
    name: string;
  }>;
};

type JikanResponse<T> = {
  data: T[];
};

const movieGenres: Record<number, string> = {
  28: "Action",
  12: "Adventure",
  16: "Animation",
  35: "Comedy",
  80: "Crime",
  99: "Documentary",
  18: "Drama",
  10751: "Family",
  14: "Fantasy",
  36: "History",
  27: "Horror",
  10402: "Music",
  9648: "Mystery",
  10749: "Romance",
  878: "Sci-Fi",
  10770: "TV Movie",
  53: "Thriller",
  10752: "War",
  37: "Western",
};

const seriesGenres: Record<number, string> = {
  10759: "Action & Adventure",
  16: "Animation",
  35: "Comedy",
  80: "Crime",
  99: "Documentary",
  18: "Drama",
  10751: "Family",
  10762: "Kids",
  9648: "Mystery",
  10763: "News",
  10764: "Reality",
  10765: "Sci-Fi & Fantasy",
  10766: "Soap",
  10767: "Talk",
  10768: "War & Politics",
  37: "Western",
};

function getYear(date: string | null | undefined): number | null {
  const match = date?.match(/^\d{4}/);
  return match ? Number(match[0]) : null;
}

function getGenre(ids: number[], genres: Record<number, string>): string {
  return ids.map((id) => genres[id]).filter(Boolean).join(", ") || "Unknown";
}

function imageUrl(size: "w500" | "original", path: string | null): string | null {
  return path ? `${TMDB_IMAGE_BASE}/${size}${path}` : null;
}

async function fetchTmdb<T>(
  path: string,
  params: Record<string, string>,
  signal?: AbortSignal,
): Promise<T> {
  const apiKey = import.meta.env.VITE_TMDB_API_KEY;
  if (!apiKey?.trim()) {
    throw new Error("TMDB API key is missing. Set VITE_TMDB_API_KEY in your local .env file.");
  }

  const url = new URL(`${TMDB_API_BASE}${path}`);
  url.searchParams.set("api_key", apiKey);
  Object.entries(params).forEach(([key, value]) => url.searchParams.set(key, value));

  const response = await fetch(url, { signal });
  if (!response.ok) {
    throw new Error(`TMDB request failed (${response.status}). Check your API key and try again.`);
  }
  return response.json() as Promise<T>;
}

async function fetchJikan<T>(path: string, signal?: AbortSignal): Promise<T> {
  const response = await fetch(`${JIKAN_API_BASE}${path}`, { signal });
  if (response.status === 429) {
    throw new Error("Jikan is rate limiting requests. Wait a moment and try again.");
  }
  if (!response.ok) {
    throw new Error(`Jikan request failed (${response.status}).`);
  }
  return response.json() as Promise<T>;
}

function mapMovie(movie: TmdbMovieResult): MediaItem {
  return {
    id: `movie-${movie.id}`,
    title: movie.original_title || movie.title,
    year: getYear(movie.release_date),
    genre: getGenre(movie.genre_ids, movieGenres),
    description: movie.overview,
    posterUrl: imageUrl("w500", movie.poster_path),
    backdropUrl: imageUrl("original", movie.backdrop_path),
    kind: "movie",
  };
}

function mapSeries(series: TmdbSeriesResult): MediaItem {
  return {
    id: `series-${series.id}`,
    title: series.original_name || series.name,
    year: getYear(series.first_air_date),
    genre: getGenre(series.genre_ids, seriesGenres),
    description: series.overview,
    posterUrl: imageUrl("w500", series.poster_path),
    backdropUrl: imageUrl("original", series.backdrop_path),
    kind: "series",
  };
}

function mapAnime(item: JikanAnimeResult): MediaItem {
  return {
    id: `anime-${item.mal_id}`,
    title: item.title,
    year: item.year ?? getYear(item.aired.from),
    genre: item.genres.map((genre) => genre.name).join(", ") || "Anime",
    description: item.synopsis ?? "",
    posterUrl: item.images.jpg.large_image_url,
    kind: "anime",
  };
}

async function getTmdbMovies(path: string, query: string, signal?: AbortSignal): Promise<MediaItem[]> {
  const response = await fetchTmdb<TmdbResponse<TmdbMovieResult>>(
    path,
    query ? { query, include_adult: "false", language: "en-US", page: "1" } : { language: "en-US", page: "1" },
    signal,
  );
  return response.results.map(mapMovie);
}

async function getTmdbSeries(path: string, query: string, signal?: AbortSignal): Promise<MediaItem[]> {
  const response = await fetchTmdb<TmdbResponse<TmdbSeriesResult>>(
    path,
    query ? { query, include_adult: "false", language: "en-US", page: "1" } : { language: "en-US", page: "1" },
    signal,
  );
  return response.results.map(mapSeries);
}

async function getJikanAnime(path: string, signal?: AbortSignal): Promise<MediaItem[]> {
  const response = await fetchJikan<JikanResponse<JikanAnimeResult>>(path, signal);
  return response.data.map(mapAnime);
}

export function getPopularMovies(signal?: AbortSignal): Promise<MediaItem[]> {
  return getTmdbMovies("/movie/popular", "", signal);
}

export function searchMovies(query: string, signal?: AbortSignal): Promise<MediaItem[]> {
  return getTmdbMovies("/search/movie", query.trim(), signal);
}

export function getPopularSeries(signal?: AbortSignal): Promise<MediaItem[]> {
  return getTmdbSeries("/tv/popular", "", signal);
}

export function searchSeries(query: string, signal?: AbortSignal): Promise<MediaItem[]> {
  return getTmdbSeries("/search/tv", query.trim(), signal);
}

export function getTopAnime(signal?: AbortSignal): Promise<MediaItem[]> {
  return getJikanAnime("/top/anime?limit=20&sfw=true", signal);
}

export function searchAnime(query: string, signal?: AbortSignal): Promise<MediaItem[]> {
  const params = new URLSearchParams({ q: query.trim(), limit: "20", sfw: "true" });
  return getJikanAnime(`/anime?${params.toString()}`, signal);
}

export function getMediaKindLabel(kind: MediaKind): MediaCategory {
  if (kind === "movie") return "Movie";
  if (kind === "series") return "Series";
  return "Anime";
}
