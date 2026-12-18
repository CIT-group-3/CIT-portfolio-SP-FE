
import { useEffect, useState } from 'react'
import {
  getPersonImageUrls,
  getTitlePosterUrl,
} from '../services/tmdbService'

interface CarouselImageProps {
  id: string
  name: string
  type: 'person' | 'title'
}

function CarouselImage({ id, name, type }: CarouselImageProps) {
  const [imageUrl, setImageUrl] = useState<string | null>(null)

  useEffect(() => {
    let cancelled = false

    async function loadImage() {
      try {
        if (type === 'person') {
          const urls = await getPersonImageUrls(id)
          if (!cancelled) setImageUrl(urls[0] ?? null)
        } else {
          const url = await getTitlePosterUrl(id)
          if (!cancelled) setImageUrl(url)
        }
      } catch {
        if (!cancelled) setImageUrl(null)
      }
    }

    setImageUrl(null)
    loadImage()

    return () => {
      cancelled = true
    }
  }, [id, type])

  return (
    <div className={`carousel-image-container ${type}`}>
      {imageUrl ? (
        <img
          src={imageUrl}
          alt={name}
          className="carousel-image"
          onError={() => setImageUrl(null)}
        />
      ) : (
        <div className="carousel-image-placeholder">
          <span>{name}</span>
        </div>
      )}
    </div>
  )
}

export default CarouselImage
