import { CheckCircle2 } from "lucide-react";
import { motion } from "motion/react";

export function Services() {
  const sections = [
    {
      title: "Accueil des travailleurs",
      items: [
        "Prise en charge personnalisée à l'arrivée",
        "Première installation tout en douceur",
        "Aide à l'orientation dans le quartier"
      ]
    },
    {
      title: "Hébergement et coordination",
      items: [
        "Mise à disposition de chambres meublées",
        "Accès à des espaces communs équipés",
        "Maintien d'un environnement organisé et propre"
      ]
    },
    {
      title: "Intégration",
      items: [
        "Informations sur le transport en commun local",
        "Aide pour les besoins quotidiens (épicerie, banque, etc.)",
        "Support pratique pour une vie autonome"
      ]
    },
    {
      title: "Communication et support",
      items: [
        "Disponibilité de l'équipe pour répondre aux questions",
        "Groupe de communication direct (WhatsApp)",
        "Assistance générale en cas de problèmes"
      ]
    }
  ];

  return (
    <div className="flex flex-col bg-slate-50 min-h-screen pt-12 md:pt-20 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">Nos Services</h1>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">
            Un accompagnement conçu pour faciliter l'arrivée et simplifier le quotidien des travailleurs à Lévis.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {sections.map((section, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1, duration: 0.5 }}
              className="bg-white rounded-2xl p-8 border border-slate-200 shadow-sm hover:shadow-md transition-shadow"
            >
              <h2 className="text-2xl font-semibold text-brand-blue mb-6">{section.title}</h2>
              <ul className="space-y-4">
                {section.items.map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <CheckCircle2 className="w-6 h-6 text-brand-green shrink-0" />
                    <span className="text-slate-700 leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
