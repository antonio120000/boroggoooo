import { Eye, Home, Users, Waves } from 'lucide-react';

export default function HouseSection() {
  const features = [
    { icon: Eye, text: 'Vista mare' },
    { icon: Home, text: 'Ambiente tranquillo' },
    { icon: Users, text: 'Ideale per coppie e famiglie' },
    { icon: Waves, text: 'Vicino alle spiagge' },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Un angolo di pace sul litorale di Sciacca
            </h2>
            <p className="text-lg text-gray-700 mb-8 leading-relaxed">
              Il Borgo Marino Litorale Salus è una casa al mare immersa nella tranquillità della costa di Sciacca,
              pensata per chi desidera staccare dalla routine e ritrovare benessere e serenità.
            </p>
            <p className="text-lg text-gray-700 mb-8 leading-relaxed">
              A pochi passi dal mare, la struttura unisce comfort moderni e autenticità siciliana,
              offrendo un'esperienza intima e rilassante.
            </p>
            <div className="grid grid-cols-2 gap-4">
              {features.map((feature, index) => (
                <div key={index} className="flex items-center space-x-3">
                  <div className="bg-blue-100 p-3 rounded-lg">
                    <feature.icon className="w-6 h-6 text-blue-600" />
                  </div>
                  <span className="text-gray-700 font-medium">{feature.text}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-4">
              <img
                src="https://images.pexels.com/photos/1637859/pexels-photo-1637859.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Vista casa"
                className="w-full h-64 object-cover rounded-lg shadow-lg"
              />
              <img
                src="https://images.pexels.com/photos/2869499/pexels-photo-2869499.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Terrazza"
                className="w-full h-48 object-cover rounded-lg shadow-lg"
              />
            </div>
            <div className="space-y-4 mt-8">
              <img
                src="https://images.pexels.com/photos/457881/pexels-photo-457881.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Vista mare"
                className="w-full h-48 object-cover rounded-lg shadow-lg"
              />
              <img
                src="https://images.pexels.com/photos/1450353/pexels-photo-1450353.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Esterno"
                className="w-full h-64 object-cover rounded-lg shadow-lg"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
