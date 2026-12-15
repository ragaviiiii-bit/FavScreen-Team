import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar";
import { AppProvider } from "./context/AppContext";
import Anime from "./pages/Anime";
import Favourites from "./pages/Favourites";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Movies from "./pages/Movies";
import Series from "./pages/Series";
import "./App.css";

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <Navbar />
        <main className="page">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/movies" element={<Movies />} />
            <Route path="/anime" element={<Anime />} />
            <Route path="/series" element={<Series />} />
            <Route path="/favourites" element={<Favourites />} />
            <Route path="/login" element={<Login />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
        <footer className="api-attribution">
          <p>Movie and series data from TMDB. Anime data from Jikan (MyAnimeList).</p>
          <p>This product uses the TMDB API but is not endorsed or certified by TMDB.</p>
        </footer>
      </BrowserRouter>
    </AppProvider>
  );
}
