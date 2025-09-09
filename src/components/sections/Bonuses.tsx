'use client';

import { motion } from 'framer-motion';
import { Gift, BookOpen, Video, FileText, Headphones, Calendar } from 'lucide-react';

const Bonuses = () => {
  const bonuses = [
    {
      icon: BookOpen,
      title: 'Guida Completa al Marketing Digitale',
      description: 'Un ebook di 150 pagine con tutte le strategie che utilizziamo per i nostri clienti più vincenti.',
      value: '€297',
      color: 'from-blue-500 to-cyan-500',
    },
    {
      icon: Video,
      title: 'Corso Video "Social Media Mastery"',
      description: '5 ore di video training per padroneggiare Instagram, Facebook e LinkedIn come un professionista.',
      value: '€197',
      color: 'from-purple-500 to-pink-500',
    },
    {
      icon: FileText,
      title: 'Template e Checklist Professionali',
      description: 'Oltre 50 template pronti all\'uso per contenuti, campagne e analisi dei risultati.',
      value: '€147',
      color: 'from-green-500 to-emerald-500',
    },
    {
      icon: Headphones,
      title: 'Consulenza 1-to-1 (60 min)',
      description: 'Una sessione privata con il nostro CEO per analizzare la tua situazione e definire la strategia.',
      value: '€297',
      color: 'from-orange-500 to-red-500',
    },
    {
      icon: Calendar,
      title: 'Accesso al Gruppo Privato VIP',
      description: 'Entra nella community esclusiva dove condividiamo aggiornamenti, strategie e rispondiamo alle tue domande.',
      value: '€97',
      color: 'from-indigo-500 to-purple-500',
    },
  ];

  const totalValue = bonuses.reduce((sum, bonus) => sum + parseInt(bonus.value.replace('€', '')), 0);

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
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-gradient-to-r from-purple-100 to-blue-100 text-purple-800 text-sm font-medium mb-4 sm:mb-6">
            <Gift className="w-4 h-4 mr-2" />
            BONUS ESCLUSIVI
          </div>
          
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4 sm:mb-6">
            Regali di valore{' '}
            <span className="bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent shimmer">
              €{totalValue}
            </span>
          </h2>
          <p className="text-lg sm:text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Quando investi nel nostro servizio, ricevi immediatamente accesso a questi bonus
            che da soli valgono più del tuo investimento.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 mb-12">
          {bonuses.map((bonus, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group"
            >
              <div className="bg-white rounded-2xl p-8 h-full shadow-lg hover:shadow-xl transition-all duration-300 group-hover:-translate-y-2 relative overflow-hidden">
                {/* Background gradient */}
                <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${bonus.color} opacity-5 rounded-full -translate-y-16 translate-x-16`}></div>
                
                <div className="relative z-10">
                  <div className={`w-16 h-16 rounded-2xl bg-gradient-to-r ${bonus.color} flex items-center justify-center mb-6`}>
                    <bonus.icon className="w-8 h-8 text-white" />
                  </div>
                  
                  <h3 className="text-xl font-bold text-gray-900 mb-4">
                    {bonus.title}
                  </h3>
                  
                  <p className="text-gray-600 mb-6 leading-relaxed">
                    {bonus.description}
                  </p>
                  
                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-bold text-gray-900">
                      {bonus.value}
                    </span>
                    <span className="text-sm text-green-600 font-semibold bg-green-100 px-3 py-1 rounded-full">
                      GRATIS
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Value summary */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="bg-white rounded-2xl p-8 shadow-lg max-w-4xl mx-auto"
        >
          <div className="text-center">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">
              Valore Totale dei Bonus
            </h3>
            
            <div className="flex items-center justify-center gap-8 mb-8">
              <div className="text-center">
                <div className="text-4xl font-bold text-gray-400 line-through">
                  €{totalValue}
                </div>
                <div className="text-sm text-gray-500">Valore normale</div>
              </div>
              
              <div className="text-6xl text-gray-300">→</div>
              
              <div className="text-center">
                <div className="text-5xl font-bold text-green-600">
                  €0
                </div>
                <div className="text-sm text-gray-500">Per te oggi</div>
              </div>
            </div>
            
            <p className="text-lg text-gray-600 mb-6">
              Risparmi <strong>€{totalValue}</strong> ricevendo immediatamente accesso a tutti questi bonus
              quando investi nel nostro servizio principale.
            </p>
            
            <div className="bg-gradient-to-r from-green-50 to-blue-50 rounded-xl p-6">
              <p className="text-lg font-semibold text-gray-900">
                ⚡ Accesso Immediato
              </p>
              <p className="text-gray-600">
                Ricevi tutti i bonus non appena completi l'acquisto. Nessuna attesa, nessun problema.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Bonuses;
