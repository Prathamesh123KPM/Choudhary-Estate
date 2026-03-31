
import React from 'react';
import { Search, Map, FileText, Landmark, Key, Headphones, ArrowRight, CheckCircle2 } from 'lucide-react';

export const ServicesPage: React.FC = () => {
  const mainServices = [
    {
      icon: <Search className="text-amber-600" size={32} />,
      title: "Property Selection",
      desc: "Based on your budget and preferences, we curate a shortlist of properties that offer the best value and quality in Palghar."
    },
    {
      icon: <FileText className="text-amber-600" size={32} />,
      title: "Legal & RERA Check",
      desc: "Our legal experts review project documents, RERA status, and title reports to ensure your investment is 100% legal."
    },
    {
      icon: <Landmark className="text-amber-600" size={32} />,
      title: "Home Loan Support",
      desc: "We coordinate with leading banks to get you the lowest interest rates and hassle-free loan approvals."
    },
    {
      icon: <Map className="text-amber-600" size={32} />,
      title: "Guided Site Visits",
      desc: "Not just a tour, but an expert walkthrough where we point out construction quality, locality pros, and cons."
    },
    {
      icon: <FileText className="text-amber-600" size={32} />,
      title: "Documentation Assistance",
      desc: "From agreement for sale to final registration, we handle all the paperwork for a smooth transaction."
    },
    {
      icon: <Key className="text-amber-600" size={32} />,
      title: "After-Sales Support",
      desc: "Our relationship doesn't end at registration. We help with possession, society formation, and basic interior setup."
    }
  ];

  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="bg-slate-50 py-24 border-b border-slate-100">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl">
            <h1 className="text-5xl md:text-6xl font-extrabold text-slate-900 mb-8">Comprehensive Real Estate <span className="text-amber-600">Solutions.</span></h1>
            <p className="text-xl text-slate-600 leading-relaxed">We offer a complete suite of services designed to take the stress out of home buying and property investment in Palghar.</p>
          </div>
        </div>
      </section>

      {/* Main Services Grid */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {mainServices.map((service, idx) => (
              <div key={idx} className="p-10 bg-white rounded-[3rem] border border-slate-100 shadow-sm hover:shadow-2xl transition-all group">
                <div className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center mb-8 group-hover:bg-amber-100 group-hover:scale-110 transition-all">
                  {service.icon}
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-4">{service.title}</h3>
                <p className="text-slate-500 leading-relaxed">{service.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-24 bg-slate-900 text-white relative">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-20">
            <h2 className="text-4xl font-bold mb-6">How We Work</h2>
            <p className="text-slate-400">Our 4-step process ensures transparency and efficiency at every stage.</p>
          </div>

          <div className="grid md:grid-cols-4 gap-8 relative">
            {/* Connector Line (Desktop) */}
            <div className="hidden md:block absolute top-1/2 left-0 w-full h-0.5 bg-white/10 -translate-y-12"></div>
            
            <ProcessStep number="01" title="Discovery" desc="Initial meeting to understand your goals, budget, and family needs." />
            <ProcessStep number="02" title="Analysis" desc="We scan the Palghar market to find projects that pass our trust tests." />
            <ProcessStep number="03" title="Verification" desc="In-depth site visits and legal documentation review." />
            <ProcessStep number="04" title="Completion" desc="Negotiation, booking, loan processing, and final registration." />
          </div>
        </div>
      </section>

      {/* Consultation CTA */}
      <section className="py-24 bg-amber-50">
        <div className="container mx-auto px-6">
          <div className="bg-white rounded-[3rem] p-12 shadow-2xl shadow-amber-500/10 flex flex-col md:flex-row items-center justify-between border border-amber-100">
            <div className="max-w-2xl">
              <h2 className="text-4xl font-extrabold text-slate-900 mb-6">Need expert advice on a specific project?</h2>
              <p className="text-slate-600 text-lg mb-8">Our advisors are ready to help you with a free consultation and project comparison report.</p>
              <div className="flex flex-wrap gap-4">
                <div className="flex items-center text-slate-700 font-semibold">
                  <CheckCircle2 className="text-green-500 mr-2" size={20} /> Zero Hidden Costs
                </div>
                <div className="flex items-center text-slate-700 font-semibold">
                  <CheckCircle2 className="text-green-500 mr-2" size={20} /> Certified RERA Advisor
                </div>
              </div>
            </div>
            <button className="mt-12 md:mt-0 bg-slate-900 text-white px-10 py-5 rounded-2xl font-bold text-lg hover:bg-amber-600 transition-all flex items-center group shadow-xl">
              Book a Call <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

const ProcessStep = ({ number, title, desc }: { number: string, title: string, desc: string }) => (
  <div className="relative z-10 flex flex-col items-center text-center p-6">
    <div className="w-16 h-16 bg-amber-600 rounded-full flex items-center justify-center text-2xl font-bold mb-8 shadow-lg shadow-amber-600/20">
      {number}
    </div>
    <h4 className="text-xl font-bold mb-4">{title}</h4>
    <p className="text-slate-400 text-sm leading-relaxed">{desc}</p>
  </div>
);
