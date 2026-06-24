
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <nav className="bg-white shadow-md fixed w-full top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20">
          <div className="flex items-center">
            <Link to="/" className="flex-shrink-0 flex items-center">
              <div className="h-10 w-10 rounded-full bg-tunisia-red flex items-center justify-center text-white font-bold text-xl">TF</div>
              <span className="ml-3 text-xl font-bold text-tunisia-blue">Tunisia<span className="text-tunisia-red">Fest</span></span>
            </Link>
          </div>
          
          {/* Desktop menu */}
          <div className="hidden md:flex items-center space-x-8">
            <Link to="/" className="text-gray-700 hover:text-tunisia-red font-medium transition-colors">Accueil</Link>
            <Link to="/events" className="text-gray-700 hover:text-tunisia-red font-medium transition-colors">Événements</Link>
            <Link to="/about" className="text-gray-700 hover:text-tunisia-red font-medium transition-colors">À propos</Link>
            <Link to="/contact" className="text-gray-700 hover:text-tunisia-red font-medium transition-colors">Contact</Link>
            <Link to="/reservation" className="btn-primary">Réserver</Link>
          </div>
          
          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={toggleMenu}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-700 hover:text-tunisia-red focus:outline-none"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>
      
      {/* Mobile menu */}
      {isMenuOpen && (
        <div className="md:hidden">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-white shadow-lg">
            <Link to="/" className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-tunisia-red hover:bg-gray-50">Accueil</Link>
            <Link to="/events" className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-tunisia-red hover:bg-gray-50">Événements</Link>
            <Link to="/about" className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-tunisia-red hover:bg-gray-50">À propos</Link>
            <Link to="/contact" className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-tunisia-red hover:bg-gray-50">Contact</Link>
            <Link to="/reservation" className="block px-3 py-2 rounded-md text-base font-medium bg-tunisia-red text-white hover:bg-red-700">Réserver</Link>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
