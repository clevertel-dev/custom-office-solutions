import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, ChevronDown, Send, FileText, Printer, PhoneCall, ShieldCheck, UserCheck, FileSearch } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { toast } from 'sonner';
import { 
  DropdownMenu, 
  DropdownMenuCheckboxItem, 
  DropdownMenuContent, 
  DropdownMenuTrigger 
} from '@/components/ui/dropdown-menu';

const services = [
  { id: 'print', label: 'Managed Print Services', icon: <Printer className="w-4 h-4" /> },
  { id: 'telecom', label: 'Telecommunications', icon: <PhoneCall className="w-4 h-4" /> },
  { id: 'cctv', label: 'Surveillance & CCTV', icon: <ShieldCheck className="w-4 h-4" /> },
  { id: 'access', label: 'Access Control & Time Attendance', icon: <UserCheck className="w-4 h-4" /> },
  { id: 'content', label: 'Electronic Content Management', icon: <FileSearch className="w-4 h-4" /> },
];

const QuoteForm = () => {
  const [selectedServices, setSelectedServices] = useState<string[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const toggleService = (id: string) => {
    setSelectedServices(prev => 
      prev.includes(id) ? prev.filter(s => s !== id) : [...prev, id]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (selectedServices.length === 0) {
      toast.error("Please select at least one service.");
      return;
    }

    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      toast.success("Quote request submitted successfully! Our team will contact you shortly.");
      setSelectedServices([]);
      (e.target as HTMLFormElement).reset();
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-[#F5F7FA] pt-32 pb-24">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-5xl mx-auto"
        >
          <div className="text-center mb-16">
            <span className="inline-block py-1.5 px-4 rounded-full bg-[#00A8A8]/10 text-[#00A8A8] text-xs font-black uppercase tracking-[0.2em] mb-6">
              Request a Proposal
            </span>
            <h1 className="text-5xl md:text-7xl font-black text-[#0B3C5D] mb-6">
              Get a <span className="text-[#00A8A8]">Custom Quote</span>
            </h1>
            <p className="text-xl text-gray-600 font-medium max-w-2xl mx-auto">
              Complete the form below and our experts will design a bespoke solution tailored to your business needs.
            </p>
          </div>

          <div className="bg-white rounded-[2.5rem] shadow-2xl shadow-gray-200 overflow-hidden flex flex-col lg:flex-row">
            <div className="bg-[#0B3C5D] p-10 md:p-14 text-white lg:w-1/3 flex flex-col justify-between">
              <div>
                <div className="w-16 h-16 bg-[#00A8A8] rounded-2xl flex items-center justify-center mb-8">
                  <FileText className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-3xl font-black mb-8">Why choose us?</h3>
                <ul className="space-y-6">
                  {[
                    "Bespoke Solutions",
                    "Expert Technical Support",
                    "Competitive SLA Options",
                    "Enterprise Grade Technology"
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-4 font-bold text-white/90">
                      <div className="mt-1 p-0.5 bg-[#00A8A8] rounded-full">
                        <Check className="text-white w-4 h-4" />
                      </div>
                      <span className="text-lg">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-16 pt-8 border-t border-white/10">
                <p className="text-xs font-black text-white/50 uppercase tracking-[0.2em] mb-2">Response Guarantee</p>
                <p className="text-3xl font-black text-[#00A8A8]">Within 24 Hours</p>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="p-10 md:p-14 lg:w-2/3 space-y-10">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                <div className="space-y-3">
                  <Label className="text-xs font-black text-[#0B3C5D] uppercase tracking-[0.2em]">Full Name *</Label>
                  <Input 
                    name="name"
                    placeholder="Enter your full name" 
                    required 
                    className="h-14 rounded-xl bg-[#F5F7FA] border-2 border-transparent focus:border-[#00A8A8] px-6 transition-all font-bold"
                  />
                </div>
                <div className="space-y-3">
                  <Label className="text-xs font-black text-[#0B3C5D] uppercase tracking-[0.2em]">Email Address *</Label>
                  <Input 
                    name="email"
                    type="email" 
                    placeholder="name@company.co.za" 
                    required 
                    className="h-14 rounded-xl bg-[#F5F7FA] border-2 border-transparent focus:border-[#00A8A8] px-6 transition-all font-bold"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                <div className="space-y-3">
                  <Label className="text-xs font-black text-[#0B3C5D] uppercase tracking-[0.2em]">Phone Number *</Label>
                  <Input 
                    name="phone"
                    placeholder="+27 (00) 000 0000" 
                    required 
                    className="h-14 rounded-xl bg-[#F5F7FA] border-2 border-transparent focus:border-[#00A8A8] px-6 transition-all font-bold"
                  />
                </div>
                <div className="space-y-3">
                  <Label className="text-xs font-black text-[#0B3C5D] uppercase tracking-[0.2em]">Company Name</Label>
                  <Input 
                    name="company"
                    placeholder="Company (Pty) Ltd" 
                    className="h-14 rounded-xl bg-[#F5F7FA] border-2 border-transparent focus:border-[#00A8A8] px-6 transition-all font-bold"
                  />
                </div>
              </div>

              <div className="space-y-4">
                <Label className="text-xs font-black text-[#0B3C5D] uppercase tracking-[0.2em]">Select Services *</Label>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button 
                      variant="outline" 
                      className="w-full h-14 rounded-xl bg-[#F5F7FA] border-2 border-transparent px-6 flex justify-between items-center text-gray-500 font-bold hover:bg-[#F5F7FA] hover:border-[#00A8A8]/30"
                    >
                      <span className="truncate">
                        {selectedServices.length === 0 
                          ? "Which solutions are you interested in?" 
                          : `${selectedServices.length} service(s) selected`}
                      </span>
                      <ChevronDown className="ml-2 h-5 w-5 shrink-0 opacity-50 text-[#00A8A8]" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent className="w-[calc(100vw-80px)] md:w-[500px] p-3 rounded-2xl shadow-2xl" align="start">
                    {services.map((service) => (
                      <DropdownMenuCheckboxItem
                        key={service.id}
                        checked={selectedServices.includes(service.id)}
                        onCheckedChange={() => toggleService(service.id)}
                        className="py-4 px-4 font-bold text-[#0B3C5D] rounded-xl hover:bg-[#F5F7FA] cursor-pointer mb-1"
                      >
                        <div className="flex items-center gap-4">
                          <div className="p-2 bg-[#00A8A8]/10 rounded-lg text-[#00A8A8]">
                            {service.icon}
                          </div>
                          {service.label}
                        </div>
                      </DropdownMenuCheckboxItem>
                    ))}
                  </DropdownMenuContent>
                </DropdownMenu>
                <div className="flex flex-wrap gap-2">
                  {selectedServices.map(id => {
                    const service = services.find(s => s.id === id);
                    return (
                      <span key={id} className="px-4 py-2 bg-[#00A8A8] text-white rounded-xl text-[10px] font-black uppercase tracking-widest flex items-center gap-2 shadow-md shadow-[#00A8A8]/20">
                        {service?.label}
                        <button 
                          type="button" 
                          onClick={() => toggleService(id)}
                          className="hover:text-black transition-colors"
                        >
                          ×
                        </button>
                      </span>
                    );
                  })}
                </div>
              </div>

              <div className="space-y-3">
                <Label className="text-xs font-black text-[#0B3C5D] uppercase tracking-[0.2em]">Additional Message / Requirements</Label>
                <Textarea 
                  name="message"
                  placeholder="Tell us more about your specific requirements..." 
                  className="min-h-[150px] rounded-xl bg-[#F5F7FA] border-2 border-transparent focus:border-[#00A8A8] p-6 transition-all font-bold resize-none"
                />
              </div>

              <Button 
                type="submit" 
                disabled={isSubmitting}
                className="w-full bg-[#00A8A8] hover:bg-[#008f8f] h-20 text-xl font-black uppercase tracking-[0.2em] rounded-2xl shadow-xl shadow-[#00A8A8]/30 transition-all hover:scale-[1.01] active:scale-[0.99] border-none mt-6 disabled:opacity-70"
              >
                {isSubmitting ? "Processing..." : "Send Quote Request"}
                {!isSubmitting && <Send className="ml-4 h-6 w-6" />}
              </Button>
            </form>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default QuoteForm;