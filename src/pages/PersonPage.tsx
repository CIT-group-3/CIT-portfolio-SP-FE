import { Card, ListGroup, Spinner } from "react-bootstrap";
import { Link, useParams } from "react-router";
import ErrorAlert from "../components/ErrorAlert.tsx";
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
        <Card>
            <Card.Body>
                <h1>{person.name}</h1>
                {lifespan && <Card.Subtitle className="text-muted">{lifespan}</Card.Subtitle>}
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
    );
}

export default PersonPage;
