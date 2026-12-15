import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { AuthProvider } from "./lib/auth";
import Navbar from "./components/Navbar";
import Home from "./pages/home/Home";
import Movies from "./pages/movies/Movies";
import Anime from "./pages/anime/Anime";
import WebSeries from "./pages/web-series/WebSeries";
import Placeholder from "./pages/Placeholder";
import Login from "./pages/Login";
import User from "./pages/User";
import "./App.css";

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Navbar />
        <main className="page">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/movies" element={<Movies />} />
            <Route path="/anime" element={<Anime />} />
            <Route path="/web-series" element={<WebSeries />} />
            <Route path="/series" element={<WebSeries />} />
            <Route path="/login" element={<Login />} />
            <Route path="/user" element={<User />} />
            <Route path="/favourites" element={<Navigate to="/user" replace />} />
            <Route path="*" element={<Placeholder title="Page not found" />} />
          </Routes>
        </main>
      </BrowserRouter>
    </AuthProvider>
  );
}
