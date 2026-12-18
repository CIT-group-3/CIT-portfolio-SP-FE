import { createContext } from "react";
import type { UserDto } from "../types/api.ts";

interface AuthContextValue {
  user: UserDto | null;
  loading: boolean;
  login(username: string, password: string): Promise<void>;
  register(username: string, password: string): Promise<void>;
  logout(): Promise<void>;
}

export const AuthContext = createContext<AuthContextValue | null>(null);
