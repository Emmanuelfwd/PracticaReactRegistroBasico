import React from "react";
import { Link } from "react-router-dom";

const Navbar = ({ logueado, setLogueado, setMensaje }) => {
  const cerrarSesion = () => {
    setLogueado(false);
    setMensaje("Cerraste sesión ");
  };

return (
    <nav style={{ marginBottom: "20px" }}>
      <Link to="/">Home</Link> | <Link to="/registro">Registro</Link> | <Link to="/login">Login</Link>
      {" | "}
      {logueado ? (
      <button onClick={cerrarSesion}>Cerrar sesión</button>
      ) : (
        <span>Iniciar sesión</span>
      )}
    </nav>
  );
};

export default Navbar;