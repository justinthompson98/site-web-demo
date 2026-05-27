import { MapPin, Bus, ShoppingCart, Cross, Check } from "lucide-react";
import { motion } from "motion/react";
import workerBedroomModern from "../assets/images/worker_bedroom_modern_1779901255602.png";
import residenceLargeKitchen from "../assets/images/residence_large_kitchen_1779901607642.png";

export function Accommodation() {
  return (
    <div className="flex flex-col bg-white min-h-screen pt-12 md:pt-20 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">L'Hébergement</h1>
          <p className="text-xl text-slate-600">
            Un environnement de vie simple, propre et partagé, pensé pour le repos et le confort des travailleurs.
          </p>
        </div>

        {/* Info Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20 items-center">
          <div>
            <h2 className="text-3xl font-bold text-slate-900 mb-6">Un milieu de vie structuré</h2>
            <p className="text-lg text-slate-600 mb-8 leading-relaxed">
              Nous offrons un cadre de vie où le respect, la propreté et la tranquillité sont prioritaires. 
              Les espaces sont aménagés pour faciliter le quotidien et favoriser une cohabitation harmonieuse.
            </p>
            <ul className="space-y-4">
              {["Chambres simples et propres, équipées de l'essentiel", "Cuisine commune spacieuse et fonctionnelle", "Espaces partagés conviviaux", "Environnement calme et sécuritaire"].map((item, i) => (
                <li key={i} className="flex items-center gap-3">
                  <div className="w-6 h-6 flex items-center justify-center bg-brand-blue-light rounded-full shrink-0">
                    <Check className="w-4 h-4 text-brand-blue" />
                  </div>
                  <span className="text-slate-700">{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="grid grid-cols-2 gap-4">
             <img src={workerBedroomModern} alt="Chambre type" className="rounded-xl aspect-square object-cover shadow-md" referrerPolicy="no-referrer" />
             <img src={residenceLargeKitchen} alt="Cuisine commune style aire ouverte" className="rounded-xl aspect-square object-cover mt-8 shadow-md" referrerPolicy="no-referrer" />
          </div>
        </div>

        {/* Location Info */}
        <div className="bg-slate-50 rounded-2xl p-8 md:p-12 border border-slate-100">
          <h3 className="text-2xl font-semibold text-slate-900 mb-8 text-center">À proximité des services essentiels</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
            <div className="flex flex-col items-center text-center">
              <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-sm mb-4">
                 <Bus className="w-8 h-8 text-brand-blue" />
              </div>
              <h4 className="font-semibold text-slate-900 mb-2">Transport</h4>
              <p className="text-sm text-slate-500">Arrêts d'autobus accessibles à pied pour faciliter vos déplacements locaux.</p>
            </div>
            <div className="flex flex-col items-center text-center">
              <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-sm mb-4">
                 <ShoppingCart className="w-8 h-8 text-brand-blue" />
              </div>
              <h4 className="font-semibold text-slate-900 mb-2">Épicerie</h4>
              <p className="text-sm text-slate-500">Commerces d'alimentation et marchés situés dans le quartier.</p>
            </div>
            <div className="flex flex-col items-center text-center">
              <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-sm mb-4">
                 <Cross className="w-8 h-8 text-brand-blue" />
              </div>
              <h4 className="font-semibold text-slate-900 mb-2">Pharmacie</h4>
              <p className="text-sm text-slate-500">Pharmacies et services de santé à proximité rapide.</p>
            </div>
            <div className="flex flex-col items-center text-center">
              <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-sm mb-4">
                 <MapPin className="w-8 h-8 text-brand-blue" />
              </div>
              <h4 className="font-semibold text-slate-900 mb-2">Emplacement</h4>
              <p className="text-sm text-slate-500">Secteur stratégique proche des chantiers et entreprises de la Rive-Sud.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
