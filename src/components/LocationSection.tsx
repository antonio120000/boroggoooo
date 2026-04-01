export default function LocationSection() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="order-2 lg:order-1">
            <img
              src="https://images.pexels.com/photos/2869695/pexels-photo-2869695.jpeg?auto=compress&cs=tinysrgb&w=1200"
              alt="Centro storico di Sciacca"
              className="w-full h-[500px] object-cover rounded-2xl shadow-2xl"
            />
          </div>

          <div className="order-1 lg:order-2">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Sciacca: tra mare, storia e tradizione
            </h2>
            <div className="space-y-4 text-lg text-gray-700 leading-relaxed">
              <p>
                Sciacca è una delle perle della Sicilia sud-occidentale, famosa per il suo mare cristallino,
                le tradizioni marinare e il suo affascinante centro storico.
              </p>
              <p>
                Passeggiando tra le sue vie si scoprono botteghe artigiane, chiese storiche e scorci
                panoramici unici.
              </p>
              <p>
                La città è anche rinomata per le sue terme naturali e per un'atmosfera autentica e accogliente.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
