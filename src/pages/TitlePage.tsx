import { useState } from "react";
import { Badge, Card, Col, Image, Row, Spinner } from "react-bootstrap";
import { useParams } from "react-router";
import Episodes from "../components/Episodes.tsx";
import ErrorAlert from "../components/ErrorAlert.tsx";
import PopularActors from "../components/PopularActors.tsx";
import BookmarkButton from "../components/BookmarkButton.tsx";
import RateTitle from "../components/RateTitle.tsx";
import { useAsync } from "../hooks/useAsync.ts";
import { formatRuntime, formatYears } from "../models/title.ts";
import { getTitle } from "../services/titleService.ts";

function TitlePage() {
    // The route is "titles/:id", so id is always present here.
    const { id } = useParams();
    // Counting up reloads the title, e.g. to show the new average after rating it.
    const [reloads, setReloads] = useState(0);
    const { data: title, loading, error } = useAsync(() => getTitle(id!), `${id}|${reloads}`);

    if (loading) return <Spinner animation="border" role="status" />;
    if (error) return <ErrorAlert error={error} notFoundMessage="Title not found" />;
    if (!title) return null;

    const details = [formatYears(title), formatRuntime(title.runtime), title.type]
        .filter((part) => part !== "")
        .join(" · ");

    return (
        <>
            <Card>
                <Card.Body>
                    <Row>
                        {title.posterUrl && (
                            <Col md={3} className="mb-3">
                                <Image src={title.posterUrl} alt={title.title} fluid rounded />
                            </Col>
                        )}

                        <Col>
                            <h1>{title.title}</h1>
                            <Card.Subtitle className="text-body-secondary">{details}</Card.Subtitle>

                            {title.genres.length > 0 && (
                                <div className="d-flex flex-wrap gap-1 mt-3">
                                    {title.genres.map((genre) => (
                                        <Badge key={genre} bg="secondary">{genre}</Badge>
                                    ))}
                                </div>
                            )}

                            {title.ratings.map((rating) => (
                                <p key={rating.platform} className="mt-3 mb-0">
                                    ★ <strong>{rating.average}</strong>
                                    {rating.scale !== null && ` / ${rating.scale}`}
                                    <span className="text-body-secondary">
                                        {" · "}{rating.votes.toLocaleString()} votes · {rating.platform}
                                    </span>
                                </p>
                            ))}

                            {title.plot && <p className="mt-3">{title.plot}</p>}
                            <BookmarkButton id={title.id} kind="media" />
                            <RateTitle titleId={title.id} onSaved={() => setReloads(reloads + 1)} />
                        </Col>
                    </Row>
                </Card.Body>
            </Card>

            <div className="mt-4">
                <PopularActors key={title.id} title={title.title} />
            </div>

            <div className="mt-4">
                <Episodes key={title.id} titleId={title.id} />
            </div>
        </>
    );
}

export default TitlePage;
