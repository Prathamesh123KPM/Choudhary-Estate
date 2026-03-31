
import React, { useState } from 'react';
import { Filter, Search, MapPin, ChevronRight } from 'lucide-react';
import { PROPERTIES } from '../constants';
import { FlatType } from '../types';

interface PropertiesPageProps {
  onNavigate: (page: string, params?: any) => void;
}

export const PropertiesPage: React.FC<PropertiesPageProps> = ({ onNavigate }) => {
  const [filter, setFilter] = useState<FlatType | 'All'>('All');
  const [search, setSearch] = useState('');

  const filteredProperties = PROPERTIES.filter(p => {
    const matchesType = filter === 'All' || p.configuration.includes(filter as FlatType);
    const matchesSearch = p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.location.toLowerCase().includes(search.toLowerCase());
    return matchesType && matchesSearch;
  });

  return (
    <div className="pt-32 pb-24 min-h-screen bg-slate-50">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mb-16">
          <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-6">Browse Properties in Palghar</h1>
          <p className="text-slate-600 text-lg">Discover RERA-approved homes that fit your lifestyle and budget.</p>
        </div>

        {/* Filter Bar */}
        <div className="bg-white p-6 rounded-3xl shadow-sm mb-12 flex flex-col md:flex-row gap-6 items-center">
          <div className="relative flex-grow w-full">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
            <input
              type="text"
              placeholder="Search by project name or location..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-12 pr-4 py-4 rounded-2xl bg-slate-50 border-none focus:ring-2 focus:ring-amber-500/20 transition-all outline-none"
            />
          </div>
          <div className="flex items-center gap-3 w-full md:w-auto">
            <Filter size={20} className="text-slate-400" />
            <div className="flex bg-slate-50 p-1.5 rounded-2xl w-full">
              {['All', '1RK', '1BHK', '2BHK', '3BHK'].map((type) => (
                <button
                  key={type}
                  onClick={() => setFilter(type as any)}
                  className={`px-6 py-2 rounded-xl text-sm font-bold transition-all ${filter === type ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-400 hover:text-slate-600'}`}
                >
                  {type}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Results Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProperties.length > 0 ? (
            filteredProperties.map((property) => (
              <div
                key={property.id}
                className="group bg-white rounded-[2rem] overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 border border-slate-100"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img
                    src={property.imageUrl}
                    alt={property.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-md text-slate-900 text-xs font-bold px-3 py-1.5 rounded-lg shadow-sm">
                    {property.areaRange}
                  </div>
                </div>
                <div className="p-8">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="text-xl font-bold text-slate-900 mb-1">{property.name}</h3>
                      <p className="text-slate-500 text-sm flex items-center">
                        <MapPin size={14} className="mr-1 text-amber-600" /> {property.location}
                      </p>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4 mb-6">
                    <div className="bg-slate-50 p-3 rounded-2xl">
                      <div className="text-[10px] text-slate-400 font-bold uppercase tracking-wider mb-1">Price</div>
                      <div className="text-slate-900 font-bold">{property.priceRange}</div>
                    </div>
                    <div className="bg-slate-50 p-3 rounded-2xl">
                      <div className="text-[10px] text-slate-400 font-bold uppercase tracking-wider mb-1">Configuration</div>
                      <div className="text-slate-900 font-bold">{property.configuration.join(', ')}</div>
                    </div>
                  </div>
                  <button
                    onClick={() => onNavigate('property-detail', { propertyId: property.id })}
                    className="w-full bg-slate-900 text-white py-4 rounded-2xl font-bold flex items-center justify-center space-x-2 hover:bg-amber-600 transition-all group"
                  >
                    <span>View Property Details</span>
                    <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>
            ))
          ) : (
            <div className="col-span-full py-24 text-center">
              <div className="bg-white p-12 rounded-[3rem] inline-block border border-slate-200">
                <Search size={48} className="text-slate-200 mx-auto mb-6" />
                <h3 className="text-2xl font-bold text-slate-900 mb-2">No matching properties found</h3>
                <p className="text-slate-500">Try adjusting your filters or search terms.</p>
                <button
                  onClick={() => { setFilter('All'); setSearch(''); }}
                  className="mt-6 text-amber-600 font-bold"
                >
                  Clear all filters
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
