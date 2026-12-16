import "./Skills.css"
function Skills() {
    const habilidades = ['HTML', 'CSS', 'JavaScript', 'React', 'Java']
  return (
    <section id="experticia">
      <h2>Mis habilidades</h2>
      <div className="lista">
        {habilidades.map((habilidad) => (
          <div className="tarjeta" key={habilidad}>{habilidad}</div>
        ))}
      </div>
    </section>
  )
}

export default Skills
