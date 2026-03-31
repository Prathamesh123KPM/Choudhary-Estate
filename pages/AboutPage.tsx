
import React, { useState } from 'react';
import { Target, Eye, Shield, Users, Award, ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { TESTIMONIALS } from '../constants';
import founderImg from "../components/kishan.png"

export const AboutPage: React.FC = () => {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  const prevTestimonial = () => {
    setCurrentTestimonial((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="bg-slate-900 text-white py-24 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-amber-600/10 blur-[120px] rounded-full translate-x-1/2"></div>
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-3xl">
            <h1 className="text-5xl md:text-7xl font-extrabold mb-8">Guided by Trust, <span className="text-amber-500">Built on Integrity.</span></h1>
            <p className="text-xl text-slate-300 leading-relaxed">
              For over a decade, Choudhary Estate has been the bridge between families and their dream homes in Palghar. We believe in being advisors first, agents second.
            </p>
          </div>
        </div>
      </section>

      {/* Founder Story */}
      <section className="py-24 bg-white overflow-hidden">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center gap-12 lg:gap-24">
            <div className="w-full md:w-5/12 lg:w-4/12 flex justify-center">
              <div className="relative max-w-[320px] lg:max-w-sm">
                <div className="absolute -top-6 -left-6 w-full h-full bg-amber-100 rounded-[2.5rem] -rotate-3 z-0"></div>
                <div className="relative rounded-[2.5rem] overflow-hidden shadow-2xl z-10 border-4 border-white aspect-[4/5]">
                  <img
                    src={founderImg}
                    alt="Founder Kishan Choudhary"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="absolute -bottom-6 -right-6 bg-slate-900 text-white p-6 rounded-2xl shadow-xl z-20 border border-slate-800">
                  <div className="text-2xl font-bold text-amber-500">10+</div>
                  <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-tight">Years of<br />Expertise</div>
                </div>
                <div className="absolute -top-8 -right-8 w-16 h-16 bg-amber-500/10 rounded-full blur-xl z-0"></div>
              </div>
            </div>

            <div className="w-full md:w-7/12 lg:w-8/12 mt-12 md:mt-0">
              <span className="text-amber-600 font-bold uppercase tracking-widest text-sm mb-4 block">The Founder's Story</span>
              <h2 className="text-3xl lg:text-4xl font-extrabold text-slate-900 mb-8 leading-tight">"At Choudhary Estate, we don’t just sell flats — we help families find a place they can truly call home."</h2>
              <div className="space-y-6 text-slate-600 text-lg leading-relaxed">
                <p>Starting as a small local consultancy in Palghar, our journey began with a simple observation: the real estate market was full of sales tactics but lacked genuine guidance. Buyers were often left confused by complex RERA jargon and hidden costs.</p>
                <p>Our founder, <strong>Mr. Kishan Choudhary</strong>, envisioned a platform where transparency was the standard, not an exception. Today, we are proud to have helped over 500 families navigate the Palghar property market with absolute confidence.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-24 bg-slate-50">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12">
            <div className="bg-white p-12 rounded-[3rem] shadow-sm border border-slate-100 flex flex-col h-full">
              <div className="w-16 h-16 bg-amber-100 text-amber-600 rounded-2xl flex items-center justify-center mb-8">
                <Target size={32} />
              </div>
              <h3 className="text-3xl font-bold text-slate-900 mb-6">Our Mission</h3>
              <p className="text-slate-600 text-lg leading-relaxed">To empower home buyers in the Palghar region by providing verified, RERA-approved options and end-to-end consultancy that ensures a stress-free ownership journey.</p>
            </div>
            <div className="bg-white p-12 rounded-[3rem] shadow-sm border border-slate-100 flex flex-col h-full">
              <div className="w-16 h-16 bg-slate-100 text-slate-900 rounded-2xl flex items-center justify-center mb-8">
                <Eye size={32} />
              </div>
              <h3 className="text-3xl font-bold text-slate-900 mb-6">Our Vision</h3>
              <p className="text-slate-600 text-lg leading-relaxed">To become the most trusted real estate consultancy in North Maharashtra, known for high integrity, data-driven advice, and a customer-first philosophy.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-4xl font-bold text-slate-900 mb-6">Our Core Values</h2>
            <p className="text-slate-500">These are the pillars upon which every recommendation at Choudhary Estate is built.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <ValueCard icon={<Shield className="text-amber-600" size={32} />} title="Honesty Above All" desc="We never sugarcoat facts. If a project has delays or concerns, you'll be the first to know." />
            <ValueCard icon={<Users className="text-amber-600" size={32} />} title="Empathy Driven" desc="We put ourselves in your shoes to understand your family's needs before suggesting any property." />
            <ValueCard icon={<Award className="text-amber-600" size={32} />} title="RERA Excellence" desc="100% of our portfolio consists of projects that have passed rigorous RERA verification checks." />
          </div>
        </div>
      </section>

      {/* Swipable Testimonials Section */}
      <section className="py-24 bg-slate-50 overflow-hidden">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-4xl font-extrabold text-slate-900 mb-6">Voices of Trust</h2>
            <p className="text-slate-500">Real experiences from families who found their home with Choudhary Estate.</p>
          </div>

          <div className="relative max-w-5xl mx-auto">
            {/* Main Testimonial Card */}
            <div className="bg-white rounded-[3.5rem] shadow-2xl shadow-slate-200/50 p-8 md:p-16 flex flex-col md:flex-row items-center gap-12 relative overflow-hidden transition-all duration-500 min-h-[400px]">
              <div className="absolute top-12 right-12 text-slate-100 -z-0">
                <Quote size={120} />
              </div>

              {/* Image with decorative elements */}
              <div className="w-full md:w-2/5 shrink-0 flex justify-center">
                <div className="relative">
                  <div className="absolute -inset-4 bg-amber-500/10 rounded-full blur-2xl"></div>
                  <div className="relative w-48 h-48 md:w-64 md:h-64 rounded-full overflow-hidden border-8 border-slate-50 shadow-xl z-10">
                    <img
                      src={TESTIMONIALS[currentTestimonial].imageUrl}
                      alt={TESTIMONIALS[currentTestimonial].name}
                      className="w-full h-full object-cover transition-transform duration-700 hover:scale-110"
                    />
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="w-full md:w-3/5 relative z-10 text-center md:text-left">
                <div className="flex gap-1 mb-6 justify-center md:justify-start">
                  {[...Array(5)].map((_, i) => (
                    <div key={i} className="w-5 h-5 text-amber-500 fill-amber-500">
                      <svg viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" /></svg>
                    </div>
                  ))}
                </div>
                <p className="text-xl md:text-2xl text-slate-700 leading-relaxed italic mb-8 font-medium">
                  "{TESTIMONIALS[currentTestimonial].quote}"
                </p>
                <div>
                  <h4 className="text-2xl font-bold text-slate-900 mb-1">{TESTIMONIALS[currentTestimonial].name}</h4>
                  <p className="text-amber-600 font-bold uppercase tracking-widest text-sm">{TESTIMONIALS[currentTestimonial].role}</p>
                </div>
              </div>
            </div>

            {/* Navigation Controls */}
            <div className="flex justify-center gap-4 mt-12">
              <button
                onClick={prevTestimonial}
                className="w-14 h-14 rounded-full bg-white border border-slate-100 shadow-lg flex items-center justify-center text-slate-900 hover:bg-amber-600 hover:text-white transition-all group"
                aria-label="Previous testimonial"
              >
                <ChevronLeft size={24} className="group-hover:-translate-x-1 transition-transform" />
              </button>
              <div className="flex items-center gap-2">
                {TESTIMONIALS.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setCurrentTestimonial(idx)}
                    className={`h-2 rounded-full transition-all duration-300 ${currentTestimonial === idx ? 'w-8 bg-amber-600' : 'w-2 bg-slate-300'}`}
                  />
                ))}
              </div>
              <button
                onClick={nextTestimonial}
                className="w-14 h-14 rounded-full bg-white border border-slate-100 shadow-lg flex items-center justify-center text-slate-900 hover:bg-amber-600 hover:text-white transition-all group"
                aria-label="Next testimonial"
              >
                <ChevronRight size={24} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Impact Stats */}
      <section className="py-24 bg-slate-900 text-white">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-12 text-center">
            <div>
              <div className="text-5xl font-extrabold text-amber-500 mb-4">500+</div>
              <div className="text-slate-400 font-medium">Families Assisted</div>
            </div>
            <div>
              <div className="text-5xl font-extrabold text-amber-500 mb-4">25+</div>
              <div className="text-slate-400 font-medium">Active Projects</div>
            </div>
            <div>
              <div className="text-5xl font-extrabold text-amber-500 mb-4">10+</div>
              <div className="text-slate-400 font-medium">Years Active</div>
            </div>
            <div>
              <div className="text-5xl font-extrabold text-amber-500 mb-4">₹200Cr+</div>
              <div className="text-slate-400 font-medium">Investments Guided</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

const ValueCard = ({ icon, title, desc }: { icon: React.ReactNode, title: string, desc: string }) => (
  <div className="p-10 bg-slate-50 rounded-[2.5rem] border border-slate-100 hover:bg-white hover:shadow-xl transition-all group">
    <div className="mb-6 transform group-hover:scale-110 transition-transform">{icon}</div>
    <h4 className="text-xl font-bold text-slate-900 mb-4">{title}</h4>
    <p className="text-slate-500 leading-relaxed">{desc}</p>
  </div>
);
