
import { useState } from 'react';
import { MapPin, Phone, Mail } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { useToast } from '@/components/ui/use-toast';

const Contact = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: 'Message envoyé!',
      description: 'Nous vous répondrons dans les plus brefs délais.',
    });
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-grow pt-32 pb-16 bg-gray-50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="section-title text-center mb-12">Contactez-nous</h1>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div>
              <h2 className="text-xl font-bold text-tunisia-blue mb-6">Informations de contact</h2>

              <div className="space-y-4 mb-8">
                <div className="flex items-start">
                  <MapPin className="mr-3 h-5 w-5 text-tunisia-red flex-shrink-0 mt-1" />
                  <span className="text-gray-700">Avenue Habib Bourguiba, Tunis, Tunisie</span>
                </div>
                <div className="flex items-center">
                  <Phone className="mr-3 h-5 w-5 text-tunisia-red" />
                  <span className="text-gray-700">+216 71 123 456</span>
                </div>
                <div className="flex items-center">
                  <Mail className="mr-3 h-5 w-5 text-tunisia-red" />
                  <span className="text-gray-700">contact@tunisiafest.com</span>
                </div>
              </div>

              <div className="rounded-lg overflow-hidden shadow-md h-64">
                <iframe
                  title="Localisation TunisiaFest"
                  className="w-full h-full"
                  loading="lazy"
                  src="https://www.openstreetmap.org/export/embed.html?bbox=10.15%2C36.78%2C10.20%2C36.82&layer=mapnik"
                />
              </div>
            </div>

            <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow-md p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Nom complet</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full rounded-md border border-gray-300 py-2 px-3 focus:outline-none focus:ring-2 focus:ring-tunisia-blue"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full rounded-md border border-gray-300 py-2 px-3 focus:outline-none focus:ring-2 focus:ring-tunisia-blue"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Sujet</label>
                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  className="w-full rounded-md border border-gray-300 py-2 px-3 focus:outline-none focus:ring-2 focus:ring-tunisia-blue"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Message</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={5}
                  required
                  className="w-full rounded-md border border-gray-300 py-2 px-3 focus:outline-none focus:ring-2 focus:ring-tunisia-blue"
                />
              </div>

              <button type="submit" className="w-full btn-primary">
                Envoyer le message
              </button>
            </form>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Contact;
