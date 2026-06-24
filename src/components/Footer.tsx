
import { MapPin, Phone, Mail, Facebook, Instagram, Twitter } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-tunisia-blue text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* About Section */}
          <div>
            <h3 className="text-xl font-bold mb-4 flex items-center">
              <div className="h-8 w-8 rounded-full bg-tunisia-red flex items-center justify-center text-white font-bold text-lg mr-2">TF</div>
              Tunisia<span className="text-tunisia-red">Fest</span>
            </h3>
            <p className="text-gray-300 mb-4">
              Découvrez les meilleures soirées et événements de l'été en Tunisie. Réservez en ligne pour vivre des moments inoubliables!
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-white hover:text-tunisia-red transition-colors">
                <Facebook size={20} />
              </a>
              <a href="#" className="text-white hover:text-tunisia-red transition-colors">
                <Instagram size={20} />
              </a>
              <a href="#" className="text-white hover:text-tunisia-red transition-colors">
                <Twitter size={20} />
              </a>
            </div>
          </div>

          {/* Links Section */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Liens Rapides</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-gray-300 hover:text-white transition-colors">Accueil</Link>
              </li>
              <li>
                <Link to="/events" className="text-gray-300 hover:text-white transition-colors">Événements</Link>
              </li>
              <li>
                <Link to="/about" className="text-gray-300 hover:text-white transition-colors">À propos</Link>
              </li>
              <li>
                <Link to="/contact" className="text-gray-300 hover:text-white transition-colors">Contact</Link>
              </li>
              <li>
                <Link to="/reservation" className="text-gray-300 hover:text-white transition-colors">Réservation</Link>
              </li>
            </ul>
          </div>

          {/* Events Categories */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Catégories</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/events?category=Party" className="text-gray-300 hover:text-white transition-colors">Soirées</Link>
              </li>
              <li>
                <Link to="/events?category=Festival" className="text-gray-300 hover:text-white transition-colors">Festivals</Link>
              </li>
              <li>
                <Link to="/events?category=Cultural" className="text-gray-300 hover:text-white transition-colors">Événements Culturels</Link>
              </li>
              <li>
                <Link to="/events?category=Gala" className="text-gray-300 hover:text-white transition-colors">Galas</Link>
              </li>
            </ul>
          </div>

          {/* Contact Section */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Contact</h3>
            <div className="space-y-3">
              <div className="flex items-start">
                <MapPin className="mr-2 h-5 w-5 text-tunisia-red flex-shrink-0 mt-0.5" />
                <span className="text-gray-300">Avenue Habib Bourguiba, Tunis, Tunisie</span>
              </div>
              <div className="flex items-center">
                <Phone className="mr-2 h-5 w-5 text-tunisia-red" />
                <span className="text-gray-300">+216 71 123 456</span>
              </div>
              <div className="flex items-center">
                <Mail className="mr-2 h-5 w-5 text-tunisia-red" />
                <a href="mailto:contact@tunisiafest.com" className="text-gray-300 hover:text-white transition-colors">
                  contact@tunisiafest.com
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-tunisia-blue mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm">
              © {new Date().getFullYear()} TunisiaFest. Tous droits réservés.
            </p>
            <div className="mt-4 md:mt-0">
              <ul className="flex space-x-8">
                <li>
                  <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors">Politique de confidentialité</a>
                </li>
                <li>
                  <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors">Conditions d'utilisation</a>
                </li>
                <li>
                  <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors">FAQ</a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
