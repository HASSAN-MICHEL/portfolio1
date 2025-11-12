


// import { Mail , Linkedin , Github , MessageSquare , Phone , MapPin } from 'lucide-react';
// import {useState , useEffect} from 'react';

// declare global {
//   interface window{ 
//     emailjs : any ;

//   }
// }

// export default function Contact() {

//   const [formData , setFormData] = useState({
//     nom:"",
//     email:"",
//     message:"",
//   });

//   const [submited , setSubmitted] = useState(false);
//   const [contactMethod , setContactMethod] = useState< "email" | "whatsapp">("email");
  
//   useEffect (() => {
//     const script = document.createElement("script");

//     script.src = "https://cdn.jsdelivr.net/npm/@emailjs/browser@3/dist/email.min.js";

//     script.async = true;

//     script.onload = () => {

//       if (window.emailjs) {
//         window.emailjs.init("O706ohAm1Qgn6WoXb")
//       }
//     };

//     document.head.appendChild(script);

//     return () =>  {

//       const existingScript = document.querySelector('script [src*="emailjs] ');
//       if (existingScript) {
//         document.head.removeChild(existingScript);
//       }
//     };
//   } , []);

//   const handleChange = (
//     e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement> 
//   ) => {
//     const  {name , value} = e.target;

//     setFormData((prev) => ({ ...prev , [name]:value}));

//   };

//   const Appele = ()  => {
//     window.open('tel:+2376929582135' , 'self');
//   };

//   const envoieMail = () => {
//     window.open('nadiraamin26@gmail.com' , 'self');
//   };

//    const handleAddressClick = () => {
//     // Ouvrir Google Maps avec l'adresse
//     const address = "Douala, Cameroun";
//     const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;
//     window.open(mapsUrl, '_blank');
//   };

//   const handleEmailSubmit = (e: React.FormEvent) => {
//     e.preventDefault();

//     if(!window.emailjs){
//       alert("En attente de chargement du service GMAIL");
//       return;
//     }

//     window.emailjs.send("service_2l6pu75" , "template_4fhsg0i" , {

//       nom:formData.nom,
//       email:formData.email,
//       message:formData.message
//     })

//     .then(function(response: any) {
//       alert("Votre message a été envoyé avec succès !");
//       console.log("SUCCESS!" , response.status , response.text);
//       setFormData({ nom:"" , email:"" , message:""});
//       setSubmitted ((true));
//       setTimeout(() =>  setSubmitted(false) , 3000);
//     } ,
//   function (error: any) {
//     alert("une erreur ces produits lors de la transmission de votre mail , veuillez réessayer.");
//     console.log("FAILED..." , error);
//   });
//   };

//   const handleWhatsAppSubmit = (e: React.FormEvent) => {

//     e.preventDefault();

//     const whatsappMessage = `
//     Bonjour , Voulez vous vraiment envoyé ce message:

//     Nom: ${formData.nom}
//     email:${formData.email} 
//     message: ${formData.message}
//     `.trim();

//     const whatsappNumber = "+237692958135";

//     const whatsappLink = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;

//     // ici on ouvre la fenetre vers whatsapp

//     window.open(whatsappLink , "_blanck");

//     setSubmitted(true);
//     setTimeout(()  =>  {
//       setFormData( { nom:"" , email:"" , message:""});
//       setSubmitted(false);
//     } , 3000);
//   };

//   const handleSubmit = (e: React.FormEvent) => {

//     if(contactMethod ==="email"){
//       handleEmailSubmit(e);
//     } else{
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
//       href: "https://www.linkeding.com/in/hassan-hassan-2bb79a351",
//       color: "hover:text-blue-600",
//     },
//     {
//       icon: Mail,
//       label: "Email",
//       href: "mailto:nadiraamin26@gmail.com",
//       color: "hover:text-red-500",
//     },
//   ];

// return(

//   <div className='min-h-screen bg-background'>

//       {/* section hero */}
//       <section className='container max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16'>

//         <div className='max-w-3xl mx-auto text-center annimate-slide-up'>
//           <h1 className=' text-4xl md:text-5xl font-black mb-6 gradient-text'> Restons en contact</h1>
//           <p></p>
//         </div>
//       </section>

//       {/* contenue pour le contact*/ }

//       <section className='py-20 md:py-28 bg-card border-y border-border'>
//         <div className='container max-w-4xl mx-auto px-4 sm:px-6 lg:px-8'>
//         <div className='grid grid-cols-1 lg:grid-cols-2 gap-12'>

//           <div className='animate-slide-up'>

//             <h2 className='text-2xl font-bold mb-8'> Me contacter</h2>

//             <div className='flex gap-4 mb-6'>

//               <button type="button"
//               onClick={() =>  setContactMethod("email")} className={`flex-1 py-3 rounder-lg font-bold smooth-transition ${ contactMethod === "email" 
//                       ? "bg-gradient-to-r from-primary via-secondary to-accent text-white shadow-lg shadow-primary/50" 
//                       : "bg-background border border-border text-foreground/70 hover:border-primary" } `} >   📧 Par Email </button>

//                       <button type='button' onClick={() => setContactMethod("whatsapp") } className={`flex-1 py-3 rounded-lg font-bold smooth-transition ${
//                     contactMethod === "whatsapp" 
//                       ? "bg-green-600 text-white shadow-lg shadow-green-600/50" 
//                       : "bg-background border border-border text-foreground/70 hover:border-green-600"
//                   }`  }>  💬 Par WhatsApp  </button>
//             </div>

//             <form onSubmit={handleSubmit} className='space-y-6'> 
//               <div className='grid grid-cols-2 gap-4'>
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
                
//                 <div>
//                 <label htmlFor="email" className='block text-sm font-medium mb-2'>
//                    Email</label>

//                 <input type="email" id="email" name="email" value={formData.email} onChange={handleChange} placeholder='votre@email.com' required className='w-full px-4 py-2 rounded-lg bg-background border border-border focus:border-primary focus:outline-none smooth-transition' />
//                 </div>
                
//               </div>

//               <div>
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
//                   {submited 
//                     ? contactMethod === "email" 
//                       ? "Message envoyé ! ✅" 
//                       : "Redirection vers WhatsApp ! 📱"
//                     : contactMethod === "email"
//                     ? "Envoyer par Email"
//                     : "Envoyer via WhatsApp"
//                   }
//                 </button>
              

//             </form>
//           </div>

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
//                         className={`flex items-center gap-3 p-4 rounded-lg bg-background border border-border smooth-transition hover:border-primary  ${color}`}
//                       >
//                         <Icon className="w-5 h-5" />
//                         <span className="font-medium">{label}</span>
//                       </a>
//                     ))}
//                   </div>
//                 </div>

//                {/* Statistiques Rapides */}
//                 <div className="pt-8 border-t border-border">
//                   <h3 className="text-sm font-semibold text-foreground/60 mb-4 uppercase tracking-wider">
//                     À Propos de Moi
//                   </h3>
//                   <div className="space-y-3">

//                     <div>
//                       <p className='text-sm text-foreground/60'> Nom </p>
//                       <p className='font-semibold text-1xl'> HASSAN MIMCHE</p>
//                     </div>
//                     <div  className='flex items-center gap-3 p-3 rounded-lg bg-background  hover:border-primary smooth-transition '>
//                        <MapPin className="w-5 h-5 text-primary" />
//                       <p className="text-sm text-foreground/60">Localisation</p>
//                       <p className="font-semibold">Cameroun : Douala</p>
//                     </div>
//                     <div onClick={Appele}  className="flex items-center gap-3 p-3 rounded-lg  hover:bg-gradient smooth-transition cursor-pointer">
//                     <Phone className='w-5 h-5 text-primary'/> 
//                       <p className="text-sm text-foreground/60">Tel </p>
//                       <p className="font-semibold"> +237 692958135</p>
//                     </div>
//                      <div 
//                       className="flex items-center gap-3 p-3 rounded-lg  hover:border-primary smooth-transition cursor-pointer"
//                       onClick={envoieMail}
//                     >
//                       <Mail className="w-5 h-5 text-primary" />
//                       <div>
//                         <p className="text-sm text-foreground/60">Email</p>
//                         <p className="font-semibold">nadiraamin26@gmail.com</p>
//                       </div>
//                     </div>
//                     <div>
//                       <p className="text-sm text-foreground/60">Disponibilité</p>
//                       <p className="font-semibold">Ouvert pour tous type de service; Si besoin n'hésitez pas à me contacté</p>
//                     </div>
//                   </div>
//                 </div>
//                         <div className='pt-8 border-t border-border'>
//           <h3 className=' text-sm font-semibold text-foreground/60 mb-4 uppercase tracking-wider'> Intéressé par</h3>
//           <div className=' flex flex-wrap gap-2'>
//              <a href="#contact"> {[
//               "Developpement Full-stack",
//               "Conception d'API",
//               "Application Desktop",
//               "site/Application web",
//               "Analyse de données",
//               "consulting",
//             ].map((topic) => (
//               <span
//               key={topic} className=' px-3 py-1 rounded-full text-sm font-medium bg-primary/10 text-primary '
//               > {topic} </span>
//             ) )}
//             </a> 
//           </div>

//         </div>
//             </div>
//           </div>
//         </div>
        

//         </div>
//          </section>


//   </div>
// )


// };



import { Mail, Linkedin, Github, MessageSquare, Phone, MapPin, User, Clock, ArrowDown } from 'lucide-react';
import {useState , useEffect, useRef} from 'react';

declare global {
  interface Window { 
    emailjs: any;
  }
}

export default function Contact() {

  const [formData , setFormData] = useState({
    nom:"",
    email:"",
    message:"",
  });

  const [submitted , setSubmitted] = useState(false);
  const [contactMethod , setContactMethod] = useState<"email" | "whatsapp">("email");
  const formRef = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://cdn.jsdelivr.net/npm/@emailjs/browser@3/dist/email.min.js";
    script.async = true;

    script.onload = () => {
      if (window.emailjs) {
        window.emailjs.init("gu0f90e9b99O4SQLm")
      }
    };

    document.head.appendChild(script);

    return () => {
      const existingScript = document.querySelector('script[src*="emailjs"]');
      if (existingScript) {
        document.head.removeChild(existingScript);
      }
    };
  }, []);

  // Fonction pour scroller vers le formulaire
  const scrollToForm = () => {
    if (formRef.current) {
      formRef.current.scrollIntoView({ 
        behavior: 'smooth',
        block: 'start'
      });
    }
  };

  // Fonction pour scroller vers le formulaire avec un sujet pré-rempli
  const scrollToFormWithSubject = (subject: string) => {
    if (formRef.current) {
      formRef.current.scrollIntoView({ 
        behavior: 'smooth',
        block: 'start'
      });
      
      // Pré-remplir le message avec le sujet
      setTimeout(() => {
        setFormData(prev => ({
          ...prev,
          message: `Bonjour,\n\nJe suis intéressé(e) par vos services en : ${subject}\n\nPouvez-vous me recontacter pour en discuter ?`
        }));
      }, 500);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement> 
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleEmailSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if(!window.emailjs){
      alert("En attente de chargement du service GMAIL");
      return;
    }

    window.emailjs.send("service_mz4gzu5", "template_05f1qck", {
      nom: formData.nom,
      email: formData.email,
      message: formData.message
    })
    .then(function(response: any) {
      alert("Votre message a été envoyé avec succès !");
      console.log("SUCCESS!", response.status, response.text);
      setFormData({ nom: "", email: "", message: "" });
      setSubmitted(true);
      setTimeout(() => setSubmitted(false), 3000);
    }, function(error: any) {
      alert("Une erreur s'est produite lors de la transmission de votre mail, veuillez réessayer.");
      console.log("FAILED...", error);
    });
  };

  const handleWhatsAppSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const whatsappMessage = `
    Bonjour, Voulez vous vraiment envoyer ce message:

    Nom: ${formData.nom}
    Email: ${formData.email} 
    Message: ${formData.message}
    `.trim();

    const whatsappNumber = "+237692958135";
    const whatsappLink = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;

    window.open(whatsappLink, "_blank");
    setSubmitted(true);
    setTimeout(() => {
      setFormData({ nom: "", email: "", message: "" });
      setSubmitted(false);
    }, 3000);
  };

  const handleSubmit = (e: React.FormEvent) => {
    if(contactMethod === "email"){
      handleEmailSubmit(e);
    } else {
      handleWhatsAppSubmit(e);
    }
  };

  // Fonctions pour les clics sur téléphone et email
  const handlePhoneClick = () => {
    window.open('tel:+237692958135', '_self');
  };

  const handleEmailClick = () => {
    window.open('mailto:nadiraamin26@gmail.com', '_self');
  };

  const handleAddressClick = () => {
    const address = "Douala, Cameroun";
    const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;
    window.open(mapsUrl, '_blank');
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
      href: "https://www.linkedin.com/in/hassan-hassan-2bb79a351",
      color: "hover:text-blue-600",
    },
    {
      icon: Mail,
      label: "Email",
      href: "mailto:nadiraamin26@gmail.com",
      color: "hover:text-red-500",
    },
    {
      icon: MessageSquare,
      label: "WhatsApp",
      href: "https://wa.me/237692958135",
      color: "hover:text-green-600",
    },
  ];

  const interests = [
    "Développement Full-stack",
    "Conception d'API",
    "Application Desktop",
    "Site/Application web",
    "Analyse de données",
    "Consulting",
  ];

  return (
    <div className='min-h-screen bg-background'>
      {/* Section Hero avec bouton de scroll */}
      <section className='container max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16'>
        <div className='max-w-3xl mx-auto text-center animate-slide-up'>
          <h1 className='text-4xl md:text-5xl font-black mb-6 gradient-text'>Restons en contact</h1>
          <p className="text-lg text-foreground/70 mb-8">
            Discutons de votre prochain projet ou collaboration
          </p>
          <button
            onClick={scrollToForm}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-primary/10 text-primary font-semibold smooth-transition hover:bg-primary hover:text-primary-foreground hover:scale-105"
          >
            Me contacter directement
            <ArrowDown className="w-4 h-4" />
          </button>
        </div>
      </section>

      {/* Contenu pour le contact */}
      <section className='py-20 md:py-28 bg-card border-y border-border'>
        <div className='container max-w-4xl mx-auto px-4 sm:px-6 lg:px-8'>
          <div className='grid grid-cols-1 lg:grid-cols-2 gap-12'>
            
            {/* Formulaire de contact avec ref pour le scroll */}
            <div ref={formRef} className='animate-slide-up'>
              <h2 className='text-2xl font-bold mb-8'>Me contacter</h2>

              <div className='flex gap-4 mb-6'>
                <button 
                  type="button"
                  onClick={() => setContactMethod("email")} 
                  className={`flex-1 py-3 rounded-lg font-bold smooth-transition flex items-center justify-center gap-2 ${
                    contactMethod === "email" 
                      ? "bg-gradient-to-r from-primary via-secondary to-accent text-white shadow-lg shadow-primary/50" 
                      : "bg-background border border-border text-foreground/70 hover:border-primary"
                  }`}
                >
                  <Mail className="w-4 h-4" />
                  Par Email
                </button>

                <button 
                  type='button' 
                  onClick={() => setContactMethod("whatsapp")} 
                  className={`flex-1 py-3 rounded-lg font-bold smooth-transition flex items-center justify-center gap-2 ${
                    contactMethod === "whatsapp" 
                      ? "bg-green-600 text-white shadow-lg shadow-green-600/50" 
                      : "bg-background border border-border text-foreground/70 hover:border-green-600"
                  }`}
                >
                  <MessageSquare className="w-4 h-4" />
                  Par WhatsApp
                </button>
              </div>

              <form onSubmit={handleSubmit} className='space-y-6'>
                <div className='grid grid-cols-2 gap-4'>
                  <div>
                    <label htmlFor="nom" className="block text-sm font-medium mb-2">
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
                
                  <div>
                    <label htmlFor="email" className='block text-sm font-medium mb-2'>
                      Email
                    </label>
                    <input 
                      type="email" 
                      id="email" 
                      name="email" 
                      value={formData.email} 
                      onChange={handleChange} 
                      placeholder='votre@email.com' 
                      required 
                      className='w-full px-4 py-2 rounded-lg bg-background border border-border focus:border-primary focus:outline-none smooth-transition' 
                    />
                  </div>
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
                  className={`w-full py-3 rounded-lg text-white font-bold smooth-transition hover:shadow-lg active:scale-95 flex items-center justify-center gap-2 ${
                    contactMethod === "email" 
                      ? "bg-gradient-to-r from-primary via-secondary to-accent hover:shadow-primary/50" 
                      : "bg-green-600 hover:shadow-green-600/50"
                  }`}
                >
                  {submitted 
                    ? contactMethod === "email" 
                      ? "✅ Message envoyé !" 
                      : "📱 Redirection vers WhatsApp !"
                    : contactMethod === "email"
                    ? "📧 Envoyer par Email"
                    : "💬 Envoyer via WhatsApp"
                  }
                </button>
              </form>
            </div>

            {/* Informations de contact */}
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
                        className={`flex items-center gap-3 p-4 rounded-lg border border-border  smooth-transition hover:border-primary ${color}`}
                      >
                        <Icon className="w-5 h-5" />
                        <span className="font-medium">{label}</span>
                      </a>
                    ))}
                  </div>
                </div>

                {/* Informations personnelles */}
                <div className="pt-8 border-t border-border">
                  <h3 className="text-sm font-semibold text-foreground/60 mb-4 uppercase tracking-wider">
                    À Propos de Moi
                  </h3>
                  <div className="space-y-1">
                    <div className="flex items-center gap-2 p-3 rounded-lg ">
                      <User className="w-5 h-5 text-primary" />
                      <div>
                        <p className='text-sm text-foreground/60'>Nom</p>
                        <p className='font-semibold text-lg'>HASSAN MIMCHE</p>
                      </div>
                    </div>

                    <div 
                      className="flex items-center gap-3 p-3 rounded-lg hover:border-primary smooth-transition cursor-pointer"
                      onClick={handleAddressClick}
                    >
                      <MapPin className="w-5 h-5 text-primary" />
                      <div>
                        <p className="text-sm text-foreground/60">Localisation</p>
                        <p className="font-semibold">Douala, Cameroun</p>
                      </div>
                    </div>

                    <div 
                      className="flex items-center gap-3 p-3 rounded-lg   hover:border-primary smooth-transition cursor-pointer"
                      onClick={handlePhoneClick}
                    >
                      <Phone className="w-5 h-5 text-primary" />
                      <div>
                        <p className="text-sm text-foreground/60">Téléphone</p>
                        <p className="font-semibold hover:border-primary hover:text-primary smooth-transition cursor-pointer ">+237 692 95 81 35</p>
                      </div>
                    </div>

                    <div 
                      className="flex items-center gap-3 p-3 rounded-lg  hover:border-primary smooth-transition cursor-pointer "
                      onClick={handleEmailClick}
                    >
                      <Mail className="w-5 h-5 text-primary" />
                      <div>
                        <p className="text-sm text-foreground/60 ">Email</p>
                        <p className="font-semibold hover:text-primary ">nadiraamin26@gmail.com</p>
                      </div>
                    </div>
                      
                  </div>
                </div>

                {/* Intéressé par - Maintenant cliquable ! */}
                <div className='pt-8 border-t border-border'>
                  <h3 className='text-sm font-semibold text-foreground/60 mb-4 uppercase tracking-wider'>
                    Intéressé par
                  </h3>
                  <div className='flex flex-wrap gap-2'>
                    {interests.map((topic) => (
                      <button
                        key={topic}
                        onClick={() => scrollToFormWithSubject(topic)}
                        className='px-3 py-1 rounded-full text-sm font-medium bg-primary/10 text-primary smooth-transition hover:bg-primary hover:text-primary-foreground hover:scale-105 cursor-pointer'
                      >
                        {topic}
                      </button>
                    ))}
                  </div>
                  <p className="text-xs text-foreground/50 mt-3">
                    👆 Cliquez sur un service pour me contacter directement
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}