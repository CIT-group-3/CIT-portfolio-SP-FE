import { useState, type FormEvent } from "react";
import { Alert, Button, Card, Form } from "react-bootstrap";
import { Link, useLocation, useNavigate, type Location } from "react-router";
import ErrorAlert from "../components/ErrorAlert.tsx";
import { useAuth } from "../hooks/useAuth.ts";
import { ApiError } from "../services/api.ts";

function LoginPage() {
    const { login } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();

    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState<unknown>(null);
    const [submitting, setSubmitting] = useState(false);

    // Set by the route guard when it sends a logged-out user here.
    const from = (location.state as { from?: Location } | null)?.from?.pathname ?? "/";

    async function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        setSubmitting(true);
        setError(null);

        try {
            await login(username, password);
            navigate(from, { replace: true });
        } catch (error) {
            setError(error);
        } finally {
            setSubmitting(false);
        }
    }

    const apiError = error instanceof ApiError ? error : null;
    const usernameIssue = apiError?.details.find((issue) => issue.field === "username");
    const passwordIssue = apiError?.details.find((issue) => issue.field === "password");

    return (
        <Card className="mx-auto" style={{ maxWidth: 400 }}>
            <Card.Body>
                <h1 className="h3 mb-3">Log in</h1>

                {apiError?.status === 401 && (
                    <Alert variant="danger">Invalid username or password</Alert>
                )}
                {error !== null && !(apiError && [400, 401].includes(apiError.status)) && (
                    <ErrorAlert error={error} />
                )}

                <Form onSubmit={handleSubmit} noValidate>
                    <Form.Group className="mb-3" controlId="username">
                        <Form.Label>Username</Form.Label>
                        <Form.Control
                            value={username}
                            onChange={(event) => setUsername(event.target.value)}
                            autoComplete="username"
                            isInvalid={!!usernameIssue}
                            required
                        />
                        <Form.Control.Feedback type="invalid">
                            {usernameIssue?.message}
                        </Form.Control.Feedback>
                    </Form.Group>

                    <Form.Group className="mb-3" controlId="password">
                        <Form.Label>Password</Form.Label>
                        <Form.Control
                            type="password"
                            value={password}
                            onChange={(event) => setPassword(event.target.value)}
                            autoComplete="current-password"
                            isInvalid={!!passwordIssue}
                            required
                        />
                        <Form.Control.Feedback type="invalid">
                            {passwordIssue?.message}
                        </Form.Control.Feedback>
                    </Form.Group>

                    <Button type="submit" disabled={submitting} className="w-100">
                        {submitting ? "Logging in…" : "Log in"}
                    </Button>
                </Form>

                <p className="mt-3 mb-0 text-center">
                    No account? <Link to="/register">Register</Link>
                </p>
            </Card.Body>
        </Card>
    );
}

export default LoginPage;
