import React from 'react';
import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, Clock, Send } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { toast } from 'sonner';

const Contact = () => {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Thank you! Your message has been sent. We'll get back to you shortly.");
  };

  return (
    <section id="contact" className="py-24 md:py-32 bg-[#F5F7FA]">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
          >
            <span className="text-[#00A8A8] font-black uppercase tracking-[0.3em] text-sm mb-6 block">Get in touch</span>
            <h2 className="text-5xl md:text-7xl font-black text-[#0B3C5D] mb-8 leading-tight">Let's Build Your <span className="text-[#00A8A8]">Future</span></h2>
            <p className="text-xl text-gray-600 mb-12 leading-relaxed font-medium">
              Ready to optimize your business operations? Our experts are here to help you navigate the modern technology landscape.
            </p>

            <div className="space-y-10">
              <div className="flex gap-6 items-center">
                <div className="w-16 h-16 bg-[#00A8A8] rounded-2xl flex items-center justify-center text-white shadow-lg shadow-[#00A8A8]/20 shrink-0">
                  <Phone size={28} />
                </div>
                <div>
                  <h4 className="font-black text-xl text-[#0B3C5D]">Call Us</h4>
                  <div className="flex flex-col text-gray-500 font-bold text-lg">
                    <a href="tel:0108800115" className="hover:text-[#00A8A8] transition-colors">010 880 0115</a>
                    <a href="tel:0832126040" className="hover:text-[#00A8A8] transition-colors">083 212 6040</a>
                  </div>
                </div>
              </div>

              <div className="flex gap-6 items-center">
                <div className="w-16 h-16 bg-[#C9A14A] rounded-2xl flex items-center justify-center text-white shadow-lg shadow-[#C9A14A]/20 shrink-0">
                  <Mail size={28} />
                </div>
                <div>
                  <h4 className="font-black text-xl text-[#0B3C5D]">Email Us</h4>
                  <a href="mailto:info@customos.co.za" className="text-gray-500 font-bold text-lg hover:text-[#00A8A8] transition-colors">info@customos.co.za</a>
                </div>
              </div>

              <div className="flex gap-6 items-center">
                <div className="w-16 h-16 bg-[#0B3C5D] rounded-2xl flex items-center justify-center text-white shadow-lg shadow-[#0B3C5D]/20 shrink-0">
                  <MapPin size={28} />
                </div>
                <div>
                  <h4 className="font-black text-xl text-[#0B3C5D]">Visit Our Hub</h4>
                  <p className="text-gray-500 font-bold text-lg">Johannesburg, South Africa</p>
                </div>
              </div>
            </div>

            <div className="mt-16 p-8 bg-[#0B3C5D] rounded-[2rem] text-white shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -mr-16 -mt-16"></div>
              <div className="flex items-center gap-5 mb-6">
                <Clock className="text-[#C9A14A]" size={32} />
                <h4 className="font-black text-2xl uppercase tracking-wider">Business Hours</h4>
              </div>
              <div className="space-y-2 font-bold text-white/80">
                <p className="flex justify-between border-b border-white/10 pb-2"><span>Monday - Friday:</span> <span>08:00 - 17:00</span></p>
                <p className="flex justify-between"><span>Weekend:</span> <span>Closed</span></p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="bg-white p-10 md:p-14 rounded-[3rem] shadow-2xl shadow-gray-200 border border-gray-50 relative"
          >
            <div className="absolute -top-6 -right-6 w-24 h-24 bg-[#00A8A8]/10 rounded-full blur-2xl"></div>
            <form onSubmit={handleSubmit} className="space-y-8 relative z-10">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-3">
                  <label className="text-sm font-black text-[#0B3C5D] uppercase tracking-widest">Full Name</label>
                  <Input placeholder="Enter your name" required className="h-16 rounded-2xl bg-[#F5F7FA] border-none px-6 focus-visible:ring-2 focus-visible:ring-[#00A8A8] font-bold" />
                </div>
                <div className="space-y-3">
                  <label className="text-sm font-black text-[#0B3C5D] uppercase tracking-widest">Email Address</label>
                  <Input type="email" placeholder="Enter your email" required className="h-16 rounded-2xl bg-[#F5F7FA] border-none px-6 focus-visible:ring-2 focus-visible:ring-[#00A8A8] font-bold" />
                </div>
              </div>
              <div className="space-y-3">
                <label className="text-sm font-black text-[#0B3C5D] uppercase tracking-widest">Phone Number</label>
                <Input placeholder="Enter your phone" className="h-16 rounded-2xl bg-[#F5F7FA] border-none px-6 focus-visible:ring-2 focus-visible:ring-[#00A8A8] font-bold" />
              </div>
              <div className="space-y-3">
                <label className="text-sm font-black text-[#0B3C5D] uppercase tracking-widest">How can we help?</label>
                <Textarea 
                  placeholder="Tell us about your requirements..." 
                  rows={6} 
                  required 
                  className="rounded-2xl bg-[#F5F7FA] border-none p-6 focus-visible:ring-2 focus-visible:ring-[#00A8A8] font-bold resize-none"
                />
              </div>
              <Button type="submit" className="w-full bg-[#00A8A8] hover:bg-[#008f8f] h-20 text-xl font-black uppercase tracking-[0.2em] rounded-2xl shadow-xl shadow-[#00A8A8]/30 transition-all hover:scale-[1.02] border-none">
                Send Request
                <Send className="ml-3 h-6 w-6" />
              </Button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;