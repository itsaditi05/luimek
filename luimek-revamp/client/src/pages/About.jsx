import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, Plus, Minus } from 'lucide-react';

const techModes = [
  {
    id: 'traditional',
    name: 'Traditional Systems',
    tag: 'The Old Way',
    color: 'rgba(255, 140, 0, 0.3)',
    image: "/solution/defective.png",
    description:
      "In traditional setups, authorities rely on public complaints. Streets remain dark for days before anyone notices.",
    benefit: "Slow Response",
  },
  {
    id: 'luimek',
    name: 'The Luimek Solution',
    tag: 'Patented Tech',
    color: 'rgba(0, 200, 255, 0.2)',
    image: "/solution/solving.png",
    description:
      "IoT sensors detect failure instantly. An automatic Gmail alert is sent to the control room with exact coordinates.",
    benefit: "Instant Detection",
  },
  {
    id: 'impact',
    name: 'The Impact',
    tag: '24hr Promise',
    color: 'rgba(50, 255, 50, 0.2)',
    image: "/solution/solve.png",
    description:
      "Our rapid response team is dispatched immediately. We guarantee issue resolution within 24 hours.",
    benefit: "100% Uptime",
  },
];

const values = [
  {
    id: 1,
    title: "Government Patent",
    subtitle: "First in Industry",
    desc: "Officially recognized technology for smart fault detection.",
    image:
      "https://images.unsplash.com/photo-1557804506-669a67965ba0?q=80&w=1974&auto=format&fit=crop",
    tags: ["Certified", "Unique"],
  },
  {
    id: 2,
    title: "24-Hour Resolution",
    subtitle: "Speed Guarantee",
    desc: "We don't just detect; we fix. Downtime is not an option.",
    image:
      "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?q=80&w=2084&auto=format&fit=crop",
    tags: ["Fast", "Reliable"],
  },
  {
    id: 3,
    title: "IoT Integrated",
    subtitle: "Smart Future",
    desc: "Seamlessly connected infrastructure for modern smart cities.",
    image:
      "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=2070&auto=format&fit=crop",
    tags: ["AI Ready", "Cloud"],
  },
  {
    id: 4,
    title: "Made in India",
    subtitle: "Local Excellence",
    desc: "Designed, engineered, and manufactured locally for the world.",
    image:
      "/petant/petant.png",
    tags: ["Indigenous", "Quality"],
  },
];

const About = () => {
  const [activeTech, setActiveTech] = useState(techModes[1]);

  return (
    <div className="bg-white min-h-screen">

      {/* ================= HERO SECTION ================= */}
      <div className="relative w-full h-[400px] md:h-[450px] bg-black flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 opacity-60">
          <img
            src="https://images.unsplash.com/photo-1519501025264-65ba15a82390?q=80&w=2064&auto=format&fit=crop"
            className="w-full h-full object-cover"
            alt="City Lights"
          />
        </div>

        <div className="relative z-10 text-center px-4 max-w-4xl">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-3xl md:text-6xl font-bold text-white leading-tight"
          >
            We keep the lights <span className="text-yellow-500">ON</span> when others fail.
          </motion.h1>

          <p className="text-gray-300 mt-4 md:mt-6 text-base md:text-xl">
            India's First Government Patented Smart Lighting System.
          </p>
        </div>
      </div>

      {/* ================= TECH SHOWCASE ================= */}
      
<section className="relative w-full min-h-[75vh] md:h-[700px] bg-gray-900 overflow-hidden flex flex-col justify-end md:block">



        {/* Background */}
        <div className="absolute inset-0">
          <img 
  src={activeTech.image} 
  alt={activeTech.name} 
  className="w-full h-[55vh] md:h-full object-cover"
/>

          <div
            className="absolute inset-0 opacity-70 mix-blend-multiply"
            style={{ backgroundColor: activeTech.color }}
          />

          {/* Mobile gradient */}
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/80 to-transparent md:hidden" />
          {/* Desktop gradient */}
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-transparent hidden md:block" />
        </div>

        {/* Content */}
        <div className="relative z-10 w-full px-4 pt-24 pb-[120px] md:py-0 md:px-10 max-w-7xl mx-auto flex flex-col justify-end md:justify-center h-full pointer-events-none">

          <div className="w-full md:w-[500px] text-white pointer-events-auto">

            <div className="mb-6">
              <h2 className="text-xs md:text-sm font-bold text-yellow-500 tracking-widest uppercase mb-1">
                The Innovation
              </h2>
              <h3 className="text-[28px] md:text-5xl font-bold leading-snug">
                See the Difference
              </h3>
            </div>

            <div className="space-y-4">
              {techModes.map((mode) => (
                <div
                  key={mode.id}
                  onClick={() => setActiveTech(mode)}
                  className={`cursor-pointer border rounded-xl overflow-hidden transition-all duration-300 backdrop-blur-md active:scale-[0.97]
                    ${
                      activeTech.id === mode.id
                        ? "bg-white text-gray-900 border-white shadow-xl"
                        : "bg-black/60 border-white/30 text-gray-100"
                    }`}
                >
                  <div className="p-4 flex justify-between items-center">
                    <span className="font-bold text-base md:text-lg">
                      {mode.name}
                    </span>
                    {activeTech.id === mode.id ? (
                      <Minus size={18} />
                    ) : (
                      <Plus size={18} />
                    )}
                  </div>

                  <AnimatePresence>
                    {activeTech.id === mode.id && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="px-4 pb-4 text-sm md:text-base"
                      >
                        <div className="border-t border-gray-300 pt-3 mb-2 leading-relaxed">
                          {mode.description}
                        </div>
                        <div className="flex items-center gap-2 font-bold text-yellow-700 mt-2">
                          <CheckCircle2 size={16} />
                          <span className="uppercase tracking-wide">
                            {mode.benefit}
                          </span>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ================= CORE PILLARS ================= */}
      <section className="bg-[#2a2a2a] py-16 px-4 md:px-10">
        <div className="max-w-7xl mx-auto">

          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-4xl font-bold text-white">
              Why Luimek Leads
            </h2>
            <div className="w-16 h-1 bg-yellow-500 mx-auto mt-4 rounded-full" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((val) => (
              <motion.div
                key={val.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="bg-white rounded-xl overflow-hidden hover:shadow-2xl transition-all"
              >
                <div className="h-40 overflow-hidden relative">
                  <img
                    src={val.image}
                    alt={val.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-3 left-3 bg-yellow-500 text-black text-[10px] font-bold px-2 py-1 rounded-full uppercase">
                    {val.subtitle}
                  </div>
                </div>

                <div className="p-5">
                  <h3 className="text-lg font-bold text-gray-900 mb-2">
                    {val.title}
                  </h3>
                  <p className="text-gray-500 text-sm mb-4">
                    {val.desc}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {val.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-[10px] border px-2 py-1 rounded text-gray-500"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

        </div>
      </section>
    </div>
  );
};

export default About;
