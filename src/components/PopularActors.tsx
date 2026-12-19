import { useState } from "react";
import { Col, Row, Spinner } from "react-bootstrap";
import { useAsync } from "../hooks/useAsync.ts";
import { getPopularActors } from "../services/titleService.ts";
import PaginationBar from "./PaginationBar.tsx";
import PersonListItem from "./PersonListItem.tsx";

// "Popular actors" section on the title page. Hidden if the title has none.
function PopularActors({ title }: { title: string }) {
  const [page, setPage] = useState(1);
  const { data: actors, loading, error } = useAsync(
    () => getPopularActors(title, page),
    `${title}|${page}`,
  );

  if (loading) return <Spinner animation="border" size="sm" role="status" />;
  if (error) return <p className="text-body-secondary">Popular actors could not be loaded.</p>;
  if (!actors || actors.items.length === 0) return null;

  return (
    <section>
      <h2 className="h4">Popular actors</h2>
      <Row xs={1} md={2} className="g-3">
        {actors.items.map((actor) => (
          <Col key={actor.id}>
            <PersonListItem person={actor} />
          </Col>
        ))}
      </Row>
      <PaginationBar page={actors.page} totalPages={actors.totalPages} onPageChange={setPage} />
    </section>
  );
}

export default PopularActors;
