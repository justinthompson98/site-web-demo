import { Heart, Eye, ShieldCheck, Target, Award } from "lucide-react";
import { motion } from "motion/react";

export function About() {
  const values = [
    {
      icon: Heart,
      title: "L'humain",
      description: "Placer l'humain au cœur de chaque étape pour offrir un accueil chaleureux, respectueux et personnalisé."
    },
    {
      icon: Eye,
      title: "La transparence",
      description: "Bâtir des relations sincères et claires avec les entreprises de placement et les collaborateurs accueillis."
    },
    {
      icon: ShieldCheck,
      title: "La fiabilité",
      description: "Garantir des logements rigoureusement gérés, des transferts ponctuels et un soutien logistique sans faille."
    }
  ];

  return (
    <div className="flex flex-col bg-slate-50 min-h-screen pt-12 md:pt-20 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        {/* Page Title / Hero */}
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className="text-brand-green font-semibold tracking-wider uppercase text-xs">À propos</span>
            <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mt-2 mb-6">Notre Mission et Valeurs</h1>
          </motion.div>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
          >
            <div className="w-16 h-1 bg-brand-green mx-auto mb-6 rounded-full" />
          </motion.div>
        </div>

        {/* Content Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 max-w-6xl mx-auto items-start">
          
          {/* Left Column: Mission Statement */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="lg:col-span-7 bg-white rounded-2xl p-8 md:p-10 border border-slate-200/60 shadow-sm relative overflow-hidden"
          >
            <div className="absolute top-0 left-0 w-2 h-full bg-brand-blue" />
            
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 sm:p-2.5 bg-brand-blue-light rounded-lg text-brand-blue">
                <Target className="w-6 h-6" />
              </div>
              <h2 className="text-2xl font-bold text-slate-900">Notre Mission</h2>
            </div>
            
            <div className="space-y-6 text-slate-600 leading-relaxed text-base md:text-lg">
              <p>
                Chez <strong className="text-slate-900 font-semibold">Gestion ALS</strong>, nous croyons que l'intégration d'un travailleur est le point de départ d'une réussite durable. Notre mission est de transformer le déplacement en une expérience humaine et professionnelle.
              </p>
              <p>
                Nous collaborons étroitement avec des entreprises de placement pour offrir un accueil personnalisé, une solution de logements soigneusement sélectionnées et des transferts fiables, garantissant ainsi un passage fluide entre les destinations locales ou internationales et le quotidien local.
              </p>
            </div>
          </motion.div>

          {/* Right Column: Values */}
          <div className="lg:col-span-5 space-y-6">
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="px-2"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 sm:p-2.5 bg-brand-green-light rounded-lg text-brand-green">
                  <Award className="w-6 h-6" />
                </div>
                <h2 className="text-2xl font-bold text-slate-900">Nos Valeurs</h2>
              </div>
              <p className="text-slate-600 mb-6 text-sm md:text-base leading-relaxed">
                Nos valeurs fondamentales guident chacune de nos actions. Nous ne sommes pas seulement des intermédiaires logistiques, mais des partenaires de confiance pour les entreprises de placement et les travailleurs eux-mêmes.
              </p>
            </motion.div>

            <div className="space-y-4">
              {values.map((v, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 + i * 0.1, duration: 0.5 }}
                  className="bg-white rounded-xl p-5 border border-slate-200/60 shadow-sm hover:shadow-md transition-shadow flex gap-4"
                >
                  <div className="w-10 h-10 rounded-lg bg-slate-50 flex items-center justify-center shrink-0 border border-slate-100 text-brand-blue">
                    <v.icon className="w-5 h-5 text-brand-blue" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-slate-900 text-lg mb-1">{v.title}</h3>
                    <p className="text-slate-600 text-sm leading-relaxed">{v.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
