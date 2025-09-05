import React, { useState } from "react";

export default function Login({ setLogueado, setMensaje }) {
  const [usuario, setUsuario] = useState("");
  const [password, setPassword] = useState("");

  const iniciarSesion = (e) => {
    e.preventDefault();
    setMensaje("Sesión iniciada ");
    setLogueado(true);
  };

  return (
    <form onSubmit={iniciarSesion}>
      <h2>Inicio de sesión</h2>
      <input
        type="text"
        placeholder="Usuario"
        value={usuario}
        onChange={(e) => setUsuario(e.target.value)}
      />
      <br />
      <input
        type="password"
        placeholder="Contraseña"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      <br />
      <button type="submit">Iniciar sesión</button>
    </form>
  );
}
