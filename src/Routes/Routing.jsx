import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "../pages/Home";
import Registro from "../pages/Registro";
import Loginpage from "../pages/Loginpage";
import Navbar from "../components/Navbar";

const Routing = () => {
  const [logueado, setLogueado] = useState(false);
  const [mensaje, setMensaje] = useState("");

  return (
    <Router>
      <Navbar logueado={logueado} setLogueado={setLogueado} setMensaje={setMensaje} />
      
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/registro" element={<Registro setLogueado={setLogueado} setMensaje={setMensaje} />} />
        <Route path="/login" element={<Loginpage setLogueado={setLogueado} setMensaje={setMensaje} />} />
      </Routes>

      {mensaje && <p style={{ marginTop: "20px", color: "green" }}>{mensaje}</p>}
    </Router>
  );
};

export default Routing;