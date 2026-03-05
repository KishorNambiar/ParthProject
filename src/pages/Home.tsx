import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Car, Sparkles, Shield, Zap, Droplets, Wind, Gauge } from 'lucide-react';
import { motion } from 'motion/react';

const services = [
  {
    icon: Car,
    title: "Exterior Wash",
    description: "Thorough hand wash, wheel cleaning, and spot-free dry.",
    price: "₹500+",
  },
  {
    icon: Sparkles,
    title: "Interior Detail",
    description: "Deep vacuum, steam clean upholstery, and leather conditioning.",
    price: "₹1,500+",
  },
  {
    icon: Shield,
    title: "Ceramic Coating",
    description: "Long-lasting hydrophobic protection for your paintwork.",
    price: "₹15,000+",
  },
  {
    icon: Gauge,
    title: "Engine Bay Clean",
    description: "Safe degreasing and dressing for a showroom engine look.",
    price: "₹1,200+",
  },
  {
    icon: Zap,
    title: "Headlight Rest.",
    description: "Restore clarity and brightness to foggy headlights.",
    price: "₹800+",
  },
  {
    icon: Wind,
    title: "Paint Correction",
    description: "Remove swirl marks and scratches for a mirror finish.",
    price: "₹6,000+",
  },
  {
    icon: Droplets,
    title: "Odor Removal",
    description: "Ozone treatment to permanently eliminate stubborn smells.",
    price: "₹1,200+",
  },
  {
    icon: Sparkles,
    title: "Full Spa Package",
    description: "The complete works. Interior, exterior, and protection.",
    price: "₹8,000",
    badge: "BEST VALUE"
  },
];

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-slate-900">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1601362840469-51e4d8d58785?q=80&w=2300&auto=format&fit=crop" 
            alt="Luxury Car Detailing" 
            className="w-full h-full object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/50 to-transparent" />
        </div>
        
        <div className="relative z-10 container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-sm font-medium text-blue-200 backdrop-blur-md mb-6">
              <Sparkles className="h-4 w-4 text-primary" />
              Luxury Care for Luxury Cars
            </div>
            <h1 className="text-5xl md:text-7xl font-black text-white mb-6 tracking-tight leading-tight">
              Professional Car Wash & <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-blue-600">
                Élite Auto Spa
              </span>
            </h1>
            <p className="text-lg md:text-xl text-slate-300 max-w-2xl mx-auto mb-10 leading-relaxed">
              Experience the ultimate shine with our premium, high-end professional car care services. 
              We treat every vehicle with clinical precision.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link 
                to="/booking"
                className="w-full sm:w-auto px-8 py-4 bg-primary hover:bg-blue-600 text-white font-bold rounded-xl shadow-lg shadow-blue-500/25 transition-all transform hover:scale-105 active:scale-95"
              >
                Book Appointment
              </Link>
              <Link 
                to="/pricing"
                className="w-full sm:w-auto px-8 py-4 bg-white/10 hover:bg-white/20 text-white border border-white/10 font-bold rounded-xl backdrop-blur-md transition-all"
              >
                View Pricing
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 bg-slate-50">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
            <div>
              <h4 className="text-primary font-bold tracking-wider uppercase text-sm mb-2">The Élite Standards</h4>
              <h2 className="text-4xl font-black text-slate-900">Premium Services for Your Vehicle</h2>
              <p className="text-slate-600 mt-4 max-w-xl">
                Choose from our wide range of professional car care packages designed to protect and enhance your investment.
              </p>
            </div>
            <Link to="/pricing" className="text-primary font-bold flex items-center gap-2 hover:gap-3 transition-all">
              View All Services <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group bg-white p-6 rounded-2xl border border-slate-100 shadow-sm hover:shadow-xl hover:border-primary/20 transition-all duration-300 relative overflow-hidden"
              >
                {service.badge && (
                  <div className="absolute top-0 right-0 bg-primary text-white text-[10px] font-bold px-3 py-1 rounded-bl-xl">
                    {service.badge}
                  </div>
                )}
                <div className="h-12 w-12 bg-blue-50 rounded-xl flex items-center justify-center text-primary mb-6 group-hover:bg-primary group-hover:text-white transition-colors">
                  <service.icon className="h-6 w-6" />
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-2">{service.title}</h3>
                <p className="text-sm text-slate-500 mb-6 leading-relaxed min-h-[60px]">
                  {service.description}
                </p>
                <div className="flex items-center justify-between pt-4 border-t border-slate-50">
                  <span className="font-bold text-slate-900">{service.price}</span>
                  <Link to="/booking" className="text-sm font-bold text-primary hover:text-blue-700">
                    Book Now
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-24 bg-white border-t border-slate-100">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h4 className="text-primary font-bold tracking-wider uppercase text-sm mb-2">Client Stories</h4>
            <h2 className="text-4xl font-black text-slate-900">What Our Customers Say</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-slate-50 p-8 rounded-2xl border border-slate-100 relative"
            >
              <div className="text-primary mb-4">
                <Sparkles className="h-8 w-8" />
              </div>
              <p className="text-slate-600 mb-6 italic">
                “Excellent service! My car looks brand new after every wash. The team is punctual, professional, and the pricing is very reasonable. Highly recommended for anyone looking for quality car care.”
              </p>
              <div className="font-bold text-slate-900">Rahul Sharma</div>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="bg-slate-50 p-8 rounded-2xl border border-slate-100 relative"
            >
              <div className="text-primary mb-4">
                <Sparkles className="h-8 w-8" />
              </div>
              <p className="text-slate-600 mb-6 italic">
                “I opted for the yearly doorstep car wash plan and it’s totally worth it. No more visiting service centers. They come on time and do a clean, neat job every time.”
              </p>
              <div className="font-bold text-slate-900">Amit Patil</div>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="bg-slate-50 p-8 rounded-2xl border border-slate-100 relative"
            >
              <div className="text-primary mb-4">
                <Sparkles className="h-8 w-8" />
              </div>
              <p className="text-slate-600 mb-6 italic">
                “Very happy with the service! The staff is polite and careful with the car interiors. Doorstep service saves so much time, and the results are always impressive.”
              </p>
              <div className="font-bold text-slate-900">Sneha Verma</div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-slate-900">
        <div className="container mx-auto px-4">
          <div className="bg-primary rounded-3xl p-8 md:p-16 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-black/10 rounded-full translate-y-1/2 -translate-x-1/2 blur-3xl" />
            
            <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
              <div className="text-center md:text-left">
                <h2 className="text-3xl md:text-4xl font-black text-white mb-4">
                  Ready for a showroom finish?
                </h2>
                <p className="text-blue-100 text-lg max-w-xl">
                  Join the Élite family and give your vehicle the premium treatment it deserves today.
                </p>
              </div>
              <Link 
                to="/booking"
                className="bg-white text-primary px-8 py-4 rounded-xl font-bold text-lg shadow-xl hover:bg-slate-50 transition-colors whitespace-nowrap"
              >
                Get Started Now
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
