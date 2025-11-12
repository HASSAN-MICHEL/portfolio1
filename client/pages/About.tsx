import { Award, Briefcase, Code2, Heart } from "lucide-react";

export default function About() {
  const experience = [
    {
      title: "Développement Full-Stack",
      description:
        "Plusieurs  année à construire des applications robustes avec React, Node.js et des bases de données modernes. Spécialisé dans la création de systèmes évolutifs et prêts pour la production.",
      icon: Code2,
    },
    {
      title: "Architecture Backend",
      description:
        "Maîtrise  d'Express.js et de l'écosystème Node.js. Expérience avec Java pour les systeme de  microservices.",
      icon: Briefcase,
    },
    {
      title: "Applications Desktop",
      description:
        "Développement d'applications desktop multiplateformes avec Electron, apportant les technologies web aux expériences desktop natives.",
      icon: Award,
    },
    {
      title: "DevOps & Déploiement",
      description:
        "Compétent avec les workflows GitHub, le déploiement sur Render et Heroku, assurant des pipelines CI/CD fluides et une fiabilité en production.",
      icon: Heart,
    },
  ];

  const technicalSkills = [
    {
      category: "Langages & Frameworks",
      items: [
        "JavaScript (70%)",
        "TypeScript (40%)",
        "React.js (70%)",
        "Node.js/Express (80%)",
        "Java (35%)",
        "HTML/CSS (85%)",
      ],
    },
    {
      category: "Bases de données & Stockage",
      items: ["PostgreSQL (75%)", "SQLite (65%)", "Modélisation de données", "Optimisation de requêtes"],
    },
    {
      category: "Outils & Plateformes",
      items: ["Electron (70%)", "GitHub", "Render", "Heroku", "Git",  "streamlit" ,"API REST"],
    },
    {
      category: "Données & Analytique",
      items: [
        "Excel (70%)",
        "Python (50%)",
        "PowerBI (40%)",
        "Analyse de données",
        "Visualisation",
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Section Hero */}
      <section className="container max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16">
        <div className="max-w-3xl animate-slide-up">
          <h1 className="text-4xl md:text-5xl font-black mb-6 gradient-text">
            À Propos
          </h1>
          <p className="text-xl text-foreground/70 leading-relaxed">
            Je suis un développeur full-stack passionné qui aime créer des solutions élégantes pour des problèmes complexes. Avec une expertise couvrant le frontend, le backend, les systèmes de base de données et le DevOps, je livre des solutions complètes que les utilisateurs adorent et dont les entreprises dépendent.
          </p>
        </div>
      </section>

      {/* Section Expérience */}
      <section className="py-20 md:py-28 bg-card border-y border-border">
        <div className="container max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-black mb-16 gradient-text text-center">
            Mon Expertise
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {experience.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="p-8 rounded-xl bg-background border border-border smooth-transition hover:border-primary hover:shadow-lg group animate-slide-up"
                  style={{ animationDelay: `${idx * 100}ms` }}
                >
                  <div className="flex items-center gap-4 mb-4">
                    <div className="p-3 rounded-lg bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground smooth-transition">
                      <Icon className="w-6 h-6" />
                    </div>
                    <h3 className="text-xl font-bold">{item.title}</h3>
                  </div>
                  <p className="text-foreground/70 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Grille de Compétences */}
      <section className="py-20 md:py-28">
        <div className="container max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-black mb-16 gradient-text text-center">
            Compétences Techniques
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {technicalSkills.map((skillGroup, idx) => (
              <div
                key={skillGroup.category}
                className="p-8 rounded-xl bg-gradient-bg border border-border animate-slide-up"
                style={{ animationDelay: `${idx * 100}ms` }}
              >
                <h3 className="text-xl font-bold mb-6 text-primary">
                  {skillGroup.category}
                </h3>
                <div className="space-y-3">
                  {skillGroup.items.map((skill) => (
                    <div
                      key={skill}
                      className="flex items-center gap-3 text-foreground/80"
                    >
                      <div className="w-2 h-2 rounded-full bg-gradient-to-r from-primary to-secondary" />
                      {skill}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section Valeurs */}
      <section className="py-20 md:py-28 bg-card border-y border-border">
        <div className="container max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-black mb-12 gradient-text text-center">
            Valeurs Fondamentales
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "Qualité d'abord",
                description:
                  "Je crois en l'écriture de code propre et maintenable qui résiste à l'épreuve du temps.",
              },
              {
                title: "Apprentissage Continu",
                description:
                  "Le paysage technologique évolue rapidement. Je me tiens à jour avec les dernières pratiques et outils.",
              },
              {
                title: "Centré sur l'Utilisateur",
                description:
                  "Chaque ligne de code a un objectif : créer des expériences utilisateur exceptionnelles.",
              },
            ].map((value, idx) => (
              <div
                key={value.title}
                className="text-center animate-slide-up"
                style={{ animationDelay: `${idx * 100}ms` }}
              >
                <h3 className="text-lg font-bold mb-3 text-primary">
                  {value.title}
                </h3>
                <p className="text-foreground/60">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section CTA */}
      <section className="py-20 md:py-28">
        <div className="container max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-black mb-6 gradient-text">
            Prêt à Collaborer ?
          </h2>
          <p className="text-lg text-foreground/70 mb-8">
            Travaillons ensemble pour donner vie à vos idées. Je suis toujours intéressé par de nouveaux projets et opportunités.
          </p>
          <a
            href="/contact"
            className="inline-flex items-center justify-center gap-2 px-8 py-3 rounded-lg bg-gradient-to-r from-primary via-secondary to-accent text-white font-bold smooth-transition hover:shadow-lg hover:shadow-primary/50 active:scale-95"
          >
            Me Contacter
          </a>
        </div>
      </section>
    </div>
  );
}