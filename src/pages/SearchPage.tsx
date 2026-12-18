import { Col, Row, Spinner } from "react-bootstrap";
import { useSearchParams } from "react-router";
import ErrorAlert from "../components/ErrorAlert.tsx";
import PaginationBar from "../components/PaginationBar.tsx";
import PersonListItem from "../components/PersonListItem.tsx";
import TitleListItem from "../components/TitleListItem.tsx";
import { useAsync } from "../hooks/useAsync.ts";
import { searchPeople, searchTitles } from "../services/searchService.ts";

interface SectionProps {
    query: string;
    page: number;
    onPageChange: (page: number) => void;
}

function PeopleResults({ query, page, onPageChange }: SectionProps) {
    const { data: results, loading, error } = useAsync(
        () => searchPeople(query, page),
        `${query}|${page}`,
    );

    return (
        <section className="mb-5">
            <h2 className="h4">People {results && <small className="text-body-secondary">({results.totalItems.toLocaleString()})</small>}</h2>
            {loading && <Spinner animation="border" role="status" />}
            {error !== null && <ErrorAlert error={error} />}
            {results && results.items.length === 0 && <p>No people found.</p>}
            {results && results.items.length > 0 && (
                <>
                    <Row xs={1} md={2} className="g-3">
                        {results.items.map((person) => (
                            <Col key={person.id}>
                                <PersonListItem person={person} />
                            </Col>
                        ))}
                    </Row>
                    <PaginationBar page={results.page} totalPages={results.totalPages} onPageChange={onPageChange} />
                </>
            )}
        </section>
    );
}

function TitleResults({ query, page, onPageChange }: SectionProps) {
    const { data: results, loading, error } = useAsync(
        () => searchTitles(query, page),
        `${query}|${page}`,
    );

    return (
        <section className="mb-5">
            <h2 className="h4">Titles {results && <small className="text-body-secondary">({results.totalItems.toLocaleString()})</small>}</h2>
            {loading && <Spinner animation="border" role="status" />}
            {error !== null && <ErrorAlert error={error} />}
            {results && results.items.length === 0 && <p>No titles found.</p>}
            {results && results.items.length > 0 && (
                <>
                    <Row xs={1} md={2} className="g-3">
                        {results.items.map((title) => (
                            <Col key={title.id}>
                                <TitleListItem title={title} />
                            </Col>
                        ))}
                    </Row>
                    <PaginationBar page={results.page} totalPages={results.totalPages} onPageChange={onPageChange} />
                </>
            )}
        </section>
    );
}

// The search lives in the URL (/search?q=…&peoplePage=…&titlesPage=…), so
// results can be bookmarked and the back button works.
function SearchPage() {
    const [searchParams, setSearchParams] = useSearchParams();
    const query = (searchParams.get("q") ?? "").trim();
    const peoplePage = Number(searchParams.get("peoplePage")) || 1;
    const titlesPage = Number(searchParams.get("titlesPage")) || 1;

    function changePeoplePage(page: number) {
        setSearchParams({ q: query, peoplePage: String(page), titlesPage: String(titlesPage) });
    }

    function changeTitlesPage(page: number) {
        setSearchParams({ q: query, peoplePage: String(peoplePage), titlesPage: String(page) });
    }

    if (query === "") {
        return <p>Type something in the search field to search for titles and people.</p>;
    }

    return (
        <>
            <h1 className="h3 mb-4">Results for “{query}”</h1>
            <PeopleResults query={query} page={peoplePage} onPageChange={changePeoplePage} />
            <TitleResults query={query} page={titlesPage} onPageChange={changeTitlesPage} />
        </>
    );
}

export default SearchPage;
