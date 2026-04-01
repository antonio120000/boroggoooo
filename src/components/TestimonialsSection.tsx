import { Star, Quote } from 'lucide-react';

export default function TestimonialsSection() {
  const testimonials = [
    {
      name: 'Marco e Giulia',
      location: 'Milano',
      text: 'Un soggiorno indimenticabile! La casa è accogliente e la vista sul mare è spettacolare. Sciacca è un gioiello nascosto della Sicilia.',
      rating: 5,
    },
    {
      name: 'Anna R.',
      location: 'Roma',
      text: 'Pace e tranquillità assolute. Perfetto per staccare dalla routine quotidiana. La posizione è ideale per esplorare la costa.',
      rating: 5,
    },
    {
      name: 'Francesco P.',
      location: 'Torino',
      text: 'Ospitalità eccellente e location da sogno. Le spiagge sono meravigliose e il centro storico vale assolutamente una visita.',
      rating: 5,
    },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Cosa dicono i nostri ospiti
          </h2>
          <p className="text-lg text-gray-700">
            Esperienze autentiche raccontate da chi ha già soggiornato da noi
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-blue-50 to-white p-8 rounded-2xl shadow-md hover:shadow-xl transition-all"
            >
              <Quote className="w-10 h-10 text-blue-400 mb-4" />
              <div className="flex mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-amber-400 text-amber-400" />
                ))}
              </div>
              <p className="text-gray-700 mb-6 leading-relaxed italic">
                "{testimonial.text}"
              </p>
              <div className="border-t pt-4">
                <p className="font-semibold text-gray-900">{testimonial.name}</p>
                <p className="text-sm text-gray-600">{testimonial.location}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
