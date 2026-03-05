import React from 'react';
import { MapPin, Clock, Phone, ArrowRight, User } from 'lucide-react';

export default function Booking() {
  return (
    <div className="flex flex-col min-h-screen bg-slate-50">
      <div className="w-full bg-slate-100 py-12 md:py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-black text-slate-900 mb-4 tracking-tight">Book Your Premium Shine</h1>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Experience the finest car detailing service from Detailing Mafia. Schedule your appointment online in just a few clicks.
          </p>
        </div>
      </div>

      <div className="w-full max-w-7xl mx-auto px-4 md:px-10 py-12 -mt-8">
        <div className="bg-white rounded-xl shadow-xl overflow-hidden border border-slate-200 flex flex-col lg:flex-row">
          
          {/* Booking Form */}
          <div className="w-full lg:w-1/2 p-6 md:p-10 lg:p-12 flex flex-col gap-6">
            <div className="mb-2">
              <h3 className="text-2xl font-bold text-slate-900 mb-2">Appointment Details</h3>
              <p className="text-slate-500 text-sm">Please fill in your details to reserve your slot.</p>
            </div>

            <form className="flex flex-col gap-5" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <label className="flex flex-col gap-2">
                  <span className="text-sm font-semibold text-slate-700">Full Name</span>
                  <div className="relative">
                    <User className="absolute left-3 top-3.5 text-slate-400 h-5 w-5" />
                    <input 
                      type="text" 
                      placeholder="John Doe"
                      className="w-full pl-10 pr-4 py-3 rounded-lg border border-slate-200 bg-slate-50 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all placeholder:text-slate-400 text-slate-900"
                    />
                  </div>
                </label>
                <label className="flex flex-col gap-2">
                  <span className="text-sm font-semibold text-slate-700">Phone Number</span>
                  <div className="relative">
                    <Phone className="absolute left-3 top-3.5 text-slate-400 h-5 w-5" />
                    <input 
                      type="tel" 
                      placeholder="+91 98765 43210"
                      className="w-full pl-10 pr-4 py-3 rounded-lg border border-slate-200 bg-slate-50 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all placeholder:text-slate-400 text-slate-900"
                    />
                  </div>
                </label>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <label className="flex flex-col gap-2">
                  <span className="text-sm font-semibold text-slate-700">Vehicle Type</span>
                  <div className="relative">
                    <select className="w-full px-4 py-3 rounded-lg border border-slate-200 bg-slate-50 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all text-slate-900 appearance-none">
                      <option value="" disabled selected>Select type</option>
                      <option value="sedan">Sedan</option>
                      <option value="suv">SUV / Truck</option>
                      <option value="coupe">Coupe</option>
                      <option value="van">Van</option>
                    </select>
                  </div>
                </label>
                <label className="flex flex-col gap-2">
                  <span className="text-sm font-semibold text-slate-700">Service Package</span>
                  <div className="relative">
                    <select className="w-full px-4 py-3 rounded-lg border border-slate-200 bg-slate-50 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all text-slate-900 appearance-none">
                      <option value="" disabled selected>Select service</option>
                      <option value="basic">Basic Wash</option>
                      <option value="premium">Premium Shine</option>
                      <option value="interior">Interior Detail</option>
                      <option value="full">Full Spa Treatment</option>
                    </select>
                  </div>
                </label>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <label className="flex flex-col gap-2">
                  <span className="text-sm font-semibold text-slate-700">Date</span>
                  <div className="relative">
                    <input 
                      type="date" 
                      className="w-full px-4 py-3 rounded-lg border border-slate-200 bg-slate-50 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all text-slate-900"
                    />
                  </div>
                </label>
                <label className="flex flex-col gap-2">
                  <span className="text-sm font-semibold text-slate-700">Preferred Time</span>
                  <div className="relative">
                    <input 
                      type="time" 
                      className="w-full px-4 py-3 rounded-lg border border-slate-200 bg-slate-50 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all text-slate-900"
                    />
                  </div>
                </label>
              </div>

              <label className="flex flex-col gap-2 mt-2">
                <span className="text-sm font-semibold text-slate-700">Special Requests (Optional)</span>
                <textarea 
                  rows={3}
                  placeholder="Any specific areas we should focus on?"
                  className="w-full p-4 rounded-lg border border-slate-200 bg-slate-50 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all placeholder:text-slate-400 text-slate-900 resize-none"
                />
              </label>

              <button 
                type="submit"
                className="mt-4 w-full bg-primary hover:bg-blue-600 text-white font-bold py-4 rounded-lg transition-all shadow-lg shadow-primary/20 flex items-center justify-center gap-2 group"
              >
                <span>Confirm Booking</span>
                <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </button>
            </form>
          </div>

          {/* Info Side */}
          <div className="w-full lg:w-1/2 bg-slate-50 relative min-h-[400px]">
            <div className="absolute inset-0">
              <img 
                src="https://images.unsplash.com/photo-1552930294-6b595f4c2974?q=80&w=2000&auto=format&fit=crop" 
                alt="Map Location" 
                className="w-full h-full object-cover opacity-80"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/50 to-transparent flex items-center justify-center pointer-events-none">
                <div className="bg-white p-4 rounded-xl shadow-2xl flex items-center gap-3 animate-bounce">
                  <MapPin className="text-primary h-8 w-8" />
                  <div>
                    <p className="font-bold text-slate-900 text-sm">Detailing Mafia HQ</p>
                    <p className="text-xs text-slate-500">Phoenix Market City, Mumbai</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="absolute bottom-6 left-6 right-6 bg-white/95 backdrop-blur-md p-6 rounded-xl shadow-lg border border-slate-200 z-10">
              <h4 className="font-bold text-lg text-slate-900 mb-4">Visit Us Today</h4>
              <div className="flex flex-col gap-4">
                <div className="flex items-start gap-3">
                  <div className="mt-1 bg-primary/10 p-2 rounded-full text-primary">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-semibold text-slate-900 text-sm">Our Location</p>
                    <p className="text-slate-500 text-sm">Shop No. 5, Phoenix Market City, Kurla West, Mumbai, Maharashtra 400070</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="mt-1 bg-primary/10 p-2 rounded-full text-primary">
                    <Clock className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-semibold text-slate-900 text-sm">Opening Hours</p>
                    <p className="text-slate-500 text-sm">Mon - Sat: 8:00 AM - 7:00 PM</p>
                    <p className="text-slate-500 text-sm">Sun: 9:00 AM - 5:00 PM</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="mt-1 bg-primary/10 p-2 rounded-full text-primary">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-semibold text-slate-900 text-sm">Contact</p>
                    <p className="text-slate-500 text-sm">support@detailingmafia.com</p>
                    <p className="text-slate-500 text-sm">+91 98765 43210</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
