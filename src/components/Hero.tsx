import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ChevronDown, Mail } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';

const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden z-0">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url('https://storage.googleapis.com/dala-prod-public-storage/generated-images/b862d836-0c04-4774-96da-d30521b3a1c6/hero-background-8ca4c2b6-1777552480925.webp')` }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-[#0B3C5D]/95 via-[#0B3C5D]/80 to-[#0B3C5D]/40"></div>
      </div>

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="max-w-4xl pt-32 md:pt-0">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <span className="inline-block py-1.5 px-4 rounded-full bg-[#00A8A8] text-white text-[10px] md:text-xs font-black uppercase tracking-[0.2em] mb-6 shadow-lg shadow-[#00A8A8]/20">
              Johannesburg's Tech Leaders
            </span>
            <h1 className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-black text-white leading-[1.1] mb-8">
              Welcome to <br />
              <span className="text-[#00A8A8]">Custom Office</span> <br />
              <span className="text-white">Solutions</span>
            </h1>
            <p className="text-base md:text-xl text-white/80 mb-10 max-w-2xl leading-relaxed font-medium">
              "Driving businesses forward with end-to-end bespoke technology solutions." 
              We empower SMMEs to enterprise clients with reliable, innovative infrastructure.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 md:gap-6">
              <Link to="/solutions">
                <Button size="lg" className="w-full sm:w-auto bg-[#00A8A8] hover:bg-[#008f8f] text-white px-8 md:px-10 h-14 md:h-16 text-sm md:text-base font-black uppercase tracking-wider shadow-xl shadow-[#00A8A8]/30 transition-all hover:scale-105 active:scale-95 border-none">
                  Explore Solutions
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <a href="/#contact">
                <Button size="lg" variant="outline" className="w-full sm:w-auto text-black border-white/30 hover:bg-white bg-white px-8 md:px-10 h-14 md:h-16 text-sm md:text-base font-black uppercase tracking-wider backdrop-blur-sm transition-all">
                  Contact Us
                  <Mail className="ml-2 h-5 w-5 opacity-70" />
                </Button>
              </a>
            </div>
          </motion.div>
        </div>
      </div>

      <motion.div 
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/30 z-10 hidden md:block"
        animate={{ y: [0, 12, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
      >
        <ChevronDown size={40} strokeWidth={1} />
      </motion.div>
    </section>
  );
};

export default Hero;