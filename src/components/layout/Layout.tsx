import { Outlet, Link, useLocation } from "react-router-dom";
import { useState } from "react";
import { Menu, X, Globe, MapPin, Phone, Mail } from "lucide-react";
import { cn } from "../../lib/utils";

const NAV_LINKS = [
  { name: "Accueil", path: "/" },
  { name: "Services", path: "/services" },
  { name: "Hébergement", path: "/hebergement" },
  { name: "À propos", path: "/a-propos" },
  { name: "FAQ", path: "/faq" },
  { name: "Contact", path: "/contact" },
];

export function Layout() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  return (
    <div className="min-h-screen flex flex-col font-sans text-slate-800 bg-slate-50">
      {/* Top Bar */}
      <div className="bg-slate-900 text-white text-sm py-2 px-4 flex justify-between items-center sm:px-6 lg:px-8">
        <div className="flex gap-4 items-center">
          <div className="flex items-center gap-1.5 hidden sm:flex">
            <MapPin className="w-4 h-4 text-brand-green-light" />
            <span>Lévis, QC</span>
          </div>
          <div className="flex items-center gap-1.5 hidden sm:flex">
            <Phone className="w-4 h-4 text-brand-green-light" />
            <span>1 (418) 999-6778</span>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Globe className="w-4 h-4 text-slate-300" />
          <select className="bg-transparent border-none text-slate-300 text-sm focus:ring-0 cursor-pointer outline-none">
            <option value="fr" className="text-black">FR</option>
            <option value="en" className="text-black">EN</option>
            <option value="es" className="text-black">ES</option>
          </select>
        </div>
      </div>

      {/* Header */}
      <header className="bg-white shadow-[0_4px_20px_-15px_rgba(0,0,0,0.1)] sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-3 lg:py-4">
            <div className="flex items-center">
              <Link to="/" className="flex items-center gap-2">
                <img 
                  src="/logo.png?v=2" 
                  alt="Gestion ALS" 
                  className="h-12 sm:h-16 lg:h-20 w-auto object-contain" 
                  onError={(e) => {
                    e.currentTarget.style.display = 'none';
                    const fallback = e.currentTarget.nextElementSibling;
                    if (fallback) {
                      fallback.classList.remove('hidden');
                      fallback.classList.add('flex');
                    }
                  }} 
                />
                <div className="hidden flex-col items-start -mt-1">
                  <span className="font-medium text-[0.65rem] leading-none text-brand-green tracking-[0.3em] uppercase ml-0.5">Gestion</span>
                  <span className="font-bold text-3xl leading-none text-brand-blue tracking-tight mt-0.5">ALS</span>
                </div>
                <div className="hidden sm:flex flex-col ml-3 pl-3 border-l-2 border-brand-green/30 justify-center h-8 mt-1">
                   <span className="text-[0.65rem] text-brand-blue font-semibold tracking-[0.2em] uppercase">Accueil &bull; Logement &bull; Services</span>
                </div>
              </Link>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center space-x-1 lg:space-x-2">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={cn(
                    "px-3 py-2 rounded-md text-sm font-medium transition-colors hover:text-brand-blue hover:bg-slate-50 whitespace-nowrap",
                    location.pathname === link.path
                      ? "text-brand-blue bg-brand-blue-light"
                      : "text-slate-600"
                  )}
                >
                  {link.name}
                </Link>
              ))}
              <div className="ml-3 pl-3 border-l border-slate-200">
                <Link
                  to="/contact"
                  className="bg-brand-blue hover:bg-brand-blue-hover text-white px-4 py-2 rounded-md text-sm font-semibold transition-colors whitespace-nowrap"
                >
                  Nous contacter
                </Link>
              </div>
            </nav>

            {/* Mobile menu button */}
            <div className="flex items-center lg:hidden">
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="inline-flex items-center justify-center p-2 rounded-md text-slate-400 hover:text-slate-500 hover:bg-slate-100 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-brand-blue"
              >
                <span className="sr-only">Ouvrir menu principal</span>
                {isMobileMenuOpen ? (
                  <X className="block h-6 w-6" aria-hidden="true" />
                ) : (
                  <Menu className="block h-6 w-6" aria-hidden="true" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className="lg:hidden border-t border-slate-100 bg-white shadow-lg absolute w-full">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={cn(
                    "block px-3 py-3 rounded-md text-base font-medium",
                    location.pathname === link.path
                      ? "text-brand-blue bg-brand-blue-light"
                      : "text-slate-600 hover:text-brand-blue hover:bg-slate-50"
                  )}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-grow flex flex-col">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="bg-slate-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2 space-y-4">
            <div className="flex items-center gap-2">
              <div className="flex flex-col items-start -mt-1 bg-white p-3 rounded-lg shadow-sm">
                <img 
                  src="/logo.png?v=2" 
                  alt="Gestion ALS" 
                  className="h-16 md:h-20 w-auto object-contain" 
                  onError={(e) => {
                    e.currentTarget.style.display = 'none';
                    const fallback = e.currentTarget.nextElementSibling;
                    if (fallback) {
                      fallback.classList.remove('hidden');
                      fallback.classList.add('flex');
                    }
                  }} 
                />
                <div className="hidden flex-col items-start">
                  <span className="font-medium text-[0.45rem] leading-none text-brand-green tracking-[0.3em] uppercase ml-0.5">Gestion</span>
                  <span className="font-bold text-xl leading-none text-brand-blue tracking-tight mt-0.5">ALS</span>
                </div>
              </div>
            </div>
            <p className="text-slate-400 max-w-sm text-sm leading-relaxed">
              Nous facilitons l'arrivée, l'installation et l'intégration des travailleurs venant à Lévis pour le travail. Une approche humaine et structurée.
            </p>
          </div>
          <div>
            <h4 className="font-semibold text-white mb-4 uppercase text-xs tracking-wider">Liens Rapides</h4>
            <ul className="space-y-2">
              <li><Link to="/services" className="text-slate-400 hover:text-white text-sm transition-colors">Services</Link></li>
              <li><Link to="/hebergement" className="text-slate-400 hover:text-white text-sm transition-colors">Hébergement</Link></li>
              <li><Link to="/a-propos" className="text-slate-400 hover:text-white text-sm transition-colors">À propos</Link></li>
              <li><Link to="/faq" className="text-slate-400 hover:text-white text-sm transition-colors">FAQ</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-white mb-4 uppercase text-xs tracking-wider">Contact</h4>
            <ul className="space-y-3">
              <li className="flex gap-3 text-slate-400 text-sm items-start">
                <MapPin className="w-5 h-5 shrink-0 text-brand-green" />
                <span>Lévis, Québec<br/>Canada</span>
              </li>
              <li className="flex gap-3 text-slate-400 text-sm">
                <Phone className="w-5 h-5 shrink-0 text-brand-green" />
                <span>1 (418) 999-6778</span>
              </li>
              <li className="flex gap-3 text-slate-400 text-sm">
                <Mail className="w-5 h-5 shrink-0 text-brand-green" />
                <span>info@gestional.ca</span>
              </li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 pt-8 border-t border-slate-800 text-sm text-slate-500 text-center flex flex-col md:flex-row justify-between items-center gap-4">
          <p>&copy; {new Date().getFullYear()} Gestion ALS. Tous droits réservés.</p>
          <div className="flex gap-4">
            <span className="hover:text-white cursor-pointer">Politique de confidentialité</span>
            <span className="hover:text-white cursor-pointer">Termes et conditions</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
