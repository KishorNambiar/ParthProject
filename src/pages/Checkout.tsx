import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Trash2, Plus, Minus, ArrowRight } from 'lucide-react';
import { useCart } from '../context/CartContext';

export default function Checkout() {
  const { items, totalItems, totalPrice, updateQuantity, removeItem, clearCart } = useCart();
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!items.length) return;
    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
      clearCart();
    }, 600);
  };

  if (!items.length && !submitted) {
    return (
      <div className="flex flex-col min-h-screen bg-slate-50">
        <div className="max-w-3xl mx-auto px-4 py-20 text-center">
          <h1 className="text-3xl md:text-4xl font-black text-slate-900 mb-4">Your cart is empty</h1>
          <p className="text-slate-500 mb-8">
            Browse our premium packages and add services to your cart to continue to checkout.
          </p>
          <Link
            to="/pricing"
            className="inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3 text-sm font-bold text-white shadow-lg shadow-primary/20 hover:bg-blue-600 transition-colors"
          >
            View Pricing
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    );
  }

  if (submitted) {
    return (
      <div className="flex flex-col min-h-screen bg-slate-50">
        <div className="max-w-3xl mx-auto px-4 py-20 text-center">
          <h1 className="text-3xl md:text-4xl font-black text-slate-900 mb-4">Booking request sent</h1>
          <p className="text-slate-500 mb-8">
            Thank you{name ? `, ${name}` : ''}! Our team will contact you shortly on your phone number
            {phone ? ` (${phone})` : ''} to confirm the final slot and pricing.
          </p>
          <div className="flex justify-center gap-4">
            <button
              onClick={() => navigate('/')}
              className="inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3 text-sm font-bold text-white shadow-lg shadow-primary/20 hover:bg-blue-600 transition-colors"
            >
              Back to Home
            </button>
            <Link
              to="/pricing"
              className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-6 py-3 text-sm font-bold text-slate-800 hover:bg-slate-50 transition-colors"
            >
              View More Services
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen bg-slate-50">
      <div className="w-full bg-slate-100 py-10 md:py-16 px-4">
        <div className="max-w-5xl mx-auto">
          <h1 className="text-3xl md:text-4xl font-black text-slate-900 mb-3 tracking-tight">
            Checkout
          </h1>
          <p className="text-slate-600">
            Review your selected services and share your contact details. We&apos;ll confirm your
            booking over a quick call or WhatsApp.
          </p>
        </div>
      </div>

      <div className="w-full max-w-5xl mx-auto px-4 md:px-6 lg:px-8 py-10 -mt-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 bg-white rounded-xl shadow-lg border border-slate-200 p-6 md:p-8">
            <h2 className="text-lg font-bold text-slate-900 mb-4">Your Cart</h2>
            <div className="space-y-4">
              {items.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between gap-4 border-b border-slate-100 pb-4 last:border-b-0 last:pb-0"
                >
                  <div>
                    <h3 className="font-semibold text-slate-900">{item.name}</h3>
                    <p className="text-sm text-slate-500">Premium detailing service</p>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="flex items-center rounded-full border border-slate-200">
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="p-1.5 text-slate-600 hover:bg-slate-100 rounded-l-full"
                      >
                        <Minus className="h-4 w-4" />
                      </button>
                      <span className="px-3 text-sm font-semibold text-slate-800">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="p-1.5 text-slate-600 hover:bg-slate-100 rounded-r-full"
                      >
                        <Plus className="h-4 w-4" />
                      </button>
                    </div>
                    <div className="text-right">
                      <div className="font-semibold text-slate-900">₹{item.price * item.quantity}</div>
                      <button
                        type="button"
                        onClick={() => removeItem(item.id)}
                        className="mt-1 inline-flex items-center gap-1 text-xs text-slate-400 hover:text-red-500"
                      >
                        <Trash2 className="h-3 w-3" />
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-lg border border-slate-200 p-6 md:p-8 flex flex-col gap-6">
            <h2 className="text-lg font-bold text-slate-900">Your Details</h2>

            <form className="flex flex-col gap-4" onSubmit={handlePlaceOrder}>
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-semibold text-slate-600">Full Name</label>
                <input
                  type="text"
                  className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                  placeholder="John Doe"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-semibold text-slate-600">Phone Number</label>
                <input
                  type="tel"
                  className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                  placeholder="+91 98765 43210"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  required
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-semibold text-slate-600">
                  Special Requests (Optional)
                </label>
                <textarea
                  rows={3}
                  className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 outline-none focus:border-primary focus:ring-1 focus:ring-primary resize-none"
                  placeholder="Any specific areas we should focus on?"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                />
              </div>

              <div className="border-t border-slate-100 pt-4 mt-2 text-sm space-y-2">
                <div className="flex justify-between">
                  <span className="text-slate-500">Items</span>
                  <span className="font-semibold text-slate-900">{totalItems}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Subtotal</span>
                  <span className="font-semibold text-slate-900">₹{totalPrice}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Doorstep service</span>
                  <span className="font-semibold text-emerald-600">Included</span>
                </div>
              </div>

              <button
                type="submit"
                disabled={isSubmitting || !items.length}
                className="mt-2 inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-4 py-3 text-sm font-bold text-white shadow-lg shadow-primary/20 hover:bg-blue-600 transition-colors disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isSubmitting ? 'Placing request...' : 'Place Booking Request'}
                {!isSubmitting && <ArrowRight className="h-4 w-4" />}
              </button>

              <p className="text-[11px] text-slate-400 leading-relaxed">
                No online payment required right now. Once we confirm your slot, you can pay at the
                studio or via your preferred digital payment method after the service.
              </p>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

