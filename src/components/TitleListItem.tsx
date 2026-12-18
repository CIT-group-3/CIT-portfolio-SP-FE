import { Link } from "react-router";
import type { TitleSummary } from "../models/title.ts";

const POSTER_WIDTH = 64;
const POSTER_HEIGHT = 96;

// One row in a list: small poster on the left, title, rating and year on the right.
// The whole row links to the title page.
function TitleListItem({ title }: { title: TitleSummary }) {
  return (
    <div className="position-relative d-flex align-items-center gap-3">
      {title.posterUrl ? (
        <img
          src={title.posterUrl}
          alt={title.title}
          width={POSTER_WIDTH}
          height={POSTER_HEIGHT}
          className="rounded"
          style={{ objectFit: "cover" }}
        />
      ) : (
        <div
          className="rounded bg-body-secondary flex-shrink-0"
          style={{ width: POSTER_WIDTH, height: POSTER_HEIGHT }}
        />
      )}

      <div>
        <Link to={`/titles/${title.id}`} className="stretched-link fw-semibold text-body text-decoration-none">
          {title.title}
        </Link>
        {title.rating !== null && <div>★ {title.rating}</div>}
        <div className="text-body-secondary">{title.releaseYear}</div>
      </div>
    </div>
  );
}

export default TitleListItem;
