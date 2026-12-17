import { Alert } from "react-bootstrap";
import { ApiError } from "../services/api.ts";

interface ErrorAlertProps {
  error: unknown;
  notFoundMessage?: string;
}

// Shows a user-friendly message for an error from the data access layer.
function ErrorAlert({ error, notFoundMessage = "Not found" }: ErrorAlertProps) {
  const message =
    error instanceof ApiError && error.status === 404
      ? notFoundMessage
      : "Something went wrong while loading. Please try again later.";

  return <Alert variant="danger">{message}</Alert>;
}

export default ErrorAlert;
