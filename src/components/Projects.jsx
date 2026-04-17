import React from 'react';
import '../styles/Projects.css';

function Projects() {
  const projetos = [
    {
      id: 1,
      nome: "SIGEC (Sistema de Gerenciamento Comercial)",
      descricao: "Sistema para gerenciar produtos, vendas e estoque.",
      link: "https://vict0r213.github.io/Sigec/?v=2"
    }
  ];

  return (
    <section id="projetos" className="projects-section">
      <div className="projects-container">
        <h2>Meus Projetos</h2>
        <div className="projects-grid">
          {projetos.map((projeto) => (
            <div key={projeto.id} className="projeto-card">
              <h3>{projeto.nome}</h3>
              <p>{projeto.descricao}</p>
              <a 
                href={projeto.link} 
                target="_blank" 
                rel="noopener noreferrer"
                className="projeto-link"
              >
                Acessar sistema
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
