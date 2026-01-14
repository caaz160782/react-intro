import { createContext } from "react";
import type { Usuario } from "../types/Usuario";

export interface UsersContextType {
  usuarios: Usuario[];
  loading: boolean;
  error: string | null;
}

export const UsersContext = createContext<UsersContextType | undefined>(
  undefined
);
