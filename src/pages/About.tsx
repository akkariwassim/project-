
import { Link } from 'react-router-dom';
import { Heart, Shield, Sparkles } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const About = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-grow pt-32 pb-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="section-title text-center mb-6">À propos de TunisiaFest</h1>
          <p className="text-gray-700 text-lg leading-relaxed mb-12 text-center max-w-3xl mx-auto">
            TunisiaFest est la plateforme de référence pour découvrir et réserver les meilleures
            soirées, festivals et événements culturels de l'été en Tunisie. Notre mission est de
            connecter les amoureux de la fête avec des expériences inoubliables, partout dans le pays.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            <div className="text-center bg-gray-50 p-6 rounded-lg">
              <div className="bg-tunisia-blue rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center text-white">
                <Heart size={28} />
              </div>
              <h3 className="text-xl font-semibold mb-2 text-tunisia-blue">Passion</h3>
              <p className="text-gray-600">
                Une équipe passionnée par la culture et la fête tunisienne, sélectionnant les meilleurs événements.
              </p>
            </div>

            <div className="text-center bg-gray-50 p-6 rounded-lg">
              <div className="bg-tunisia-blue rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center text-white">
                <Shield size={28} />
              </div>
              <h3 className="text-xl font-semibold mb-2 text-tunisia-blue">Confiance</h3>
              <p className="text-gray-600">
                Réservations sécurisées et organisateurs vérifiés pour une expérience sans souci.
              </p>
            </div>

            <div className="text-center bg-gray-50 p-6 rounded-lg">
              <div className="bg-tunisia-blue rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center text-white">
                <Sparkles size={28} />
              </div>
              <h3 className="text-xl font-semibold mb-2 text-tunisia-blue">Expérience</h3>
              <p className="text-gray-600">
                Des moments inoubliables dans les plus beaux lieux de Tunisie, de Djerba à Tunis.
              </p>
            </div>
          </div>

          <div className="bg-tunisia-sand bg-opacity-30 p-8 rounded-lg text-center">
            <h2 className="text-2xl font-bold text-tunisia-blue mb-4">Prêt à vivre l'expérience?</h2>
            <p className="text-gray-700 mb-6">Découvrez nos événements et réservez votre place dès maintenant.</p>
            <Link to="/events" className="btn-primary">
              Voir les événements
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default About;
