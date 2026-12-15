import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import Poster from '../components/Poster'
import { catalogue, type Kind } from '../lib/catalogue'
import './Home.css'

const pageCopy: Record<Kind, { eyebrow: string; description: string }> = {
  Movie: {
    eyebrow: 'THE BIG SCREEN, AT HOME',
    description: 'From unforgettable performances to worlds that take your breath away.',
  },
  Anime: {
    eyebrow: 'WORLDS BEYOND IMAGINATION',
    description: 'Find your next journey among handpicked anime adventures, mysteries and dreams.',
  },
  'Web Series': {
    eyebrow: 'ONE MORE EPISODE',
    description: 'Find gripping dramas, clever mysteries and characters you will miss when it ends.',
  },
}

export default function CatalogPage({ kind }: { kind: Kind }) {
  const [query, setQuery] = useState('')
  const [genre, setGenre] = useState('All genres')
  const items = catalogue.filter((item) => item.kind === kind)
  const genres = ['All genres', ...new Set(items.map((item) => item.genre))]
  const filteredItems = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase()
    return catalogue.filter((item) => item.kind === kind && (
      (genre === 'All genres' || item.genre === genre)
      && (!normalizedQuery || `${item.title} ${item.genre} ${item.year}`.toLowerCase().includes(normalizedQuery))
    ))
  }, [genre, kind, query])
  const copy = pageCopy[kind]
  const collectionTitle = kind === 'Movie' ? 'Movies' : kind === 'Anime' ? 'Anime' : 'Web series'

  return (
    <div className="catalog-page">
      <header className={`catalog-hero catalog-hero-${kind.toLowerCase().replace(' ', '-')}`}>
        <p className="hero-eyebrow">{copy.eyebrow}</p>
        <h1>{kind === 'Web Series' ? <>Stories made<br /><em>to stay with you.</em></> : <>A world of<br /><em>{kind === 'Anime' ? 'possibility.' : 'great stories.'}</em></>}</h1>
        <p className="hero-description">{copy.description}</p>
        <Link to="/" className="catalog-back">← Back to home</Link>
      </header>

      <section className="catalog-section" aria-labelledby="catalog-heading">
        <div className="catalog-heading">
          <div>
            <p className="section-kicker">CURATED FOR YOUR NEXT NIGHT IN</p>
            <h2 id="catalog-heading">{collectionTitle} <span>({filteredItems.length})</span></h2>
          </div>
          <label className="catalog-search">
            <span className="search-icon" aria-hidden="true">⌕</span>
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder={`Search ${kind.toLowerCase()}...`}
              aria-label={`Search ${kind.toLowerCase()}`}
            />
          </label>
        </div>

        <div className="genre-filters" aria-label="Filter by genre">
          {genres.map((value) => (
            <button
              key={value}
              type="button"
              className={genre === value ? 'genre-chip active' : 'genre-chip'}
              aria-pressed={genre === value}
              onClick={() => setGenre(value)}
            >
              {value}
            </button>
          ))}
        </div>

        {filteredItems.length > 0 ? (
          <div className="catalog-grid">
            {filteredItems.map((item) => (
              <article className="catalog-card" key={item.id}>
                <div className="catalog-poster">
                  <Poster item={item} />
                  <span className="rating-badge">★ {item.rating}</span>
                </div>
                <div className="catalog-card-info">
                  <div>
                    <h3>{item.title}</h3>
                    <p>{item.year} <span aria-hidden="true">·</span> {item.genre}</p>
                  </div>
                  <span className="kind-label">{item.kind}</span>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="catalog-empty">
            <span aria-hidden="true">✦</span>
            <h3>No titles found</h3>
            <p>Try another title or genre to explore this collection.</p>
          </div>
        )}
      </section>
    </div>
  )
}
