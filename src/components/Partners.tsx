import React from 'react';
import { motion } from 'framer-motion';

const partners = [
  "Kyocera", "Epson", "3CX", "Yealink", "Uniview", "ZKTeco", "Laserfiche"
];

const Partners = () => {
  return (
    <section id="partners" className="py-20 bg-white border-y border-gray-100">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <h3 className="text-xs font-black text-gray-400 uppercase tracking-[0.4em]">
            Strategic Partnerships with Industry Leaders
          </h3>
        </div>
        
        <div className="flex flex-wrap justify-center items-center gap-12 md:gap-24">
          {partners.map((partner, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="grayscale opacity-40 hover:grayscale-0 hover:opacity-100 transition-all duration-500 cursor-default"
            >
              <span className="text-2xl md:text-4xl font-black text-[#0B3C5D] tracking-tighter">
                {partner}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Partners;