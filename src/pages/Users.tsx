import { Link } from "react-router-dom";
import { useUsers } from "../context/useUsers";

const Users = () => {
  const { usuarios, loading, error } = useUsers();

  if (loading) {
    return <p>Cargando usuarios...</p>;
  }

  if (error) {
    return <p>{error}</p>;
  }

  return (
    <>
      <h2>Lista de usuarios</h2>

      <ul>
        {usuarios.map(usuario => (
          <li key={usuario.id}>
            <Link to={`/users/${usuario.id}`}>
              {usuario.name}
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
};

export default Users;
