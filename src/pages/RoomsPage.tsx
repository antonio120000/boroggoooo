import { Wifi, Wind, Bath, Eye, Coffee, Tv } from 'lucide-react';
import type { Page } from '../types';

interface RoomsPageProps {
  onNavigate: (page: Page) => void;
}

export default function RoomsPage({ onNavigate }: RoomsPageProps) {
  const rooms = [
    {
      id: 1,
      name: 'Camera Vista Mare',
      description: 'Camera accogliente e luminosa, arredata in stile mediterraneo con splendida vista sul mare. Ideale per garantire comfort e relax durante il soggiorno.',
      image: 'https://images.pexels.com/photos/271624/pexels-photo-271624.jpeg?auto=compress&cs=tinysrgb&w=1200',
      amenities: ['Vista mare', 'Wi-Fi', 'Aria condizionata', 'Bagno privato', 'TV'],
      hasSeaView: true,
    },
    {
      id: 2,
      name: 'Camera Comfort',
      description: 'Spaziosa camera con arredi moderni e tutti i comfort necessari. Perfetta per coppie e piccole famiglie che cercano tranquillità e relax.',
      image: 'https://images.pexels.com/photos/1743231/pexels-photo-1743231.jpeg?auto=compress&cs=tinysrgb&w=1200',
      amenities: ['Wi-Fi', 'Aria condizionata', 'Bagno privato', 'TV', 'Angolo caffè'],
      hasSeaView: false,
    },
    {
      id: 3,
      name: 'Suite Deluxe',
      description: 'La nostra suite più spaziosa con vista panoramica sul mare. Dotata di area living separata e tutti i comfort per un soggiorno indimenticabile.',
      image: 'https://images.pexels.com/photos/1457842/pexels-photo-1457842.jpeg?auto=compress&cs=tinysrgb&w=1200',
      amenities: ['Vista mare', 'Wi-Fi', 'Aria condizionata', 'Bagno privato', 'TV', 'Angolo caffè'],
      hasSeaView: true,
    },
  ];

  const getAmenityIcon = (amenity: string) => {
    switch (amenity.toLowerCase()) {
      case 'wi-fi':
        return Wifi;
      case 'aria condizionata':
        return Wind;
      case 'bagno privato':
        return Bath;
      case 'vista mare':
        return Eye;
      case 'angolo caffè':
        return Coffee;
      case 'tv':
        return Tv;
      default:
        return Wifi;
    }
  };

  return (
    <div className="pt-20">
      <div
        className="relative h-96 flex items-center justify-center"
        style={{
          backgroundImage: 'url(https://images.pexels.com/photos/271618/pexels-photo-271618.jpeg?auto=compress&cs=tinysrgb&w=1920)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-blue-900/60"></div>
        <div className="relative z-10 text-center px-4">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-4">
            Le nostre camere
          </h1>
          <p className="text-xl text-white/95">
            Scegli il comfort perfetto per il tuo soggiorno
          </p>
        </div>
      </div>

      <section className="py-20 bg-gradient-to-br from-blue-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-16">
            {rooms.map((room, index) => (
              <div
                key={room.id}
                className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${
                  index % 2 === 1 ? 'lg:flex-row-reverse' : ''
                }`}
              >
                <div className={index % 2 === 1 ? 'lg:order-2' : ''}>
                  <img
                    src={room.image}
                    alt={room.name}
                    className="w-full h-96 object-cover rounded-2xl shadow-xl"
                  />
                </div>

                <div className={index % 2 === 1 ? 'lg:order-1' : ''}>
                  <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                    {room.name}
                  </h2>
                  <p className="text-lg text-gray-700 mb-6 leading-relaxed">
                    {room.description}
                  </p>

                  <div className="mb-8">
                    <h3 className="text-xl font-semibold text-gray-900 mb-4">Servizi:</h3>
                    <div className="grid grid-cols-2 gap-4">
                      {room.amenities.map((amenity, idx) => {
                        const Icon = getAmenityIcon(amenity);
                        return (
                          <div key={idx} className="flex items-center space-x-3">
                            <div className="bg-blue-100 p-2 rounded-lg">
                              <Icon className="w-5 h-5 text-blue-600" />
                            </div>
                            <span className="text-gray-700">{amenity}</span>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  <button
                    onClick={() => onNavigate('contact')}
                    className="bg-blue-600 text-white px-8 py-4 rounded-full font-semibold hover:bg-blue-700 transition-all transform hover:scale-105 shadow-lg"
                  >
                    Prenota ora
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-gradient-to-r from-blue-600 to-blue-700">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Pronto a prenotare il tuo soggiorno?
          </h2>
          <p className="text-xl text-white/95 mb-8">
            Contattaci per disponibilità e prezzi
          </p>
          <button
            onClick={() => onNavigate('contact')}
            className="bg-white text-blue-600 px-8 py-4 rounded-full font-semibold hover:bg-blue-50 transition-all transform hover:scale-105 shadow-lg"
          >
            Contattaci
          </button>
        </div>
      </section>
    </div>
  );
}
