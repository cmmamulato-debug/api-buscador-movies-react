import { Link } from 'react-router-dom'
import { getPosterUrl } from '../api/tmdb.js'
import './MovieCard.css'

function MovieCard({ movie }) {
  const { id, title, poster_path, release_date, overview } = movie
  const year = release_date ? release_date.slice(0, 4) : ''
  const posterUrl = getPosterUrl(poster_path)
  const synopsis = overview?.trim() ? overview : 'Sin sinopsis disponible'

  return (
    <Link to={`/pelicula/${id}`} className="movie-card-link">
      <article className="movie-card">
      <div className="movie-card__poster">
        {posterUrl ? (
          <img
            className="movie-card__poster-img"
            src={posterUrl}
            alt={`Póster de ${title}`}
            loading="lazy"
          />
        ) : (
          <div
            className="movie-card__poster-placeholder"
            role="img"
            aria-label={`Sin póster disponible para ${title}`}
          >
            <svg
              className="movie-card__poster-icon"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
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
            <span className="movie-card__poster-text">Sin póster</span>
          </div>
        )}
      </div>

      <div className="movie-card__body">
        <div className="movie-card__header">
          <h3 className="movie-card__title">{title}</h3>
          {year && <span className="movie-card__year">{year}</span>}
        </div>
        <p className="movie-card__overview">{synopsis}</p>
      </div>
    </article>
    </Link>
  )
}

export default MovieCard
