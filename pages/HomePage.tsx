
import React from 'react';
import { ShieldCheck, Handshake, Landmark, Search, ArrowRight, Star } from 'lucide-react';
import { PROPERTIES, SERVICES, TESTIMONIALS } from '../constants';
import { EnquiryForm } from '../components/EnquiryForm';

interface HomePageProps {
  onNavigate: (page: string, params?: any) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onNavigate }) => {
  // Select exactly three featured properties
  const featuredProperties = PROPERTIES.filter(p => p.isFeatured).slice(0)

  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center pt-20">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1448630360428-65456885c650?auto=format&fit=crop&q=80&w=2000"
            className="w-full h-full object-cover"
            alt="Palghar Skyline"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-900/90 via-slate-900/60 to-transparent"></div>
        </div>

        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-3xl">
            <span className="inline-block px-4 py-1.5 bg-amber-600/20 text-amber-500 rounded-full text-xs font-bold uppercase tracking-widest mb-6 border border-amber-600/30">
              Trusted Real Estate Partner in Palghar
            </span>
            <h1 className="text-5xl md:text-7xl font-extrabold text-white leading-tight mb-8">
              Your Journey to the <span className="text-amber-500">Perfect Home</span> Starts Here.
            </h1>
            <p className="text-xl text-slate-300 mb-10 leading-relaxed max-w-2xl">
              Verified Projects | Honest Guidance | RERA-Approved Homes. We don’t just sell flats — we help families find a place they can truly call home.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={() => onNavigate('properties')}
                className="bg-amber-600 hover:bg-amber-700 text-white px-8 py-4 rounded-xl font-bold text-lg transition-all shadow-xl flex items-center justify-center group"
              >
                Explore Properties
                <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
              </button>
              <button
                onClick={() => onNavigate('contact')}
                className="bg-white/10 hover:bg-white/20 text-white backdrop-blur-md px-8 py-4 rounded-xl font-bold text-lg transition-all border border-white/30"
              >
                Book Free Consultation
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats/Trust Bar */}
      <section className="bg-slate-50 py-12 border-b border-slate-200">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-3xl font-extrabold text-slate-900 mb-1">10+</div>
              <div className="text-sm text-slate-500 font-medium">Years of Experience</div>
            </div>
            <div>
              <div className="text-3xl font-extrabold text-slate-900 mb-1">500+</div>
              <div className="text-sm text-slate-500 font-medium">Happy Families</div>
            </div>
            <div>
              <div className="text-3xl font-extrabold text-slate-900 mb-1">25+</div>
              <div className="text-sm text-slate-500 font-medium">Verified Projects</div>
            </div>
            <div>
              <div className="text-3xl font-extrabold text-slate-900 mb-1">100%</div>
              <div className="text-sm text-slate-500 font-medium">RERA Transparency</div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Properties */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-4">Featured Properties</h2>
              <p className="text-slate-500">Handpicked projects that offer the best value for your investment.</p>
            </div>
            <button
              onClick={() => onNavigate('properties')}
              className="mt-6 md:mt-0 text-amber-600 font-bold flex items-center hover:text-amber-700 transition-colors"
            >
              View All Listings <ArrowRight size={20} className="ml-2" />
            </button>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {featuredProperties.map((property) => (
              <div
                key={property.id}
                className="group bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 border border-slate-100"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img
                    src={property.imageUrl}
                    alt={property.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute top-4 left-4 bg-amber-500 text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest shadow-lg">
                    Featured
                  </div>
                </div>
                <div className="p-8">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="text-xl font-bold text-slate-900 mb-1">{property.name}</h3>
                      <p className="text-slate-500 text-sm flex items-center">
                        <MapPinIcon size={14} className="mr-1 text-amber-600" /> {property.location}
                      </p>
                    </div>
                    <div className="text-right">
                      <div className="text-amber-600 font-extrabold">{property.priceRange}</div>
                      <div className="text-slate-400 text-[10px] font-bold uppercase">{property.configuration.join(' / ')}</div>
                    </div>
                  </div>
                  <div className="border-t border-slate-100 pt-6 mt-6 flex items-center justify-between">
                    <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                      RERA: {property.reraNumber}
                    </div>
                    <button
                      onClick={() => onNavigate('property-detail', { propertyId: property.id })}
                      className="bg-slate-900 text-white text-sm px-6 py-2.5 rounded-full font-bold hover:bg-amber-600 transition-colors shadow-lg shadow-slate-900/10"
                    >
                      View Details
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Us Section */}
      <section className="py-24 bg-slate-900 text-white relative">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-amber-600/5 pointer-events-none"></div>
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mb-16">
            <h2 className="text-3xl md:text-5xl font-extrabold mb-6 leading-tight">Why Choose Choudhary Estate?</h2>
            <p className="text-slate-400 text-lg">We pride ourselves on being reliable advisors, not just sales agents. Your trust is our biggest asset.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-10">
            <WhyCard
              icon={<ShieldCheck className="text-amber-500" size={32} />}
              title="RERA-Approved Only"
              desc="We only list projects that are fully compliant with RERA regulations, ensuring your investment is safe."
            />
            <WhyCard
              icon={<Handshake className="text-amber-500" size={32} />}
              title="Transparent Dealings"
              desc="No hidden charges or false promises. Every detail about the property and builder is shared upfront."
            />
            <WhyCard
              icon={<Landmark className="text-amber-500" size={32} />}
              title="Home Loan Assistance"
              desc="Get pre-approved home loans with low-interest rates through our network of premium banking partners."
            />
          </div>
        </div>
      </section>

      {/* AI Advisor CTA */}
      <section className="py-24 bg-amber-50">
        <div className="container mx-auto px-6">
          <div className="bg-white rounded-[3rem] p-12 shadow-2xl shadow-amber-500/10 flex flex-col md:flex-row items-center gap-12 border border-amber-100">
            <div className="md:w-1/2">
              <div className="bg-amber-100 text-amber-700 w-16 h-16 rounded-2xl flex items-center justify-center mb-8">
                <Search size={32} />
              </div>
              <h2 className="text-4xl font-extrabold text-slate-900 mb-6">Confused about where to invest in Palghar?</h2>
              <p className="text-slate-600 text-lg mb-8">Talk to our expert AI property advisor for instant, honest guidance on the best locations and projects based on your budget.</p>
              <button
                onClick={() => onNavigate('contact')}
                className="bg-slate-900 text-white px-8 py-4 rounded-2xl font-bold text-lg hover:bg-slate-800 transition-all shadow-xl shadow-slate-900/20"
              >
                Ask our Advisor
              </button>
            </div>
            <div className="md:w-1/2 w-full">
              <EnquiryForm />
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-16 text-center">What Our Clients Say</h2>
          <div className="grid md:grid-cols-2 gap-8">
            {TESTIMONIALS.map(t => (
              <div key={t.id} className="bg-slate-50 p-10 rounded-3xl relative">
                <div className="absolute top-10 right-10 text-slate-200">
                  <Star fill="currentColor" size={48} />
                </div>
                <p className="text-xl text-slate-700 italic mb-8 relative z-10">"{t.quote}"</p>
                <div className="flex items-center">
                  <img src={t.imageUrl} alt={t.name} className="w-14 h-14 rounded-full object-cover mr-4" />
                  <div>
                    <h4 className="font-bold text-slate-900">{t.name}</h4>
                    <p className="text-sm text-slate-500">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

const WhyCard = ({ icon, title, desc }: { icon: React.ReactNode, title: string, desc: string }) => (
  <div className="bg-white/5 border border-white/10 p-10 rounded-3xl hover:bg-white/10 transition-all group">
    <div className="mb-6 transform group-hover:scale-110 transition-transform">{icon}</div>
    <h3 className="text-xl font-bold mb-4">{title}</h3>
    <p className="text-slate-400 leading-relaxed">{desc}</p>
  </div>
);

const MapPinIcon = ({ size, className }: { size: number, className: string }) => (
  <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
);
