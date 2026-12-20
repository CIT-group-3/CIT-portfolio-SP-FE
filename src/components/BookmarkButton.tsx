import { useState } from "react";
import { Alert, Button } from "react-bootstrap";
import { Link, useLocation } from "react-router";
import { useAsync } from "../hooks/useAsync.ts";
import { useAuth } from "../hooks/useAuth.ts";
import {
    addBookmark,
    isBookmarked,
    removeBookmark,
    type BookmarkKind,
} from "../services/bookmarkService.ts";

interface BookmarkButtonProps {
    id: string;
    kind: BookmarkKind;
}

function BookmarkButton({ id, kind }: BookmarkButtonProps) {
    const { user, loading: authLoading } = useAuth();
    const location = useLocation();

    if (authLoading) return null;

    if (!user) {
        return (
            <p className="mt-3">
                <Link to="/login" state={{ from: location }}>Log in</Link> to bookmark this {kind === "media" ? "title" : "person"}.
            </p>
        );
    }

    // key resets the button when you go to another title or person.
    return <ToggleBookmark key={`${kind}|${id}`} id={id} kind={kind} />;
}

function ToggleBookmark({ id, kind }: BookmarkButtonProps) {
    const { data: initial, loading } = useAsync(() => isBookmarked(kind, id), `${kind}|${id}`);
    // null until the user has clicked; then it overrides the loaded value.
    const [clicked, setClicked] = useState<boolean | null>(null);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState("");

    const bookmarked = clicked ?? initial ?? false;

    async function toggleBookmark() {
        setSaving(true);
        setError("");

        try {
            if (bookmarked) {
                await removeBookmark(kind, id);
            } else {
                await addBookmark(kind, id);
            }
            setClicked(!bookmarked);
        } catch {
            setError("Could not update bookmark. Please try again.");
        } finally {
            setSaving(false);
        }
    }

    return (
        <div className="mt-3">
            <Button
                variant={bookmarked ? "success" : "outline-primary"}
                onClick={toggleBookmark}
                disabled={loading || saving}
            >
                {saving ? "Please wait..." : bookmarked ? "✓ Bookmarked" : "☆ Bookmark"}
            </Button>

            {error && <Alert variant="danger" className="mt-2">{error}</Alert>}
        </div>
    );
}

export default BookmarkButton;
