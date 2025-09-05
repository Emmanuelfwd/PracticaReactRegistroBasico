import React, { useState } from "react";

export default function RegistroForm({ setLogueado, setMensaje }) {
  const [usuario, setUsuario] = useState("");
  const [password, setPassword] = useState("");
  const [email, setEmail] = useState("");

  const registrar = (e) => {
    e.preventDefault();
    setMensaje("Registro exitoso");
    setLogueado(true);
  };

  return(
    <form onSubmit={registrar}>
      <h2>Registro</h2>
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
      <input
        type="email"
        placeholder="Correo"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <br />
      <button type="submit">Registrarse</button>
    </form>
  );
}