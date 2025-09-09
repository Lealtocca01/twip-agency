'use client';

import { motion } from 'framer-motion';
import { AlertTriangle, TrendingDown, Clock, DollarSign } from 'lucide-react';

const Pain = () => {
  const painPoints = [
    {
      icon: TrendingDown,
      title: 'Vendite in calo',
      description: 'Le tue vendite stanno diminuendo e non sai come invertire la tendenza',
      color: 'text-red-500',
      bgColor: 'bg-red-50',
    },
    {
      icon: Clock,
      title: 'Tempo perso',
      description: 'Passi ore sui social senza ottenere risultati concreti e misurabili',
      color: 'text-orange-500',
      bgColor: 'bg-orange-50',
    },
    {
      icon: DollarSign,
      title: 'Soldi sprecati',
      description: 'Investi in pubblicità che non porta clienti qualificati e conversioni',
      color: 'text-yellow-500',
      bgColor: 'bg-yellow-50',
    },
    {
      icon: AlertTriangle,
      title: 'Concorrenza agguerrita',
      description: 'I tuoi competitor dominano i primi risultati di ricerca e social',
      color: 'text-purple-500',
      bgColor: 'bg-purple-50',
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
            Ti riconosci in questi{' '}
            <span className="text-red-400">problemi</span>?
          </h2>
          <p className="text-lg sm:text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Se stai leggendo questo, probabilmente stai affrontando una o più di queste sfide.
            <br className="hidden sm:block" />
            <span className="sm:hidden"> </span>
            <strong>Non sei solo</strong> - e soprattutto, <strong>c'è una soluzione</strong>.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {painPoints.map((point, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group"
            >
              <div className="bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-2xl p-6 sm:p-8 h-full transition-all duration-300 group-hover:shadow-lg group-hover:-translate-y-2 group-hover:bg-gray-800/70">
                <div className={`${point.color} mb-4 sm:mb-6`}>
                  <point.icon className="w-10 h-10 sm:w-12 sm:h-12" />
                </div>
                
                <h3 className="text-lg sm:text-xl font-bold text-white mb-3 sm:mb-4">
                  {point.title}
                </h3>
                
                <p className="text-sm sm:text-base text-gray-300 leading-relaxed">
                  {point.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Call to action */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="text-center mt-12 sm:mt-16 px-4"
        >
          <div className="bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-2xl p-6 sm:p-8 shadow-lg max-w-4xl mx-auto">
            <h3 className="text-xl sm:text-2xl font-bold text-white mb-4">
              Basta perdere tempo e soldi!
            </h3>
            <p className="text-base sm:text-lg text-gray-300 mb-6 leading-relaxed">
              È ora di trasformare questi problemi in opportunità di crescita.
              <br className="hidden sm:block" />
              <span className="sm:hidden"> </span>
              Scopri come possiamo aiutarti a risolverli definitivamente.
            </p>
            <button className="w-full sm:w-auto px-6 sm:px-8 py-4 bg-gradient-to-r from-red-500 to-orange-500 text-white font-semibold rounded-full hover:from-red-600 hover:to-orange-600 transition-all duration-300 transform hover:scale-105 shadow-lg text-base sm:text-lg">
              Voglio Risolvere Questi Problemi
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Pain;
