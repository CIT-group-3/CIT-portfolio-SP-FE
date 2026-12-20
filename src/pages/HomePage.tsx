
import { Alert, Spinner } from "react-bootstrap";
import { Link } from "react-router";
import Carousel from "../components/Carousel.tsx";
import TitleCard from "../components/TitleCard.tsx";
import PersonCard from "../components/PersonCard.tsx";
import { useAsync } from "../hooks/useAsync.ts";
import {
  getTopRatedMovies,
  getFanFavoriteMovies,
  getTrendingPeople,
} from "../services/titleService.ts";

function HomePage() {
  const { data, loading, error } = useAsync(async () => {
    const [topRated, fanFavorites] = await Promise.all([
      getTopRatedMovies(),
      getFanFavoriteMovies(),
    ]);

    const trendingPeople = await getTrendingPeople(fanFavorites);

    return {
      topRated,
      fanFavorites,
      trendingPeople,
    };
  }, "home");

  if (loading) {
    return (
      <div className="text-center py-5">
        <Spinner animation="border" />
        <p className="mt-3 text-body-secondary">
          Loading movies and people...
        </p>
      </div>
    );
  }

  if (error || !data) {
    return (
      <Alert variant="danger">
        Could not load the home page. Please try again later.
      </Alert>
    );
  }

  return (
    <>
    <div className="pt-2 pb-1 mb-2">
    <h1 className="h2 fw-bold mb-1">Welcome to rucMDB</h1>
    <p className="text-body-secondary mb-0">
        Discover movies, explore people, and find your next favourite.
    </p>
    </div>

      <Carousel
        title="Top Rated Movies"
        items={data.topRated}
        getKey={(movie) => movie.id}
        renderItem={(movie) => <TitleCard title={movie} />}
        emptyMessage="No top rated movies available."
      />

      <Carousel
        title="Fan Favorites"
        items={data.fanFavorites}
        getKey={(movie) => movie.id}
        renderItem={(movie) => <TitleCard title={movie} />}
        emptyMessage="No fan favourites available."
      />

      <Carousel
        title="Trending People"
        items={data.trendingPeople}
        getKey={(person) => person.id}
        renderItem={(person) => <PersonCard person={person} />}
        emptyMessage="No popular people available."
      />
    </>
  );
}

export default HomePage;
