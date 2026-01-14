import { Link, useParams } from "react-router-dom";
import { useUsers } from "../context/useUsers";

const UserDetail = () => {
  const { id } = useParams<{ id: string }>();
  const { usuarios, loading, error } = useUsers();

  if (loading) {
    return <p>Cargando usuario...</p>;
  }

  if (error) {
    return <p>{error}</p>;
  }

  const usuario = usuarios.find(u => u.id === Number(id));

  if (!usuario) {
    return <p>Usuario no encontrado</p>;
  }

  return (
    <>
      <h2>{usuario.name}</h2>
      <p>Email: {usuario.email}</p>

      <Link to="/users">← Volver</Link>
    </>
  );
};

export default UserDetail;
