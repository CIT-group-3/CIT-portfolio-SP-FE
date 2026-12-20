import { Card, ListGroup, Spinner } from "react-bootstrap";
import { Link, useParams } from "react-router";
import CoPlayers from "../components/CoPlayers.tsx";
import ErrorAlert from "../components/ErrorAlert.tsx";
import PersonImages from "../components/PersonImages.tsx";
import BookmarkButton from "../components/BookmarkButton.tsx";
import { useAsync } from "../hooks/useAsync.ts";
import { formatLifespan } from "../models/person.ts";
import { getPerson } from "../services/peopleService.ts";

function PersonPage() {
    // The route is "people/:id", so id is always present here.
    const { id } = useParams();
    const { data: person, loading, error } = useAsync(() => getPerson(id!), id!);

    if (loading) return <Spinner animation="border" role="status" />;
    if (error) return <ErrorAlert error={error} notFoundMessage="Person not found" />;
    if (!person) return null;

    const lifespan = formatLifespan(person);

    return (
        <>
            <Card>
                <Card.Body>
                    <div className="d-flex align-items-center flex-wrap gap-3">
                        <h1 className="mb-0">{person.name}</h1>
                        <BookmarkButton id={person.id} kind="person" />
                    </div>
                    {lifespan && <Card.Subtitle className="text-body-secondary">{lifespan}</Card.Subtitle>}
                    <div className="mt-3">
                        <PersonImages personId={person.id} name={person.name} />
                    </div>
                </Card.Body>

                {person.knownFor.length > 0 && (
                    <>
                        <Card.Header>Known for</Card.Header>
                        <ListGroup variant="flush">
                            {person.knownFor.map((title) => (
                                <ListGroup.Item key={title.id}>
                                    <Link to={`/titles/${title.id}`}>{title.title}</Link>
                                </ListGroup.Item>
                            ))}
                        </ListGroup>
                    </>
                )}
            </Card>

            <div className="mt-4">
                <CoPlayers key={person.id} name={person.name} />
            </div>
        </>
    );
}

export default PersonPage;
