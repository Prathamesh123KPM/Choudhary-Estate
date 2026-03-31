
import React, { useState } from 'react';
import { Send, CheckCircle } from 'lucide-react';

export const EnquiryForm: React.FC<{ propertyId?: string }> = ({ propertyId }) => {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1500);
  };

  if (submitted) {
    return (
      <div className="bg-slate-50 p-8 rounded-2xl text-center border-2 border-green-100 animate-fade-in">
        <div className="bg-green-100 text-green-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
          <CheckCircle size={32} />
        </div>
        <h3 className="text-xl font-bold text-slate-900 mb-2">Thank You!</h3>
        <p className="text-slate-600">Our advisor will call you within 24 hours to assist with your requirement.</p>
        <button 
          onClick={() => setSubmitted(false)}
          className="mt-6 text-amber-600 font-semibold text-sm hover:underline"
        >
          Send another enquiry
        </button>
      </div>
    );
  }

  return (
    <div className="bg-white p-8 rounded-2xl shadow-xl border border-slate-100">
      <h3 className="text-xl font-bold text-slate-900 mb-2">Book a Consultation</h3>
      <p className="text-slate-500 text-sm mb-6">Expert guidance for your dream home in Palghar.</p>
      
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">Full Name</label>
          <input 
            required
            type="text" 
            placeholder="John Doe" 
            className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 transition-all"
          />
        </div>
        <div>
          <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">Phone Number</label>
          <input 
            required
            type="tel" 
            placeholder="+91 XXXXX XXXXX" 
            className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 transition-all"
          />
        </div>
        <div>
          <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">Budget Preference</label>
          <select className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 transition-all bg-white">
            <option>Select Budget</option>
            <option>₹20L - ₹30L</option>
            <option>₹30L - ₹50L</option>
            <option>₹50L+</option>
          </select>
        </div>
        <div>
          <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">Message (Optional)</label>
          <textarea 
            rows={3}
            placeholder="Tell us what you're looking for..." 
            className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 transition-all"
          ></textarea>
        </div>
        
        <button 
          disabled={loading}
          type="submit"
          className="w-full bg-slate-900 text-white py-4 rounded-xl font-bold flex items-center justify-center space-x-2 hover:bg-slate-800 transition-all disabled:opacity-50"
        >
          {loading ? (
            <span className="animate-pulse">Processing...</span>
          ) : (
            <>
              <span>Submit Request</span>
              <Send size={18} />
            </>
          )}
        </button>
      </form>
    </div>
  );
};
