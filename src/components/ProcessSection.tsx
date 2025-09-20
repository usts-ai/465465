import React from 'react';
import { motion } from 'framer-motion';
import { processSteps } from '../data/mockData';

const ProcessSection: React.FC = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { x: -20, opacity: 0 },
    visible: {
      x: 0,
      opacity: 1,
      transition: { duration: 0.5 }
    }
  };

  return (
    <section className="py-20 bg-blue-50 relative overflow-hidden" id="process">
      {/* Background Decorative Elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0">
        <svg 
          className="absolute top-0 right-0 text-blue-100 w-1/3 h-auto" 
          viewBox="0 0 200 200" 
          xmlns="http://www.w3.org/2000/svg"
        >
          <path 
            fill="currentColor" 
            d="M42.7,-67.2C54.9,-59.3,64.2,-46.6,71,-32.5C77.8,-18.4,82.2,-3,79.1,11C76.1,24.9,65.7,37.5,53.2,44.2C40.7,51,26.1,51.9,12.1,56.7C-2,61.5,-15.4,70.3,-28.5,69.5C-41.5,68.7,-54.2,58.3,-60.2,45.2C-66.2,32.1,-65.5,16,-64.3,0.7C-63.1,-14.5,-61.3,-29,-54.3,-39.5C-47.3,-50,-35.1,-56.5,-22.7,-64.2C-10.4,-71.9,2.2,-80.7,16.1,-80.2C30,-79.6,45.2,-69.6,42.7,-67.2Z" 
            transform="translate(100 100)" 
          />
        </svg>
        <svg 
          className="absolute bottom-0 left-0 text-blue-100 w-1/3 h-auto opacity-70" 
          viewBox="0 0 200 200" 
          xmlns="http://www.w3.org/2000/svg"
        >
          <path 
            fill="currentColor" 
            d="M45.7,-71.6C59.1,-65.3,69.9,-51.6,75.1,-36.8C80.4,-22,80.2,-5.9,76.7,8.8C73.2,23.5,66.4,36.9,56.4,46C46.4,55.2,33.1,60.1,19.7,64.5C6.3,68.9,-7.2,72.7,-19.9,70.2C-32.6,67.6,-44.4,58.8,-54.4,47.7C-64.3,36.7,-72.4,23.4,-76.3,8.3C-80.2,-6.9,-79.9,-24,-72.3,-37.1C-64.7,-50.1,-49.8,-59.1,-35.4,-64.9C-21,-70.7,-7,-73.3,7.2,-74.1C21.4,-74.9,42.8,-73.9,45.7,-71.6Z" 
            transform="translate(100 100)" 
          />
        </svg>
      </div>

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Comment obtenir votre <span className="text-blue-600">carte grise</span> ?
          </h2>
          <p className="max-w-2xl mx-auto text-gray-600 text-lg">
            Notre processus simplifié vous guide pas à pas dans votre démarche d'obtention de carte grise.
          </p>
        </motion.div>

        <motion.div 
          className="grid grid-cols-1 lg:grid-cols-5 gap-6 md:gap-4"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {processSteps.map((step, index) => (
            <motion.div
              key={step.id}
              variants={itemVariants}
              className="relative"
            >
              {/* Step Card */}
              <div className={`rounded-xl p-6 h-full flex flex-col ${
                step.completed 
                  ? 'bg-white shadow-md border-l-4 border-green-500' 
                  : index === 2 
                    ? 'bg-white shadow-md border-l-4 border-blue-500' 
                    : 'bg-white/60 shadow-sm'
              }`}>
                <div className="flex items-start mb-4">
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center text-lg font-bold mr-4 ${
                    step.completed 
                      ? 'bg-green-100 text-green-600' 
                      : index === 2 
                        ? 'bg-blue-100 text-blue-600' 
                        : 'bg-gray-100 text-gray-600'
                  }`}>
                    {step.completed ? (
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    ) : (
                      step.id
                    )}
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900">
                    {step.title}
                    {index === 2 && (
                      <span className="inline-block ml-2 px-2 py-1 bg-blue-100 text-blue-600 text-xs rounded-full">
                        En cours
                      </span>
                    )}
                  </h3>
                </div>
                <p className="text-gray-600 flex-grow">{step.description}</p>
                
                <motion.button
                  className={`mt-4 py-2 px-4 rounded-md font-medium text-sm flex items-center justify-center ${
                    step.completed 
                      ? 'bg-green-500 text-white hover:bg-green-600'
                      : index === 2
                        ? 'bg-blue-500 text-white hover:bg-blue-600'
                        : 'bg-gray-200 text-gray-600 hover:bg-gray-300'
                  }`}
                  whileHover={{ scale: step.completed || index === 2 ? 1.05 : 1 }}
                  whileTap={{ scale: step.completed || index === 2 ? 0.95 : 1 }}
                >
                  {step.completed ? 'Terminé' : index === 2 ? 'En cours' : 'À venir'}
                  {step.completed && (
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  )}
                  {index === 2 && (
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                    </svg>
                  )}
                </motion.button>
              </div>
              
              {/* Connector Line */}
              {index < processSteps.length - 1 && (
                <div className="hidden lg:block absolute top-1/2 right-0 w-full h-0.5 bg-gray-200 transform translate-x-1/2">
                  <div 
                    className={`h-full ${
                      step.completed 
                        ? 'bg-green-500' 
                        : 'bg-gray-200'
                    }`} 
                    style={{ width: step.completed ? '100%' : '0%' }}
                  ></div>
                </div>
              )}
            </motion.div>
          ))}
        </motion.div>
        
        <motion.div 
          className="mt-16 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <p className="text-gray-600 mb-6">
            Vous avez des questions sur le processus ? Notre équipe est là pour vous aider.
          </p>
          <motion.button
            className="bg-white border border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white py-3 px-8 rounded-md font-medium shadow-md inline-flex items-center transition-colors duration-300"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Contacter notre support
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 ml-2" viewBox="0 0 20 20" fill="currentColor">
              <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
            </svg>
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default ProcessSection;
