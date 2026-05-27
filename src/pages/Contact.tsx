import { MapPin, Phone, Mail, Send, MessageCircle } from "lucide-react";
import React, { useState } from "react";
import { motion } from "motion/react";

export function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    origin: "",
    arrivalDate: "",
    message: ""
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate sending
    setTimeout(() => setIsSubmitted(true), 500);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="flex flex-col bg-white min-h-screen pt-12 md:pt-20 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-slate-900 mb-6">Nous Contacter</h1>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Une question ? Un besoin d'hébergement pour vos travailleurs ? Notre équipe est là pour vous répondre rapidement.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Contact Info */}
          <div className="lg:col-span-1 border-r border-slate-100 pr-0 lg:pr-8 space-y-10">
            <div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">Gestion ALS</h3>
              <p className="text-slate-500 font-medium">Justin Thompson</p>
            </div>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-brand-blue-light rounded-full flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5 text-brand-blue" />
                </div>
                <div>
                  <h4 className="font-semibold text-slate-900">Téléphone</h4>
                  <p className="text-slate-600 mt-1">1 (418) 999-6778</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-[#25D366]/10 rounded-full flex items-center justify-center shrink-0">
                  <MessageCircle className="w-5 h-5 text-[#25D366]" />
                </div>
                <div>
                  <h4 className="font-semibold text-slate-900">WhatsApp</h4>
                  <p className="text-slate-600 mt-1">1 (418) 999-6778</p>
                  <a href="https://wa.me/14189996778" target="_blank" rel="noreferrer" className="text-sm font-medium text-[#25D366] hover:underline mt-1 inline-block">Message direct</a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-brand-blue-light rounded-full flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5 text-brand-blue" />
                </div>
                <div>
                  <h4 className="font-semibold text-slate-900">Courriel</h4>
                  <p className="text-slate-600 mt-1">info@gestional.ca</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-brand-blue-light rounded-full flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5 text-brand-blue" />
                </div>
                <div>
                  <h4 className="font-semibold text-slate-900">Région</h4>
                  <p className="text-slate-600 mt-1">Lévis, Québec</p>
                  <p className="text-slate-600">Canada</p>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <div className="bg-slate-50 p-8 md:p-10 rounded-2xl border border-slate-100">
              <h2 className="text-2xl font-semibold text-slate-900 mb-6">Envoyez-nous un message</h2>
              {isSubmitted ? (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.95 }} 
                  animate={{ opacity: 1, scale: 1 }} 
                  className="bg-green-50 border border-green-200 text-green-800 rounded-lg p-6 text-center shadow-sm"
                >
                  <h3 className="text-xl font-bold mb-2">Message envoyé avec succès !</h3>
                  <p>Nous avons bien reçu votre demande et vous répondrons dans les plus brefs délais.</p>
                  <button 
                    onClick={() => setIsSubmitted(false)}
                    className="mt-6 text-green-700 font-medium hover:underline focus:outline-none"
                  >
                    Envoyer un autre message
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium text-slate-700 mb-2">Nom complet</label>
                      <input 
                        type="text" 
                        id="name" 
                        name="name" 
                        required
                        value={formData.name}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-brand-blue focus:border-brand-blue outline-none transition-shadow" 
                        placeholder="John Doe"
                      />
                    </div>
                    <div>
                      <label htmlFor="phone" className="block text-sm font-medium text-slate-700 mb-2">Téléphone / WhatsApp</label>
                      <input 
                        type="tel" 
                        id="phone" 
                        name="phone" 
                        required
                        value={formData.phone}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-brand-blue focus:border-brand-blue outline-none transition-shadow" 
                        placeholder="+1 (xxx) xxx-xxxx"
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="origin" className="block text-sm font-medium text-slate-700 mb-2">Lieu de provenance</label>
                      <input 
                        type="text" 
                        id="origin" 
                        name="origin"
                        value={formData.origin}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-brand-blue focus:border-brand-blue outline-none transition-shadow" 
                        placeholder="Ville, Pays"
                      />
                    </div>
                    <div>
                      <label htmlFor="arrivalDate" className="block text-sm font-medium text-slate-700 mb-2">Date d'arrivée prévue</label>
                      <input 
                        type="date" 
                        id="arrivalDate" 
                        name="arrivalDate"
                        value={formData.arrivalDate}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-brand-blue focus:border-brand-blue outline-none transition-shadow" 
                      />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-slate-700 mb-2">Votre message</label>
                    <textarea 
                      id="message" 
                      name="message" 
                      rows={5} 
                      required
                      value={formData.message}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-brand-blue focus:border-brand-blue outline-none transition-shadow resize-y" 
                      placeholder="Comment pouvons-nous vous aider ?"
                    ></textarea>
                  </div>
                  <button 
                    type="submit" 
                    className="w-full sm:w-auto inline-flex justify-center items-center gap-2 bg-brand-blue hover:bg-brand-blue-hover text-white font-semibold py-3 px-8 rounded-lg transition-colors focus:ring-4 focus:ring-brand-blue-light"
                  >
                    Envoyer la demande
                    <Send className="w-5 h-5" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
