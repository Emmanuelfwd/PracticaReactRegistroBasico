import React from "react";
import RegistroForm from "../components/RegistroForm";

export default function Registro({ setLogueado, setMensaje }) {
  return (
    <div>
      <RegistroForm setLogueado={setLogueado} setMensaje={setMensaje} />
    </div>
  );
}