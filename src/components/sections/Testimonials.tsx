'use client';

import { motion } from 'framer-motion';
import { Star, Quote, TrendingUp, Users, Award } from 'lucide-react';

const Testimonials = () => {
  const testimonials = [
    {
      name: 'Marco Rossi',
      company: 'TechStart SRL',
      role: 'CEO',
      image: '/api/placeholder/60/60',
      rating: 5,
      text: 'Incredibile! In soli 3 mesi abbiamo triplicato le vendite online. Il team di Twip Agency ha trasformato completamente la nostra presenza digitale. Consigliatissimi!',
      results: '+300% vendite',
      color: 'from-blue-500 to-cyan-500',
    },
    {
      name: 'Sofia Bianchi',
      company: 'Fashion Boutique',
      role: 'Proprietaria',
      image: '/api/placeholder/60/60',
      rating: 5,
      text: 'Finalmente un\'agenzia che capisce davvero il nostro business. I risultati parlano da soli: +250% di engagement e +180% di conversioni. Non posso che ringraziarli!',
      results: '+250% engagement',
      color: 'from-purple-500 to-pink-500',
    },
    {
      name: 'Alessandro Verdi',
      company: 'Restaurant Group',
      role: 'Direttore Marketing',
      image: '/api/placeholder/60/60',
      rating: 5,
      text: 'Il ROI è stato eccezionale. Abbiamo recuperato l\'investimento in 2 mesi e ora stiamo generando profitti costanti. Il supporto è sempre disponibile e professionale.',
      results: 'ROI 400%',
      color: 'from-green-500 to-emerald-500',
    },
    {
      name: 'Giulia Neri',
      company: 'Beauty Studio',
      role: 'Fondatrice',
      image: '/api/placeholder/60/60',
      rating: 5,
      text: 'Dopo aver provato altre agenzie, Twip Agency è stata una rivelazione. Strategia chiara, esecuzione perfetta e risultati misurabili. Il nostro business è cresciuto del 400%.',
      results: '+400% crescita',
      color: 'from-orange-500 to-red-500',
    },
    {
      name: 'Roberto Ferrari',
      company: 'E-commerce Store',
      role: 'Proprietario',
      image: '/api/placeholder/60/60',
      rating: 5,
      text: 'La loro strategia sui social media ha rivoluzionato il nostro business. Da 1000 follower a 50.000 in 6 mesi, con vendite che sono aumentate del 500%. Semplicemente fantastico!',
      results: '+500% vendite',
      color: 'from-indigo-500 to-purple-500',
    },
    {
      name: 'Elena Romano',
      company: 'Fitness Center',
      role: 'Manager',
      image: '/api/placeholder/60/60',
      rating: 5,
      text: 'Professionalità e risultati eccezionali. Il team ha capito subito le nostre esigenze e ha creato una strategia su misura. I nostri clienti sono aumentati del 300%.',
      results: '+300% clienti',
      color: 'from-pink-500 to-rose-500',
    },
  ];

  const stats = [
    {
      icon: Users,
      number: '500+',
      label: 'Clienti Soddisfatti',
      color: 'text-blue-500',
    },
    {
      icon: TrendingUp,
      number: '300%',
      label: 'Crescita Media',
      color: 'text-green-500',
    },
    {
      icon: Star,
      number: '4.9/5',
      label: 'Rating Medio',
      color: 'text-yellow-500',
    },
    {
      icon: Award,
      number: '98%',
      label: 'Tasso di Soddisfazione',
      color: 'text-purple-500',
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
            Cosa dicono i nostri{' '}
            <span className="bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent shimmer">
              clienti
            </span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Non prendere la nostra parola per buona. Ascolta direttamente da chi ha già
            trasformato il proprio business con noi.
          </p>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-8 mb-16"
        >
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className={`${stat.color} mb-4`}>
                <stat.icon className="w-12 h-12 mx-auto" />
              </div>
              <div className="text-3xl font-bold text-gray-900 mb-2">
                {stat.number}
              </div>
              <div className="text-gray-600">
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>

        {/* Testimonials grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group"
            >
              <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 group-hover:-translate-y-2 h-full relative overflow-hidden">
                {/* Background gradient */}
                <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${testimonial.color} opacity-5 rounded-full -translate-y-16 translate-x-16`}></div>
                
                <div className="relative z-10">
                  {/* Quote icon */}
                  <div className={`w-12 h-12 rounded-full bg-gradient-to-r ${testimonial.color} flex items-center justify-center mb-6`}>
                    <Quote className="w-6 h-6 text-white" />
                  </div>

                  {/* Rating */}
                  <div className="flex items-center gap-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 text-yellow-400 fill-current" />
                    ))}
                  </div>

                  {/* Testimonial text */}
                  <p className="text-gray-700 leading-relaxed mb-6">
                    "{testimonial.text}"
                  </p>

                  {/* Results badge */}
                  <div className={`inline-block px-4 py-2 rounded-full bg-gradient-to-r ${testimonial.color} text-white text-sm font-semibold mb-6`}>
                    {testimonial.results}
                  </div>

                  {/* Author info */}
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-gray-200 rounded-full flex items-center justify-center">
                      <span className="text-gray-600 font-semibold">
                        {testimonial.name.split(' ').map(n => n[0]).join('')}
                      </span>
                    </div>
                    <div>
                      <div className="font-semibold text-gray-900">
                        {testimonial.name}
                      </div>
                      <div className="text-sm text-gray-600">
                        {testimonial.role}, {testimonial.company}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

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
              Unisciti ai nostri clienti soddisfatti
            </h3>
            <p className="text-lg mb-6 opacity-90">
              Anche tu puoi ottenere risultati simili. Inizia oggi il tuo percorso
              di crescita digitale.
            </p>
            <button className="px-8 py-4 bg-white text-purple-600 font-semibold rounded-full hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 shadow-lg">
              Voglio Risultati Simili
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Testimonials;
