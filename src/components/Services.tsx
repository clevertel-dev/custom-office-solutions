import React from 'react';
import { motion } from 'framer-motion';
import { 
  Printer, 
  PhoneCall, 
  ShieldCheck, 
  UserCheck, 
  FileSearch,
  ArrowRight
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';

const services = [
  {
    icon: <Printer className="w-10 h-10 text-[#00A8A8]" />,
    title: "Managed Print Services",
    description: "You print, we manage everything. Comprehensive device management and SLA support.",
    image: "https://storage.googleapis.com/dala-prod-public-storage/generated-images/b862d836-0c04-4774-96da-d30521b3a1c6/managed-print-services-242f3f4e-1777552480627.webp",
    features: ["Device management", "Maintenance & servicing", "SLA support", "Cost reduction"]
  },
  {
    icon: <PhoneCall className="w-10 h-10 text-[#00A8A8]" />,
    title: "Telecommunications",
    description: "Cloud PBX, VoIP, and Unified Communications designed for the modern remote workforce.",
    image: "https://storage.googleapis.com/dala-prod-public-storage/generated-images/b862d836-0c04-4774-96da-d30521b3a1c6/telecommunications-service-67b6d7e4-1777552481800.webp",
    features: ["Cloud PBX", "Remote work enablement", "Softphone integration", "Reduced costs"]
  },
  {
    icon: <ShieldCheck className="w-10 h-10 text-[#00A8A8]" />,
    title: "Surveillance & CCTV",
    description: "Real-time monitoring and smart surveillance systems for complete asset protection.",
    image: "https://storage.googleapis.com/dala-prod-public-storage/generated-images/b862d836-0c04-4774-96da-d30521b3a1c6/security-and-access-control-1932f2ef-1777552480124.webp",
    features: ["Real-time monitoring", "Mobile access", "Smart systems", "Asset protection"]
  },
  {
    icon: <UserCheck className="w-10 h-10 text-[#00A8A8]" />,
    title: "Access Control & Time Attendance",
    description: "Biometric systems and facial recognition for secure entry and workforce tracking.",
    image: "https://storage.googleapis.com/dala-prod-public-storage/generated-images/b862d836-0c04-4774-96da-d30521b3a1c6/security-and-access-control-1932f2ef-1777552480124.webp",
    features: ["Biometric systems", "Facial recognition", "Workforce tracking", "Secure entry"]
  },
  {
    icon: <FileSearch className="w-10 h-10 text-[#00A8A8]" />,
    title: "Electronic Content Management",
    description: "AI-driven document management for paperless workflows and POPIA compliance.",
    image: "https://storage.googleapis.com/dala-prod-public-storage/generated-images/b862d836-0c04-4774-96da-d30521b3a1c6/content-management-service-ac0c539a-1777552480905.webp",
    features: ["AI document management", "Paperless workflow", "POPIA compliance", "Secure storage"]
  }
];

const Services = () => {
  return (
    <section id="services" className="py-24 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-6xl font-black text-[#0B3C5D] mb-8 leading-tight">Bespoke <span className="text-[#00A8A8]">Technology</span> Solutions</h2>
            <div className="w-24 h-2 bg-[#C9A14A] mx-auto mb-8 rounded-full"></div>
            <p className="text-xl text-gray-500 font-medium">
              We provide end-to-end technology infrastructure that address the core operational needs of modern businesses.
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group"
            >
              <Card className="h-full flex flex-col overflow-hidden hover:shadow-2xl transition-all duration-500 border-none bg-[#F5F7FA] rounded-[2rem]">
                <div className="h-64 overflow-hidden relative">
                  <img 
                    src={service.image} 
                    alt={service.title} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-[#0B3C5D]/20 group-hover:bg-[#0B3C5D]/10 transition-colors"></div>
                  <div className="absolute top-6 right-6 bg-white/90 backdrop-blur-sm p-4 rounded-2xl shadow-xl">
                    {service.icon}
                  </div>
                </div>
                <CardHeader className="p-8 pb-4">
                  <CardTitle className="text-2xl font-black text-[#0B3C5D] leading-tight group-hover:text-[#00A8A8] transition-colors">
                    {service.title}
                  </CardTitle>
                </CardHeader>
                <CardContent className="px-8 pb-4 flex-grow">
                  <p className="text-gray-600 font-medium mb-6 leading-relaxed">
                    {service.description}
                  </p>
                  <ul className="space-y-3">
                    {service.features.map((feature, i) => (
                      <li key={i} className="flex items-center text-sm font-bold text-[#0B3C5D]/80">
                        <div className="w-2 h-2 bg-[#00A8A8] rounded-full mr-3"></div>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </CardContent>
                <CardFooter className="px-8 pb-8 pt-4">
                  <Link to="/solutions" className="w-full">
                    <Button className="w-full bg-white text-[#0B3C5D] font-black uppercase tracking-widest hover:bg-[#00A8A8] hover:text-white transition-all duration-300 py-6 rounded-xl border border-gray-100 shadow-sm group/btn">
                      Read More 
                      <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover/btn:translate-x-1" />
                    </Button>
                  </Link>
                </CardFooter>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;