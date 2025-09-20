import React from 'react';
import { motion } from 'framer-motion';

const HeroSection: React.FC = () => {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.pexels.com/photos/3806753/pexels-photo-3806753.jpeg?auto=compress&cs=tinysrgb&w=1920" 
          alt="Voiture sur la route" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-blue-900/80 via-blue-800/70 to-purple-800/60"></div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 md:px-6 relative z-10 pt-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <motion.div
            className="text-white"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="bg-blue-500 text-white text-sm px-3 py-1 rounded-full inline-block mb-4"
            >
              Simplifiez vos démarches administratives
            </motion.div>
            
            <motion.h1
              className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.6 }}
            >
              Obtenez votre carte grise <span className="text-blue-400">sans stress</span>
            </motion.h1>
            
            <motion.p
              className="text-lg md:text-xl text-gray-100 mb-8 max-w-lg"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.6 }}
            >
              Solution 100% en ligne pour les particuliers et les professionnels. 
              Téléchargez vos documents, payez en ligne et recevez votre carte grise en quelques jours.
            </motion.p>
            
            <motion.div
              className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.6 }}
            >
              <motion.button
                className="bg-blue-600 hover:bg-blue-700 text-white py-3 px-6 rounded-md font-medium shadow-lg flex items-center justify-center"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Commencer ma démarche
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 ml-2" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M10.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L12.586 11H5a1 1 0 110-2h7.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
              </motion.button>
              <motion.button
                className="bg-white/20 backdrop-blur-sm border border-white/30 hover:bg-white/30 text-white py-3 px-6 rounded-md font-medium shadow-lg flex items-center justify-center"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Comment ça marche ?
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 ml-2" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
                </svg>
              </motion.button>
            </motion.div>
            
            <motion.div
              className="mt-8 flex items-center"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.2, duration: 0.6 }}
            >
              <div className="flex -space-x-2">
                {[1, 2, 3, 4].map((index) => (
                  <div key={index} className="w-8 h-8 rounded-full border-2 border-white overflow-hidden">
                    <img 
                      src={`https://images.pexels.com/photos/${1000000 + index * 30}/pexels-photo-${1000000 + index * 30}.jpeg?auto=compress&cs=tinysrgb&w=60`} 
                      alt="User" 
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = "https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=60";
                      }}
                    />
                  </div>
                ))}
              </div>
              <div className="ml-4 text-sm text-gray-200">
                <span className="font-bold text-white">+1 500</span> personnes nous ont déjà fait confiance
              </div>
            </motion.div>
          </motion.div>

          <motion.div
            className="hidden md:block"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.6, duration: 0.8 }}
          >
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 shadow-xl border border-white/20 relative">
              <div className="absolute -top-4 -right-4 bg-blue-500 text-white text-xs px-3 py-1 rounded-full">
                Processus simplifié
              </div>
              <h3 className="text-white text-lg font-semibold mb-4">Suivez votre demande en temps réel</h3>
              
              <div className="space-y-4 relative">
                {[
                  { step: 1, title: 'Création du compte', status: 'completed', date: '18/09/2025' },
                  { step: 2, title: 'Documents envoyés', status: 'completed', date: '19/09/2025' },
                  { step: 3, title: 'Vérification des documents', status: 'in-progress', date: '20/09/2025' },
                  { step: 4, title: 'Paiement', status: 'pending', date: '- -' },
                  { step: 5, title: 'Édition carte grise', status: 'pending', date: '- -' }
                ].map((item, index) => (
                  <div key={index} className="flex items-center">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center mr-3 ${
                      item.status === 'completed' 
                        ? 'bg-green-500 text-white' 
                        : item.status === 'in-progress' 
                          ? 'bg-blue-500 text-white' 
                          : 'bg-white/20 text-white/60'
                    }`}>
                      {item.status === 'completed' ? (
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                      ) : (
                        item.step
                      )}
                    </div>
                    <div className="flex-1">
                      <div className="flex justify-between">
                        <p className="text-white font-medium">{item.title}</p>
                        <p className="text-white/70 text-sm">{item.date}</p>
                      </div>
                      {index < 4 && (
                        <div className="ml-3.5 mt-1 mb-1 w-0.5 h-3 bg-white/20"></div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="mt-6">
                <div className="bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-md font-medium shadow-md text-center cursor-pointer">
                  Accéder à mon espace
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Animated Scroll Indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.5, duration: 0.6 }}
      >
        <motion.div
          className="w-8 h-12 rounded-full border-2 border-white flex items-center justify-center"
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
        >
          <motion.div
            className="w-1.5 h-3 bg-white rounded-full"
            animate={{ y: [0, 6, 0] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
          />
        </motion.div>
      </motion.div>
    </section>
  );
};

export default HeroSection;
