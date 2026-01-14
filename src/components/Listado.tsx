import useAxios from "../hooks/useAxios";
import type { Usuario } from "../types/Usuario";

const Listado = () => {
const { data: usuarios, loading, error } = useAxios<Usuario>(
    "https://jsonplaceholder.typicode.com/users",2000
  );

  if (loading) return <p>Cargando...</p>;
  if (error) return <p>{error}</p>;

  return (
    <ul>
      {usuarios.map((usuario) => (
        <li key={usuario.id}>
          {usuario.name} - {usuario.email}
        </li>
      ))}
    </ul>
  );
};

export default Listado;
