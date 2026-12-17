import type { UserDto } from "../types/api.ts";
import { ApiError, apiGet, apiPost } from "./api.ts";

export function login(username: string, password: string): Promise<UserDto> {
  return apiPost("/auth/login", { username, password });
}

export function logout(): Promise<void> {
  return apiPost("/auth/logout");
}

export async function getCurrentUser(): Promise<UserDto | null> {
  try {
    return await apiGet<UserDto>("/users/me");
  } catch (error) {
    if (error instanceof ApiError && error.status === 401) {
      return null;
    }
    throw error;
  }
}

export function register(username: string, password: string): Promise<UserDto> {
  return apiPost("/users", { username, password });
}
