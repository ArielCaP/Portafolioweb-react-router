import { Link } from "react-router"
import "./Dashboard.css"

const Dashboard = () => {
  return (
    <div className="dashboard">
      <h1>Panel principal</h1>

      <div className="tarjetas">
        <div className="tarjeta">
          <h2>Proyectos</h2>
          <p>3</p>
        </div>
        <div className="tarjeta">
          <h2>Mensajes</h2>
          <p>5</p>
        </div>
      </div>

      <Link to="/">Cerrar sesión</Link>
    </div>
  )
}

export default Dashboard