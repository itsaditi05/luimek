import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sun, Check, ArrowRight } from 'lucide-react';

const lightingModes = [
  {
    id: 'warm',
    name: 'Warm White',
    temp: '3000K',
    color: 'rgba(255, 147, 41, 0.4)', 
    description: "Cozy and inviting. Perfect for bedrooms and living rooms.",
    benefit: "Relaxation"
  },
  {
    id: 'neutral',
    name: 'Neutral White',
    temp: '4000K',
    color: 'rgba(255, 255, 255, 0.1)', 
    description: "Clean and natural. Mimics daylight, ideal for grooming.",
    benefit: "True Color"
  },
  {
    id: 'cool',
    name: 'Cool White',
    temp: '6500K',
    color: 'rgba(200, 230, 255, 0.4)', 
    description: "Bright and crisp. Enhances concentration for study.",
    benefit: "Focus"
  }
];

const MoodLighting = () => {
  const [activeMode, setActiveMode] = useState(lightingModes[0]);

  return (
    <section className="relative w-full h-[85vh] md:h-[700px] bg-gray-900 overflow-hidden">
      
      {/* 1. Background Image Layer */}
      <div className="absolute inset-0 transition-all duration-700 ease-in-out">
        <img 
          src="https://jrtinteriors.com/wp-content/uploads/2025/02/The-Importance-of-Lighting-in-Interior-Design.jpg" 
          alt="Room Interior" 
          className="w-full h-full object-cover object-center"
        />
        
        {/* Color Tint Overlay */}
        <div 
            className="absolute inset-0 transition-colors duration-700 mix-blend-multiply"
            style={{ backgroundColor: activeMode.color }}
        ></div>
        
        {/* Light Gradient on Mobile to make text pop but keep image visible */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent md:hidden"></div>
      </div>

      {/* 2. Compact Control Panel */}
      <div className="absolute inset-0 flex flex-col justify-end items-center pb-6 px-4 md:justify-center md:px-20 pointer-events-none">
        
        <div className="
            w-full max-w-lg 
            bg-black/30 backdrop-blur-md 
            border border-white/20 
            p-5 md:p-8 
            rounded-2xl 
            shadow-2xl pointer-events-auto text-white transition-all
        ">
          
          {/* Header */}
          <div className="mb-4">
            <h2 className="text-xl md:text-3xl font-bold">Set The Mood</h2>
            {/* Mobile par subtext hide kar diya taaki image zyada dikhe */}
            <p className="hidden md:block text-gray-200 text-sm mt-2">Explore our 3CCT lighting with adjustable colour temperatures.</p>
          </div>

          {/* Buttons Stack */}
          <div className="space-y-3">
            {lightingModes.map((mode) => (
              <div 
                key={mode.id}
                onClick={() => setActiveMode(mode)}
                className={`cursor-pointer border rounded-xl overflow-hidden transition-all duration-300 ${
                  activeMode.id === mode.id 
                  ? 'bg-white text-gray-900 border-white scale-[1.02] shadow-lg' 
                  : 'bg-white/5 border-white/10 hover:bg-white/10 text-white'
                }`}
              >
                <div className="p-3 flex justify-between items-center">
                    <div className="flex items-center gap-3">
                        <Sun size={18} className={activeMode.id === mode.id ? "text-yellow-600" : "text-gray-300"} />
                        <span className="font-semibold text-sm md:text-lg">{mode.name}</span>
                    </div>
                    {activeMode.id === mode.id && <span className="text-[10px] md:text-xs font-bold bg-black/10 px-2 py-1 rounded">{mode.temp}</span>}
                </div>

                {/* Expanded Content - Logic Changed for Mobile */}
                <AnimatePresence>
                    {activeMode.id === mode.id && (
                        <motion.div 
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            className="bg-gray-50 text-gray-800 px-3 md:px-4 pb-2 md:pb-3 text-xs md:text-sm"
                        >
                            {/* Desktop: Show line + Description */}
                            <div className="hidden md:block">
                                <hr className="border-gray-200 mb-2" />
                                <p className="mb-1">{mode.description}</p>
                            </div>
                            
                            {/* Mobile & Desktop: Show Benefit Tag Only */}
                            <div className="flex items-center gap-2 font-medium text-yellow-700 mt-1 md:mt-2">
                                <Check size={12} /> <span className="uppercase tracking-wide font-bold">{mode.benefit}</span>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
              </div>
            ))}
          </div>

          <button className="w-full mt-5 bg-yellow-500 hover:bg-yellow-400 text-black font-bold py-3 rounded-xl flex items-center justify-center gap-2 transition text-sm">
            View Smart Products <ArrowRight size={16} />
          </button>

        </div>
      </div>

    </section>
  );
};

export default MoodLighting;