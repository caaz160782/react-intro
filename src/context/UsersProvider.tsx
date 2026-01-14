import { useEffect, useState } from "react";
import axios from "axios";
import type { Usuario } from "../types/Usuario";
import { UsersContext } from "./UsersContext";

export const UsersProvider = ({ children }: { children: React.ReactNode }) => {
  const [usuarios, setUsuarios] = useState<Usuario[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadUsers = async () => {
      try {
        const { data } = await axios.get<Usuario[]>(
          "https://jsonplaceholder.typicode.com/users"
        );

        setTimeout(() => {
          setUsuarios(data);
          setLoading(false);
        }, 1000);
      } catch {
        setError("Error cargando usuarios");
        setLoading(false);
      }
    };

    loadUsers();
  }, []);

  return (
    <UsersContext.Provider value={{ usuarios, loading, error }}>
      {children}
    </UsersContext.Provider>
  );
};
