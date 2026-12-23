
import {Routes, Route } from "react-router"
import Login from "./pages/Login.jsx"
import Registrar from "./pages/Registro.jsx"
import Dashboard from "./pages/Dashboard.jsx"
import Inicio from "./pages/Inicio.jsx"
function App() {
  return (
      <Routes>
        <Route path="/" element={<Inicio />} />
        <Route path="/login" element={<Login />} />
        <Route path="/registrar" element={<Registrar />} />
        <Route path="/dashboard" element={<Dashboard />} />
      </Routes>
    
  )
}

export default App
