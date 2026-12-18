import { useState, type FormEvent } from "react";
import { Button, Form } from "react-bootstrap";
import { useNavigate } from "react-router";

function SearchBar() {
    const navigate = useNavigate();
    const [text, setText] = useState("");

    function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        const query = text.trim();
        if (query === "") return;
        navigate(`/search?q=${encodeURIComponent(query)}`);
    }

    return (
        <Form className="d-flex gap-2" role="search" onSubmit={handleSubmit}>
            <Form.Control
                type="search"
                placeholder="Search titles and people"
                aria-label="Search"
                value={text}
                onChange={(event) => setText(event.target.value)}
            />
            <Button type="submit" variant="outline-light">
                Search
            </Button>
        </Form>
    );
}

export default SearchBar;
