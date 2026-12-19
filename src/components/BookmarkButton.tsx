
import { useEffect, useState } from "react";
import { Alert, Button } from "react-bootstrap";
import { Link } from "react-router";
import { useAuth } from "../hooks/useAuth.ts";
import { apiDelete, apiGet, apiPost } from "../services/api.ts";
import type {
    Page,
    TitleBookmarkDto,
    PersonBookmarkDto,
} from "../types/api.ts";

interface BookmarkButtonProps {
    id: string;
    kind: "media" | "person";
}

function BookmarkButton({ id, kind }: BookmarkButtonProps) {
    const { user, loading: authLoading } = useAuth();
    const [bookmarked, setBookmarked] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    useEffect(() => {
        if (!user) return;

        let ignore = false;

        async function checkBookmark() {
            try {
                const path = kind === "media"
                    ? "/users/me/bookmarks/media?page=1&pageSize=100"
                    : "/users/me/bookmarks/people?page=1&pageSize=100";

                if (kind === "media") {
                    const result = await apiGet<Page<TitleBookmarkDto>>(path);
                    const exists = result.items.some(
                        (item) => item.title.uri.endsWith(`/${id}`)
                    );
                    if (!ignore) setBookmarked(exists);
                } else {
                    const result = await apiGet<Page<PersonBookmarkDto>>(path);
                    const exists = result.items.some(
                        (item) => item.person.uri.endsWith(`/${id}`)
                    );
                    if (!ignore) setBookmarked(exists);
                }
            } catch {
                if (!ignore) setError("Could not check bookmark status.");
            }
        }

        checkBookmark();

        return () => {
            ignore = true;
        };
    }, [id, kind, user]);

    async function toggleBookmark() {
        setLoading(true);
        setError("");

        try {
            if (bookmarked) {
                const path = kind === "media"
                    ? `/users/me/bookmarks/media/${id}`
                    : `/users/me/bookmarks/people/${id}`;

                await apiDelete<void>(path);
                setBookmarked(false);
            } else {
                const path = kind === "media"
                    ? "/users/me/bookmarks/media"
                    : "/users/me/bookmarks/people";

                const body = kind === "media"
                    ? { mediaId: id }
                    : { personId: id };

                await apiPost(path, body);
                setBookmarked(true);
            }
        } catch {
            setError("Could not update bookmark. Please try again.");
        } finally {
            setLoading(false);
        }
    }

    if (authLoading) return null;

    if (!user) {
        return (
            <p className="mt-3">
                <Link to="/login">Log in</Link> to bookmark this {kind === "media" ? "title" : "person"}.
            </p>
        );
    }

    return (
        <div className="mt-3">
            <Button
                variant={bookmarked ? "success" : "outline-primary"}
                onClick={toggleBookmark}
                disabled={loading}
            >
                {loading
                    ? "Please wait..."
                    : bookmarked
                        ? "✓ Bookmarked"
                        : "☆ Bookmark"}
            </Button>

            {error && <Alert variant="danger" className="mt-2">{error}</Alert>}
        </div>
    );
}

export default BookmarkButton;
