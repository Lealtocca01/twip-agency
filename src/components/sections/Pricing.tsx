'use client';

import { motion } from 'framer-motion';
import { Check, Star, Zap, ArrowRight } from 'lucide-react';

const Pricing = () => {
  const plans = [
    {
      name: 'Starter',
      price: '€2,997',
      period: '/mese',
      description: 'Perfetto per piccole aziende che vogliono iniziare',
      features: [
        'Strategia personalizzata',
        'Gestione 2 social media',
        '10 post al mese',
        'Report mensile',
        'Supporto email',
        '1 revisione al mese'
      ],
      cta: 'Inizia Starter',
      popular: false,
      color: 'from-blue-500 to-cyan-500',
    },
    {
      name: 'Professional',
      price: '€4,997',
      period: '/mese',
      description: 'La scelta più popolare per aziende in crescita',
      features: [
        'Strategia avanzata personalizzata',
        'Gestione 4 social media',
        '20 post al mese',
        '3 campagne pubblicitarie',
        'Report settimanale',
        'Supporto prioritario',
        '2 revisioni al mese',
        'Consulenza 1-to-1 (30 min)'
      ],
      cta: 'Scegli Professional',
      popular: true,
      color: 'from-purple-500 to-pink-500',
    },
    {
      name: 'Enterprise',
      price: '€7,997',
      period: '/mese',
      description: 'Per aziende che vogliono dominare il mercato',
      features: [
        'Strategia enterprise completa',
        'Gestione illimitata social media',
        'Contenuti illimitati',
        'Campagne pubblicitarie illimitate',
        'Report giornaliero',
        'Supporto dedicato 24/7',
        'Revisioni illimitate',
        'Consulenza 1-to-1 (60 min)',
        'Account manager dedicato',
        'Analisi competitor mensile'
      ],
      cta: 'Scegli Enterprise',
      popular: false,
      color: 'from-orange-500 to-red-500',
    },
  ];

  const guarantees = [
    'Risultati garantiti in 90 giorni',
    'Soddisfatti o rimborsati al 100%',
    'Nessun contratto a lungo termine',
    'Cancellazione in qualsiasi momento'
  ];

  return (
    <section className="py-20 glossy-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-12 sm:mb-16 px-4"
        >
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4 sm:mb-6">
            Scegli il piano{' '}
            <span className="bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent shimmer">
              perfetto
            </span>{' '}
            per te
          </h2>
          <p className="text-lg sm:text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Piani flessibili progettati per crescere con il tuo business.
            <br className="hidden sm:block" />
            <span className="sm:hidden"> </span>
            Inizia subito e vedi i risultati in 30 giorni.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 mb-12 sm:mb-16">
          {plans.map((plan, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className={`relative ${plan.popular ? 'lg:scale-105' : ''}`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 z-10">
                  <div className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-6 py-2 rounded-full text-sm font-semibold flex items-center gap-2">
                    <Star className="w-4 h-4 fill-current" />
                    PIÙ POPOLARE
                  </div>
                </div>
              )}
              
              <div className={`bg-white rounded-2xl p-8 h-full shadow-lg hover:shadow-xl transition-all duration-300 ${
                plan.popular ? 'ring-2 ring-purple-500' : ''
              }`}>
                <div className="text-center mb-8">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">
                    {plan.name}
                  </h3>
                  <p className="text-gray-600 mb-6">
                    {plan.description}
                  </p>
                  
                  <div className="mb-6">
                    <span className="text-5xl font-bold text-gray-900">
                      {plan.price}
                    </span>
                    <span className="text-gray-600 text-lg">
                      {plan.period}
                    </span>
                  </div>
                </div>

                <ul className="space-y-4 mb-8">
                  {plan.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-start gap-3">
                      <Check className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>

                <button className={`w-full py-4 px-6 rounded-full font-semibold text-white transition-all duration-300 transform hover:scale-105 ${
                  plan.popular
                    ? 'bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700'
                    : 'bg-gradient-to-r from-gray-600 to-gray-700 hover:from-gray-700 hover:to-gray-800'
                }`}>
                  {plan.cta}
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Guarantees */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="bg-gradient-to-r from-green-50 to-blue-50 rounded-2xl p-8 mb-16"
        >
          <div className="text-center mb-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Le nostre garanzie
            </h3>
            <p className="text-lg text-gray-600">
              Investiamo nella tua fiducia con garanzie concrete
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {guarantees.map((guarantee, index) => (
              <div key={index} className="flex items-center gap-3">
                <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0">
                  <Check className="w-4 h-4 text-white" />
                </div>
                <span className="text-gray-700 font-medium">{guarantee}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* CTA principale */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <div className="bg-gradient-to-r from-purple-600 to-blue-600 rounded-2xl p-12 text-white">
            <h3 className="text-3xl font-bold mb-4">
              Pronto a trasformare il tuo business?
            </h3>
            <p className="text-xl mb-8 opacity-90">
              Unisciti alle centinaia di aziende che hanno già aumentato le vendite del 300%
              con il nostro approccio sistematico.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <button className="group px-8 py-4 bg-white text-purple-600 font-semibold rounded-full hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 shadow-lg flex items-center gap-2">
                Inizia Subito - È Gratis
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              
              <button className="px-8 py-4 border-2 border-white text-white font-semibold rounded-full hover:bg-white hover:text-purple-600 transition-all duration-300">
                Prenota una Chiamata
              </button>
            </div>
            
            <p className="text-sm mt-6 opacity-80">
              ⚡ Accesso immediato • Nessun impegno • Risultati garantiti
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Pricing;
