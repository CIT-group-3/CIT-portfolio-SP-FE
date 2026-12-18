import { Link } from "react-router";
import { useAsync } from "../hooks/useAsync.ts";
import type { PersonSummary } from "../models/person.ts";
import { getPersonImageUrls } from "../services/tmdbService.ts";

const PHOTO_SIZE = 120;

// Round photo from TMDB and name. The whole card links to the person page.
function PersonCard({ person }: { person: PersonSummary }) {
  const { data: urls } = useAsync(() => getPersonImageUrls(person.id), person.id);
  // The first picture, or undefined if TMDB has none.
  const photoUrl = urls?.[0];

  return (
    <div className="position-relative text-center">
      {photoUrl ? (
        <img
          src={photoUrl}
          alt={person.name}
          width={PHOTO_SIZE}
          height={PHOTO_SIZE}
          className="rounded-circle"
          style={{ objectFit: "cover" }}
        />
      ) : (
        <div
          className="rounded-circle bg-secondary mx-auto"
          style={{ width: PHOTO_SIZE, height: PHOTO_SIZE }}
        />
      )}

      <div className="mt-2">
        <Link to={`/people/${person.id}`} className="stretched-link fw-semibold text-body text-decoration-none">
          {person.name}
        </Link>
      </div>
    </div>
  );
}

export default PersonCard;
