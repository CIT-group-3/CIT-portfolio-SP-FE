import { Card } from "react-bootstrap";
import { Link } from "react-router";
import type { TitleSummary } from "../models/title.ts";

const POSTER_HEIGHT = 270;

// Poster, title, year and rating. The whole card links to the title page.
function TitleCard({ title }: { title: TitleSummary }) {
  return (
    <Card className="h-100">
      {title.posterUrl ? (
        <Card.Img
          variant="top"
          src={title.posterUrl}
          alt={title.title}
          style={{ height: POSTER_HEIGHT, objectFit: "cover" }}
        />
      ) : (
        <div
          className="card-img-top bg-body-secondary d-flex align-items-center justify-content-center p-2 text-center text-body-secondary"
          style={{ height: POSTER_HEIGHT }}
        >
          {title.title}
        </div>
      )}

      <Card.Body className="p-2">
        <Link to={`/titles/${title.id}`} className="stretched-link fw-semibold text-body text-decoration-none">
          {title.title}
        </Link>
        <div className="small text-body-secondary">
          {title.releaseYear}
          {title.rating !== null && ` · ★ ${title.rating}`}
        </div>
      </Card.Body>
    </Card>
  );
}

export default TitleCard;
