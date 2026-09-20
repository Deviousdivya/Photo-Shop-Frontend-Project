import { useCallback, useEffect, useMemo, useReducer, useState } from 'react'
import { useFetchPhotos } from './hooks/useFetchPhotos'

const STORAGE_KEY = 'photo-gallery-favourites'

function favouritesReducer(state, action) {
  switch (action.type) {
    case 'toggle':
      return state.includes(action.id)
        ? state.filter((id) => id !== action.id)
        : [...state, action.id]
    default:
      return state
  }
}

function loadFavourites() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY))
    return Array.isArray(saved) ? saved : []
  } catch {
    return []
  }
}

function HeartIcon({ filled }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="size-5" fill={filled ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2">
      <path strokeLinecap="round" strokeLinejoin="round" d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78L12 21.23l8.84-8.84a5.5 5.5 0 0 0 0-7.78Z" />
    </svg>
  )
}

function PhotoCard({ photo, isFavourite, onToggle }) {
  return (
    <article className="overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-slate-200 transition-shadow hover:shadow-md">
      <div className="relative aspect-[4/3] overflow-hidden bg-slate-100">
        <img
          src={`https://picsum.photos/id/${photo.id}/600/450`}
          alt={`Photograph by ${photo.author}`}
          className="size-full object-cover"
          loading="lazy"
        />
        <button
          type="button"
          onClick={() => onToggle(photo.id)}
          aria-label={isFavourite ? `Remove ${photo.author}'s photo from favourites` : `Add ${photo.author}'s photo to favourites`}
          aria-pressed={isFavourite}
          className={`absolute right-3 top-3 grid size-10 place-items-center rounded-full transition ${isFavourite ? 'bg-rose-500 text-white' : 'bg-white/90 text-slate-700 hover:bg-white'}`}
        >
          <HeartIcon filled={isFavourite} />
        </button>
      </div>
      <div className="px-4 py-3">
        <p className="truncate text-sm font-semibold text-slate-800">{photo.author}</p>
      </div>
    </article>
  )
}

export default function App() {
  const { photos, loading, error } = useFetchPhotos()
  const [query, setQuery] = useState('')
  const [favourites, dispatch] = useReducer(favouritesReducer, undefined, loadFavourites)

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(favourites))
  }, [favourites])

  const handleSearch = useCallback((event) => {
    setQuery(event.target.value)
  }, [])

  const filteredPhotos = useMemo(() => {
    const searchTerm = query.trim().toLowerCase()
    if (!searchTerm) return photos
    return photos.filter((photo) => photo.author.toLowerCase().includes(searchTerm))
  }, [photos, query])

  const toggleFavourite = useCallback((id) => {
    dispatch({ type: 'toggle', id })
  }, [])

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <header className="mb-8 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="mb-1 text-sm font-semibold tracking-wide text-brand">CURATED MOMENTS</p>
            <h1 className="text-3xl font-bold tracking-tight text-ink sm:text-4xl">Photo Gallery</h1>
          </div>
          <label className="relative block w-full sm:w-80">
            <span className="sr-only">Search photos by author</span>
            <svg viewBox="0 0 24 24" aria-hidden="true" className="pointer-events-none absolute left-3 top-1/2 size-5 -translate-y-1/2 text-slate-400" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="6" /><path strokeLinecap="round" d="m16 16 4 4" /></svg>
            <input value={query} onChange={handleSearch} type="search" placeholder="Search by author..." className="w-full rounded-xl border border-slate-300 bg-white py-3 pl-10 pr-4 text-sm outline-none transition placeholder:text-slate-400 focus:border-brand focus:ring-3 focus:ring-teal-100" />
          </label>
        </header>

        {loading && (
          <div className="grid min-h-72 place-items-center" role="status" aria-live="polite">
            <div className="flex items-center gap-3 text-slate-600"><span className="size-7 animate-spin rounded-full border-3 border-slate-200 border-t-brand" /> Loading photos...</div>
          </div>
        )}

        {error && <p role="alert" className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-rose-700">{error}</p>}

        {!loading && !error && (
          filteredPhotos.length ? (
            <section aria-label="Photos" className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-4">
              {filteredPhotos.map((photo) => <PhotoCard key={photo.id} photo={photo} isFavourite={favourites.includes(photo.id)} onToggle={toggleFavourite} />)}
            </section>
          ) : <p className="rounded-xl bg-white px-4 py-8 text-center text-slate-600 shadow-sm ring-1 ring-slate-200">No photos match “{query}”.</p>
        )}
      </div>
    </main>
  )
}
