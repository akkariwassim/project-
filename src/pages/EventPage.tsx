
import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import EventDetails from '../components/EventDetails';
import EventCard from '../components/EventCard';
import events, { Event } from '../data/events';

const EventPage = () => {
  const { id } = useParams<{ id: string }>();
  const [event, setEvent] = useState<Event | null>(null);
  const [relatedEvents, setRelatedEvents] = useState<Event[]>([]);
  
  useEffect(() => {
    if (id) {
      const foundEvent = events.find(e => e.id === parseInt(id));
      setEvent(foundEvent || null);
      
      if (foundEvent) {
        // Get related events from the same category
        const related = events
          .filter(e => e.category === foundEvent.category && e.id !== foundEvent.id)
          .slice(0, 3);
        setRelatedEvents(related);
      }
    }
  }, [id]);
  
  if (!event) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <div className="flex-grow flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-tunisia-blue mb-4">Événement non trouvé</h1>
            <p className="text-gray-600 mb-6">L'événement que vous recherchez n'existe pas ou a été supprimé.</p>
            <Link to="/" className="btn-primary">
              Retour à l'accueil
            </Link>
          </div>
        </div>
        <Footer />
      </div>
    );
  }
  
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-grow pt-24 pb-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <Link to="/events" className="inline-flex items-center text-tunisia-blue hover:text-tunisia-red transition-colors">
              <ArrowLeft size={16} className="mr-1" />
              Retour aux événements
            </Link>
          </div>
          
          <EventDetails event={event} />
          
          {relatedEvents.length > 0 && (
            <div className="mt-16">
              <h2 className="section-title">Événements similaires</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {relatedEvents.map(relatedEvent => (
                  <EventCard key={relatedEvent.id} event={relatedEvent} />
                ))}
              </div>
            </div>
          )}
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default EventPage;
