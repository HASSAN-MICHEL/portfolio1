import { Code2, ExternalLink, Github, ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";

export default function Projects() {
  const projects = [
    {
      id: 1,
      title: "E-Commerce Platform",
      description: "Full-stack e-commerce solution with React, Node.js, and PostgreSQL",
      tags: ["React", "Node.js", "PostgreSQL"],
      image: "🛒",
      link: "/projects/ecommerce",
      github: "#",
      featured: true
    },
    {
      id: 2,
      title: "Desktop App",
      description: "Cross-platform desktop application built with Electron",
      tags: ["Electron", "React", "TypeScript", "Node.js (express.js)", "MySQL"],
      image: "💻",
      link: "/projects/desktop-app",
      github: "#",
      featured: true
    },
    {
      id: 3,
      title: "Analytics Dashboard",
      description: "Data visualization dashboard with Python backend and React frontend",
      tags: ["Python", "React", "PowerBI", "Data Analysis", "streamlit"],
      image: "📊",
      link: "https://hassan-car.streamlit.app",
      github: "#",
      featured: true
    },
    {
      id: 4,
      title: "Système Backend",
      description: "Système backend complet pour gestion et génération automatique des emplois du temps",
      tags: ["Node.js(express)", "React", "SQLite", "Data Analysis"],
      image: "⚙️",
      link: "/projects/backend-system",
      github: "#",
      featured: true
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Section Hero */}
      <section className="container max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16">
        <div className="max-w-3xl animate-slide-up">
          <h1 className="text-4xl md:text-5xl font-black mb-6 gradient-text">
            Projets
          </h1>
          <p className="text-xl text-foreground/70 leading-relaxed">
            Une sélection de mes projets les plus significatifs, mettant en valeur mon expertise en développement full-stack à travers diverses technologies et plateformes.
          </p>
        </div>
      </section>

      {/* Grille de Projets */}
      <section className="py-20 md:py-28 bg-card border-y border-border">
        <div className="container max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
            {projects.map((project, idx) => (
              <div
                key={project.id}
                className="group rounded-xl overflow-hidden bg-background border border-border smooth-transition hover:border-primary hover:shadow-xl animate-slide-up"
                style={{ animationDelay: `${idx * 100}ms` }}
              >
                {/* Image de Remplacement */}
                <div className="h-48 bg-gradient-to-br from-primary/20 via-secondary/20 to-accent/20 flex items-center justify-center text-6xl group-hover:scale-105 smooth-transition overflow-hidden">
                  {project.image}
                </div>

                {/* Contenu */}
                <div className="p-6">
                  <div className="flex items-start justify-between mb-3">
                    <h3 className="text-xl font-bold group-hover:text-primary smooth-transition">
                      {project.title}
                    </h3>
                    {project.featured && (
                      <span className="px-2 py-1 rounded text-xs font-medium bg-accent/10 text-accent">
                        Featured
                      </span>
                    )}
                  </div>
                  
                  <p className="text-foreground/60 text-sm mb-4">
                    {project.description}
                  </p>

                  {/* Étiquettes */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-1 rounded text-xs font-medium bg-primary/10 text-primary"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Liens */}
                  <div className="flex gap-3 pt-4 border-t border-border">
                    <Link
                      to={project.link}
                      className="flex-1 flex items-center justify-center gap-2 py-2 rounded-lg bg-primary/10 text-primary hover:bg-primary hover:text-primary-foreground smooth-transition font-medium text-sm"
                    >
                      <ExternalLink className="w-4 h-4" />
                      Voir le projet
                    </Link>
                    <a
                      href={project.github}
                      className="flex-1 flex items-center justify-center gap-2 py-2 rounded-lg border border-border hover:bg-muted smooth-transition font-medium text-sm"
                    >
                      <Github className="w-4 h-4" />
                      Code source
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Section Projets à Venir */}
          <div className="mt-16 p-8 rounded-xl bg-gradient-to-r from-primary/10 via-secondary/10 to-accent/10 border-2 border-dashed border-primary/30 text-center">
            <Code2 className="w-12 h-12 mx-auto text-primary/40 mb-4" />
            <h3 className="text-xl font-bold mb-2">Plus de projets à venir</h3>
            <p className="text-foreground/60 mb-6">
              Je travaille activement sur de nouveaux projets passionnants. Restez à l'écoute pour découvrir mes dernières créations !
            </p>
            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-2 px-6 py-2 rounded-lg bg-primary text-primary-foreground font-semibold smooth-transition hover:shadow-lg hover:shadow-primary/50 active:scale-95"
            >
              Vous avez un projet en tête ? Parlons-en !
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Section CTA */}
      <section className="py-20 md:py-28">
        <div className="container max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-black mb-6 gradient-text">
            Intéressé par mon travail ?
          </h2>
          <p className="text-lg text-foreground/70 mb-8">
            N'hésitez pas à me contacter pour discuter de collaborations potentielles ou en savoir plus sur mon expérience et mes compétences.
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center justify-center gap-2 px-8 py-3 rounded-lg bg-gradient-to-r from-primary via-secondary to-accent text-white font-bold smooth-transition hover:shadow-lg hover:shadow-primary/50 active:scale-95"
          >
            Me Contacter
            <ChevronRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}