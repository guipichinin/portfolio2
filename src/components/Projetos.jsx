const projetos = [
  {
    titulo: "Projeto 1",
    descricao: "Breve descrição do que esse projeto faz e qual problema ele resolve.",
    tecnologias: ["React", "Node.js", "MongoDB"],
    link: "https://github.com/seu-usuario/projeto1",
  },
  {
    titulo: "Projeto 2",
    descricao: "Breve descrição do que esse projeto faz e qual problema ele resolve.",
    tecnologias: ["JavaScript", "HTML", "CSS"],
    link: "https://github.com/seu-usuario/projeto2",
  },
  {
    titulo: "Projeto 3",
    descricao: "Breve descrição do que esse projeto faz e qual problema ele resolve.",
    tecnologias: ["React", "Express", "PostgreSQL"],
    link: "https://github.com/seu-usuario/projeto3",
  },
];

function Projetos() {
  return (
    <section id="projetos" className="projetos">
      <div className="container">
        <h2>Projetos</h2>
        <div className="projetos-grid">
          {projetos.map((projeto, index) => (
            <div className="projeto-card" key={index}>
              <h3>{projeto.titulo}</h3>
              <p>{projeto.descricao}</p>
              <div className="tecnologias">
                {projeto.tecnologias.map((tech, i) => (
                  <span key={i} className="tech-tag">{tech}</span>
                ))}
              </div>
              <a href={projeto.link} target="_blank" rel="noopener noreferrer">
                Ver projeto →
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projetos;