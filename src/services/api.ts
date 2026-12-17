import type { ErrorResponse } from "../types/api.ts";

export class ApiError extends Error {
  status: number;
  code: string;

  constructor(status: number, code: string, message: string) {
    super(message);
    this.status = status;
    this.code = code;
    this.name = "ApiError";
  }
}

export async function apiGet<T>(path: string): Promise<T> {
  const url = import.meta.env.VITE_API_URL + path;
  const response = await fetch(url);
  if (!response.ok) {
    let body: ErrorResponse;
    try {
      body = await response.json();
    } catch {
      throw new ApiError(response.status, "UNKNOWN", response.statusText);
    }
    throw new ApiError(response.status, body.error.code, body.error.message);
  }
  return response.json();
}
