import { BrowserRouter, Link, Route, Routes } from 'react-router-dom'
import { AuthProvider } from './lib/auth'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import CatalogPage from './pages/CatalogPage'
import Placeholder from './pages/Placeholder'
import Login from './pages/Login'
import User from './pages/User'
import './App.css'

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Navbar />
        <main className="page">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/movies" element={<CatalogPage kind="Movie" />} />
            <Route path="/anime" element={<CatalogPage kind="Anime" />} />
            <Route path="/web-series" element={<CatalogPage kind="Web Series" />} />
            <Route path="/login" element={<Login />} />
            <Route path="/user" element={<User />} />
            <Route path="*" element={<Placeholder title="Page not found" />} />
          </Routes>
        </main>
        <footer className="site-footer">
          <div className="site-footer-brand">
            <span className="brand-mark" aria-hidden="true">F</span>
            <strong>FavScreen</strong>
            <span>Stories worth staying for.</span>
          </div>
          <nav aria-label="Footer navigation">
            <Link to="/movies">Movies</Link>
            <Link to="/anime">Anime</Link>
            <Link to="/web-series">Web Series</Link>
          </nav>
          <small>© 2026 FavScreen</small>
        </footer>
      </BrowserRouter>
    </AuthProvider>
  )
}
