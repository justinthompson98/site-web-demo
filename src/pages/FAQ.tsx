import { ChevronDown } from "lucide-react";
import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { cn } from "../lib/utils";

const faqs = [
  {
    question: "Que dois-je apporter ?",
    answer: "Vous devez apporter vos effets personnels, vos vêtements de travail ainsi que vos produits d'hygiène personnelle. La literie et les serviettes de base peuvent être fournies ou l'information détaillée vous sera communiquée avant votre arrivée."
  },
  {
    question: "Le logement est-il meublé ?",
    answer: "Oui, les chambres sont entièrement meublées (lit, matelas, rangement) et les espaces communs (cuisine, salles de bain, salons) sont complètement équipés pour votre confort."
  },
  {
    question: "Y a-t-il internet ?",
    answer: "Oui, une connexion internet Wi-Fi haute vitesse est incluse et accessible dans l'ensemble du bâtiment."
  },
  {
    question: "Comment fonctionne le transport ?",
    answer: "Des arrêts d'autobus sont situés à courte distance de marche de l'hébergement. Nous fournissons à votre arrivée un guide d'utilisation du transport en commun local."
  },
  {
    question: "Puis-je recevoir des visiteurs ?",
    answer: "Pour maintenir la quiétude et la sécurité de tous les travailleurs, les politiques concernant les visiteurs sont strictes et doivent être approuvées par la gestion au préalable."
  },
  {
    question: "Qui contacter en cas de problème ?",
    answer: "L'équipe de Gestion ALS est disponible. Vous aurez un contact direct et un groupe WhatsApp d'assistance pour nous joindre rapidement en cas de besoin."
  },
  {
    question: "Le logement est-il proche du chantier Davie ?",
    answer: "Oui, l'emplacement est stratégiquement situé à Lévis pour permettre un accès facile et rapide au chantier de la Davie ainsi qu'aux principaux secteurs industriels de la ville."
  }
];

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="flex flex-col bg-slate-50 min-h-screen pt-12 md:pt-20 pb-24">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-slate-900 mb-6">Foire aux questions</h1>
          <p className="text-lg text-slate-600">
            Trouvez rapidement les réponses aux questions les plus fréquemment posées par les travailleurs.
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div 
              key={index} 
              className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm"
            >
              <button
                className="w-full px-6 py-5 text-left flex justify-between items-center focus:outline-none"
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
              >
                <span className="font-medium text-slate-900 text-lg">{faq.question}</span>
                <ChevronDown 
                  className={cn(
                    "w-5 h-5 text-slate-400 transition-transform duration-300",
                    openIndex === index ? "transform rotate-180" : ""
                  )} 
                />
              </button>
              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="px-6 pb-5 pt-0 text-slate-600 leading-relaxed border-t border-slate-100 mt-2 pt-4">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
