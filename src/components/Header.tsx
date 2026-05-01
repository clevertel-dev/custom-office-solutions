import React, { useState, useEffect } from 'react';
import { Menu, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link, useLocation } from 'react-router-dom';
import { Sheet, SheetContent, SheetTrigger, SheetTitle, SheetHeader, SheetClose } from '@/components/ui/sheet';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();
  const isSolutionsPage = location.pathname === '/solutions';
  const isQuotePage = location.pathname === '/quote';
  const isSpecialPage = isSolutionsPage || isQuotePage;

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'Solutions', href: '/solutions' },
    { name: 'Services', href: '/#services' },
    { name: 'About', href: '/#about' },
    { name: 'Contact', href: '/#contact' },
  ];

  const logoUrl = "https://storage.googleapis.com/dala-prod-public-storage/attachments/dd65617d-cebc-4512-9ea0-7cb47fa4373b/1777552996567_custom-office-solutions-final-logo_regular-removebg-preview.png";

  const getHref = (href: string) => {
    return href;
  };

  return (
    <nav 
      className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-300 ${
        isScrolled || isSpecialPage 
          ? 'bg-white/95 backdrop-blur-md shadow-md py-3' 
          : 'bg-transparent py-6 md:py-8'
      }`}
    >
      <div className="container mx-auto px-4 md:px-8">
        <div className="flex items-center justify-between gap-4 md:gap-8">
          <Link 
            to="/" 
            className="flex-shrink-0 relative z-[110] transition-transform hover:scale-105 active:scale-95 mr-auto md:mr-0"
            onClick={() => window.scrollTo(0, 0)}
          >
            <img 
              src={logoUrl} 
              alt="Custom Office Solutions Logo" 
              className={`h-9 sm:h-11 md:h-14 w-auto object-contain transition-all duration-300 ${
                !isScrolled && !isSpecialPage ? 'brightness-0 invert' : ''
              }`} 
            />
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-6 lg:gap-10 xl:gap-14 ml-auto">
            <div className="flex items-center gap-5 lg:gap-8 xl:gap-10">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={getHref(link.href)}
                  className={`text-[11px] lg:text-xs font-black uppercase tracking-[0.15em] hover:text-[#00A8A8] transition-colors whitespace-nowrap ${
                    isScrolled || isSpecialPage ? 'text-[#0B3C5D]' : 'text-white/90'
                  }`}
                >
                  {link.name}
                </Link>
              ))}
            </div>
            <Link to="/quote">
              <Button className="bg-[#00A8A8] hover:bg-[#008f8f] text-white font-black uppercase tracking-widest px-6 lg:px-8 py-6 rounded-xl border-none shadow-lg hover:shadow-[#00A8A8]/40 transition-all duration-300 text-xs">
                Get a Quote
              </Button>
            </Link>
          </div>

          {/* Mobile Menu Toggle via Sheet */}
          <div className="md:hidden flex items-center">
            <Sheet>
              <SheetTrigger asChild>
                <button
                  className={`p-2 rounded-lg transition-colors z-[110] ${
                    isScrolled || isSpecialPage
                      ? 'text-[#0B3C5D] hover:bg-gray-100' 
                      : 'text-white hover:bg-white/10'
                  }`}
                  aria-label="Toggle menu"
                >
                  <Menu size={28} />
                </button>
              </SheetTrigger>
              <SheetContent side="right" className="w-full sm:max-w-md p-0 bg-[#0B3C5D] border-none">
                <SheetHeader className="p-8 text-left border-b border-white/10">
                  <SheetTitle className="text-white font-black uppercase tracking-widest flex justify-between items-center">
                    <img src={logoUrl} alt="Logo" className="h-10 brightness-0 invert" />
                  </SheetTitle>
                </SheetHeader>
                <div className="flex flex-col p-8 gap-2">
                  {navLinks.map((link) => (
                    <SheetClose asChild key={link.name}>
                      <Link
                        to={getHref(link.href)}
                        className="text-2xl font-black text-white uppercase tracking-wider py-4 flex items-center justify-between group border-b border-white/5"
                      >
                        {link.name}
                        <ChevronRight className="text-[#00A8A8] opacity-0 group-hover:opacity-100 transition-all -translate-x-2 group-hover:translate-x-0" />
                      </Link>
                    </SheetClose>
                  ))}
                  <div className="mt-10">
                    <SheetClose asChild>
                      <Link to="/quote">
                        <Button className="w-full bg-[#00A8A8] hover:bg-[#008f8f] text-white font-black uppercase tracking-widest py-8 rounded-2xl shadow-2xl text-base">
                          Request Quote
                        </Button>
                      </Link>
                    </SheetClose>
                  </div>
                </div>
                <div className="mt-auto p-8 border-t border-white/10">
                  <div className="flex flex-col gap-4 text-white/60 font-bold uppercase tracking-[0.1em] text-xs">
                    <p>info@customos.co.za</p>
                    <p>010 880 0115</p>
                    <p className="mt-4">© 2024 Custom Office Solutions</p>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Header;