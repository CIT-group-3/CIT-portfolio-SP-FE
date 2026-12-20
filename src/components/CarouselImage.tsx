import { useAsync } from '../hooks/useAsync'
import { getPersonImageUrls } from '../services/tmdbService'
import { getTitle } from '../services/titleService'

interface CarouselImageProps {
  id: string
  name: string
  type: 'person' | 'title'
}

// Person photo from TMDB, or the title's poster from our database.
async function loadImageUrl(id: string, type: 'person' | 'title'): Promise<string | null> {
  if (type === 'person') {
    const urls = await getPersonImageUrls(id)
    return urls[0] ?? null
  }

  const title = await getTitle(id)
  return title.posterUrl
}

function CarouselImage({ id, name, type }: CarouselImageProps) {
  const { data: imageUrl } = useAsync(() => loadImageUrl(id, type), `${type}|${id}`)

  return (
    <div className={`carousel-image-container ${type}`}>
      {imageUrl ? (
        <img src={imageUrl} alt={name} className="carousel-image" />
      ) : (
        <div className="carousel-image-placeholder">
          <span>{name}</span>
        </div>
      )}
    </div>
  )
}

export default CarouselImage
