import { useState } from "react";
import { Alert, Button, Modal } from "react-bootstrap";
import { Link, useLocation } from "react-router";
import { useAsync } from "../hooks/useAsync.ts";
import { useAuth } from "../hooks/useAuth.ts";
import { addRating, getMyRating, updateRating } from "../services/ratingService.ts";

interface RateTitleProps {
    titleId: string;
    // Called after saving, so the page can reload the average rating.
    onSaved: () => void;
}

function RateTitle({ titleId, onSaved }: RateTitleProps) {
    const { user, loading: authLoading } = useAuth();
    const location = useLocation();

    if (authLoading) return null;

    if (!user) {
        return (
            <p className="mt-3">
                <Link to="/login" state={{ from: location }}>Log in</Link> to rate this title.
            </p>
        );
    }

    return <RatingButton key={titleId} titleId={titleId} onSaved={onSaved} />;
}

// Loads the user's rating, then shows the button.
function RatingButton({ titleId, onSaved }: RateTitleProps) {
    const { data, loading } = useAsync(() => getMyRating(titleId), titleId);

    if (loading) {
        return <Button className="mt-3" variant="outline-warning" disabled>☆ Rate this title</Button>;
    }

    return <RatingControl titleId={titleId} onSaved={onSaved} initialRating={data ?? null} />;
}

interface RatingControlProps extends RateTitleProps {
    // null if the user has not rated the title yet.
    initialRating: number | null;
}

function RatingControl({ titleId, onSaved, initialRating }: RatingControlProps) {
    const [savedRating, setSavedRating] = useState(initialRating);

    // The stars picked in the modal. Only saved when the user clicks "Save rating".
    const [selected, setSelected] = useState(0);
    const [hovered, setHovered] = useState(0);
    const [showModal, setShowModal] = useState(false);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState("");

    function openModal() {
        setSelected(savedRating ?? 0);
        setHovered(0);
        setError("");
        setShowModal(true);
    }

    async function saveRating() {
        setSaving(true);
        setError("");

        try {
            if (savedRating === null) {
                await addRating(titleId, selected);
            } else {
                await updateRating(titleId, selected);
            }
            setSavedRating(selected);
            setShowModal(false);
            onSaved();
        } catch {
            setError("Could not save your rating. Please try again.");
        } finally {
            setSaving(false);
        }
    }

    const shown = hovered || selected;

    return (
        <div className="mt-3">
            <Button variant="outline-warning" onClick={openModal}>
                {savedRating === null ? "☆ Rate this title" : `★ Your rating: ${savedRating}/10 · Change`}
            </Button>

            <Modal show={showModal} onHide={() => !saving && setShowModal(false)} centered>
                <Modal.Header closeButton>
                    <Modal.Title>Rate this title</Modal.Title>
                </Modal.Header>

                <Modal.Body className="text-center py-4">
                    <h2 className="mb-3">
                        {shown || "?"}
                        <small className="text-body-secondary"> / 10</small>
                    </h2>

                    <div className="d-flex justify-content-center flex-wrap gap-1" onMouseLeave={() => setHovered(0)}>
                        {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((value) => (
                            <button
                                key={value}
                                type="button"
                                className="border-0 bg-transparent p-0 fs-2"
                                style={{ color: value <= shown ? "#f5b301" : "#adb5bd" }}
                                onMouseEnter={() => setHovered(value)}
                                onClick={() => setSelected(value)}
                                aria-label={`Rate ${value} out of 10`}
                            >
                                ★
                            </button>
                        ))}
                    </div>

                    {error && <Alert variant="danger" className="mt-3 mb-0">{error}</Alert>}
                </Modal.Body>

                <Modal.Footer>
                    <Button variant="secondary" onClick={() => setShowModal(false)} disabled={saving}>
                        Cancel
                    </Button>
                    <Button variant="warning" onClick={saveRating} disabled={saving || selected === 0}>
                        {saving ? "Saving..." : "Save rating"}
                    </Button>
                </Modal.Footer>
            </Modal>
        </div>
    );
}

export default RateTitle;
