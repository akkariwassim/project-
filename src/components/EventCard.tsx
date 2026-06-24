
import { Link } from 'react-router-dom';
import { Calendar, MapPin, DollarSign } from 'lucide-react';
import { Event } from '../data/events';

interface EventCardProps {
  event: Event;
}

const EventCard: React.FC<EventCardProps> = ({ event }) => {
  const formattedDate = new Date(event.date).toLocaleDateString('fr-FR', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  return (
    <div className="bg-white rounded-lg overflow-hidden shadow-md card-hover">
      <div className="relative h-48 overflow-hidden">
        <img 
          src={event.image} 
          alt={event.title} 
          className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
        />
        {event.featured && (
          <div className="absolute top-0 right-0 bg-tunisia-red text-white px-3 py-1 text-sm font-semibold">
            Populaire
          </div>
        )}
      </div>
      <div className="p-5">
        <h3 className="text-xl font-bold text-tunisia-blue mb-2">{event.title}</h3>
        <div className="mb-4 text-gray-600 line-clamp-2">{event.description.substring(0, 100)}...</div>
        
        <div className="flex items-center mb-2 text-sm text-gray-500">
          <Calendar size={16} className="mr-1" />
          <span>{formattedDate}</span>
        </div>
        
        <div className="flex items-center mb-2 text-sm text-gray-500">
          <MapPin size={16} className="mr-1" />
          <span>{event.location}</span>
        </div>
        
        <div className="flex items-center mb-4 text-sm font-semibold text-tunisia-blue">
          <DollarSign size={16} className="mr-1" />
          <span>{event.price} TND</span>
        </div>
        
        <div className="flex justify-between">
          <Link 
            to={`/event/${event.id}`} 
            className="text-tunisia-blue hover:text-tunisia-red font-medium transition-colors"
          >
            Plus de détails
          </Link>
          <Link 
            to={`/reservation?eventId=${event.id}`} 
            className="bg-tunisia-red hover:bg-red-700 text-white px-4 py-1 rounded text-sm font-medium transition-colors"
          >
            Réserver
          </Link>
        </div>
      </div>
    </div>
  );
};

export default EventCard;
