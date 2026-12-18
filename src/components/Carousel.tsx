
import { useRef, type ReactNode } from 'react'
import './Carousel.css'

type CarouselProps<T> = {
  title: string
  items: T[]
  getKey: (item: T) => string
  renderItem: (item: T) => ReactNode
  emptyMessage: string
}

function Carousel<T>({
  title,
  items,
  getKey,
  renderItem,
  emptyMessage,
}: CarouselProps<T>) {
  const carouselRef = useRef<HTMLDivElement>(null)

  function scroll(direction: number) {
    carouselRef.current?.scrollBy({
      left: direction * 280,
      behavior: 'smooth',
    })
  }

  return (
    <section className="carousel-section mb-4">
      <div className="carousel-header">
        <h2>{title}</h2>

        {items.length > 0 && (
          <div className="carousel-controls">
            <button onClick={() => scroll(-1)} aria-label={`Previous ${title}`}>
              &#8249;
            </button>
            <button onClick={() => scroll(1)} aria-label={`Next ${title}`}>
              &#8250;
            </button>
          </div>
        )}
      </div>

      {items.length === 0 ? (
        <p>{emptyMessage}</p>
      ) : (
        <div className="carousel-track" ref={carouselRef}>
          {items.map((item) => (
            <div className="my-carousel-item" key={getKey(item)}>
              {renderItem(item)}
            </div>
          ))}
        </div>
      )}
    </section>
  )
}

export default Carousel
