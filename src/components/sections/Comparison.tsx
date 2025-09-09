'use client';

import { motion } from 'framer-motion';
import { Check, X, Star, Zap } from 'lucide-react';

const Comparison = () => {
  const features = [
    {
      feature: 'Strategia personalizzata',
      us: true,
      competitor1: false,
      competitor2: 'Basic',
    },
    {
      feature: 'Gestione completa social media',
      us: true,
      competitor1: true,
      competitor2: 'Limitata',
    },
    {
      feature: 'Campagne pubblicitarie ottimizzate',
      us: true,
      competitor1: false,
      competitor2: 'Standard',
    },
    {
      feature: 'Report dettagliati settimanali',
      us: true,
      competitor1: 'Mensili',
      competitor2: 'Mensili',
    },
    {
      feature: 'Consulenza 1-to-1 inclusa',
      us: true,
      competitor1: false,
      competitor2: false,
    },
    {
      feature: 'Supporto 24/7',
      us: true,
      competitor1: '9-17',
      competitor2: 'Email only',
    },
    {
      feature: 'Risultati garantiti in 90 giorni',
      us: true,
      competitor1: false,
      competitor2: false,
    },
    {
      feature: 'Cancellazione in qualsiasi momento',
      us: true,
      competitor1: false,
      competitor2: 'Con penale',
    },
    {
      feature: 'Accesso a bonus esclusivi',
      us: true,
      competitor1: false,
      competitor2: false,
    },
  ];

  const competitors = [
    {
      name: 'Noi',
      logo: 'TWIP',
      rating: 5.0,
      reviews: '500+',
      price: 'Da €2,997',
      color: 'from-purple-500 to-blue-500',
      textColor: 'text-purple-600',
    },
    {
      name: 'Competitor A',
      logo: 'CA',
      rating: 3.8,
      reviews: '200+',
      price: 'Da €3,500',
      color: 'from-gray-400 to-gray-500',
      textColor: 'text-gray-600',
    },
    {
      name: 'Competitor B',
      logo: 'CB',
      rating: 4.2,
      reviews: '150+',
      price: 'Da €4,200',
      color: 'from-orange-400 to-red-500',
      textColor: 'text-orange-600',
    },
  ];

  return (
    <section className="py-20 glossy-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6">
            Perché scegliere{' '}
            <span className="bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent shimmer">
              noi
            </span>{' '}
            invece della concorrenza?
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Non tutte le agenzie di marketing sono uguali. Ecco perché i nostri clienti
            ci scelgono rispetto ai competitor.
          </p>
        </motion.div>

        {/* Competitor headers */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {competitors.map((competitor, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className={`bg-white rounded-2xl p-6 text-center shadow-lg ${
                index === 0 ? 'ring-2 ring-purple-500' : ''
              }`}
            >
              <div className={`w-16 h-16 rounded-full bg-gradient-to-r ${competitor.color} flex items-center justify-center text-white font-bold text-xl mx-auto mb-4`}>
                {competitor.logo}
              </div>
              
              <h3 className={`text-xl font-bold ${competitor.textColor} mb-2`}>
                {competitor.name}
              </h3>
              
              <div className="flex items-center justify-center gap-1 mb-2">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-4 h-4 ${
                      i < Math.floor(competitor.rating)
                        ? 'text-yellow-400 fill-current'
                        : 'text-gray-300'
                    }`}
                  />
                ))}
                <span className="ml-2 text-sm text-gray-600">
                  {competitor.rating} ({competitor.reviews} recensioni)
                </span>
              </div>
              
              <div className="text-2xl font-bold text-gray-900">
                {competitor.price}
              </div>
              
              {index === 0 && (
                <div className="mt-4 inline-flex items-center px-3 py-1 rounded-full bg-green-100 text-green-800 text-sm font-semibold">
                  <Zap className="w-4 h-4 mr-1" />
                  CONSIGLIATO
                </div>
              )}
            </motion.div>
          ))}
        </div>

        {/* Comparison table */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="bg-white rounded-2xl shadow-lg overflow-hidden"
        >
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">
                    Caratteristiche
                  </th>
                  {competitors.map((competitor, index) => (
                    <th
                      key={index}
                      className={`px-6 py-4 text-center text-sm font-semibold ${
                        index === 0 ? 'text-purple-600' : 'text-gray-900'
                      }`}
                    >
                      {competitor.name}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {features.map((feature, featureIndex) => (
                  <tr key={featureIndex} className="hover:bg-gray-50">
                    <td className="px-6 py-4 text-sm font-medium text-gray-900">
                      {feature.feature}
                    </td>
                    {[feature.us, feature.competitor1, feature.competitor2].map((value, valueIndex) => (
                      <td key={valueIndex} className="px-6 py-4 text-center">
                        {typeof value === 'boolean' ? (
                          value ? (
                            <Check className="w-5 h-5 text-green-500 mx-auto" />
                          ) : (
                            <X className="w-5 h-5 text-red-500 mx-auto" />
                          )
                        ) : (
                          <span className="text-sm text-gray-600">{value}</span>
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <div className="bg-gradient-to-r from-purple-600 to-blue-600 rounded-2xl p-8 text-white">
            <h3 className="text-2xl font-bold mb-4">
              La scelta è ovvia, no?
            </h3>
            <p className="text-lg mb-6 opacity-90">
              Più valore, più risultati, più supporto. E tutto questo a un prezzo migliore
              rispetto alla concorrenza.
            </p>
            <button className="px-8 py-4 bg-white text-purple-600 font-semibold rounded-full hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 shadow-lg">
              Scegli la Migliore - Inizia Oggi
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Comparison;
