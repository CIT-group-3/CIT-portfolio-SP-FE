import { Image, Spinner } from "react-bootstrap";
import { useAsync } from "../hooks/useAsync.ts";
import { getPersonImageUrls } from "../services/tmdbService.ts";

interface PersonImagesProps {
  personId: string;
  name: string;
}

// Pictures are extra information: if TMDB fails, the rest of the page still works.
function PersonImages({ personId, name }: PersonImagesProps) {
  const { data: urls, loading, error } = useAsync(
    () => getPersonImageUrls(personId),
    personId,
  );

  if (loading) return <Spinner animation="border" size="sm" role="status" />;
  if (error) return <p className="text-body-secondary">Pictures could not be loaded.</p>;
  if (!urls || urls.length === 0) {
    return <p className="text-body-secondary">No pictures available.</p>;
  }

  return (
    <div className="d-flex flex-wrap gap-2">
      {urls.map((url) => (
        <Image key={url} src={url} alt={name} thumbnail width={120} />
      ))}
    </div>
  );
}

export default PersonImages;
