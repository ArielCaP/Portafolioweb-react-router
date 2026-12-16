import './Hero.css'
import buho from "../../assets/buho.jpg"
function Hero() {
  return (
    <section>
        <div>
            <h1>Hola, soy <br /><span className="nombre">Ariel Campoverde</span></h1>
            <h3>Estudiante Desarrollo de Software |</h3>
            <p>Me apasiona crear interfaces claras y seguir aprendiendo <br />Aprendo creando: cada proyecto es un nuevo reto.</p>
            <div className='botones'>
                <a href="#" className='relleno'>Contactame</a>
                <a href="#" className='borde'>Mi CV</a>
            </div>
        </div>
        <img src={buho} alt="buho" />
    </section>
  )
}

export default Hero
