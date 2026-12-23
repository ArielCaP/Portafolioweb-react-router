import { Link } from "react-router"
import "./Login.css"

const Registro = () => {
  return (
    <>
      <h1>Crear cuenta</h1>

      <form className="login">
        <label htmlFor="nombre">Nombre</label>
        <input type="text" id="nombre" required />

        <label htmlFor="correo">Correo</label>
        <input type="email" id="correo" required />

        <label htmlFor="clave">Contraseña</label>
        <input type="password" id="clave" required minLength={6} />

        <button type="submit">Registrarse</button>
      </form>

      <Link to="/" className="regresar">Regresar</Link>
    </>
  )
}

export default Registro