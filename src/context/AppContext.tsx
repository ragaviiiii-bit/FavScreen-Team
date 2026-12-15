import { createContext, useContext, useState, type ReactNode } from "react";
import type { MediaItem, MediaKind } from "../data/types";

type AppUser = { email: string };

type AppContextValue = {
  user: AppUser | null;
  favorites: string[];
  favoriteItems: MediaItem[];
  login: (email: string) => void;
  logout: () => void;
  toggleFavorite: (item: MediaItem) => void;
  isFavorite: (id: string) => boolean;
};

type AppState = {
  user: AppUser | null;
  favorites: string[];
  favoriteItems: MediaItem[];
};

type StoredFavorites = {
  ids: string[];
  items: MediaItem[];
};

const USER_STORAGE_KEY = "favscreen:user";
const FAVORITES_STORAGE_PREFIX = "favscreen:favorites:";
const emptyFavorites: StoredFavorites = { ids: [], items: [] };

function favoritesKey(email: string): string {
  return `${FAVORITES_STORAGE_PREFIX}${encodeURIComponent(email.toLowerCase())}`;
}

function readUser(): AppUser | null {
  const email = localStorage.getItem(USER_STORAGE_KEY);
  return email ? { email } : null;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function isMediaItem(value: unknown): value is MediaItem {
  if (!isRecord(value)) return false;
  const isKind = (kind: unknown): kind is MediaKind =>
    kind === "movie" || kind === "series" || kind === "anime";
  return (
    typeof value.id === "string" &&
    typeof value.title === "string" &&
    (typeof value.year === "number" || value.year === null) &&
    typeof value.genre === "string" &&
    typeof value.description === "string" &&
    (typeof value.posterUrl === "string" || value.posterUrl === null || value.posterUrl === undefined) &&
    isKind(value.kind)
  );
}

function withoutRemoteImages(item: MediaItem): MediaItem {
  return {
    id: item.id,
    title: item.title,
    year: item.year,
    genre: item.genre,
    description: item.description,
    posterUrl: null,
    kind: item.kind,
  };
}

function readFavorites(email: string): StoredFavorites {
  const stored = localStorage.getItem(favoritesKey(email));
  if (!stored) return emptyFavorites;
  if (!stored.trimStart().startsWith("{")) {
    return { ids: stored.split("\n").filter(Boolean), items: [] };
  }

  try {
    const parsed: unknown = JSON.parse(stored);
    if (!isRecord(parsed)) return emptyFavorites;
    const ids = Array.isArray(parsed.ids)
      ? parsed.ids.filter((id): id is string => typeof id === "string")
      : [];
    const storedItems = Array.isArray(parsed.items) ? parsed.items.filter(isMediaItem) : [];
    const items = storedItems.map(withoutRemoteImages);
    const hasRemoteImages = Array.isArray(parsed.items) && parsed.items.some(
      (item) => isRecord(item) && ("backdropUrl" in item || typeof item.posterUrl === "string"),
    );
    if (hasRemoteImages) {
      localStorage.setItem(favoritesKey(email), JSON.stringify({ ids, items }));
    }
    return { ids, items };
  } catch (error) {
    if (error instanceof SyntaxError) {
      console.warn("Could not read saved favourites because the stored data is invalid.");
      return emptyFavorites;
    }
    throw error;
  }
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AppState>(() => {
    const user = readUser();
    const saved = user ? readFavorites(user.email) : emptyFavorites;
    return { user, favorites: saved.ids, favoriteItems: saved.items };
  });

  function login(email: string) {
    const signedInUser = { email: email.trim().toLowerCase() };
    localStorage.setItem(USER_STORAGE_KEY, signedInUser.email);
    const saved = readFavorites(signedInUser.email);
    setState({ user: signedInUser, favorites: saved.ids, favoriteItems: saved.items });
  }

  function logout() {
    localStorage.removeItem(USER_STORAGE_KEY);
    setState({ user: null, favorites: [], favoriteItems: [] });
  }

  function toggleFavorite(item: MediaItem) {
    if (!state.user) return;

    const isSaved = state.favorites.includes(item.id);
    const nextItems = isSaved
      ? state.favoriteItems.filter((favorite) => favorite.id !== item.id)
      : [...state.favoriteItems.filter((favorite) => favorite.id !== item.id), item];
    const nextFavorites = isSaved
      ? state.favorites.filter((favoriteId) => favoriteId !== item.id)
      : [...state.favorites.filter((favoriteId) => favoriteId !== item.id), item.id];

    localStorage.setItem(
      favoritesKey(state.user.email),
      JSON.stringify({ ids: nextFavorites, items: nextItems } satisfies StoredFavorites),
    );
    setState({ ...state, favorites: nextFavorites, favoriteItems: nextItems });
  }

  function isFavorite(id: string) {
    return state.favorites.includes(id);
  }

  return (
    <AppContext.Provider
      value={{
        user: state.user,
        favorites: state.favorites,
        favoriteItems: state.favoriteItems,
        login,
        logout,
        toggleFavorite,
        isFavorite,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error("useApp must be used within an AppProvider");
  }
  return context;
}
