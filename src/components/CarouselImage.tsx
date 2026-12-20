
import { useEffect, useState } from 'react'
import { getPersonImageUrls } from '../services/tmdbService'
import { getTitle } from '../services/titleService'

interface CarouselImageProps {
  id: string
  name: string
  type: 'person' | 'title'
}

function CarouselImage({ id, name, type }: CarouselImageProps) {
  const [imageData, setImageData] = useState<{
    id: string
    url: string | null
  } | null>(null)

  useEffect(() => {
    let cancelled = false

    async function loadImage() {
      try {
        let url: string | null

        if (type === 'person') {
          const urls = await getPersonImageUrls(id)
          url = urls[0] ?? null
        } else {
          const title = await getTitle(id)
          url = title.posterUrl
        }

        if (!cancelled) {
          setImageData({ id, url })
        }
      } catch {
        if (!cancelled) {
          setImageData({ id, url: null })
        }
      }
    }

    loadImage()

    return () => {
      cancelled = true
    }
  }, [id, type])

  const imageUrl = imageData?.id === id ? imageData.url : null

  return (
    <div className={`carousel-image-container ${type}`}>
      {imageUrl ? (
        <img
          src={imageUrl}
          alt={name}
          className="carousel-image"
          onError={() => setImageData({ id, url: null })}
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
