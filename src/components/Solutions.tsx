import React from 'react';
import { motion } from 'framer-motion';
import { 
  Printer, 
  PhoneCall, 
  ShieldCheck, 
  UserCheck, 
  FileSearch,
  CheckCircle2,
  ArrowRight,
  ArrowUpRight
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';

const Solutions = () => {
  const sections = [
    {
      title: "Managed Print Services",
      image: "https://storage.googleapis.com/dala-prod-public-storage/generated-images/b862d836-0c04-4774-96da-d30521b3a1c6/managed-print-services-d046f2c6-1777554175435.webp",
      icon: <Printer className="w-10 h-10 text-[#00A8A8]" />,
      content: "You do the printing, we take care of the printer.",
      details: "At Custom Office Solutions, we offer a host of multifacet printing solutions to meet any business needs. Partnered with Kyocera & Epson, we provide streamlined end-to-end printing solutions. We manage, service, and maintain devices on-site with comprehensive SLAs.",
      benefits: ["Increased productivity", "Minimized downtime", "Reduced print costs", "End-to-end management"],
      brands: ["Kyocera", "Epson"]
    },
    {
      title: "Telecommunications",
      image: "https://storage.googleapis.com/dala-prod-public-storage/generated-images/b862d836-0c04-4774-96da-d30521b3a1c6/telecommunications-solutions-339a38f4-1777554176320.webp",
      icon: <PhoneCall className="w-10 h-10 text-[#00A8A8]" />,
      content: "Global leaders in Cloud Hosted PBX and VoIP.",
      details: "We have partnered with leading platforms like 3CX and Yealink. These systems guarantee business communication flexibility and reduced expenditure while ensuring your business is future-proof. Our solutions cater to remote communication requirements.",
      benefits: ["Cloud Hosted PBX", "VoIP Solutions", "Unified Communications", "Remote extensions"],
      brands: ["3CX", "Yealink"]
    },
    {
      title: "Surveillance & CCTV",
      image: "https://storage.googleapis.com/dala-prod-public-storage/generated-images/b862d836-0c04-4774-96da-d30521b3a1c6/surveillance-cctv-7299d5d1-1777554174859.webp",
      icon: <ShieldCheck className="w-10 h-10 text-[#00A8A8]" />,
      content: "Real-time monitoring for total peace of mind.",
      details: "Our surveillance solutions offer clear, real-time recorded images accessible from anywhere. Monitor your premises and assets from mobile devices through our smart CCTV system solutions, ensuring you're always up to date.",
      benefits: ["Real-time monitoring", "Mobile access", "Recorded storage", "Smart alerts"],
      brands: ["Uniview"]
    },
    {
      title: "Access Control & Attendance",
      image: "https://storage.googleapis.com/dala-prod-public-storage/generated-images/b862d836-0c04-4774-96da-d30521b3a1c6/access-control-biometric-a0efee63-1777554175250.webp",
      icon: <UserCheck className="w-10 h-10 text-[#00A8A8]" />,
      content: "Advanced management of premises and personnel.",
      details: "Manage employee work schedules and control access through advanced systems. As a supplier of ZKTeco, our solutions range from biometric readers to facial recognition, tailored to your specific security requirements.",
      benefits: ["Biometric readers", "Facial recognition", "Schedule management", "Access tracking"],
      brands: ["ZKTeco"]
    },
    {
      title: "Content Management",
      image: "https://storage.googleapis.com/dala-prod-public-storage/generated-images/b862d836-0c04-4774-96da-d30521b3a1c6/content-management-ai-0923df50-1777554175250.webp",
      icon: <FileSearch className="w-10 h-10 text-[#00A8A8]" />,
      content: "Go paperless with AI-based document management.",
      details: "Eliminate manual, paper-based processes by digitally capturing, storing, and securing documents. Our solutions ensure adherence to compliance and legislative regulations such as the POPIA Act using Laserfiche.",
      benefits: ["AI Document Capture", "Secure Storage", "POPIA Compliance", "Digital Workflows"],
      brands: ["Laserfiche"]
    }
  ];

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="pt-32 pb-16 md:pt-48 md:pb-24 bg-[#0B3C5D] text-white">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-4xl"
          >
            <span className="inline-block py-1.5 px-4 rounded-full bg-[#00A8A8] text-white text-xs font-black uppercase tracking-[0.2em] mb-6">
              Our Expertise
            </span>
            <h1 className="text-4xl md:text-7xl font-black mb-8 leading-tight">
              Comprehensive <br />
              <span className="text-[#00A8A8]">Business Solutions</span>
            </h1>
            <p className="text-lg md:text-xl text-white/70 font-medium max-w-2xl leading-relaxed">
              Empowering South African businesses with cutting-edge technology infrastructure and managed services tailored for modern efficiency.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Content Sections */}
      {sections.map((section, index) => (
        <section key={index} className={`py-20 md:py-32 ${index % 2 === 1 ? 'bg-[#F5F7FA]' : 'bg-white'}`}>
          <div className="container mx-auto px-4 md:px-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-20 items-center">
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className={`${index % 2 === 1 ? 'lg:order-2' : 'lg:order-1'}`}
              >
                <div className="relative">
                  <div className="absolute -inset-4 bg-[#00A8A8]/10 rounded-[2rem] blur-2xl"></div>
                  <img 
                    src={section.image} 
                    alt={section.title} 
                    className="relative rounded-[2rem] overflow-hidden shadow-2xl w-full aspect-square md:aspect-[4/3] object-cover"
                  />
                </div>
              </motion.div>

              <motion.div 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className={`${index % 2 === 1 ? 'lg:order-1' : 'lg:order-2'} space-y-8`}
              >
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="p-3 bg-[#00A8A8]/10 rounded-xl">
                      {React.cloneElement(section.icon as React.ReactElement<{ className: string }>, { 
                        className: "w-6 h-6 text-[#00A8A8]" 
                      })}
                    </div>
                    <h2 className="text-3xl md:text-5xl font-black text-[#0B3C5D]">{section.title}</h2>
                  </div>
                  <p className="text-xl font-bold text-[#00A8A8]">{section.content}</p>
                  <p className="text-lg text-gray-600 font-medium leading-relaxed">{section.details}</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-4 gap-x-8">
                  {section.benefits.map((benefit, i) => (
                    <div key={i} className="flex items-center gap-3">
                      <CheckCircle2 className="w-5 h-5 text-[#C9A14A] shrink-0" />
                      <span className="font-bold text-[#0B3C5D] text-sm">{benefit}</span>
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-6 pt-6 border-t border-gray-100">
                  <div className="flex flex-wrap gap-2">
                    {section.brands.map((brand, i) => (
                      <span key={i} className="px-4 py-1.5 bg-[#0B3C5D]/5 rounded-lg text-xs font-black text-[#0B3C5D] uppercase tracking-wider">
                        {brand}
                      </span>
                    ))}
                  </div>
                  <Link to="/quote">
                    <Button variant="link" className="text-[#00A8A8] font-black uppercase tracking-widest p-0 flex items-center gap-2 hover:translate-x-1 transition-transform">
                      Request Quote <ArrowUpRight size={18} />
                    </Button>
                  </Link>
                </div>
              </motion.div>
            </div>
          </div>
        </section>
      ))}

      {/* CTA Section */}
      <section className="py-24 bg-[#0B3C5D] relative overflow-hidden">
        <div className="container mx-auto px-4 md:px-6 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto"
          >
            <h2 className="text-4xl md:text-6xl font-black text-white mb-8">
              Ready to <span className="text-[#00A8A8]">Transform</span> Your Office?
            </h2>
            <p className="text-xl text-white/70 font-medium mb-12">
              Our experts are ready to design a custom solution for your specific business needs.
            </p>
            <Link to="/quote">
              <Button className="bg-[#00A8A8] hover:bg-[#008f8f] text-white px-12 h-20 text-xl font-black uppercase tracking-[0.2em] rounded-2xl shadow-2xl transition-all hover:scale-105 border-none">
                Request a Quote Now
                <ArrowRight className="ml-3" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Solutions;