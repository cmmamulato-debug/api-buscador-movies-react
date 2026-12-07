const BASE_URL = import.meta.env.VITE_URL_BASE_API
const API_KEY = import.meta.env.VITE_API_KEY_API
const IMAGE_BASE_URL = 'https://image.tmdb.org/t/p/w500'

export function getPosterUrl(posterPath) {
  return posterPath ? `${IMAGE_BASE_URL}${posterPath}` : null
}

async function fetchTMDB(endpoint, extraParams = {}, signal) {
  const params = new URLSearchParams({
    api_key: API_KEY,
    language: 'es-MX',
    ...extraParams,
  })

  const response = await fetch(`${BASE_URL}${endpoint}?${params.toString()}`, {
    signal,
  })

  if (!response.ok) {
    throw new Error(`Error en la petición a TMDB: ${response.status}`)
  }

  return response.json()
}

export async function getPopularMovies(signal) {
  const data = await fetchTMDB('movie/popular', {}, signal)
  return data.results ?? []
}

export async function searchMovies(query, signal) {
  const trimmedQuery = query?.trim()
  if (!trimmedQuery) {
    return []
  }

  const data = await fetchTMDB('search/movie', { query: trimmedQuery }, signal)
  return data.results ?? []
}

export function getMovieDetail(id, signal) {
  if (!id) {
    return Promise.reject(new Error('ID de película inválido'))
  }

  return fetchTMDB(`movie/${id}`, {}, signal)
}
