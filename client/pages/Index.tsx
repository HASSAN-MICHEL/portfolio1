// import { ChevronRight, Code2, Database, Zap, Smartphone, GitBranch } from "lucide-react";
// import { Link } from "react-router-dom";

// export default function Index() {
//   const skills = [
//     {
//       category: "Frontend",
//       icon: Code2,
//       items: [
//         { name: "React.js", proficiency: 70 },
//         { name: "JavaScript", proficiency: 70 },
//         { name: "TypeScript", proficiency: 40 },
//         { name: "HTML/CSS", proficiency: 85 },
//       ],
//     },
//     {
//       category: "Backend",
//       icon: Zap,
//       items: [
//         { name: "Node.js/Express", proficiency: 80 },
//         { name: "Java", proficiency: 35 },
//       ],
//     },
//     {
//       category: "Database",
//       icon: Database,
//       items: [
//         { name: "PostgreSQL", proficiency: 75 },
//         { name: "SQLite", proficiency: 65 },
//         {name:"MySQL" , proficiency:65}
//       ],
//     },
//     {
//       category: "Desktop & DevOps",
//       icon: Smartphone,
//       items: [
//         { name: "Electron", proficiency: 70 },
//         { name: "GitHub", proficiency: 85 },
//         { name: "Render/Heroku", proficiency: 60 },
//       ],
//     },
//   ];

//   const dataAnalystSkills = [
//     { name: "Excel", proficiency: 70 },
//     { name: "Python", proficiency: 50 },
//     { name: "PowerBI", proficiency: 40 },
//   ];

//   const featuredProjects = [
//     {
//       title: "E-Commerce Platform",
//       description: "Full-stack e-commerce solution with React, Node.js, and PostgreSQL",
//       tags: ["React", "Node.js", "PostgreSQL"],
//       link: "/projects",
//     },
//     {
//       title: "Desktop App",
//       description: "Cross-platform desktop application built with Electron",
//       tags: ["Electron", "React", "TypeScript " , "Node.js (express.js)" , "MySQL" ],
//       link: "/projects",
//     },
//     {
//       title: "Analytics Dashboard",
//       description: "Data visualization dashboard with Python backend and React frontend",
//       tags: ["Python", "React", "PowerBI", "Data Analysis" , "streamlit"],
//       link: "/projects",
//     },
//         {
//       title: "Systeme backend ",
//       description: "systeme backend complet pour gestion et generation automatique des emplois de temps",
//       tags: ["Node.js(express)", "React", "SQLite", "Data Analysis"],
//       link: "/projects",
//     },

    
//   ];

//   return (
//     <div className="min-h-screen bg-background">
//       {/* Hero Section */}
//       <section className="container max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16 md:pt-32 md:pb-24">
//         <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
//           <div className="animate-slide-up">
           
//             <h1 className="text-4xl md:text-5xl lg:text-6xl font-black leading-tight mb-6">
//               <span className="gradient-text">Full-Stack Developer</span>
//               <br />
//               <span className="text-foreground">& Creative Builder</span>
//             </h1>
//             <p className="text-lg text-foreground/70 mb-8 leading-relaxed max-w-lg">
//               Crafting modern web applications, desktop solutions, and scalable backend systems. With expertise across the full stack, I turn ideas into reality.
//             </p>
//             <div className="flex flex-col sm:flex-row gap-4">
//               <Link
//                 to="/about"
//                 className="inline-flex items-center justify-center gap-2 px-8 py-3 rounded-lg bg-gradient-to-r from-primary via-secondary to-accent text-white font-semibold smooth-transition hover:shadow-lg hover:shadow-primary/50 active:scale-95"
//               >
//                 View My Work
//                 <ChevronRight className="w-4 h-4" />
//               </Link>
//               <a
//                 href="#contact"
//                 className="inline-flex items-center justify-center gap-2 px-8 py-3 rounded-lg border-2 border-primary text-primary font-semibold smooth-transition hover:bg-primary/5 active:scale-95"
//               >
//                 Get In Touch
//                 <ChevronRight className="w-4 h-4" />
//               </a>
//             </div>
//           </div>

//           {/* Hero Image/Shape */}
//           <div className="relative h-80 md:h-96 animate-slide-up" style={{ animationDelay: "100ms" }}>
//             <div className="absolute inset-0 gradient-bg rounded-2xl overflow-hidden">
//               <div className="absolute inset-0 flex items-center justify-center">
//                 <div className="text-center">
//                   <GitBranch className="w-24 h-24 mx-auto text-primary/30 mb-4" />
//                   <p className="text-foreground/40 font-semibold">Full-Stack Developer</p>
                  

//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* Skills Section */}
//       <section className="py-20 md:py-28 bg-card border-y border-border">
//         <div className="container max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
//           <div className="text-center mb-16">
//             <h2 className="text-3xl md:text-4xl font-black mb-4 gradient-text">
//               Skills & Expertise
//             </h2>
//             <p className="text-lg text-foreground/60 max-w-2xl mx-auto">
//               A comprehensive skill set spanning frontend, backend, database, and DevOps technologies
//             </p>
//           </div>

//           {/* Main Skills Grid */}
//           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
//             {skills.map((skillGroup, idx) => {
//               const Icon = skillGroup.icon;
//               return (
//                 <div
//                   key={skillGroup.category}
//                   className="p-6 rounded-xl bg-background border border-border smooth-transition hover:border-primary/50 hover:shadow-lg group animate-slide-up"
//                   style={{ animationDelay: `${idx * 100}ms` }}
//                 >
//                   <div className="flex items-center gap-4 mb-6">
//                     <div className="p-3 rounded-lg bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground smooth-transition">
//                       <Icon className="w-5 h-5" />
//                     </div>
//                     <h3 className="font-bold text-lg">{skillGroup.category}</h3>
//                   </div>

//                   <div className="space-y-4">
//                     {skillGroup.items.map((skill) => (
//                       <div key={skill.name}>
//                         <div className="flex items-center justify-between mb-2">
//                           <span className="text-sm font-medium">{skill.name}</span>
//                           <span className="text-xs font-semibold text-primary">
//                             {skill.proficiency}%
//                           </span>
//                         </div>
//                         <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
//                           <div
//                             className="h-full bg-gradient-to-r from-primary to-secondary smooth-transition"
//                             style={{ width: `${skill.proficiency}%` }}
//                           />
//                         </div>
//                       </div>
//                     ))}
//                   </div>
//                 </div>
//               );
//             })}
//           </div>

//           {/* Data Analysis Skills */}
//           <div className="mt-12 pt-12 border-t border-border">
//             <h3 className="text-2xl font-bold mb-8 flex items-center gap-2">
//               <span className="p-2 rounded-lg bg-accent/10 text-accent">
//                 <Database className="w-5 h-5" />
//               </span>
//               Data Analysis (Junior)
//             </h3>
//             <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
//               {dataAnalystSkills.map((skill) => (
//                 <div key={skill.name}>
//                   <div className="flex items-center justify-between mb-3">
//                     <span className="font-semibold">{skill.name}</span>
//                     <span className="text-sm font-bold text-accent">
//                       {skill.proficiency}%
//                     </span>
//                   </div>
//                   <div className="w-full h-3 bg-muted rounded-full overflow-hidden">
//                     <div
//                       className="h-full bg-gradient-to-r from-accent to-accent/60 smooth-transition"
//                       style={{ width: `${skill.proficiency}%` }}
//                     />
//                   </div>
//                 </div>
//               ))}
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* Featured Projects Section */}
//       <section className="py-20 md:py-20 bg-card border-y border-border">
//         <div className="container max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
//           <div className="text-center mb-16">
//             <h2 className="text-3xl md:text-4xl font-black mb-4 gradient-text">
//               Featured Projects
//             </h2>
//             <p className="text-lg text-foreground/60 max-w-2xl mx-auto">
//               Showcase of recent work demonstrating full-stack development capabilities
//             </p>
//           </div>

//           <div className=" grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
//             {featuredProjects.map((project, idx) => (
//               <Link
//                 key={project.title}
//                 to={project.link}
//                 className="group p-6 rounded-xl bg-gradient-bg border border-border smooth-transition hover:border-primary hover:shadow-xl animate-slide-up"
//                 style={{ animationDelay: `${idx * 100}ms` }}
//               >
//                 <div className="mb-4 p-4 rounded-lg bg-primary/10 group-hover:bg-primary/20 smooth-transition h-32 flex items-center justify-center">
//                   <Code2 className="w-12 h-12 text-primary/40 group-hover:text-primary/60 smooth-transition" />
//                 </div>

//                 <h3 className="text-xl font-bold mb-2 group-hover:text-primary smooth-transition">
//                   {project.title}
//                 </h3>
//                 <p className="text-foreground/60 text-sm mb-4 line-clamp-2">
//                   {project.description}
//                 </p>

//                 <div className="flex flex-wrap gap-2">
//                   {project.tags.map((tag) => (
//                     <span
//                       key={tag}
//                       className="px-2 py-1 rounded text-xs font-medium bg-primary/10 text-primary"
//                     >
//                       {tag}
//                     </span>
//                   ))}
//                 </div>

//                 <div className="mt-4 flex items-center gap-2 text-primary font-semibold text-sm group-hover:gap-3 smooth-transition">
//                   View Project
//                   <ChevronRight className="w-4 h-4" />
//                 </div>
//               </Link>
//             ))}
//           </div>

//           <div className="text-center">
//             <Link
//               to="/projects"
//               className="inline-flex items-center gap-2 px-6 py-3 rounded-lg border-2 border-primary text-primary font-semibold smooth-transition hover:bg-primary hover:text-primary-foreground active:scale-95"
//             >
//               View All Projects
//               <ChevronRight className="w-4 h-4" />
//             </Link>
//           </div>
//         </div>
//       </section>

//       {/* CTA Section */}
//       <section
//         id="contact"
//         className="py-20 md:py-28 bg-gradient-to-br from-primary/10 via-secondary/10 to-accent/10 border-y border-border"
//       >
//         <div className="container max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
//           <h2 className="text-3xl md:text-4xl lg:text-5xl font-black mb-6 gradient-text">
//             Let's Build Something Amazing
//           </h2>
//           <p className="text-lg text-foreground/70 mb-8 max-w-2xl mx-auto">
//             Whether you have a project idea, want to collaborate, or just want to connect, I'd love to hear from you.
//           </p>
//           <Link
//             to="/contact"
//             className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-lg bg-gradient-to-r from-primary via-secondary to-accent text-white font-bold text-lg smooth-transition hover:shadow-lg hover:shadow-primary/50 active:scale-95"
//           >
//             Start a Conversation
//             <ChevronRight className="w-5 h-5" />
//           </Link>
//         </div>
//       </section>
//     </div>
//   );
// }



import { ChevronRight, Code2, Database, Zap, Smartphone, GitBranch, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import { useEffect, useRef, useState } from "react";
import photo1 from "./4.jpg";

export default function Index() {
  const [isVisible, setIsVisible] = useState(false);
  const heroRef = useRef(null);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const skills = [
    {
      category: "Frontend",
      icon: Code2,
      items: [
        { name: "React.js", proficiency: 70 },
        { name: "JavaScript", proficiency: 70 },
        { name: "TypeScript", proficiency: 40 },
        { name: "HTML/CSS", proficiency: 85 },
      ],
    },
    {
      category: "Backend",
      icon: Zap,
      items: [
        { name: "Node.js/Express", proficiency: 80 },
        { name: "Java", proficiency: 35 },
      ],
    },
    {
      category: "Base de données",
      icon: Database,
      items: [
        { name: "PostgreSQL", proficiency: 75 },
        { name: "SQLite", proficiency: 65 },
        { name: "MySQL", proficiency: 65 }
      ],
    },
    {
      category: "Desktop & DevOps",
      icon: Smartphone,
      items: [
        { name: "Electron", proficiency: 70 },
        { name: "GitHub", proficiency: 85 },
        { name: "Render/Heroku", proficiency: 60 },
      ],
    },
  ];

  const dataAnalystSkills = [
    { name: "Excel", proficiency: 70 },
    { name: "Python", proficiency: 50 },
    { name: "PowerBI", proficiency: 40 },
  ];

  const featuredProjects = [
    {
      title: "Plateforme E-Commerce",
      description: "Solution e-commerce full-stack avec React, Node.js et PostgreSQL",
      tags: ["React", "Node.js", "PostgreSQL"],
      link: "/projects",
    },
    {
      title: "Application Desktop",
      description: "Application desktop multiplateforme construite avec Electron",
      tags: ["Electron", "React", "TypeScript", "Node.js (express.js)", "MySQL"],
      link: "/projects",
    },
    {
      title: "Tableau de Bord Analytique",
      description: "Tableau de bord de visualisation de données avec backend Python et frontend React",
      tags: ["Python", "React", "PowerBI", "Analyse de données", "streamlit"],
      link: "/projects",
    },
    {
      title: "Système Backend",
      description: "Système backend complet pour gestion et génération automatique des emplois du temps",
      tags: ["Node.js(express)", "React", "SQLite", "Analyse de données"],
      link: "/projects",
    },
  ];

  // Animation pour les particules flottantes
  const FloatingParticles = () => (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {[...Array(15)].map((_, i) => (
        <div
          key={i}
          className="absolute w-2 h-2 bg-primary/20 rounded-full animate-float"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 5}s`,
            animationDuration: `${15 + Math.random() * 10}s`,
          }}
        />
      ))}
    </div>
  );

  return (
    <div className="min-h-screen bg-background overflow-hidden">
      {/* Section Hero avec animations avancées */}
      <section 
        ref={heroRef}
        className="container max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16 md:pt-32 md:pb-24 relative"
      >
        <FloatingParticles />
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className={`space-y-6 transition-all duration-1000 ${
            isVisible ? 'translate-x-0 opacity-100' : '-translate-x-10 opacity-0'
          }`}>
            {/* Badge animé */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 animate-pulse-slow">
              <Sparkles className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium text-primary">Hey je suis HASSAN MIMCHE</span>
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-black leading-tight">
              <span className="gradient-text animate-gradient bg-gradient-to-r from-primary via-secondary to-accent bg-[length:200%_auto] animate-gradient-x">
                Développeur Full-Stack
              </span>
            
            </h1>
            
            <p className="text-lg text-foreground/70 leading-relaxed max-w-lg animate-fade-in-up">
              Je conçois des applications web modernes, des solutions desktop et des systèmes backend évolutifs et  je transforme les idées en solutions digital.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 animate-fade-in-up" style={{ animationDelay: "0.3s" }}>
              <Link
                to="/projects"
                className="group inline-flex items-center justify-center gap-2 px-8 py-3 rounded-lg bg-gradient-to-r from-primary via-secondary to-accent text-white font-semibold transition-all duration-300 hover:shadow-2xl hover:shadow-primary/30 hover:scale-105 active:scale-95"
              >
                <span>Voir mes projets</span>
                <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
              <a
                href="/contact"
                className="group inline-flex items-center justify-center gap-2 px-8 py-3 rounded-lg border-2 border-primary text-primary font-semibold transition-all duration-300 hover:bg-primary hover:text-primary-foreground hover:scale-105 active:scale-95"
              >
                <span>Me contacter</span>
                <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
            </div>
          </div>

          {/* Hero Visual avec photo et animations 3D */}
          <div className={`relative h-80 md:h-96 transition-all duration-1000 ${
            isVisible ? 'translate-x-0 opacity-100' : 'translate-x-10 opacity-0'
          }`}>
            <div className="absolute inset-0 gradient-bg rounded-2xl overflow-hidden transform-gpu hover:rotate-3 transition-transform duration-500 border-4 border-primary/20">
              {/* Conteneur de la photo avec effets */}
              <div className="absolute inset-4 rounded-xl overflow-hidden bg-gradient-to-br from-primary/10 via-secondary/10 to-accent/10">
                {/* Votre photo de profil */}
                <div 
                  className="w-full h-full bg-cover bg-center bg-no-repeat transform hover:scale-110 transition-transform duration-700"
                  style={{
                    backgroundImage: `url(${photo1})`, // Remplacez par le chemin de votre photo
                  }}
                >
                  {/* Overlay de dégradé pour améliorer la lisibilité */}
                  <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-background/60" />
                  
                  {/* Éléments décoratifs animés */}
                  <div className="absolute top-4 left-4">
                    <div className="w-3 h-3 bg-green-400 rounded-full animate-ping" />
                  </div>
                  <div className="absolute top-4 right-4">
                    <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse" />
                  </div>
                </div>
              </div>
              
              {/* Animation de code qui défile en arrière-plan */}
              <div className="absolute inset-0 pointer-events-none">
                <div className="absolute top-2 left-2 right-2 space-y-1 opacity-30">
                  {[...Array(6)].map((_, i) => (
                    <div
                      key={i}
                      className="h-2 bg-primary/40 rounded animate-pulse"
                      style={{
                        width: `${40 + Math.random() * 50}%`,
                        animationDelay: `${i * 0.3}s`,
                      }}
                    />
                  ))}
                </div>
              </div>

              {/* Badge animé en bas de la photo */}
              <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2">
                <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-background/80 backdrop-blur-sm border border-primary/30">
                  <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                  <span className="text-xs font-medium text-primary">En ligne</span>
                </div>
              </div>
            </div>
            
            {/* Éléments flottants autour du cadre */}
            <div className="absolute -top-2 -right-2 w-6 h-6 bg-secondary/40 rounded-full animate-bounce" />
            <div className="absolute -bottom-2 -left-2 w-4 h-4 bg-accent/40 rounded-full animate-bounce" style={{ animationDelay: '0.5s' }} />
            <div className="absolute -top-4 -left-4 w-3 h-3 bg-primary/30 rounded-full animate-ping" style={{ animationDelay: '1s' }} />
          </div>
        </div>
      </section>

      {/* Section Compétences avec animations interactives */}
      <section className="py-20 md:py-28 bg-card border-y border-border">
        <div className="container max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 animate-fade-in-up">
            <h2 className="text-3xl md:text-4xl font-black mb-4 gradient-text">
              Compétences & Expertise
            </h2>
            <p className="text-lg text-foreground/60 max-w-2xl mx-auto">
              Un ensemble complet de compétences couvrant le frontend, le backend, les bases de données et les technologies DevOps
            </p>
          </div>

          {/* Grille des Compétences avec animations en cascade */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {skills.map((skillGroup, idx) => {
              const Icon = skillGroup.icon;
              return (
                <div
                  key={skillGroup.category}
                  className="group p-6 rounded-xl bg-background border border-border transition-all duration-500 hover:border-primary/50 hover:shadow-2xl hover:scale-105 animate-fade-in-up"
                  style={{ animationDelay: `${idx * 100}ms` }}
                >
                  <div className="flex items-center gap-4 mb-6">
                    <div className="p-3 rounded-lg bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300 group-hover:scale-110">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="font-bold text-lg group-hover:text-primary transition-colors">
                      {skillGroup.category}
                    </h3>
                  </div>

                  <div className="space-y-4">
                    {skillGroup.items.map((skill) => (
                      <div key={skill.name} className="group/skill">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-sm font-medium group-hover/skill:text-primary transition-colors">
                            {skill.name}
                          </span>
                          <span className="text-xs font-semibold text-primary">
                            {skill.proficiency}%
                          </span>
                        </div>
                        <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
                          <div
                            className="h-full bg-gradient-to-r from-primary to-secondary transition-all duration-1000 ease-out"
                            style={{ width: `${skill.proficiency}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Compétences en Analyse de Données */}
          <div className="mt-12 pt-12 border-t border-border animate-fade-in-up">
            <h3 className="text-2xl font-bold mb-8 flex items-center gap-2">
              <span className="p-2 rounded-lg bg-accent/10 text-accent animate-pulse">
                <Database className="w-5 h-5" />
              </span>
              Analyse de Données (Junior)
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {dataAnalystSkills.map((skill, idx) => (
                <div key={skill.name} className="animate-fade-in-up" style={{ animationDelay: `${idx * 150}ms` }}>
                  <div className="flex items-center justify-between mb-3">
                    <span className="font-semibold">{skill.name}</span>
                    <span className="text-sm font-bold text-accent">
                      {skill.proficiency}%
                    </span>
                  </div>
                  <div className="w-full h-3 bg-muted rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-accent to-accent/60 transition-all duration-1000 ease-out"
                      style={{ width: `${skill.proficiency}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Section Projets en Vedette avec animations de cartes */}
      <section className="py-20 md:py-20 bg-card border-y border-border">
        <div className="container max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 animate-fade-in-up">
            <h2 className="text-3xl md:text-4xl font-black mb-4 gradient-text">
              Projets en Vedette
            </h2>
            <p className="text-lg text-foreground/60 max-w-2xl mx-auto">
              Sélection de travaux récents démontrant mes capacités en développement full-stack
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {featuredProjects.map((project, idx) => (
              <Link
                key={project.title}
                to={project.link}
                className="group relative p-6 rounded-xl bg-gradient-bg border border-border transition-all duration-500 hover:border-primary hover:shadow-2xl hover:scale-105 animate-fade-in-up overflow-hidden"
                style={{ animationDelay: `${idx * 100}ms` }}
              >
                {/* Effet de brillance au survol */}
                <div className="absolute inset-0 bg-gradient-to-r from-primary/0 via-primary/10 to-primary/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />
                
                <div className="relative z-10">
                  <div className="mb-4 p-4 rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-all duration-300 h-32 flex items-center justify-center group-hover:scale-105">
                    <Code2 className="w-12 h-12 text-primary/40 group-hover:text-primary/60 transition-colors duration-300 group-hover:scale-110" />
                  </div>

                  <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors duration-300">
                    {project.title}
                  </h3>
                  <p className="text-foreground/60 text-sm mb-4 line-clamp-2">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-1 rounded text-xs font-medium bg-primary/10 text-primary transition-colors duration-300 group-hover:bg-primary group-hover:text-primary-foreground"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="mt-4 flex items-center gap-2 text-primary font-semibold text-sm group-hover:gap-3 transition-all duration-300">
                    Voir le projet
                    <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </Link>
            ))}
          </div>

          <div className="text-center animate-fade-in-up">
            <Link
              to="/projects"
              className="group inline-flex items-center gap-2 px-6 py-3 rounded-lg border-2 border-primary text-primary font-semibold transition-all duration-300 hover:bg-primary hover:text-primary-foreground hover:scale-105 active:scale-95"
            >
              Voir tous les projets
              <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </section>

      {/* Section CTA avec animation de particules */}
      <section
        id="contact"
        className="py-20 md:py-28 bg-gradient-to-br from-primary/10 via-secondary/10 to-accent/10 border-y border-border relative overflow-hidden"
      >
        <FloatingParticles />
        
        <div className="container max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-black mb-6 gradient-text animate-pulse-slow">
            Construisons Quelque Chose d'Exceptionnel
          </h2>
          <p className="text-lg text-foreground/70 mb-8 max-w-2xl mx-auto animate-fade-in-up">
            Que vous ayez une idée de projet, que vous souhaitiez collaborer ou simplement échanger, j'aimerais beaucoup avoir de vos nouvelles.
          </p>
          <Link
            to="/contact"
            className="group inline-flex items-center justify-center gap-2 px-8 py-4 rounded-lg bg-gradient-to-r from-primary via-secondary to-accent text-white font-bold text-lg transition-all duration-300 hover:shadow-2xl hover:shadow-primary/50 hover:scale-105 active:scale-95 animate-bounce-gentle"
          >
            Démarrer une conversation
            <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </section>

      {/* Styles d'animation CSS */}
      <style tsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(180deg); }
        }
        @keyframes gradient-x {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
        @keyframes fade-in-up {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes typewriter {
          from { width: 0; }
          to { width: 100%; }
        }
        @keyframes bounce-gentle {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-5px); }
        }
        @keyframes ping-slow {
          0% { transform: scale(1); opacity: 1; }
          75%, 100% { transform: scale(2); opacity: 0; }
        }
        .animate-float { animation: float 6s ease-in-out infinite; }
        .animate-gradient-x { animation: gradient-x 3s ease infinite; }
        .animate-fade-in-up { animation: fade-in-up 0.6s ease-out; }
        .animate-pulse-slow { animation: pulse 3s ease-in-out infinite; }
        .animate-bounce-slow { animation: bounce 3s ease-in-out infinite; }
        .animate-bounce-gentle { animation: bounce-gentle 2s ease-in-out infinite; }
        .animate-ping-slow { animation: ping-slow 3s ease-in-out infinite; }
        .typewriter {
          overflow: hidden;
          border-right: 2px solid;
          white-space: nowrap;
          animation: typewriter 2s steps(20) 1s both, blink 0.8s infinite;
        }
      `}</style>
    </div>
  );
}