// // import { Mail , Linkedin , Github , MessageSquare} from 'lucide-react';

// // import { useState } from 'react';

// // export default function stop () {

// //     const[ formData , setFormData] = useState({
      
// //         nom:"",
// //         Annee_naissance: 0,
// //         taille:0,
// //         poids:0,


// //     });

// //     const [submited , setSubmitted] =useState({

// //         const handleChange = (
// //             e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
// //         ) => {
// //             const {name , value} = e.target;

// //             setFormData((prev) => ({ ...prev , [name] : value}))
// //         };

// //         const handleSubmit = ( e: React.FormEvent)

// //     })
// // }





// import { Mail, Linkedin, Github, MessageSquare } from "lucide-react";
// import { useState, useEffect } from "react";

// declare global {
//   interface Window {
//     emailjs: any;
//   }
// }

// export default function Contact() {
//   const [formData, setFormData] = useState({
//     nom: "",
//     prenom: "",
//     email: "",
//     message: "",
//   });
//   const [submitted, setSubmitted] = useState(false);
//   const [contactMethod, setContactMethod] = useState<"email" | "whatsapp">("email");

//   useEffect(() => {
//     // Charger le script EmailJS
//     const script = document.createElement("script");
//     script.src = "https://cdn.jsdelivr.net/npm/@emailjs/browser@3/dist/email.min.js";
//     script.async = true;
    
//     script.onload = () => {
//       // Initialiser EmailJS après le chargement du script
//       if (window.emailjs) {
//         window.emailjs.init("O706ohAm1Qgn6WoXb");
//       }
//     };

//     document.head.appendChild(script);

//     return () => {
//       // Nettoyer le script si nécessaire
//       const existingScript = document.querySelector('script[src*="emailjs"]');
//       if (existingScript) {
//         document.head.removeChild(existingScript);
//       }
//     };
//   }, []);

//   const handleChange = (
//     e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
//   ) => {
//     const { name, value } = e.target;
//     setFormData((prev) => ({ ...prev, [name]: value }));
//   };

//   const handleEmailSubmit = (e: React.FormEvent) => {
//     e.preventDefault();
    
//     if (!window.emailjs) {
//       alert("Le service d'envoi d'emails n'est pas encore chargé. Veuillez réessayer dans quelques instants.");
//       return;
//     }

//     // Envoyer l'email via EmailJS
//     window.emailjs.send("service_2l6pu75", "template_4fhsg0i", {
//       nom: formData.nom,
//       prenom: formData.prenom,
//       email: formData.email,
//       message: formData.message
//     })
//     .then(function(response: any) {
//       alert("Votre message a été envoyé avec succès !");
//       console.log("SUCCESS!", response.status, response.text);
//       setFormData({ nom: "", prenom: "", email: "", message: "" });
//       setSubmitted(true);
//       setTimeout(() => setSubmitted(false), 3000);
//     }, function(error: any) {
//       alert("Une erreur s'est produite. Veuillez réessayer.");
//       console.log("FAILED...", error);
//     });
//   };

//   const handleWhatsAppSubmit = (e: React.FormEvent) => {
//     e.preventDefault();
    
//     // Créer le message à envoyer via WhatsApp
//     const whatsappMessage = `
// Bonjour, voici les informations soumises depuis le formulaire :
// - Nom : ${formData.nom}
// - Prénom : ${formData.prenom}
// - Email : ${formData.email}
// - Message : ${formData.message}
//     `.trim();

//     // Numéro WhatsApp du propriétaire
//     const whatsappNumber = "+237678883122";

//     // Encoder le message et créer le lien WhatsApp
//     const whatsappLink = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;

//     // Rediriger l'utilisateur vers WhatsApp
//     window.open(whatsappLink, "_blank");
    
//     setSubmitted(true);
//     setTimeout(() => {
//       setFormData({ nom: "", prenom: "", email: "", message: "" });
//       setSubmitted(false);
//     }, 3000);
//   };

//   const handleSubmit = (e: React.FormEvent) => {
//     if (contactMethod === "email") {
//       handleEmailSubmit(e);
//     } else {
//       handleWhatsAppSubmit(e);
//     }
//   };

//   const socialLinks = [
//     {
//       icon: Github,
//       label: "GitHub",
//       href: "https://github.com",
//       color: "hover:text-foreground",
//     },
//     {
//       icon: Linkedin,
//       label: "LinkedIn",
//       href: "https://www.linkeding.com/hassan-hassan-2bb79a351?trk",
//       color: "hover:text-blue-600",
//     },
//     {
//       icon: Mail,
//       label: "Email",
//       href: "mailto:nadiraamin26@gmail.com",
//       color: "hover:text-red-500",
//     },
//   ];

//   return (
//     <div className="min-h-screen bg-background">
//       {/* Section Hero */}
//       <section className="container max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16">
//         <div className="max-w-3xl mx-auto text-center animate-slide-up">
//           <h1 className="text-4xl md:text-5xl font-black mb-6 gradient-text">
//             Restons en Contact
//           </h1>
//           <p className="text-xl text-foreground/70 leading-relaxed">
//             Vous avez un projet en tête ? Envie de collaborer ? Ou simplement dire bonjour ? 
//             Choisissez votre méthode de contact préférée !
//           </p>
//         </div>
//       </section>

//       {/* Contenu Contact */}
//       <section className="py-20 md:py-28 bg-card border-y border-border">
//         <div className="container max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
//           <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
//             {/* Formulaire de Contact */}
//             <div className="animate-slide-up">
//               <h2 className="text-2xl font-bold mb-8">Envoyez-moi un message</h2>

//               {/* Sélecteur de méthode de contact */}
//               <div className="flex gap-4 mb-6">
//                 <button
//                   type="button"
//                   onClick={() => setContactMethod("email")}
//                   className={`flex-1 py-3 rounded-lg font-bold smooth-transition ${
//                     contactMethod === "email" 
//                       ? "bg-gradient-to-r from-primary via-secondary to-accent text-white shadow-lg shadow-primary/50" 
//                       : "bg-background border border-border text-foreground/70 hover:border-primary"
//                   }`}
//                 >
//                   📧 Par Email
//                 </button>
//                 <button
//                   type="button"
//                   onClick={() => setContactMethod("whatsapp")}
//                   className={`flex-1 py-3 rounded-lg font-bold smooth-transition ${
//                     contactMethod === "whatsapp" 
//                       ? "bg-green-600 text-white shadow-lg shadow-green-600/50" 
//                       : "bg-background border border-border text-foreground/70 hover:border-green-600"
//                   }`}
//                 >
//                   💬 Par WhatsApp
//                 </button>
//               </div>

//               <form onSubmit={handleSubmit} className="space-y-6">
//                 <div className="grid grid-cols-2 gap-4">
//                   <div>
//                     <label
//                       htmlFor="prenom"
//                       className="block text-sm font-medium mb-2"
//                     >
//                       Prénom
//                     </label>
//                     <input
//                       type="text"
//                       id="prenom"
//                       name="prenom"
//                       value={formData.prenom}
//                       onChange={handleChange}
//                       placeholder="Votre prénom"
//                       required
//                       className="w-full px-4 py-2 rounded-lg bg-background border border-border focus:border-primary focus:outline-none smooth-transition"
//                     />
//                   </div>

//                   <div>
//                     <label
//                       htmlFor="nom"
//                       className="block text-sm font-medium mb-2"
//                     >
//                       Nom
//                     </label>
//                     <input
//                       type="text"
//                       id="nom"
//                       name="nom"
//                       value={formData.nom}
//                       onChange={handleChange}
//                       placeholder="Votre nom"
//                       required
//                       className="w-full px-4 py-2 rounded-lg bg-background border border-border focus:border-primary focus:outline-none smooth-transition"
//                     />
//                   </div>
//                 </div>

//                 <div>
//                   <label
//                     htmlFor="email"
//                     className="block text-sm font-medium mb-2"
//                   >
//                     Email
//                   </label>
//                   <input
//                     type="email"
//                     id="email"
//                     name="email"
//                     value={formData.email}
//                     onChange={handleChange}
//                     placeholder="votre@email.com"
//                     required
//                     className="w-full px-4 py-2 rounded-lg bg-background border border-border focus:border-primary focus:outline-none smooth-transition"
//                   />
//                 </div>

//                 <div>
//                   <label
//                     htmlFor="message"
//                     className="block text-sm font-medium mb-2"
//                   >
//                     Message
//                   </label>
//                   <textarea
//                     id="message"
//                     name="message"
//                     value={formData.message}
//                     onChange={handleChange}
//                     placeholder="Parlez-moi de votre projet..."
//                     rows={5}
//                     required
//                     className="w-full px-4 py-2 rounded-lg bg-background border border-border focus:border-primary focus:outline-none smooth-transition resize-none"
//                   />
//                 </div>

//                 <button
//                   type="submit"
//                   className={`w-full py-3 rounded-lg text-white font-bold smooth-transition hover:shadow-lg active:scale-95 ${
//                     contactMethod === "email" 
//                       ? "bg-gradient-to-r from-primary via-secondary to-accent hover:shadow-primary/50" 
//                       : "bg-green-600 hover:shadow-green-600/50"
//                   }`}
//                 >
//                   {submitted 
//                     ? contactMethod === "email" 
//                       ? "Message envoyé ! ✅" 
//                       : "Redirection vers WhatsApp ! 📱"
//                     : contactMethod === "email"
//                     ? "Envoyer par Email"
//                     : "Envoyer via WhatsApp"
//                   }
//                 </button>
//               </form>
//             </div>

//             {/* Informations de Contact */}
//             <div className="animate-slide-up" style={{ animationDelay: "100ms" }}>
//               <h2 className="text-2xl font-bold mb-8">Autres moyens de me contacter</h2>

//               <div className="space-y-6">
//                 {/* Liens Sociaux */}
//                 <div>
//                   <h3 className="text-sm font-semibold text-foreground/60 mb-4 uppercase tracking-wider">
//                     Réseaux Sociaux
//                   </h3>
//                   <div className="grid grid-cols-2 gap-4">
//                     {socialLinks.map(({ icon: Icon, label, href, color }) => (
//                       <a
//                         key={label}
//                         href={href}
//                         target="_blank"
//                         rel="noopener noreferrer"
//                         className={`flex items-center gap-3 p-4 rounded-lg bg-background border border-border smooth-transition hover:border-primary ${color}`}
//                       >
//                         <Icon className="w-5 h-5" />
//                         <span className="font-medium">{label}</span>
//                       </a>
//                     ))}
//                   </div>
//                 </div>

//                 {/* Statistiques Rapides */}
//                 <div className="pt-8 border-t border-border">
//                   <h3 className="text-sm font-semibold text-foreground/60 mb-4 uppercase tracking-wider">
//                     À Propos de Moi
//                   </h3>
//                   <div className="space-y-4">
//                     <div>
//                       <p className="text-sm text-foreground/60">Localisation</p>
//                       <p className="font-semibold">Ouvert aux opportunités en télétravail</p>
//                     </div>
//                     <div>
//                       <p className="text-sm text-foreground/60">Délai de réponse</p>
//                       <p className="font-semibold">Généralement sous 24 heures</p>
//                     </div>
//                     <div>
//                       <p className="text-sm text-foreground/60">Disponibilité</p>
//                       <p className="font-semibold">Ouvert pour Freelance & CDI</p>
//                     </div>
//                   </div>
//                 </div>

//                 {/* Domaines d'Intérêt */}
//                 <div className="pt-8 border-t border-border">
//                   <h3 className="text-sm font-semibold text-foreground/60 mb-4 uppercase tracking-wider">
//                     Intéressé par
//                   </h3>
//                   <div className="flex flex-wrap gap-2">
//                     {[
//                       "Développement Full-Stack",
//                       "Conception d'API",
//                       "Applications Desktop",
//                       "Analyse de données",
//                       "Consulting",
//                     ].map((topic) => (
//                       <span
//                         key={topic}
//                         className="px-3 py-1 rounded-full text-sm font-medium bg-primary/10 text-primary"
//                       >
//                         {topic}
//                       </span>
//                     ))}
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* Section CTA */}
//       <section className="py-20 md:py-28">
//         <div className="container max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
//           <MessageSquare className="w-16 h-16 mx-auto text-primary/40 mb-6" />
//           <h2 className="text-3xl md:text-4xl font-black mb-4 gradient-text">
//             Au Plaisir d'Echanger Avec Vous !
//           </h2>
//           <p className="text-lg text-foreground/70 mb-4">
//             Que vous ayez une question, une proposition ou simplement envie de discuter, je suis tout ouïe.
//           </p>
//         </div>
//       </section>
//     </div>
//   );
// }





import { Mail, Linkedin, Github, MessageSquare } from "lucide-react";
import { useState, useEffect } from "react";

declare global {
  interface Window {
    emailjs: any;
  }
}

export default function Contact() {
  const [formData, setFormData] = useState({
    nom: "",
    prenom: "",
    email: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [contactMethod, setContactMethod] = useState<"email" | "whatsapp">("email");

  useEffect(() => {
    // Charger le script EmailJS
    const script = document.createElement("script");
    script.src = "https://cdn.jsdelivr.net/npm/@emailjs/browser@3/dist/email.min.js";
    script.async = true;
    
    script.onload = () => {
      // Initialiser EmailJS après le chargement du script
      if (window.emailjs) {
        window.emailjs.init("O706ohAm1Qgn6WoXb");
      }
    };

    document.head.appendChild(script);

    return () => {
      // Nettoyer le script si nécessaire
      const existingScript = document.querySelector('script[src*="emailjs"]');
      if (existingScript) {
        document.head.removeChild(existingScript);
      }
    };
  }, []);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleEmailSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!window.emailjs) {
      alert("Le service d'envoi d'emails n'est pas encore chargé. Veuillez réessayer dans quelques instants.");
      return;
    }

    // Envoyer l'email via EmailJS
    window.emailjs.send("service_2l6pu75", "template_4fhsg0i", {
      nom: formData.nom,
      prenom: formData.prenom,
      email: formData.email,
      message: formData.message
    })
    .then(function(response: any) {
      alert("Votre message a été envoyé avec succès !");
      console.log("SUCCESS!", response.status, response.text);
      setFormData({ nom: "", prenom: "", email: "", message: "" });
      setSubmitted(true);
      setTimeout(() => setSubmitted(false), 3000);
    }, function(error: any) {
      alert("Une erreur s'est produite. Veuillez réessayer.");
      console.log("FAILED...", error);
    });
  };

  const handleWhatsAppSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Créer le message à envoyer via WhatsApp
    const whatsappMessage = `
Bonjour, voici les informations soumises depuis le formulaire :
- Nom : ${formData.nom}
- Prénom : ${formData.prenom}
- Email : ${formData.email}
- Message : ${formData.message}
    `.trim();

    // Numéro WhatsApp du propriétaire
    const whatsappNumber = "+237678883122";

    // Encoder le message et créer le lien WhatsApp
    const whatsappLink = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;

    // Rediriger l'utilisateur vers WhatsApp
    window.open(whatsappLink, "_blank");
    
    setSubmitted(true);
    setTimeout(() => {
      setFormData({ nom: "", prenom: "", email: "", message: "" });
      setSubmitted(false);
    }, 3000);
  };

  const handleSubmit = (e: React.FormEvent) => {
    if (contactMethod === "email") {
      handleEmailSubmit(e);
    } else {
      handleWhatsAppSubmit(e);
    }
  };

  const socialLinks = [
    {
      icon: Github,
      label: "GitHub",
      href: "https://github.com",
      color: "hover:text-foreground",
    },
    {
      icon: Linkedin,
      label: "LinkedIn",
      href: "https://www.linkeding.com/hassan-hassan-2bb79a351?trk",
      color: "hover:text-blue-600",
    },
    {
      icon: Mail,
      label: "Email",
      href: "mailto:nadiraamin26@gmail.com",
      color: "hover:text-red-500",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Section Hero */}
      <section className="container max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16">
        <div className="max-w-3xl mx-auto text-center animate-slide-up">
          <h1 className="text-4xl md:text-5xl font-black mb-6 gradient-text">
            Restons en Contact
          </h1>
          <p className="text-xl text-foreground/70 leading-relaxed">
            Vous avez un projet en tête ? Envie de collaborer ? Ou simplement dire bonjour ? 
            Choisissez votre méthode de contact préférée !
          </p>
        </div>
      </section>

      {/* Contenu Contact */}
      <section className="py-20 md:py-28 bg-card border-y border-border">
        <div className="container max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Formulaire de Contact */}
            <div className="animate-slide-up">
              <h2 className="text-2xl font-bold mb-8">Envoyez-moi un message</h2>

              {/* Sélecteur de méthode de contact */}
              <div className="flex gap-4 mb-6">
                <button
                  type="button"
                  onClick={() => setContactMethod("email")}
                  className={`flex-1 py-3 rounded-lg font-bold smooth-transition ${
                    contactMethod === "email" 
                      ? "bg-gradient-to-r from-primary via-secondary to-accent text-white shadow-lg shadow-primary/50" 
                      : "bg-background border border-border text-foreground/70 hover:border-primary"
                  }`}
                >
                  📧 Par Email
                </button>
                <button
                  type="button"
                  onClick={() => setContactMethod("whatsapp")}
                  className={`flex-1 py-3 rounded-lg font-bold smooth-transition ${
                    contactMethod === "whatsapp" 
                      ? "bg-green-600 text-white shadow-lg shadow-green-600/50" 
                      : "bg-background border border-border text-foreground/70 hover:border-green-600"
                  }`}
                >
                  💬 Par WhatsApp
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="prenom"
                      className="block text-sm font-medium mb-2"
                    >
                      Prénom
                    </label>
                    <input
                      type="text"
                      id="prenom"
                      name="prenom"
                      value={formData.prenom}
                      onChange={handleChange}
                      placeholder="Votre prénom"
                      required
                      className="w-full px-4 py-2 rounded-lg bg-background border border-border focus:border-primary focus:outline-none smooth-transition"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="nom"
                      className="block text-sm font-medium mb-2"
                    >
                      Nom
                    </label>
                    <input
                      type="text"
                      id="nom"
                      name="nom"
                      value={formData.nom}
                      onChange={handleChange}
                      placeholder="Votre nom"
                      required
                      className="w-full px-4 py-2 rounded-lg bg-background border border-border focus:border-primary focus:outline-none smooth-transition"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-medium mb-2"
                  >
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="votre@email.com"
                    required
                    className="w-full px-4 py-2 rounded-lg bg-background border border-border focus:border-primary focus:outline-none smooth-transition"
                  />
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block text-sm font-medium mb-2"
                  >
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Parlez-moi de votre projet..."
                    rows={5}
                    required
                    className="w-full px-4 py-2 rounded-lg bg-background border border-border focus:border-primary focus:outline-none smooth-transition resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className={`w-full py-3 rounded-lg text-white font-bold smooth-transition hover:shadow-lg active:scale-95 ${
                    contactMethod === "email" 
                      ? "bg-gradient-to-r from-primary via-secondary to-accent hover:shadow-primary/50" 
                      : "bg-green-600 hover:shadow-green-600/50"
                  }`}
                >
                  {submitted 
                    ? contactMethod === "email" 
                      ? "Message envoyé ! ✅" 
                      : "Redirection vers WhatsApp ! 📱"
                    : contactMethod === "email"
                    ? "Envoyer par Email"
                    : "Envoyer via WhatsApp"
                  }
                </button>
              </form>
            </div>

            {/* Informations de Contact */}
            <div className="animate-slide-up" style={{ animationDelay: "100ms" }}>
              <h2 className="text-2xl font-bold mb-8">Autres moyens de me contacter</h2>

              <div className="space-y-6">
                {/* Liens Sociaux */}
                <div>
                  <h3 className="text-sm font-semibold text-foreground/60 mb-4 uppercase tracking-wider">
                    Réseaux Sociaux
                  </h3>
                  <div className="grid grid-cols-2 gap-4">
                    {socialLinks.map(({ icon: Icon, label, href, color }) => (
                      <a
                        key={label}
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`flex items-center gap-3 p-4 rounded-lg bg-background border border-border smooth-transition hover:border-primary ${color}`}
                      >
                        <Icon className="w-5 h-5" />
                        <span className="font-medium">{label}</span>
                      </a>
                    ))}
                  </div>
                </div>

                {/* Statistiques Rapides */}
                <div className="pt-8 border-t border-border">
                  <h3 className="text-sm font-semibold text-foreground/60 mb-4 uppercase tracking-wider">
                    À Propos de Moi
                  </h3>
                  <div className="space-y-4">
                    <div>
                      <p className="text-sm text-foreground/60">Localisation</p>
                      <p className="font-semibold">Ouvert aux opportunités en télétravail</p>
                    </div>
                    <div>
                      <p className="text-sm text-foreground/60">Délai de réponse</p>
                      <p className="font-semibold">Généralement sous 24 heures</p>
                    </div>
                    <div>
                      <p className="text-sm text-foreground/60">Disponibilité</p>
                      <p className="font-semibold">Ouvert pour Freelance & CDI</p>
                    </div>
                  </div>
                </div>

                {/* Domaines d'Intérêt */}
                <div className="pt-8 border-t border-border">
                  <h3 className="text-sm font-semibold text-foreground/60 mb-4 uppercase tracking-wider">
                    Intéressé par
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {[
                      "Développement Full-Stack",
                      "Conception d'API",
                      "Applications Desktop",
                      "Analyse de données",
                      "Consulting",
                    ].map((topic) => (
                      <span
                        key={topic}
                        className="px-3 py-1 rounded-full text-sm font-medium bg-primary/10 text-primary"
                      >
                        {topic}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section CTA */}
      <section className="py-20 md:py-28">
        <div className="container max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <MessageSquare className="w-16 h-16 mx-auto text-primary/40 mb-6" />
          <h2 className="text-3xl md:text-4xl font-black mb-4 gradient-text">
            Au Plaisir d'Echanger Avec Vous !
          </h2>
          <p className="text-lg text-foreground/70 mb-4">
            Que vous ayez une question, une proposition ou simplement envie de discuter, je suis tout ouïe.
          </p>
        </div>
      </section>
    </div>
  );
}