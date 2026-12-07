import { Link } from 'react-router-dom'
import './Header.css'

function Header() {
  return (
    <header className="header">
      <div className="header__container">
        <Link to="/" className="header__brand">
          <span className="header__logo" aria-hidden="true">
            <svg
              className="header__icon"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M4 11v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8H4Z" />
              <path d="m4 11-.88-2.87a2 2 0 0 1 1.33-2.5l11.48-3.5a2 2 0 0 1 2.5 1.32l.87 2.87L4 11Z" />
              <path d="m6.6 4.99 3.38 4.2" />
              <path d="m11.86 3.38 3.38 4.2" />
            </svg>
          </span>
          <span className="header__title">app-buscador-movies</span>
        </Link>
      </div>
    </header>
  )
}

export default Header
