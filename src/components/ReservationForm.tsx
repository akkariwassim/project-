
import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Calendar, User, Users, Mail, Phone } from 'lucide-react';
import { useToast } from '@/components/ui/use-toast';
import events from '../data/events';

const ReservationForm = () => {
  const [searchParams] = useSearchParams();
  const eventId = searchParams.get('eventId');
  const { toast } = useToast();
  
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    attendees: 1,
    date: '',
    eventId: eventId || '',
    specialRequests: ''
  });
  
  const [selectedEvent, setSelectedEvent] = useState(events.find(e => e.id === Number(eventId)) || null);
  
  useEffect(() => {
    if (eventId) {
      const event = events.find(e => e.id === Number(eventId));
      setSelectedEvent(event || null);
      if (event) {
        setFormData(prev => ({
          ...prev,
          eventId: eventId,
          date: event.date
        }));
      }
    }
  }, [eventId]);
  
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'attendees' ? Number(value) : value
    }));

    if (name === 'eventId' && value) {
      const event = events.find(e => e.id === Number(value));
      setSelectedEvent(event || null);
      if (event) {
        setFormData(prev => ({
          ...prev,
          date: event.date
        }));
      }
    }
  };
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    
    // Simulate form submission
    setTimeout(() => {
      toast({
        title: "Réservation Réussie!",
        description: "Votre réservation a été enregistrée. Vous recevrez un email de confirmation sous peu.",
      });
      
      // Reset form (except eventId and date)
      setFormData(prev => ({
        ...prev,
        fullName: '',
        email: '',
        phone: '',
        attendees: 1,
        specialRequests: ''
      }));
    }, 1500);
  };
  
  return (
    <div className="bg-white rounded-lg shadow-md p-6 max-w-2xl mx-auto">
      <h2 className="text-2xl font-bold text-tunisia-blue mb-6">Réserver votre place</h2>
      
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Événement</label>
            <div className="relative">
              <select
                name="eventId"
                value={formData.eventId}
                onChange={handleChange}
                className="w-full rounded-md border border-gray-300 py-2 px-3 appearance-none focus:outline-none focus:ring-2 focus:ring-tunisia-blue"
                required
              >
                <option value="">Sélectionner un événement</option>
                {events.map(event => (
                  <option key={event.id} value={event.id}>
                    {event.title}
                  </option>
                ))}
              </select>
            </div>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Date</label>
            <div className="relative">
              <Calendar className="absolute left-3 top-2.5 h-5 w-5 text-gray-400" />
              <input
                type="date"
                name="date"
                value={formData.date}
                onChange={handleChange}
                className="w-full rounded-md border border-gray-300 py-2 pl-10 focus:outline-none focus:ring-2 focus:ring-tunisia-blue"
                required
                disabled={selectedEvent !== null}
              />
            </div>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Nom complet</label>
            <div className="relative">
              <User className="absolute left-3 top-2.5 h-5 w-5 text-gray-400" />
              <input
                type="text"
                name="fullName"
                value={formData.fullName}
                onChange={handleChange}
                className="w-full rounded-md border border-gray-300 py-2 pl-10 focus:outline-none focus:ring-2 focus:ring-tunisia-blue"
                placeholder="Votre nom complet"
                required
              />
            </div>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
            <div className="relative">
              <Mail className="absolute left-3 top-2.5 h-5 w-5 text-gray-400" />
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="w-full rounded-md border border-gray-300 py-2 pl-10 focus:outline-none focus:ring-2 focus:ring-tunisia-blue"
                placeholder="votre@email.com"
                required
              />
            </div>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Téléphone</label>
            <div className="relative">
              <Phone className="absolute left-3 top-2.5 h-5 w-5 text-gray-400" />
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                className="w-full rounded-md border border-gray-300 py-2 pl-10 focus:outline-none focus:ring-2 focus:ring-tunisia-blue"
                placeholder="+216 XX XXX XXX"
                required
              />
            </div>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Nombre de personnes</label>
            <div className="relative">
              <Users className="absolute left-3 top-2.5 h-5 w-5 text-gray-400" />
              <input
                type="number"
                name="attendees"
                value={formData.attendees}
                onChange={handleChange}
                min="1"
                max="20"
                className="w-full rounded-md border border-gray-300 py-2 pl-10 focus:outline-none focus:ring-2 focus:ring-tunisia-blue"
                required
              />
            </div>
          </div>
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Demandes spéciales</label>
          <textarea
            name="specialRequests"
            value={formData.specialRequests}
            onChange={handleChange}
            rows={3}
            className="w-full rounded-md border border-gray-300 py-2 px-3 focus:outline-none focus:ring-2 focus:ring-tunisia-blue"
            placeholder="Demandes spéciales ou commentaires..."
          />
        </div>
        
        {selectedEvent && (
          <div className="bg-tunisia-sand bg-opacity-30 p-4 rounded-md">
            <h3 className="font-medium text-gray-800 mb-2">Récapitulatif de réservation</h3>
            <p className="text-sm text-gray-600 mb-1">
              <span className="font-medium">Événement:</span> {selectedEvent.title}
            </p>
            <p className="text-sm text-gray-600 mb-1">
              <span className="font-medium">Date:</span> {new Date(selectedEvent.date).toLocaleDateString('fr-FR', {
                year: 'numeric',
                month: 'long',
                day: 'numeric'
              })}
            </p>
            <p className="text-sm text-gray-600 mb-1">
              <span className="font-medium">Lieu:</span> {selectedEvent.location}
            </p>
            <p className="text-sm text-gray-600">
              <span className="font-medium">Prix:</span> {selectedEvent.price} TND par personne
            </p>
            {formData.attendees > 1 && (
              <p className="text-sm font-medium text-tunisia-blue mt-2">
                Total: {selectedEvent.price * formData.attendees} TND
              </p>
            )}
          </div>
        )}
        
        <button
          type="submit"
          className="w-full btn-primary"
        >
          Confirmer la réservation
        </button>
        
        <p className="text-xs text-gray-500 text-center mt-4">
          En soumettant ce formulaire, vous acceptez nos conditions générales et notre politique de confidentialité.
        </p>
      </form>
    </div>
  );
};

export default ReservationForm;
