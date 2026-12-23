import { Link } from "react-router"
import "./Login.css"
const Login = () => {
  return (
     <>
      <h1>Iniciar sesión</h1>

      <form className="login">
        <label htmlFor="correo">Correo</label>
        <input type="email" id="correo" required />

        <label htmlFor="clave">Contraseña</label>
        <input type="password" id="clave" required />

        <button type="submit">Entrar</button>
      </form>

      <Link to="/" className="link">Regresar</Link>
    </>
  )
}

export default Login
