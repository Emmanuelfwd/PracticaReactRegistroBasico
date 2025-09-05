import React from "react";
import Login from "../components/Login";

export default function LoginIn({ setLogueado, setMensaje }) {
  return (
    <div>
      <Login setLogueado={setLogueado} setMensaje={setMensaje} />
    </div>
  )
}