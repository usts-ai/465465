import React from 'react';
import { motion } from 'framer-motion';

const CTASection: React.FC = () => {
  return (
    <section className="py-20 bg-gray-50 relative overflow-hidden" id="contact">
      {/* Background Elements */}
      <div className="absolute inset-0 z-0">
        <div className="absolute right-0 top-0 h-64 w-64 bg-blue-400 rounded-full opacity-20 -mr-32 -mt-32 blur-3xl"></div>
        <div className="absolute left-0 bottom-0 h-80 w-80 bg-purple-400 rounded-full opacity-20 -ml-40 -mb-40 blur-3xl"></div>
      </div>
      
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="max-w-5xl mx-auto bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl overflow-hidden shadow-xl">
          <div className="grid md:grid-cols-5">
            {/* Left Column - Image */}
            <div className="md:col-span-2 relative h-60 md:h-full">
              <img 
                src="https://images.pexels.com/photos/5716016/pexels-photo-5716016.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1" 
                alt="Personne tenant un smartphone" 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-blue-900/80 to-transparent"></div>
              <div className="absolute bottom-0 left-0 p-6 text-white">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                >
                  <p className="text-xl font-semibold mb-1">Application mobile</p>
                  <p className="text-sm opacity-90">Disponible sur iOS et Android</p>
                </motion.div>
              </div>
            </div>
            
            {/* Right Column - Content */}
            <div className="md:col-span-3 p-8 md:p-12 text-white">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <h2 className="text-3xl md:text-4xl font-bold mb-4">
                  Prêt à simplifier vos démarches ?
                </h2>
                <p className="text-blue-100 text-lg mb-8">
                  Inscrivez-vous dès maintenant et obtenez votre carte grise en quelques jours seulement, sans aucun déplacement en préfecture.
                </p>
              </motion.div>
              
              <motion.form
                className="space-y-4"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2, duration: 0.6 }}
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="name" className="sr-only">Nom</label>
                    <input 
                      type="text" 
                      id="name" 
                      placeholder="Votre nom" 
                      className="w-full px-4 py-3 rounded-lg bg-white/20 border border-white/30 text-white placeholder-blue-100 focus:outline-none focus:ring-2 focus:ring-white/50"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="sr-only">Email</label>
                    <input 
                      type="email" 
                      id="email" 
                      placeholder="Votre email" 
                      className="w-full px-4 py-3 rounded-lg bg-white/20 border border-white/30 text-white placeholder-blue-100 focus:outline-none focus:ring-2 focus:ring-white/50"
                    />
                  </div>
                </div>
                
                <div>
                  <label htmlFor="phone" className="sr-only">Téléphone</label>
                  <input 
                    type="tel" 
                    id="phone" 
                    placeholder="Votre téléphone" 
                    className="w-full px-4 py-3 rounded-lg bg-white/20 border border-white/30 text-white placeholder-blue-100 focus:outline-none focus:ring-2 focus:ring-white/50"
                  />
                </div>
                
                <div className="flex items-center">
                  <input 
                    type="checkbox" 
                    id="consent" 
                    className="w-4 h-4 rounded bg-white/20 border-white/30 text-blue-600 focus:ring-blue-500"
                  />
                  <label htmlFor="consent" className="ml-2 text-sm text-blue-100">
                    J'accepte de recevoir des informations sur les services de CarteGriseExpress
                  </label>
                </div>
                
                <motion.button
                  type="submit"
                  className="w-full bg-white text-blue-700 hover:bg-blue-50 py-3 px-6 rounded-lg font-medium shadow-md flex items-center justify-center"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Commencer ma démarche
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 ml-2" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M10.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L12.586 11H5a1 1 0 110-2h7.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
                  </svg>
                </motion.button>
              </motion.form>
              
              <motion.div
                className="mt-6 text-center text-sm text-blue-100"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4, duration: 0.6 }}
              >
                <p>
                  Déjà inscrit ? <a href="#" className="text-white underline hover:text-blue-200">Connexion</a>
                </p>
              </motion.div>
            </div>
          </div>
        </div>
        
        <motion.div
          className="mt-16 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.6 }}
        >
          <h3 className="text-2xl font-bold text-gray-900 mb-4">Nos partenaires officiels</h3>
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16">
            <div className="w-24 h-12 flex items-center justify-center grayscale hover:grayscale-0 transition-all duration-300">
              <span className="text-gray-400 font-semibold">ANTS</span>
            </div>
            <div className="w-24 h-12 flex items-center justify-center grayscale hover:grayscale-0 transition-all duration-300">
              <span className="text-gray-400 font-semibold">Service-Public.fr</span>
            </div>
            <div className="w-24 h-12 flex items-center justify-center grayscale hover:grayscale-0 transition-all duration-300">
              <span className="text-gray-400 font-semibold">Préfecture</span>
            </div>
            <div className="w-24 h-12 flex items-center justify-center grayscale hover:grayscale-0 transition-all duration-300">
              <span className="text-gray-400 font-semibold">Ministère</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CTASection;
