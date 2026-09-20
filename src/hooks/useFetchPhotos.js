import { useEffect, useState } from 'react'

const PHOTOS_URL = 'https://picsum.photos/v2/list?limit=30'

export function useFetchPhotos() {
  const [photos, setPhotos] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const controller = new AbortController()

    async function fetchPhotos() {
      try {
        setLoading(true)
        setError(null)
        const response = await fetch(PHOTOS_URL, { signal: controller.signal })
        if (!response.ok) throw new Error('Unable to load photos. Please try again later.')
        setPhotos(await response.json())
      } catch (err) {
        if (err.name !== 'AbortError') {
          setError(err.message || 'Unable to load photos. Please try again later.')
        }
      } finally {
        if (!controller.signal.aborted) setLoading(false)
      }
    }

    fetchPhotos()
    return () => controller.abort()
  }, [])

  return { photos, loading, error }
}
