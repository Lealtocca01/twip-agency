'use client';

import { motion } from 'framer-motion';
import { Search, Target, Rocket, BarChart3, CheckCircle } from 'lucide-react';

const HowItWorks = () => {
  const steps = [
    {
      number: '01',
      icon: Search,
      title: 'Analisi Strategica',
      description: 'Studiamo il tuo business, i tuoi competitor e il tuo mercato di riferimento per creare una strategia personalizzata.',
      details: [
        'Audit completo del tuo brand',
        'Analisi della concorrenza',
        'Identificazione del target audience',
        'Definizione degli obiettivi'
      ],
      color: 'from-blue-500 to-cyan-500',
    },
    {
      number: '02',
      icon: Target,
      title: 'Strategia Personalizzata',
      description: 'Sviluppiamo un piano d\'azione dettagliato con canali, contenuti e timeline specifici per il tuo business.',
      details: [
        'Piano editoriale personalizzato',
        'Strategia sui social media',
        'Campagne pubblicitarie mirate',
        'Timeline di implementazione'
      ],
      color: 'from-purple-500 to-pink-500',
    },
    {
      number: '03',
      icon: Rocket,
      title: 'Implementazione',
      description: 'Il nostro team di esperti mette in pratica la strategia con contenuti di alta qualità e campagne ottimizzate.',
      details: [
        'Creazione contenuti professionali',
        'Gestione campagne pubblicitarie',
        'Ottimizzazione continua',
        'Monitoraggio performance'
      ],
      color: 'from-green-500 to-emerald-500',
    },
    {
      number: '04',
      icon: BarChart3,
      title: 'Risultati Misurabili',
      description: 'Monitoriamo costantemente i risultati e ottimizziamo per massimizzare il ROI del tuo investimento.',
      details: [
        'Report dettagliati mensili',
        'Analisi delle performance',
        'Ottimizzazioni continue',
        'Crescita sostenibile'
      ],
      color: 'from-orange-500 to-red-500',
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
          className="text-center mb-12 sm:mb-16 px-4"
        >
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4 sm:mb-6">
            Come funziona il nostro{' '}
            <span className="bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent shimmer">
              processo
            </span>
          </h2>
          <p className="text-lg sm:text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Un approccio sistematico e collaudato che ha già aiutato centinaia di aziende
            a raggiungere i loro obiettivi di crescita.
          </p>
        </motion.div>

        <div className="space-y-12 sm:space-y-16">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              viewport={{ once: true }}
              className={`flex flex-col lg:flex-row items-center gap-8 sm:gap-12 ${
                index % 2 === 1 ? 'lg:flex-row-reverse' : ''
              }`}
            >
              {/* Content */}
              <div className="flex-1 space-y-4 sm:space-y-6 px-4 lg:px-0">
                <div className="flex items-center gap-3 sm:gap-4">
                  <div className={`w-12 h-12 sm:w-16 sm:h-16 rounded-full bg-gradient-to-r ${step.color} flex items-center justify-center text-white font-bold text-lg sm:text-xl`}>
                    {step.number}
                  </div>
                  <div className={`w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-gradient-to-r ${step.color} flex items-center justify-center`}>
                    <step.icon className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                  </div>
                </div>

                <h3 className="text-xl sm:text-2xl lg:text-3xl font-bold text-white">
                  {step.title}
                </h3>

                <p className="text-base sm:text-lg text-gray-300 leading-relaxed">
                  {step.description}
                </p>

                <ul className="space-y-2 sm:space-y-3">
                  {step.details.map((detail, detailIndex) => (
                    <li key={detailIndex} className="flex items-center gap-3">
                      <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 text-green-500 flex-shrink-0" />
                      <span className="text-sm sm:text-base text-gray-300">{detail}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Visual */}
              <div className="flex-1 px-4 lg:px-0">
                <div className={`w-full h-64 sm:h-80 rounded-2xl bg-gradient-to-br ${step.color} p-6 sm:p-8 flex items-center justify-center relative overflow-hidden`}>
                  <div className="absolute inset-0 bg-white/10 backdrop-blur-sm"></div>
                  <div className="relative z-10 text-center text-white">
                    <step.icon className="w-16 h-16 sm:w-24 sm:h-24 mx-auto mb-3 sm:mb-4 opacity-80" />
                    <h4 className="text-lg sm:text-2xl font-bold mb-2">{step.title}</h4>
                    <p className="text-sm sm:text-lg opacity-90">Step {step.number}</p>
                  </div>
                  
                  {/* Decorative elements */}
                  <div className="absolute top-4 right-4 w-16 h-16 sm:w-20 sm:h-20 bg-white/20 rounded-full"></div>
                  <div className="absolute bottom-4 left-4 w-12 h-12 sm:w-16 sm:h-16 bg-white/20 rounded-full"></div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="text-center mt-12 sm:mt-16 px-4"
        >
          <div className="bg-gradient-to-r from-purple-600 to-blue-600 rounded-2xl p-6 sm:p-8 text-white">
            <h3 className="text-xl sm:text-2xl font-bold mb-4">
              Pronto a iniziare il tuo percorso di crescita?
            </h3>
            <p className="text-base sm:text-lg mb-6 opacity-90 leading-relaxed">
              Unisciti alle centinaia di aziende che hanno già trasformato il loro business
              con il nostro approccio sistematico.
            </p>
            <button className="w-full sm:w-auto px-6 sm:px-8 py-4 bg-white text-purple-600 font-semibold rounded-full hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 shadow-lg text-base sm:text-lg">
              Inizia Subito - È Gratis
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default HowItWorks;
