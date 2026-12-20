import Carousel from '../components/Carousel'
import CarouselImage from '../components/CarouselImage'
import { useAsync } from '../hooks/useAsync'
import { useAuth } from '../hooks/useAuth'
import { getPersonBookmarks, getTitleBookmarks } from '../services/bookmarkService'
import { getMyRatings } from '../services/ratingService'
import { getSearchHistory } from '../services/searchHistoryService'

async function loadMyPage() {
  const [movies, people, ratings, history] = await Promise.all([
    getTitleBookmarks(),
    getPersonBookmarks(),
    getMyRatings(),
    getSearchHistory(),
  ])
  return { movies, people, ratings, history }
}

function MyPage() {
  // My Page is behind RequireAuth, so the user is logged in here.
  const { user } = useAuth()
  const { data, loading, error } = useAsync(loadMyPage, 'my-page')

  if (loading) {
    return <p className="text-center mt-5">Loading your page...</p>
  }

  if (error || !data) {
    return <div className="alert alert-warning mt-4">Could not load your page. Please try again.</div>
  }

  const { movies, people, ratings, history } = data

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
        getKey={(movie) => movie.id}
        emptyMessage="You haven't bookmarked any movies yet."
        renderItem={(movie) => (
          <div className="carousel-card">
            <CarouselImage
              id={movie.id}
              name={movie.title}
              type="title"
            />
            <h3>{movie.title}</h3>
            <p>{movie.type}</p>
          </div>
        )}
      />

      <Carousel
        title="Bookmarked People"
        items={people}
        getKey={(person) => person.id}
        emptyMessage="You haven't bookmarked anyone yet."
        renderItem={(person) => (
          <div className="carousel-card">
            <CarouselImage
              id={person.id}
              name={person.name}
              type="person"
            />
            <h3>{person.name}</h3>
            <p>Person</p>
          </div>
        )}
      />

      <Carousel
        title="My Ratings"
        items={ratings}
        getKey={(rating) => rating.titleId}
        emptyMessage="You haven't rated any movies yet."
        renderItem={(rating) => (
          <div className="carousel-card">
            <CarouselImage
              id={rating.titleId}
              name={rating.title}
              type="title"
            />
            <h3>{rating.title}</h3>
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
                key={entry.id}
              >
                <strong>{entry.query || 'Empty search'}</strong>
                <small className="text-muted">
                  {entry.searchedAt
                    ? new Date(entry.searchedAt).toLocaleDateString()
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
