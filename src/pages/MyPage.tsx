
import { useEffect, useState } from 'react'
import { apiGet } from '../services/api'
import Carousel from '../components/Carousel'
import CarouselImage from '../components/CarouselImage'
import type {
  UserDto,
  Page,
  TitleBookmarkDto,
  PersonBookmarkDto,
  RatingDto,
  SearchHistoryEntryDto,
} from '../types/api'

function getIdFromUri(uri: string) {
  return decodeURIComponent(uri.slice(uri.lastIndexOf('/') + 1))
}

function MyPage() {
  const [user, setUser] = useState<UserDto | null>(null)
  const [movies, setMovies] = useState<TitleBookmarkDto[]>([])
  const [people, setPeople] = useState<PersonBookmarkDto[]>([])
  const [ratings, setRatings] = useState<RatingDto[]>([])
  const [history, setHistory] = useState<SearchHistoryEntryDto[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    async function loadMyPage() {
      try {
        const [userData, movieData, peopleData, ratingData, historyData] =
          await Promise.all([
            apiGet<UserDto>('/users/me'),
            apiGet<Page<TitleBookmarkDto>>('/users/me/bookmarks/media'),
            apiGet<Page<PersonBookmarkDto>>('/users/me/bookmarks/people'),
            apiGet<Page<RatingDto>>('/users/me/ratings'),
            apiGet<Page<SearchHistoryEntryDto>>('/users/me/search-history'),
          ])

        setUser(userData)
        setMovies(movieData.items)
        setPeople(peopleData.items)
        setRatings(ratingData.items)
        setHistory(historyData.items)
      } catch {
        setError('Could not load your profile. Please log in and try again.')
      } finally {
        setLoading(false)
      }
    }

    loadMyPage()
  }, [])

  if (loading) {
    return <p className="text-center mt-5">Loading your page...</p>
  }

  if (error) {
    return <div className="alert alert-warning mt-4">{error}</div>
  }

  return (
    <div className="container mt-4 mb-5">
      <h1>My Page</h1>

      <div className="card mb-4">
        <div className="card-body">
          <h3>Welcome, {user?.username}!</h3>
          <p className="mb-0">Your personal movie portfolio.</p>
        </div>
      </div>

      <Carousel
        title="Bookmarked Movies"
        items={movies}
        getKey={(movie) => movie.uri}
        emptyMessage="You haven't bookmarked any movies yet."
        renderItem={(movie) => (
          <div className="carousel-card">
            <CarouselImage
              id={getIdFromUri(movie.title.uri)}
              name={movie.title.name}
              type="title"
            />
            <h3>{movie.title.name}</h3>
            <p>{movie.title.type}</p>
          </div>
        )}
      />

      <Carousel
        title="Bookmarked People"
        items={people}
        getKey={(person) => person.uri}
        emptyMessage="You haven't bookmarked anyone yet."
        renderItem={(person) => (
          <div className="carousel-card">
            <CarouselImage
              id={getIdFromUri(person.person.uri)}
              name={person.person.name}
              type="person"
            />
            <h3>{person.person.name}</h3>
            <p>Person</p>
          </div>
        )}
      />

      <Carousel
        title="My Ratings"
        items={ratings}
        getKey={(rating) => rating.uri}
        emptyMessage="You haven't rated any movies yet."
        renderItem={(rating) => (
          <div className="carousel-card">
            <CarouselImage
              id={getIdFromUri(rating.title.uri)}
              name={rating.title.name}
              type="title"
            />
            <h3>{rating.title.name}</h3>
            <div className="rating-score">
              ★ {rating.rating}/10
            </div>
          </div>
        )}
      />

      <section className="mb-4 mt-4">
        <h2>Search History</h2>

        {history.length === 0 ? (
          <p>You have no search history yet.</p>
        ) : (
          <ul className="list-group">
            {history.map((entry) => (
              <li
                className="list-group-item d-flex justify-content-between align-items-center flex-wrap"
                key={entry.uri}
              >
                <strong>{entry.query || 'Empty search'}</strong>
                <small className="text-muted">
                  {entry.searchedAt
                    ? new Date(entry.searchedAt).toLocaleString()
                    : ''}
                </small>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  )
}

export default MyPage
