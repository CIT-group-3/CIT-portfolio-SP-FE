import { useState } from "react";
import { Col, Row, Spinner } from "react-bootstrap";
import { useAsync } from "../hooks/useAsync.ts";
import { getCoPlayers } from "../services/peopleService.ts";
import PaginationBar from "./PaginationBar.tsx";
import PersonListItem from "./PersonListItem.tsx";

// "Often works with" section on the person page. Hidden if there are none.
function CoPlayers({ name }: { name: string }) {
  const [page, setPage] = useState(1);
  const { data: coPlayers, loading, error } = useAsync(
    () => getCoPlayers(name, page),
    `${name}|${page}`,
  );

  if (loading) return <Spinner animation="border" size="sm" role="status" />;
  if (error) return <p className="text-body-secondary">Co-players could not be loaded.</p>;
  if (!coPlayers || coPlayers.items.length === 0) return null;

  return (
    <section>
      <h2 className="h4">Often works with</h2>
      <Row xs={1} md={2} className="g-3">
        {coPlayers.items.map((person) => (
          <Col key={person.id}>
            <PersonListItem person={person} />
          </Col>
        ))}
      </Row>
      <PaginationBar page={coPlayers.page} totalPages={coPlayers.totalPages} onPageChange={setPage} />
    </section>
  );
}

export default CoPlayers;
