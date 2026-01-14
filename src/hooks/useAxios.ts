import { useEffect, useState } from "react";
import axios from "axios";

const useAxios = <T,>(url: string) => {
  const [data, setData] = useState<T[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    axios
      .get<T[]>(url)
      .then(res => setData(res.data))
      .catch(() => setError("Error al cargar datos"))
      .finally(() => setLoading(false));
  }, [url]);

  return { data, loading, error };
};

export default useAxios;
