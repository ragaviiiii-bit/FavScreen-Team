import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { AuthProvider } from './lib/auth'
import Navbar from './components/Navbar'
import Movies from "./pages/movies/Movies"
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
            <Route path="/" element={<Movies />} />
            <Route path="/movies" element={<Movies />} />
            <Route path="/login" element={<Login />} />
            <Route path="/user" element={<User />} />
            <Route path="*" element={<Placeholder title="Page not found" />} />
          </Routes>
        </main>
      </BrowserRouter>
    </AuthProvider>
  )
}
