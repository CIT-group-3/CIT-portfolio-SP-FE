import { useState, type FormEvent } from "react";
import { Alert, Button, Card, Form } from "react-bootstrap";
import { Link, useNavigate } from "react-router";
import ErrorAlert from "../components/ErrorAlert.tsx";
import { useAuth } from "../hooks/useAuth.ts";
import { ApiError } from "../services/api.ts";


function RegisterPage() {
    const { register } = useAuth();
    const navigate = useNavigate();


    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState<unknown>(null);
    const [submitting, setSubmitting] = useState(false);
    const [confirmPassword, setConfirmPassword] = useState("");
    const [passwordMismatch, setPasswordMismatch] = useState(false);



    async function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        if (password !== confirmPassword) {
            setPasswordMismatch(true);
            return;
        }
        setPasswordMismatch(false);
        setError(null);
        setSubmitting(true);

        try {
            await register(username, password);
            navigate("/", { replace: true });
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
                <h1 className="h3 mb-3">Register</h1>

                {apiError?.status === 409 && (
                    <Alert variant="danger">Username is already taken</Alert>
                )}
                {error !== null && !(apiError && [400, 409].includes(apiError.status)) && (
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
                            autoComplete="new-password"
                            isInvalid={!!passwordIssue}
                            required
                        />
                        <Form.Control.Feedback type="invalid">
                            {passwordIssue?.message}
                        </Form.Control.Feedback>
                    </Form.Group>

                    <Form.Group className="mb-3" controlId="confirmPassword">
                        <Form.Label>Confirm Password</Form.Label>
                        <Form.Control
                            type="password"
                            value={confirmPassword}
                            onChange={(event) => setConfirmPassword(event.target.value)}
                            autoComplete="new-password"
                            isInvalid={passwordMismatch}
                            required
                        />
                        <Form.Control.Feedback type="invalid">
                            Passwords do not match
                        </Form.Control.Feedback>
                    </Form.Group>

                    <Button type="submit" disabled={submitting} className="w-100">
                        {submitting ? "Registering…" : "Register"}
                    </Button>
                </Form>
                <p className="mt-3 mb-0 text-center">
                    Already have an account? <Link to="/login">Log in</Link>
                </p>
            </Card.Body>
        </Card >
    );
}

export default RegisterPage;
