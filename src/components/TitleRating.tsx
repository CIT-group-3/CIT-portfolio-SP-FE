
import { useEffect, useState } from "react";
import { Alert, Button, Modal } from "react-bootstrap";
import { Link } from "react-router";
import { useAuth } from "../hooks/useAuth.ts";
import { apiGet, apiPost, apiPut } from "../services/api.ts";
import type { RatingDto } from "../types/api.ts";

interface TitleRatingProps {
    titleId: string;
}

function TitleRating({ titleId }: TitleRatingProps) {
    const { user, loading: authLoading } = useAuth();

    const [rating, setRating] = useState(0);
    const [hoverRating, setHoverRating] = useState(0);
    const [existingRating, setExistingRating] = useState(false);
    const [showModal, setShowModal] = useState(false);
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState("");
    const [error, setError] = useState("");

    useEffect(() => {
        if (!user) return;

        let ignore = false;

        async function loadRating() {
            try {
                const result = await apiGet<RatingDto>(
                    `/users/me/ratings/${titleId}`
                );

                if (!ignore) {
                    setRating(result.rating);
                    setExistingRating(true);
                }
            } catch (err) {
                if (
                    !ignore &&
                    err instanceof Error &&
                    "status" in err &&
                    (err as { status: number }).status !== 404
                ) {
                    setError("Could not load your rating.");
                }
            }
        }

        loadRating();

        return () => {
            ignore = true;
        };
    }, [titleId, user]);

    function openModal() {
        setMessage("");
        setError("");
        setHoverRating(0);
        setShowModal(true);
    }

    async function saveRating() {
        if (rating < 1 || rating > 10) {
            setError("Please select a rating first.");
            return;
        }

        setLoading(true);
        setError("");
        setMessage("");

        try {
            if (existingRating) {
                await apiPut(
                    `/users/me/ratings/${titleId}`,
                    { rating }
                );
            } else {
                await apiPost("/users/me/ratings", {
                    mediaId: titleId,
                    rating,
                });

                setExistingRating(true);
            }

            setShowModal(false);
            setMessage("Your rating has been saved!");
        } catch {
            setError("Could not save your rating. Please try again.");
        } finally {
            setLoading(false);
        }
    }

    if (authLoading) return null;

    if (!user) {
        return (
            <p className="mt-3">
                <Link to="/login">Log in</Link> to rate this title.
            </p>
        );
    }

    return (
        <div className="mt-4">
            <Button variant="outline-warning" onClick={openModal}>
                {existingRating
                    ? `★ Your rating: ${rating}/10 · Change`
                    : "☆ Rate this title"}
            </Button>

            {message && (
                <Alert variant="success" className="mt-3">
                    {message}
                </Alert>
            )}

            {error && !showModal && (
                <Alert variant="danger" className="mt-3">
                    {error}
                </Alert>
            )}

            <Modal
                show={showModal}
                onHide={() => !loading && setShowModal(false)}
                centered
            >
                <Modal.Header closeButton>
                    <Modal.Title>Rate this title</Modal.Title>
                </Modal.Header>

                <Modal.Body className="text-center py-4">
                    <h2 className="mb-3">
                        {hoverRating || rating || "?"}
                        <small className="text-body-secondary"> / 10</small>
                    </h2>

                    <div
                        className="d-flex justify-content-center flex-wrap gap-1"
                        onMouseLeave={() => setHoverRating(0)}
                    >
                        {Array.from({ length: 10 }, (_, index) => {
                            const value = index + 1;
                            const active = value <= (hoverRating || rating);

                            return (
                                <button
                                    key={value}
                                    type="button"
                                    className="border-0 bg-transparent p-0"
                                    style={{
                                        fontSize: "2rem",
                                        color: active ? "#f5b301" : "#adb5bd",
                                        cursor: "pointer",
                                        lineHeight: 1.2,
                                    }}
                                    onMouseEnter={() => setHoverRating(value)}
                                    onFocus={() => setHoverRating(value)}
                                    onBlur={() => setHoverRating(0)}
                                    onClick={() => setRating(value)}
                                    aria-label={`Rate ${value} out of 10`}
                                    aria-pressed={rating === value}
                                >
                                    ★
                                </button>
                            );
                        })}
                    </div>

                    <p className="text-body-secondary mt-3 mb-0">
                        Select between 1 and 10 stars.
                    </p>

                    {error && (
                        <Alert variant="danger" className="mt-3 mb-0">
                            {error}
                        </Alert>
                    )}
                </Modal.Body>

                <Modal.Footer>
                    <Button
                        variant="secondary"
                        onClick={() => setShowModal(false)}
                        disabled={loading}
                    >
                        Cancel
                    </Button>

                    <Button
                        variant="warning"
                        onClick={saveRating}
                        disabled={loading || rating === 0}
                    >
                        {loading ? "Saving..." : "Save rating"}
                    </Button>
                </Modal.Footer>
            </Modal>
        </div>
    );
}

export default TitleRating;
