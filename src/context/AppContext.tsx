import { createContext, useContext, useState, type ReactNode } from "react";

type AppUser = { email: string };

type AppContextValue = {
  user: AppUser | null;
  favorites: string[];
  login: (email: string) => void;
  logout: () => void;
  toggleFavorite: (id: string) => void;
  isFavorite: (id: string) => boolean;
};

const USER_STORAGE_KEY = "favscreen:user";
const FAVORITES_STORAGE_PREFIX = "favscreen:favorites:";

function favoritesKey(email: string): string {
  return `${FAVORITES_STORAGE_PREFIX}${encodeURIComponent(email.toLowerCase())}`;
}

function readUser(): AppUser | null {
  const email = localStorage.getItem(USER_STORAGE_KEY);
  return email ? { email } : null;
}

function readFavorites(email: string): string[] {
  const stored = localStorage.getItem(favoritesKey(email));
  return stored ? stored.split("\n").filter(Boolean) : [];
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AppUser | null>(readUser);
  const [favorites, setFavorites] = useState<string[]>(() =>
    user ? readFavorites(user.email) : [],
  );

  function login(email: string) {
    const signedInUser = { email: email.trim().toLowerCase() };
    localStorage.setItem(USER_STORAGE_KEY, signedInUser.email);
    setUser(signedInUser);
    setFavorites(readFavorites(signedInUser.email));
  }

  function logout() {
    localStorage.removeItem(USER_STORAGE_KEY);
    setUser(null);
    setFavorites([]);
  }

  function toggleFavorite(id: string) {
    if (!user) return;

    const nextFavorites = favorites.includes(id)
      ? favorites.filter((favoriteId) => favoriteId !== id)
      : [...favorites, id];

    localStorage.setItem(favoritesKey(user.email), nextFavorites.join("\n"));
    setFavorites(nextFavorites);
  }

  function isFavorite(id: string) {
    return favorites.includes(id);
  }

  return (
    <AppContext.Provider
      value={{ user, favorites, login, logout, toggleFavorite, isFavorite }}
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
