import React from 'react';
import { Link } from 'react-router-dom';
import { Check, X, Leaf, Timer, Award, ThumbsUp } from 'lucide-react';
import { motion } from 'motion/react';
import { useCart } from '../context/CartContext';

const features = [
  {
    icon: Leaf,
    title: "Eco-Friendly",
    description: "Biodegradable soaps tough on dirt, safe for the planet.",
    color: "text-green-600",
    bg: "bg-green-50",
    hoverBg: "group-hover:bg-green-100"
  },
  {
    icon: Timer,
    title: "Express Service",
    description: "Efficient 30-minute wash cycles to get you back on the road.",
    color: "text-blue-600",
    bg: "bg-blue-50",
    hoverBg: "group-hover:bg-blue-100"
  },
  {
    icon: Award,
    title: "Certified Experts",
    description: "Trained in the latest detailing techniques for all vehicles.",
    color: "text-purple-600",
    bg: "bg-purple-50",
    hoverBg: "group-hover:bg-purple-100"
  },
  {
    icon: ThumbsUp,
    title: "Guaranteed",
    description: "Not happy with the shine? We'll re-wash your car for free.",
    color: "text-orange-600",
    bg: "bg-orange-50",
    hoverBg: "group-hover:bg-orange-100"
  }
];

const pricingPlans = [
  {
    name: "Basic Wash",
    description: "Essential cleaning for a quick shine.",
    price: "500",
    period: "/ wash",
    features: [
      { name: "Exterior foam wash", included: true },
      { name: "Water rinse & drying", included: true },
      { name: "Tyre & wheel cleaning", included: true },
      { name: "Dashboard light wipe", included: true },
    ],
    highlight: false,
    buttonVariant: "outline"
  },
  {
    name: "Standard Wash",
    description: "Thorough cleaning inside and out.",
    price: "1000",
    period: "/ wash",
    features: [
      { name: "Exterior foam wash", included: true },
      { name: "Interior vacuum cleaning", included: true },
      { name: "Dashboard & console cleaning", included: true },
      { name: "Tyre & alloy polishing", included: true },
    ],
    highlight: false,
    buttonVariant: "outline"
  },
  {
    name: "Premium Wash",
    description: "Deep cleaning with wax protection.",
    price: "2000",
    period: "/ wash",
    features: [
      { name: "Exterior foam wash & wax", included: true },
      { name: "Interior deep vacuum", included: true },
      { name: "Seat & mat cleaning", included: true },
      { name: "Dashboard & panel polishing", included: true },
      { name: "Tyre & alloy shine", included: true },
    ],
    highlight: true,
    buttonVariant: "solid"
  },
  {
    name: "Luxury Detailing",
    description: "Complete restoration for showroom finish.",
    price: "3000",
    period: "/ wash",
    features: [
      { name: "Complete exterior wash + wax", included: true },
      { name: "Interior deep cleaning", included: true },
      { name: "Seat shampoo / leather cleaning", included: true },
      { name: "AC vent & panel detailing", included: true },
      { name: "Tyre, alloy & plastic polish", included: true },
      { name: "Showroom-finish detailing", included: true },
    ],
    highlight: false,
    buttonVariant: "outline"
  },
  {
    name: "Yearly Doorstep Plan",
    description: "Hassle-free car care at your home.",
    price: "7000",
    period: "/ year",
    features: [
      { name: "Scheduled doorstep car wash", included: true },
      { name: "Regular exterior & interior cleaning", included: true },
      { name: "No need to visit a service center", included: true },
      { name: "Saves time & money", included: true },
      { name: "Priority service for subscribers", included: true },
    ],
    highlight: true,
    buttonVariant: "solid"
  }
];

export default function Pricing() {
  const { addItem } = useCart();

  const handleAddToCart = (name: string, price: string) => {
    const numericPrice = Number(price);
    if (Number.isNaN(numericPrice)) return;
    const id = name.toLowerCase().replace(/\s+/g, '-');
    addItem({ id, name, price: numericPrice });
  };

  return (
    <div className="flex flex-col min-h-screen">
      {/* Why Choose Us Section */}
      <section className="py-16 md:py-24 px-6 md:px-10 max-w-7xl mx-auto w-full">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-20 items-center">
          <div className="flex flex-col gap-6">
            <div className="inline-flex w-fit items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-3 py-1 text-xs font-bold uppercase tracking-wider text-primary">
              <span className="h-2 w-2 rounded-full bg-primary"></span>
              Why Choose Detailing Mafia?
            </div>
            <h1 className="text-4xl font-extrabold leading-tight text-slate-900 tracking-tight md:text-5xl lg:text-6xl">
              Premium Care for <span className="text-primary">Your Vehicle</span>
            </h1>
            <p className="text-lg text-slate-500 leading-relaxed max-w-xl">
              Experience the best in car detailing with our eco-friendly products and expert team. We don't just wash your car; we rejuvenate it.
            </p>
            
            <div className="mt-4 flex items-center gap-6">
              <div className="flex -space-x-3 overflow-hidden">
                {[1, 2, 3].map((i) => (
                  <img 
                    key={i}
                    src={`https://i.pravatar.cc/100?img=${i + 10}`} 
                    alt={`Happy Customer ${i}`} 
                    className="inline-block h-10 w-10 rounded-full ring-2 ring-white object-cover" 
                  />
                ))}
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-100 ring-2 ring-white text-xs font-medium text-slate-600">
                  +1k
                </div>
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-bold text-slate-900">1,000+</span>
                <span className="text-sm text-slate-500">Happy Customers</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {features.map((feature, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="group flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-6 transition-all hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5"
              >
                <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${feature.bg} ${feature.color} transition-colors ${feature.hoverBg}`}>
                  <feature.icon className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="mb-2 text-lg font-bold text-slate-900">{feature.title}</h3>
                  <p className="text-sm text-slate-500 leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="w-full bg-slate-50 py-20 px-6 md:px-10">
        <div className="mx-auto max-w-7xl">
          <div className="mb-16 text-center">
            <h2 className="text-3xl font-bold text-slate-900 md:text-4xl">Pricing Packages</h2>
            <p className="mt-4 text-slate-500 max-w-xl mx-auto">
              Choose the perfect level of shine for your vehicle. Transparent pricing, no hidden fees.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3 items-start justify-center">
            {pricingPlans.map((plan, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className={`relative flex flex-col rounded-2xl p-8 transition-transform hover:-translate-y-1 ${
                  plan.highlight 
                    ? "z-10 border-2 border-primary bg-white shadow-xl shadow-primary/10 transform md:scale-105" 
                    : "border border-slate-200 bg-white shadow-sm"
                }`}
              >
                {plan.highlight && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 rounded-full bg-primary px-4 py-1 text-xs font-bold uppercase tracking-wide text-white shadow-sm">
                    Most Popular
                  </div>
                )}
                <h3 className="text-xl font-bold text-slate-900">{plan.name}</h3>
                <p className="mt-2 text-sm text-slate-500">{plan.description}</p>
                
                <div className="my-6 flex items-baseline">
                  <span className={`text-3xl font-bold mr-1 ${plan.highlight ? "text-primary" : "text-slate-900"}`}>₹</span>
                  <span className={`text-4xl font-extrabold ${plan.highlight ? "text-primary" : "text-slate-900"}`}>{plan.price}</span>
                  <span className="ml-1 text-sm text-slate-500">{plan.period}</span>
                </div>

                <ul className="mb-8 flex flex-col gap-3">
                  {plan.features.map((feature, fIdx) => (
                    <li key={fIdx} className={`flex items-center gap-3 text-sm ${feature.included ? "text-slate-700" : "text-slate-400"}`}>
                      {feature.included ? (
                        <Check className={`h-5 w-5 ${plan.highlight ? "text-primary" : "text-green-500"}`} />
                      ) : (
                        <X className="h-5 w-5" />
                      )}
                      {feature.name}
                    </li>
                  ))}
                </ul>

                <div className="mt-auto flex flex-col gap-2">
                  <button
                    type="button"
                    onClick={() => handleAddToCart(plan.name, plan.price)}
                    className={`w-full rounded-lg px-4 py-3 text-sm font-bold transition-all text-center ${
                      plan.highlight
                        ? "bg-primary text-white shadow-md shadow-primary/20 hover:bg-blue-600 hover:shadow-lg hover:shadow-primary/30 active:scale-95"
                        : "border border-primary bg-transparent text-primary hover:bg-primary/5"
                    }`}
                  >
                    Add to Cart
                  </button>
                  <Link
                    to="/checkout"
                    className="w-full rounded-lg border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 text-center hover:bg-slate-50 transition-colors"
                  >
                    Go to Checkout
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
