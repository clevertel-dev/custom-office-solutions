import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle, TrendingUp, DollarSign, Zap, AlertTriangle } from 'lucide-react';

const Intro = () => {
  const values = [
    {
      icon: <TrendingUp className="w-10 h-10 text-[#00A8A8]" />,
      title: "Optimize daily operations",
      description: "Streamline workflows and increase productivity across your entire team."
    },
    {
      icon: <DollarSign className="w-10 h-10 text-[#00A8A8]" />,
      title: "Reduce operational costs",
      description: "Smart technology that pays for itself through efficiency and waste reduction."
    },
    {
      icon: <Zap className="w-10 h-10 text-[#00A8A8]" />,
      title: "Improve efficiency",
      description: "Modern systems designed to handle modern business demands without delay."
    },
    {
      icon: <AlertTriangle className="w-10 h-10 text-[#00A8A8]" />,
      title: "Eliminate bottlenecks",
      description: "Identify and remove technology friction points that slow your business down."
    }
  ];

  return (
    <section id="about" className="py-24 md:py-32 bg-[#F5F7FA]">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-black text-[#0B3C5D] mb-8 leading-tight">
              Empowering Johannesburg Businesses Through <span className="text-[#00A8A8]">Innovation</span>
            </h2>
            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              Custom Office Solutions (Pty) Ltd is a young and dynamic company based in Johannesburg, focused on helping businesses grow through tailored technology solutions.
            </p>
            <p className="text-xl text-gray-600 mb-10 leading-relaxed italic">
              "We empower businesses through smart, scalable technology solutions."
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {[
                "Customer-first approach", 
                "Reliable support & service", 
                "Minimal downtime focus", 
                "Tech-driven efficiency"
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-4 bg-white p-4 rounded-xl border border-gray-100 shadow-sm">
                  <CheckCircle className="text-[#C9A14A] w-6 h-6 flex-shrink-0" />
                  <span className="font-bold text-[#0B3C5D]">{item}</span>
                </div>
              ))}
            </div>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="p-8 rounded-3xl bg-white border border-gray-100 shadow-xl shadow-gray-200/50 hover:shadow-2xl hover:-translate-y-2 transition-all duration-300"
              >
                <div className="mb-6 p-4 bg-[#F5F7FA] rounded-2xl w-fit">{value.icon}</div>
                <h3 className="text-2xl font-black text-[#0B3C5D] mb-4">{value.title}</h3>
                <p className="text-gray-500 leading-relaxed font-medium">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Intro;