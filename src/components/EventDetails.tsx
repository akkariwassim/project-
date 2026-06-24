
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Calendar, MapPin, DollarSign, Users, Clock, ChevronLeft, ChevronRight } from 'lucide-react';
import { Event } from '../data/events';

interface EventDetailsProps {
  event: Event;
}

const EventDetails: React.FC<EventDetailsProps> = ({ event }) => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const allImages = [event.image, ...event.gallery];
  
  const formattedDate = new Date(event.date).toLocaleDateString('fr-FR', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
  
  const goToNextImage = () => {
    setCurrentImageIndex((prevIndex) => 
      prevIndex === allImages.length - 1 ? 0 : prevIndex + 1
    );
  };
  
  const goToPreviousImage = () => {
    setCurrentImageIndex((prevIndex) => 
      prevIndex === 0 ? allImages.length - 1 : prevIndex - 1
    );
  };
  
  return (
    <div className="bg-white rounded-lg overflow-hidden shadow-lg">
      {/* Image Gallery */}
      <div className="relative h-80 md:h-96">
        <img 
          src={allImages[currentImageIndex]} 
          alt={`${event.title} - image ${currentImageIndex + 1}`} 
          className="w-full h-full object-cover"
        />
        
        {/* Navigation arrows */}
        <button 
          onClick={goToPreviousImage}
          className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-black bg-opacity-50 text-white p-2 rounded-full hover:bg-opacity-70 transition-opacity"
          aria-label="Previous image"
        >
          <ChevronLeft size={24} />
        </button>
        
        <button 
          onClick={goToNextImage}
          className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-black bg-opacity-50 text-white p-2 rounded-full hover:bg-opacity-70 transition-opacity"
          aria-label="Next image"
        >
          <ChevronRight size={24} />
        </button>
        
        {/* Dots indicator */}
        <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
          {allImages.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentImageIndex(index)}
              className={`w-2 h-2 rounded-full ${
                index === currentImageIndex ? 'bg-white' : 'bg-white bg-opacity-50'
              }`}
              aria-label={`Go to image ${index + 1}`}
            />
          ))}
        </div>
        
        {event.featured && (
          <div className="absolute top-4 right-4 bg-tunisia-red text-white px-3 py-1 text-sm font-semibold rounded-full">
            Populaire
          </div>
        )}
        
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black to-transparent py-6">
          <div className="px-6">
            <h1 className="text-2xl md:text-3xl font-bold text-white">{event.title}</h1>
            <div className="flex items-center mt-2 text-white">
              <Calendar size={16} className="mr-1" />
              <span className="text-sm">{formattedDate}</span>
            </div>
          </div>
        </div>
      </div>
      
      <div className="p-6">
        {/* Event Details */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="flex items-start">
            <MapPin size={20} className="text-tunisia-red mr-2 mt-1 flex-shrink-0" />
            <div>
              <h3 className="font-semibold text-gray-800">Lieu</h3>
              <p className="text-gray-600">{event.location}</p>
            </div>
          </div>
          
          <div className="flex items-start">
            <DollarSign size={20} className="text-tunisia-red mr-2 mt-1 flex-shrink-0" />
            <div>
              <h3 className="font-semibold text-gray-800">Prix</h3>
              <p className="text-gray-600">{event.price} TND par personne</p>
            </div>
          </div>
          
          <div className="flex items-start">
            <Clock size={20} className="text-tunisia-red mr-2 mt-1 flex-shrink-0" />
            <div>
              <h3 className="font-semibold text-gray-800">Durée</h3>
              <p className="text-gray-600">19:00 - 02:00</p>
            </div>
          </div>
        </div>
        
        {/* Description */}
        <div className="mb-8">
          <h2 className="text-xl font-bold text-tunisia-blue mb-4">Description</h2>
          <p className="text-gray-700 leading-relaxed">
            {event.description}
          </p>
          <p className="text-gray-700 leading-relaxed mt-4">
            Ne manquez pas cette opportunité unique de participer à l'un des événements les plus attendus de l'été en Tunisie. Places limitées, réservez dès maintenant!
          </p>
        </div>
        
        {/* Additional Info */}
        <div className="mb-8">
          <h2 className="text-xl font-bold text-tunisia-blue mb-4">Informations Supplémentaires</h2>
          <ul className="list-disc pl-5 text-gray-700 space-y-2">
            <li>Apportez une pièce d'identité valide pour l'entrée</li>
            <li>Tenue correcte exigée</li>
            <li>Parking disponible à proximité</li>
            <li>Service de voiturier disponible (payant)</li>
            <li>Âge minimum requis: 18 ans</li>
          </ul>
        </div>
        
        {/* Call to Action */}
        <div className="bg-tunisia-sand bg-opacity-30 p-6 rounded-lg flex flex-col md:flex-row justify-between items-center">
          <div className="mb-4 md:mb-0">
            <h3 className="text-lg font-bold text-tunisia-blue">Prêt à réserver?</h3>
            <p className="text-gray-600">Réservez maintenant pour assurer votre place!</p>
          </div>
          <Link 
            to={`/reservation?eventId=${event.id}`} 
            className="btn-primary"
          >
            Réserver Maintenant
          </Link>
        </div>
      </div>
    </div>
  );
};

export default EventDetails;
