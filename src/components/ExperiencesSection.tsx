import { Waves, UtensilsCrossed, Landmark, Ship, Droplets, PartyPopper } from 'lucide-react';

export default function ExperiencesSection() {
  const experiences = [
    {
      icon: Waves,
      title: 'Relax in spiagge incontaminate',
      description: 'Spiagge dorate e acque cristalline a pochi passi',
    },
    {
      icon: UtensilsCrossed,
      title: 'Cucina tipica siciliana',
      description: 'Ristoranti locali e sapori autentici',
    },
    {
      icon: Landmark,
      title: 'Centro storico e monumenti',
      description: 'Visite culturali nel cuore di Sciacca',
    },
    {
      icon: Ship,
      title: 'Escursioni in mare',
      description: 'Attività nautiche e avventure all\'aperto',
    },
    {
      icon: Droplets,
      title: 'Terme e benessere',
      description: 'Acque termali naturali e relax totale',
    },
    {
      icon: PartyPopper,
      title: 'Eventi e tradizioni',
      description: 'Scopri le feste locali e la cultura siciliana',
    },
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-blue-50 to-amber-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Vivi Sciacca: esperienze autentiche
          </h2>
          <p className="text-lg text-gray-700 max-w-3xl mx-auto">
            Sciacca offre un mix unico di mare, cultura e tradizione, capace di regalare
            esperienze autentiche in ogni stagione.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {experiences.map((experience, index) => (
            <div
              key={index}
              className="bg-white rounded-xl p-8 shadow-md hover:shadow-xl transition-all transform hover:-translate-y-1"
            >
              <div className="bg-gradient-to-br from-blue-500 to-blue-600 w-16 h-16 rounded-lg flex items-center justify-center mb-6">
                <experience.icon className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                {experience.title}
              </h3>
              <p className="text-gray-600">
                {experience.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
