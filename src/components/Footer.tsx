import React from 'react';
import { 
  Facebook, 
  Linkedin, 
  Twitter, 
  MapPin,
  Phone,
  Mail,
  MessageCircle
} from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-[#0B3C5D] text-white pt-32 pb-12 overflow-hidden relative">
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#00A8A8]/5 rounded-full -mr-48 -mt-48 blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#C9A14A]/5 rounded-full -ml-48 -mb-48 blur-3xl"></div>
      
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-24">
          <div className="space-y-8">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-white flex items-center justify-center rounded-2xl text-[#0B3C5D] font-black text-2xl shadow-xl">
                C
              </div>
              <div className="flex flex-col">
                <span className="font-black text-2xl leading-none tracking-tight">Custom Office</span>
                <span className="text-xs text-[#00A8A8] font-black uppercase tracking-[0.3em] mt-1">Solutions</span>
              </div>
            </div>
            <p className="text-white/60 leading-relaxed font-medium text-lg">
              Empowering Johannesburg businesses with bespoke technology solutions that drive growth and operational excellence.
            </p>
            <div className="flex gap-4">
              {[Linkedin, Facebook, Twitter].map((Icon, i) => (
                <a key={i} href="#" className="w-12 h-12 bg-white/5 border border-white/10 rounded-xl flex items-center justify-center hover:bg-[#00A8A8] hover:border-[#00A8A8] hover:text-white transition-all duration-300">
                  <Icon size={22} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-xl font-black mb-10 uppercase tracking-widest text-[#00A8A8]">Navigation</h4>
            <ul className="space-y-5 font-bold text-white/60">
              <li><a href="#home" className="hover:text-white hover:translate-x-2 transition-all inline-block">Home</a></li>
              <li><a href="#about" className="hover:text-white hover:translate-x-2 transition-all inline-block">Why Choose Us</a></li>
              <li><a href="#services" className="hover:text-white hover:translate-x-2 transition-all inline-block">Technology Solutions</a></li>
              <li><a href="#partners" className="hover:text-white hover:translate-x-2 transition-all inline-block">Our Partners</a></li>
              <li><a href="#contact" className="hover:text-white hover:translate-x-2 transition-all inline-block">Contact Support</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xl font-black mb-10 uppercase tracking-widest text-[#00A8A8]">Expertise</h4>
            <ul className="space-y-5 font-bold text-white/60">
              <li className="hover:text-white transition-colors cursor-pointer">Managed Print</li>
              <li className="hover:text-white transition-colors cursor-pointer">Telecommunications</li>
              <li className="hover:text-white transition-colors cursor-pointer">Surveillance & CCTV</li>
              <li className="hover:text-white transition-colors cursor-pointer">Access Control</li>
              <li className="hover:text-white transition-colors cursor-pointer">Content Management</li>
            </ul>
          </div>

          <div>
            <h4 className="text-xl font-black mb-10 uppercase tracking-widest text-[#00A8A8]">Hub Location</h4>
            <ul className="space-y-8">
              <li className="flex gap-4 items-start">
                <MapPin className="text-[#00A8A8] shrink-0" size={24} />
                <span className="text-white/60 font-bold leading-relaxed">Johannesburg,<br />South Africa</span>
              </li>
              <li className="flex gap-4 items-center">
                <Phone className="text-[#00A8A8] shrink-0" size={24} />
                <span className="text-white/60 font-bold">010 880 0115</span>
              </li>
              <li className="flex gap-4 items-center">
                <Mail className="text-[#00A8A8] shrink-0" size={24} />
                <span className="text-white/60 font-bold">info@customos.co.za</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/5 pt-12 flex flex-col md:flex-row justify-between items-center gap-8">
          <p className="text-white/30 text-sm font-bold uppercase tracking-widest">
            © {new Date().getFullYear()} Custom Office Solutions (Pty) Ltd.
          </p>
          <div className="flex gap-10 text-xs font-black uppercase tracking-widest text-white/30">
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
            <a href="#" className="hover:text-white transition-colors">Terms</a>
            <a href="#" className="hover:text-white transition-colors">POPIA</a>
          </div>
        </div>
      </div>

      {/* WhatsApp CTA */}
      <a 
        href="https://wa.me/27832126040" 
        target="_blank" 
        rel="noopener noreferrer"
        className="fixed bottom-8 right-8 z-50 bg-[#25D366] text-white w-20 h-20 rounded-3xl shadow-2xl shadow-[#25D366]/40 hover:scale-110 active:scale-95 transition-all duration-300 flex items-center justify-center group"
      >
        <MessageCircle size={36} className="group-hover:rotate-12 transition-transform" />
        <span className="absolute right-full mr-4 bg-white text-[#0B3C5D] px-4 py-2 rounded-xl font-black text-xs uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap shadow-xl">Chat with us</span>
      </a>
    </footer>
  );
};

export default Footer;