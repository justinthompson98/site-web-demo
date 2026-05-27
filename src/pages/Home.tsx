import { Link } from "react-router-dom";
import { ArrowRight, UserCheck, Home as HomeIcon, HeartHandshake, MessageSquare } from "lucide-react";
import { motion } from "motion/react";
import shipyardWorkersHero from "../assets/images/shipyard_workers_style_1779901072749.png";

export function Home() {
  return (
    <div className="flex flex-col bg-white">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-slate-50 pt-16 md:pt-24 pb-32">
        <div className="absolute inset-x-0 bottom-0 h-1/2 bg-white" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="max-w-2xl"
            >
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 tracking-tight leading-tight mb-6">
                Intégration et placement<br /> 
                <span className="text-brand-blue">de travailleurs efficaces</span>
              </h1>
              <div className="text-slate-600 mb-8 leading-relaxed max-w-xl space-y-4 text-base md:text-lg">
                <p>
                  Gestion ALS simplifie l'accueil de vos collaborateurs internationaux et locaux.
                </p>
                <p>
                  Nos solutions d'hébergement et nos services d'intégration humaine sont exclusivement dédiés aux travailleurs du chantier maritime Davie à Lévis.
                </p>
                <p className="font-medium text-brand-blue">
                  Une prise en charge complète pour une intégration réussie.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/contact" className="inline-flex justify-center items-center px-8 py-3.5 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-brand-blue hover:bg-brand-blue-hover transition-colors">
                  Nous contacter
                </Link>
                <Link to="/services" className="inline-flex justify-center items-center px-8 py-3.5 border border-slate-300 text-base font-medium rounded-md text-slate-700 bg-white hover:bg-slate-50 transition-colors">
                  Nos services
                </Link>
              </div>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative rounded-2xl overflow-hidden shadow-2xl aspect-video lg:aspect-[4/3]"
            >
               <img 
                 src={shipyardWorkersHero} 
                 alt="Plusieurs travailleurs de dos sur le chantier maritime" 
                 className="w-full h-full object-cover"
                 referrerPolicy="no-referrer"
               />
               <div className="absolute inset-0 bg-brand-blue/10 mix-blend-multiply" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* About Us */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-slate-900 mb-6">Qui sommes-nous ?</h2>
          <div className="w-16 h-1 bg-brand-green mx-auto mb-8 rounded-full" />
          <p className="text-xl text-slate-600 leading-relaxed">
            Gestion ALS offre un service d'accueil et d'accompagnement dédié aux travailleurs venant à Lévis. 
            Nous aidons les travailleurs à s'installer rapidement, comprendre leur nouvel environnement et 
            accéder à un logement adapté pendant leur séjour.
          </p>
        </div>
      </section>

      {/* Services Cards */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Nos services</h2>
            <p className="text-lg text-slate-600">Un accompagnement complet pour une transition en douceur.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: UserCheck, title: "Accueil personnalisé", items: ["Prise en charge à l'arrivée", "Accompagnement initial", "Soutien d'intégration"] },
              { icon: HomeIcon, title: "Coordination logement", items: ["Chambres disponibles", "Installation simplifiée", "Environnement structuré"] },
              { icon: HeartHandshake, title: "Support & accompagnement", items: ["Aide au transport", "Informations locales", "Soutien général"] },
              { icon: MessageSquare, title: "Communication simplifiée", items: ["Contact direct", "Support WhatsApp", "Suivi durant le séjour"] }
            ].map((service, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="bg-white rounded-xl p-8 shadow-sm border border-slate-100 hover:shadow-md transition-shadow"
              >
                <div className="w-12 h-12 bg-brand-blue-light rounded-lg flex items-center justify-center mb-6">
                  <service.icon className="w-6 h-6 text-brand-blue" />
                </div>
                <h3 className="text-xl font-semibold text-slate-900 mb-4">{service.title}</h3>
                <ul className="space-y-3">
                  {service.items.map((item, i) => (
                    <li key={i} className="flex items-start text-slate-600 text-sm">
                      <div className="w-1.5 h-1.5 rounded-full bg-brand-green mt-1.5 mr-2.5 shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 bg-brand-blue text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <svg className="h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none">
             <pattern id="grid" width="10" height="10" patternUnits="userSpaceOnUse">
               <path d="M 10 0 L 0 0 0 10" fill="none" stroke="currentColor" strokeWidth="0.5"/>
             </pattern>
             <rect width="100" height="100" fill="url(#grid)" />
          </svg>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">Pourquoi choisir<br/>Gestion ALS</h2>
              <p className="text-brand-blue-light text-lg mb-8 leading-relaxed">
                Plus qu'un simple logement, nous offrons une structure de soutien complète pour garantir la réussite de chaque séjour professionnel.
              </p>
              <Link to="/contact" className="inline-flex items-center gap-2 text-white font-semibold hover:text-brand-green transition-colors">
                Contactez-nous <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6">
               {[
                 "Approche humaine",
                 "Service organisé",
                 "Accompagnement dès l'arrivée",
                 "Soutien local",
                 "Expérience simplifiée",
                 "Communication rapide"
               ].map((point, i) => (
                 <div key={i} className="flex items-center gap-3 bg-white/10 p-4 rounded-lg border border-white/10">
                    <div className="w-2 h-2 bg-brand-green rounded-full" />
                    <span className="font-medium">{point}</span>
                 </div>
               ))}
            </div>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Comment ça fonctionne</h2>
            <p className="text-lg text-slate-600">Un processus simple en 4 étapes</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative">
            <div className="hidden md:block absolute top-12 left-1/8 right-1/8 h-0.5 bg-slate-100 -z-10" />
            
            {[
              { step: "1", title: "Arrivée à Lévis", desc: "Le travailleur arrive en ville avec ses bagages." },
              { step: "2", title: "Accueil partagé", desc: "Accueil et déplacement en personne jusqu'au logement pour l'installation." },
              { step: "3", title: "Orientation", desc: "Présentation des lieux, informations importantes et remise d'une trousse de base." },
              { step: "4", title: "Suivi continu", desc: "Intégration et accompagnement durant le séjour." }
            ].map((s, i) => (
              <div key={i} className="relative text-center">
                <div className="w-20 h-20 mx-auto bg-brand-blue-light rounded-full flex items-center justify-center text-3xl font-bold text-brand-blue mb-6 ring-8 ring-white shadow-sm border border-brand-blue-light">
                  {s.step}
                </div>
                <h3 className="text-xl font-semibold text-slate-900 mb-3">{s.title}</h3>
                <p className="text-slate-600 text-sm">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}
