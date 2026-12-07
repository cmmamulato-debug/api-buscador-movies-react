import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import Header from '../components/Header.jsx'
import { getMovieDetail, getPosterUrl } from '../api/tmdb.js'
import './Detalle.css'

function Detalle() {
  const { id } = useParams()
  const [movie, setMovie] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const controller = new AbortController()

    async function loadMovieDetail() {
      try {
        setLoading(true)
        setError(null)
        setMovie(null)
        const data = await getMovieDetail(id, controller.signal)
        if (!controller.signal.aborted) {
          setMovie(data)
        }
      } catch (err) {
        if (err.name !== 'AbortError' && !controller.signal.aborted) {
          setError(err.message || 'Ocurrió un error al cargar la película.')
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false)
        }
      }
    }

    loadMovieDetail()

    return () => {
      controller.abort()
    }
  }, [id])

  const year = movie?.release_date ? movie.release_date.slice(0, 4) : ''
  const posterUrl = getPosterUrl(movie?.poster_path)
  const synopsis = movie?.overview?.trim()
    ? movie.overview
    : 'Sin sinopsis disponible'

  return (
    <div className="detalle">
      <Header />

      <main className="detalle__main">
        <div>
          <Link to="/" className="detalle__back">
            <svg
              className="detalle__back-icon"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="m15 18-6-6 6-6" />
            </svg>
            Volver
          </Link>
        </div>

        {loading && (
          <p className="detalle__status">Cargando película...</p>
        )}

        {!loading && error && (
          <p className="detalle__status detalle__status--error">{error}</p>
        )}

        {!loading && !error && movie && (
          <article className="detalle__card">
            <div className="detalle__poster">
              {posterUrl ? (
                <img
                  className="detalle__poster-img"
                  src={posterUrl}
                  alt={`Póster de ${movie.title}`}
                />
              ) : (
                <svg
                  className="detalle__poster-icon"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  role="img"
                  aria-label={`Sin póster disponible para ${movie.title}`}
                >
                  <rect width="18" height="18" x="3" y="3" rx="2" />
                  <path d="M7 3v18" />
                  <path d="M3 7.5h4" />
                  <path d="M3 12h18" />
                  <path d="M3 16.5h4" />
                  <path d="M17 3v18" />
                  <path d="M17 7.5h4" />
                  <path d="M17 16.5h4" />
                </svg>
              )}
            </div>

            <div className="detalle__info">
              <div className="detalle__header">
                <h1 className="detalle__title">{movie.title}</h1>
                {year && <span className="detalle__year">{year}</span>}
              </div>

              <div className="detalle__synopsis">
                <h2 className="detalle__subtitle">Sinopsis</h2>
                <p className="detalle__overview">{synopsis}</p>
              </div>
            </div>
          </article>
        )}
      </main>

      <footer className="detalle__footer">
        Datos proporcionados por TMDB
      </footer>
    </div>
  )
}

export default Detalle
