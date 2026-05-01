import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import Header from './components/Header';
import Hero from './components/Hero';
import Intro from './components/Intro';
import Services from './components/Services';
import Partners from './components/Partners';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Solutions from './components/Solutions';
import QuoteForm from './components/QuoteForm';
import { Toaster } from '@/components/ui/sonner';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';

// ScrollToTop component to reset scroll position on route change
function ScrollToTop() {
  const { pathname, hash } = useLocation();
  
  useEffect(() => {
    if (hash) {
      const element = document.getElementById(hash.replace('#', ''));
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);
  
  return null;
}

const HomePage = () => (
  <>
    <Hero />
    <Partners />
    <Intro />
    <Services />
    
    {/* Animated Counters Placeholder */}
    <section className="py-20 bg-[#0B3C5D] text-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
          {[
            { label: "Successful Projects", value: "250+" },
            { label: "Happy Clients", value: "180+" },
            { label: "System Uptime", value: "99.9%" },
            { label: "Expert Engineers", value: "15+" }
          ].map((stat, i) => (
            <div key={i} className="space-y-2">
              <div className="text-4xl md:text-5xl font-extrabold text-[#00A8A8]">{stat.value}</div>
              <div className="text-white/70 font-medium">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* FAQ Section */}
    <section id="about" className="py-24 bg-muted/30">
      <div className="container mx-auto px-4 md:px-6 max-w-3xl">
        <h2 className="text-3xl md:text-4xl font-bold text-[#0B3C5D] text-center mb-12">Frequently Asked Questions</h2>
        <Accordion type="single" collapsible className="w-full">
          <AccordionItem value="item-1">
            <AccordionTrigger className="text-lg font-bold">What areas do you service?</AccordionTrigger>
            <AccordionContent className="text-muted-foreground">
              We are primarily based in Johannesburg and service the greater Gauteng area, but we have the capacity to support clients nationally through our network of partners.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="item-2">
            <AccordionTrigger className="text-lg font-bold">Do you offer 24/7 support?</AccordionTrigger>
            <AccordionContent className="text-muted-foreground">
              We offer various SLA levels tailored to your business needs, which can include extended support hours and emergency response times to ensure minimal downtime.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="item-3">
            <AccordionTrigger className="text-lg font-bold">Can you help with POPIA compliance?</AccordionTrigger>
            <AccordionContent className="text-muted-foreground">
              Yes, our Electronic Content Management solutions are specifically designed to help businesses manage data securely and remain compliant with POPIA regulations.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="item-4">
            <AccordionTrigger className="text-lg font-bold">How do your managed print services work?</AccordionTrigger>
            <AccordionContent className="text-muted-foreground">
              We provide the hardware, toners, and full maintenance. You only pay for what you print, and we handle all the technical management in the background.
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </div>
    </section>

    <Contact />
  </>
);

function App() {
  const logoUrl = "https://storage.googleapis.com/dala-prod-public-storage/attachments/dd65617d-cebc-4512-9ea0-7cb47fa4373b/1777552996567_custom-office-solutions-final-logo_regular-removebg-preview.png";

  return (
    <BrowserRouter>
      <ScrollToTop />
      <div className="min-h-screen bg-background text-foreground selection:bg-[#00A8A8]/30">
        <link rel="icon" type="image/png" href={logoUrl} />
        <title>Custom Office Solutions | Professional Business Services</title>
        <meta name="description" content="Custom Office Solutions provides comprehensive business services including managed print, connectivity, and electronic content management." />

        <Header />
        <main>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/solutions" element={<Solutions />} />
            <Route path="/quote" element={<QuoteForm />} />
          </Routes>
        </main>
        <Footer />
        <Toaster position="top-center" richColors />
      </div>
    </BrowserRouter>
  );
}

export default App;