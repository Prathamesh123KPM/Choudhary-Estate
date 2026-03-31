
import React from 'react';
import { MapPin, Phone, Mail, Clock, MessageSquare, Instagram, Linkedin, Facebook } from 'lucide-react';
import { EnquiryForm } from '../components/EnquiryForm';

export const ContactPage: React.FC = () => {
  return (
    <div className="pt-20 bg-slate-50">
      <section className="py-24">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            {/* Left Column: Info */}
            <div>
              <span className="text-amber-600 font-bold uppercase tracking-widest text-sm mb-4 block">Get In Touch</span>
              <h1 className="text-5xl md:text-6xl font-extrabold text-slate-900 mb-8 leading-tight">We’re here to help you find <span className="text-amber-600">Home.</span></h1>
              <p className="text-xl text-slate-600 mb-12 leading-relaxed">Whether you have a question about a project, need a RERA check, or want to book a site visit, our team is just a message away.</p>
              
              <div className="grid gap-8 mb-16">
                <ContactItem 
                  icon={<MapPin className="text-amber-600" size={24} />}
                  title="Visit Our Office"
                  value="Shop No. 6, Bldg No. 1, Siddhivinayak Residency, Ganeshan CHS, Office No. 13, Near Railway Station Bridge, Station Road, Vevoor, Palghar - 401404, Maharashtra"
                />
                <ContactItem 
                  icon={<Phone className="text-amber-600" size={24} />}
                  title="Call Us Directly"
                  value="+91 81492 34859 / +91 83901 22980"
                />
                <ContactItem 
                  icon={<Mail className="text-amber-600" size={24} />}
                  title="Email Support"
                  value="info@choudharyestate.com"
                />
                <ContactItem 
                  icon={<Clock className="text-amber-600" size={24} />}
                  title="Working Hours"
                  value="Mon - Sun: 10:00 AM - 8:00 PM"
                />
              </div>

              <div>
                <h4 className="text-lg font-bold text-slate-900 mb-6">Follow Our Updates</h4>
                <div className="flex space-x-4">
                  <SocialLink icon={<Instagram size={20} />} />
                  <SocialLink icon={<Facebook size={20} />} />
                  <SocialLink icon={<Linkedin size={20} />} />
                </div>
              </div>
            </div>

            {/* Right Column: Form */}
            <div className="sticky top-32">
              <EnquiryForm />
              <div className="mt-8 bg-white p-6 rounded-2xl border border-slate-100 flex items-center shadow-sm">
                <div className="w-12 h-12 bg-green-100 text-green-600 rounded-full flex items-center justify-center mr-4">
                  <MessageSquare size={24} />
                </div>
                <div>
                  <div className="font-bold text-slate-900">WhatsApp Expert Support</div>
                  <div className="text-sm text-slate-500">Fastest way to get property brochures</div>
                </div>
                <a href="https://wa.me/918149234859" className="ml-auto bg-green-500 text-white px-4 py-2 rounded-lg font-bold text-sm hover:bg-green-600 transition-colors">Chat</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="rounded-[3rem] overflow-hidden shadow-2xl border-8 border-slate-50">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3744.175135246755!2d72.76632437591871!3d19.702958781496264!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be71d791234567%3A0x123456789abcdef!2sPalghar%20Railway%20Station!5e0!3m2!1sen!2sin!4v1715424000000!5m2!1sen!2sin" 
              width="100%" 
              height="600" 
              style={{ border: 0 }} 
              allowFullScreen={true}
              loading="lazy"
              title="Choudhary Estate Location"
            ></iframe>
          </div>
        </div>
      </section>
    </div>
  );
};

const ContactItem = ({ icon, title, value }: { icon: React.ReactNode, title: string, value: string }) => (
  <div className="flex items-start">
    <div className="mt-1 mr-6">{icon}</div>
    <div>
      <h4 className="font-bold text-slate-900 mb-1">{title}</h4>
      <p className="text-slate-600 leading-relaxed">{value}</p>
    </div>
  </div>
);

const SocialLink = ({ icon }: { icon: React.ReactNode }) => (
  <a href="#" className="w-12 h-12 rounded-full bg-slate-900 text-white flex items-center justify-center hover:bg-amber-600 transition-all">
    {icon}
  </a>
);
