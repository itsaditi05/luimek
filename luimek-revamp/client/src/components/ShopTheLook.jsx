import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, X } from 'lucide-react';

const hotspots = [
  { 
    id: 1, 
    name: "Modern Pendant Light", 
    price: "₹3,500", 
    top: "32%", 
    left: "49%",
    description: "Elegant centerpiece for dining"
  },
  { 
    id: 2, 
    name: "Minimalist Floor Lamp", 
    price: "₹2,800", 
    top: "62%", 
    left: "83%",
    description: "Warm corner lighting with fabric shade"
  },
  { 
    id: 3, 
    name: "Adjustable Track Light", 
    price: "₹1,500", 
    top: "12%", 
    left: "43%",
    description: "Focused lighting for art and spaces"
  },
  { 
    id: 4, 
    name: "Recessed COB Spotlight", 
    price: "₹650", 
    top: "10%", 
    left: "62%",
    description: "High-intensity, glare-free ceiling light"
  },
  { 
    id: 5, 
    name: "LED Profile Light", 
    price: "₹450 / m", 
    top: "5%", 
    left: "75%",
    description: "Seamless cove lighting for ambiance"
  },
  { 
    id: 6, 
    name: "Geometric Wall Sconce", 
    price: "₹1,800", 
    top: "35%", 
    left: "77%",
    description: "Modern accent light for walls"
  },
  { 
    id: 7, 
    name: "Under-Cabinet LED Strip", 
    price: "₹350 / m", 
    top: "53%", 
    left: "37%",
    description: "Functional task lighting for counters"
  }
];

const ShopTheLook = () => {
  const [activeId, setActiveId] = useState(null);

  // Close when clicking outside (optional enhancement)
  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) setActiveId(null);
  };

  return (
    <section className="w-full bg-white py-12 md:py-20 px-4 md:px-10" onClick={handleBackdropClick}>
      
      <div className="text-center mb-8 md:mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900">Shop The Look</h2>
        <p className="text-gray-600 mt-2 text-sm md:text-base">Tap on the points to view products</p>
        <div className="w-16 h-1 bg-yellow-500 mx-auto mt-4 rounded-full"></div>
      </div>

      {/* Main Image Container */}
      <div className="relative max-w-6xl mx-auto rounded-xl overflow-hidden shadow-2xl bg-gray-900">
        
        {/* Placeholder Image - Ensure this path works */}
        <img 
          src="/home/ShopTheLook.png" 
          alt="Dining Room with multiple lights" 
          className="w-full h-auto min-h-[300px] object-cover"
        />

        {/* Hotspots Overlay */}
        {hotspots.map((spot) => (
          <div 
            key={spot.id}
            className="absolute"
            style={{ top: spot.top, left: spot.left }}
          >
            {/* The Pulsing Dot Button */}
            <button 
              onClick={(e) => {
                e.stopPropagation(); // Stop click from closing
                setActiveId(activeId === spot.id ? null : spot.id);
              }}
              className="relative w-8 h-8 md:w-10 md:h-10 flex items-center justify-center -translate-x-1/2 -translate-y-1/2 group"
            >
              <span className={`absolute inline-flex h-full w-full rounded-full bg-white opacity-50 ${activeId === spot.id ? 'animate-none scale-125' : 'animate-ping'}`}></span>
              <span className={`relative inline-flex rounded-full h-3 w-3 md:h-4 md:w-4 shadow-lg items-center justify-center transition duration-300 ring-2 ring-gray-900/20 ${activeId === spot.id ? 'bg-yellow-500 scale-125' : 'bg-white hover:scale-110'}`}>
                {activeId === spot.id ? <X size={10} className="text-white"/> : <Plus size={10} className="text-gray-900"/>}
              </span>
            </button>

            {/* PRODUCT CARD: DESKTOP vs MOBILE Layout */}
            <AnimatePresence>
              {activeId === spot.id && (
                <>
                  {/* MOBILE: Fixed Bottom Card */}
                  <motion.div 
                    initial={{ y: "100%" }}
                    animate={{ y: 0 }}
                    exit={{ y: "100%" }}
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                    className="md:hidden fixed bottom-0 left-0 right-0 bg-white z-[100] p-6 rounded-t-2xl shadow-[0_-5px_20px_rgba(0,0,0,0.2)] border-t border-gray-100"
                    onClick={(e) => e.stopPropagation()}
                  >
                     <div className="flex justify-between items-start mb-2">
                        <div>
                            <h4 className="font-bold text-gray-900 text-lg">{spot.name}</h4>
                            <p className="text-sm text-gray-500">{spot.description}</p>
                        </div>
                        <span className="font-bold text-yellow-600 text-lg whitespace-nowrap ml-4">{spot.price}</span>
                     </div>
                     <button className="w-full mt-4 bg-black text-white py-3 rounded-lg font-bold uppercase tracking-wide text-sm hover:bg-gray-800 transition">
                        View Product
                     </button>
                  </motion.div>

                  {/* DESKTOP: Floating Tooltip */}
                  <motion.div 
                    initial={{ opacity: 0, y: 10, scale: 0.9 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.9 }}
                    className="hidden md:block absolute z-20 bg-white p-4 rounded-lg shadow-xl w-60 -translate-x-1/2 mt-4 left-0"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <h4 className="font-bold text-gray-900 text-base">{spot.name}</h4>
                    <p className="text-xs text-gray-500 mt-1">{spot.description}</p>
                    <div className="flex justify-between items-center mt-3">
                      <span className="font-semibold text-yellow-600">{spot.price}</span>
                      <button className="text-[10px] uppercase font-bold tracking-wider text-black border-b border-black hover:text-yellow-600 hover:border-yellow-600 transition pb-0.5">
                        View
                      </button>
                    </div>
                    {/* Arrow Pointer */}
                    <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-4 h-4 bg-white transform rotate-45 border-t border-l border-gray-100"></div>
                  </motion.div>
                </>
              )}
            </AnimatePresence>

          </div>
        ))}
      </div>

      {/* Overlay for Mobile when card is open */}
      <AnimatePresence>
        {activeId && (
            <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="md:hidden fixed inset-0 bg-black/40 z-[90]"
                onClick={() => setActiveId(null)}
            />
        )}
      </AnimatePresence>

    </section>
  );
};

export default ShopTheLook;