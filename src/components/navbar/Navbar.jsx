import './Navbar.css'
import { Link } from 'react-router'
function Navbar() {
  return (
    <nav>
      <h2>AC</h2>
      <ul>
        <li><Link to="/" className='inicio'>Inicio</Link></li>
        <li><a href="/#about">Sobre mi</a></li>
        <li><a href="/#">Proyectos</a></li>
        <li><a href="/#contact">Contactos</a></li>
        <li><a href="/#">Experticia</a></li>
        <li><Link to="/login">Login</Link></li>
        <li><Link to="/registrar">Registrarse</Link></li>
      </ul>
    </nav>
  )
}

export default Navbar
