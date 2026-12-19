import { useState } from "react";
import { Col, Row, Spinner } from "react-bootstrap";
import { useAsync } from "../hooks/useAsync.ts";
import { getEpisodes } from "../services/titleService.ts";
import PaginationBar from "./PaginationBar.tsx";
import TitleListItem from "./TitleListItem.tsx";

// "Episodes" section on the title page. Hidden for titles that are not series.
function Episodes({ titleId }: { titleId: string }) {
  const [page, setPage] = useState(1);
  const { data: episodes, loading, error } = useAsync(
    () => getEpisodes(titleId, page),
    `${titleId}|${page}`,
  );

  if (loading) return <Spinner animation="border" size="sm" role="status" />;
  if (error) return <p className="text-body-secondary">Episodes could not be loaded.</p>;
  if (!episodes || episodes.items.length === 0) return null;

  return (
    <section>
      <h2 className="h4">Episodes</h2>
      <Row xs={1} md={2} className="g-3">
        {episodes.items.map((episode) => (
          <Col key={episode.id}>
            <div className="small text-body-secondary">
              S{episode.season} · E{episode.episode}
            </div>
            <TitleListItem title={episode} />
          </Col>
        ))}
      </Row>
      <PaginationBar page={episodes.page} totalPages={episodes.totalPages} onPageChange={setPage} />
    </section>
  );
}

export default Episodes;
