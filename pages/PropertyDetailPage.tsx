
import React from 'react';
import { MapPin, Shield, Ruler, Home, CheckCircle, Info } from 'lucide-react';
import { PROPERTIES } from '../constants';
import { EnquiryForm } from '../components/EnquiryForm';

interface PropertyDetailPageProps {
  propertyId: string;
}

export const PropertyDetailPage: React.FC<PropertyDetailPageProps> = ({ propertyId }) => {
  const property = PROPERTIES.find(p => p.id === propertyId);

  if (!property) return <div className="pt-32 text-center">Property not found.</div>;

  return (
    <div className="pt-32 pb-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-3 gap-12">
          {/* Main Info */}
          <div className="lg:col-span-2">
            <div className="mb-10">
              <div className="flex flex-wrap items-center gap-4 mb-6">
                <span className="bg-amber-100 text-amber-700 px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest">Verified Listing</span>
                <span className="bg-slate-100 text-slate-600 px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest flex items-center">
                  <Shield size={12} className="mr-1.5" /> RERA: {property.reraNumber}
                </span>
              </div>
              <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-4">{property.name}</h1>
              <p className="text-lg text-slate-500 flex items-center">
                <MapPin size={20} className="mr-2 text-amber-600" /> {property.location}
              </p>
            </div>

            <div className="rounded-[3rem] overflow-hidden mb-12 shadow-2xl">
              <img src={property.imageUrl} className="w-full h-[500px] object-cover" alt={property.name} />
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
              <InfoBox icon={<Home size={24} className="text-amber-600" />} label="Configurations" value={property.configuration.join(', ')} />
              <InfoBox icon={<Ruler size={24} className="text-amber-600" />} label="Area Range" value={property.areaRange} />
              <InfoBox icon={<Shield size={24} className="text-amber-600" />} label="Security" value="24x7 Gated" />
              <InfoBox icon={<CheckCircle size={24} className="text-amber-600" />} label="Status" value="Under Construction" />
            </div>

            <div className="prose prose-slate max-w-none mb-12">
              <h2 className="text-2xl font-bold text-slate-900 mb-6">About this project</h2>
              <p className="text-slate-600 text-lg leading-relaxed">{property.description}</p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-slate-900 mb-8">Amenities & Features</h2>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                {property.amenities.map((amenity, idx) => (
                  <div key={idx} className="flex items-center p-4 bg-slate-50 rounded-2xl border border-slate-100">
                    <div className="w-2 h-2 rounded-full bg-amber-500 mr-4"></div>
                    <span className="font-semibold text-slate-700">{amenity}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar Form */}
          <div className="lg:col-span-1">
            <div className="sticky top-32">
              <div className="bg-slate-900 text-white p-8 rounded-[2rem] mb-8 shadow-xl">
                <div className="text-slate-400 text-sm font-bold uppercase tracking-wider mb-1">Pricing starts from</div>
                <div className="text-4xl font-extrabold text-amber-500 mb-4">{property.priceRange}</div>
                <p className="text-sm text-slate-400 leading-relaxed mb-6">Get in touch with us for the detailed floor plans, cost sheet, and current payment plans.</p>
                <div className="flex items-center space-x-3 mb-2">
                  <div className="bg-amber-600 p-2 rounded-full">
                    <CheckCircle size={16} />
                  </div>
                  <span className="font-semibold">Best Price Guaranteed</span>
                </div>
              </div>
              <EnquiryForm propertyId={property.id} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const InfoBox = ({ icon, label, value }: { icon: React.ReactNode, label: string, value: string }) => (
  <div className="bg-slate-50 p-6 rounded-[2rem] border border-slate-100 flex flex-col items-center text-center">
    <div className="mb-4">{icon}</div>
    <div className="text-[10px] text-slate-400 font-bold uppercase tracking-wider mb-1">{label}</div>
    <div className="text-slate-900 font-bold">{value}</div>
  </div>
);
