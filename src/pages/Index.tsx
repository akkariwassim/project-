
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, ArrowRight, Calendar, MapPin, Users } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import EventCard from '../components/EventCard';
import events from '../data/events';

const Index = () => {
  const [searchQuery, setSearchQuery] = useState('');
  
  const featuredEvents = events.filter(event => event.featured);
  const filteredEvents = searchQuery
    ? events.filter(event => 
        event.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        event.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        event.location.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : [];
  
  const categories = [
    { name: 'Soirées', icon: '🎭', link: '/events?category=Party' },
    { name: 'Festivals', icon: '🎵', link: '/events?category=Festival' },
    { name: 'Culturels', icon: '🏛️', link: '/events?category=Cultural' },
    { name: 'Galas', icon: '✨', link: '/events?category=Gala' },
  ];
  
  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
  };
  
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      {/* Hero Section */}
      <section className="mt-20 pt-16 pb-24 bg-hero-pattern bg-cover bg-center relative">
        <div className="absolute inset-0 bg-black bg-opacity-50"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 animate-fade-in">
              Découvrez les Meilleures Soirées <span className="text-tunisia-red">d'Été en Tunisie</span>
            </h1>
            <p className="text-xl text-white mb-8 max-w-3xl mx-auto animate-slide-up">
              Réservez en ligne pour des expériences inoubliables dans les plus beaux endroits de Tunisie.
            </p>
            
            {/* Search bar */}
            <div className="max-w-2xl mx-auto mb-10 relative">
              <div className="flex bg-white rounded-lg shadow-lg overflow-hidden">
                <input
                  type="text"
                  placeholder="Rechercher un événement..."
                  className="flex-grow py-4 px-6 outline-none"
                  value={searchQuery}
                  onChange={handleSearchChange}
                />
                <button className="bg-tunisia-red text-white px-6 flex items-center justify-center">
                  <Search size={20} />
                </button>
              </div>
              
              {/* Search results */}
              {searchQuery && filteredEvents.length > 0 && (
                <div className="absolute mt-1 w-full bg-white rounded-lg shadow-lg z-50 max-h-96 overflow-y-auto">
                  {filteredEvents.map(event => (
                    <Link 
                      key={event.id}
                      to={`/event/${event.id}`}
                      className="block p-4 hover:bg-gray-50 border-b last:border-b-0"
                    >
                      <div className="flex items-start">
                        <img 
                          src={event.image} 
                          alt={event.title} 
                          className="w-16 h-16 object-cover rounded mr-4"
                        />
                        <div>
                          <h3 className="font-medium text-gray-800">{event.title}</h3>
                          <p className="text-sm text-gray-500 line-clamp-1">{event.location}</p>
                          <p className="text-sm font-semibold text-tunisia-blue">{event.price} TND</p>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              )}
              
              {searchQuery && filteredEvents.length === 0 && (
                <div className="absolute mt-1 w-full bg-white rounded-lg shadow-lg z-50 p-4 text-center">
                  <p className="text-gray-500">Aucun événement trouvé pour "{searchQuery}"</p>
                </div>
              )}
            </div>
            
            <div className="flex flex-wrap justify-center gap-4">
              <Link to="/events" className="btn-primary">
                Voir tous les événements
              </Link>
              <Link to="/reservation" className="bg-white text-tunisia-blue hover:bg-gray-100 px-6 py-3 rounded-md font-medium transition-all transform hover:scale-105">
                Réserver maintenant
              </Link>
            </div>
          </div>
        </div>
      </section>
      
      {/* Categories Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="section-title text-center mb-12">Catégories d'Événements</h2>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {categories.map((category, index) => (
              <Link 
                key={index}
                to={category.link}
                className="bg-white rounded-lg shadow-md p-6 text-center transition-all hover:shadow-xl hover:-translate-y-1"
              >
                <div className="text-4xl mb-4">{category.icon}</div>
                <h3 className="text-xl font-semibold text-tunisia-blue mb-2">{category.name}</h3>
                <p className="text-gray-600">Découvrez nos {category.name.toLowerCase()}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
      
      {/* Featured Events Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center mb-12">
            <h2 className="section-title mb-0">Événements Populaires</h2>
            <Link to="/events" className="text-tunisia-blue hover:text-tunisia-red font-medium flex items-center">
              Voir tout <ArrowRight size={16} className="ml-1" />
            </Link>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredEvents.map(event => (
              <EventCard key={event.id} event={event} />
            ))}
          </div>
        </div>
      </section>
      
      {/* How It Works Section */}
      <section className="py-16 bg-tunisia-blue text-white pattern-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold font-heading text-center mb-16">Comment ça fonctionne</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-white rounded-full w-16 h-16 mx-auto mb-6 flex items-center justify-center text-tunisia-blue">
                <Calendar size={32} />
              </div>
              <h3 className="text-xl font-semibold mb-4">1. Choisissez un événement</h3>
              <p className="text-gray-200">Parcourez notre sélection d'événements et choisissez celui qui vous intéresse.</p>
            </div>
            
            <div className="text-center">
              <div className="bg-white rounded-full w-16 h-16 mx-auto mb-6 flex items-center justify-center text-tunisia-blue">
                <MapPin size={32} />
              </div>
              <h3 className="text-xl font-semibold mb-4">2. Réservez en ligne</h3>
              <p className="text-gray-200">Remplissez le formulaire de réservation avec vos informations et préférences.</p>
            </div>
            
            <div className="text-center">
              <div className="bg-white rounded-full w-16 h-16 mx-auto mb-6 flex items-center justify-center text-tunisia-blue">
                <Users size={32} />
              </div>
              <h3 className="text-xl font-semibold mb-4">3. Profitez de l'événement</h3>
              <p className="text-gray-200">Recevez votre confirmation par email et profitez de votre événement.</p>
            </div>
          </div>
        </div>
      </section>
      
      {/* Testimonials Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="section-title text-center mb-12">Ce que disent nos clients</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-lg shadow-md">
              <div className="text-tunisia-gold text-2xl mb-4">★★★★★</div>
              <p className="text-gray-700 mb-4">
                "Une organisation impeccable et une ambiance incroyable! J'ai passé une soirée mémorable à Hammamet grâce à TunisiaFest."
              </p>
              <div className="flex items-center">
                <div className="w-10 h-10 bg-tunisia-blue rounded-full mr-3"></div>
                <div>
                  <p className="font-medium text-gray-900">Sonia B.</p>
                  <p className="text-sm text-gray-500">Tunis</p>
                </div>
              </div>
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow-md">
              <div className="text-tunisia-gold text-2xl mb-4">★★★★★</div>
              <p className="text-gray-700 mb-4">
                "Le processus de réservation était si simple et rapide. L'événement était encore mieux que ce que j'espérais!"
              </p>
              <div className="flex items-center">
                <div className="w-10 h-10 bg-tunisia-red rounded-full mr-3"></div>
                <div>
                  <p className="font-medium text-gray-900">Mohamed A.</p>
                  <p className="text-sm text-gray-500">Sousse</p>
                </div>
              </div>
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow-md">
              <div className="text-tunisia-gold text-2xl mb-4">★★★★★</div>
              <p className="text-gray-700 mb-4">
                "J'ai découvert des lieux magnifiques et rencontré des gens formidables. Je recommande vivement TunisiaFest!"
              </p>
              <div className="flex items-center">
                <div className="w-10 h-10 bg-tunisia-olive rounded-full mr-3"></div>
                <div>
                  <p className="font-medium text-gray-900">Leila K.</p>
                  <p className="text-sm text-gray-500">Djerba</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* CTA Section */}
      <section className="py-16 bg-tunisia-sand">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-tunisia-blue mb-6">Prêt à vivre l'été tunisien?</h2>
          <p className="text-lg text-gray-700 mb-8 max-w-3xl mx-auto">
            Ne manquez pas les meilleures fêtes et événements de l'été. Réservez maintenant et créez des souvenirs inoubliables!
          </p>
          <Link to="/events" className="btn-primary text-lg px-8 py-4">
            Découvrir les événements
          </Link>
        </div>
      </section>
      
      <Footer />
    </div>
  );
};

export default Index;
