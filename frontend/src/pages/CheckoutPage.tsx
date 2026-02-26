import React, { useState } from 'react';
import { useNavigate } from '@tanstack/react-router';
import { ChevronLeft, CheckCircle, CreditCard, Smartphone, Banknote, Truck } from 'lucide-react';
import Logo from '../components/Logo';

type PaymentMethod = 'upi' | 'razorpay' | 'stripe' | 'card' | 'cod';

interface FormData {
  fullName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  pincode: string;
  paymentMethod: PaymentMethod;
}

interface FormErrors {
  fullName?: string;
  email?: string;
  phone?: string;
  address?: string;
  city?: string;
  pincode?: string;
}

const PAYMENT_OPTIONS: { id: PaymentMethod; label: string; description: string; icon: React.ReactNode }[] = [
  {
    id: 'upi',
    label: 'UPI',
    description: 'Pay via Google Pay, PhonePe, Paytm',
    icon: <Smartphone size={18} />,
  },
  {
    id: 'razorpay',
    label: 'Razorpay',
    description: 'Secure payment via Razorpay gateway',
    icon: <CreditCard size={18} />,
  },
  {
    id: 'stripe',
    label: 'Stripe',
    description: 'International cards via Stripe',
    icon: <CreditCard size={18} />,
  },
  {
    id: 'card',
    label: 'Debit / Credit Card',
    description: 'Visa, Mastercard, RuPay accepted',
    icon: <CreditCard size={18} />,
  },
  {
    id: 'cod',
    label: 'Cash on Delivery',
    description: 'Pay when your order arrives',
    icon: <Banknote size={18} />,
  },
];

function InputField({
  label,
  id,
  type = 'text',
  value,
  onChange,
  error,
  placeholder,
  required,
}: {
  label: string;
  id: string;
  type?: string;
  value: string;
  onChange: (v: string) => void;
  error?: string;
  placeholder?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label htmlFor={id} className="block text-xs uppercase tracking-widest text-brand-white-muted mb-2">
        {label} {required && <span className="text-brand-red">*</span>}
      </label>
      <input
        id={id}
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className={`w-full bg-brand-black-card border text-brand-white text-sm px-4 py-3 outline-none transition-all duration-200 placeholder:text-brand-white-muted/40 focus:border-brand-red ${
          error ? 'border-brand-red' : 'border-brand-black-border hover:border-brand-white-muted/40'
        }`}
      />
      {error && (
        <p className="text-brand-red text-xs mt-1.5">{error}</p>
      )}
    </div>
  );
}

export default function CheckoutPage() {
  const navigate = useNavigate();
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [form, setForm] = useState<FormData>({
    fullName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    pincode: '',
    paymentMethod: 'upi',
  });

  const [errors, setErrors] = useState<FormErrors>({});

  const setField = (field: keyof FormData) => (value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const validate = (): boolean => {
    const newErrors: FormErrors = {};
    if (!form.fullName.trim()) newErrors.fullName = 'Full name is required';
    if (!form.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      newErrors.email = 'Enter a valid email address';
    }
    if (!form.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    } else if (!/^\+?[\d\s\-]{10,}$/.test(form.phone)) {
      newErrors.phone = 'Enter a valid phone number';
    }
    if (!form.address.trim()) newErrors.address = 'Address is required';
    if (!form.city.trim()) newErrors.city = 'City is required';
    if (!form.pincode.trim()) {
      newErrors.pincode = 'Pincode is required';
    } else if (!/^\d{6}$/.test(form.pincode)) {
      newErrors.pincode = 'Enter a valid 6-digit pincode';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setIsSubmitting(true);
    // Simulate order processing
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setIsSubmitting(false);
    setOrderPlaced(true);
  };

  if (orderPlaced) {
    return (
      <div className="min-h-screen bg-brand-black flex items-center justify-center px-6 pt-20">
        <div className="max-w-md w-full text-center">
          <div className="flex justify-center mb-6">
            <div className="w-20 h-20 rounded-full bg-brand-red/10 border border-brand-red/30 flex items-center justify-center">
              <CheckCircle size={40} className="text-brand-red" />
            </div>
          </div>
          <h2 className="font-display text-4xl text-brand-white tracking-wider mb-3">
            ORDER CONFIRMED!
          </h2>
          <div className="red-divider" />
          <p className="text-brand-white-muted text-sm leading-relaxed mb-2 mt-4">
            Thank you, <span className="text-brand-white font-semibold">{form.fullName}</span>!
          </p>
          <p className="text-brand-white-muted text-sm leading-relaxed mb-8">
            Your order has been placed successfully. A confirmation will be sent to{' '}
            <span className="text-brand-red">{form.email}</span>.
          </p>
          <div className="border border-brand-black-border bg-brand-black-card p-5 mb-8 text-left space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-brand-white-muted uppercase tracking-wider text-xs">Product</span>
              <span className="text-brand-white">Iron Stringer</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-brand-white-muted uppercase tracking-wider text-xs">Payment</span>
              <span className="text-brand-white capitalize">
                {PAYMENT_OPTIONS.find((p) => p.id === form.paymentMethod)?.label}
              </span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-brand-white-muted uppercase tracking-wider text-xs">Delivery</span>
              <span className="text-brand-white">{form.city}, {form.pincode}</span>
            </div>
          </div>
          <button
            onClick={() => navigate({ to: '/' })}
            className="btn-red w-full text-sm"
          >
            Continue Shopping
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-brand-black pt-20">
      {/* Header */}
      <div className="border-b border-brand-black-border bg-brand-black-soft">
        <div className="max-w-5xl mx-auto px-6 lg:px-8 py-5 flex items-center justify-between">
          <button
            onClick={() => navigate({ to: '/' })}
            className="flex items-center gap-2 text-brand-white-muted hover:text-brand-red transition-colors duration-200 text-xs uppercase tracking-widest"
          >
            <ChevronLeft size={14} />
            Back to Shop
          </button>
          <Logo size="sm" />
          <div className="w-24" />
        </div>
      </div>

      {/* Page Title */}
      <div className="max-w-5xl mx-auto px-6 lg:px-8 py-10">
        <span className="text-brand-red uppercase tracking-[0.4em] text-xs font-semibold">
          Secure Checkout
        </span>
        <h1 className="font-display text-4xl md:text-5xl text-brand-white tracking-wider mt-2 mb-1">
          COMPLETE YOUR ORDER
        </h1>
        <div className="w-16 h-0.5 bg-brand-red" />
      </div>

      {/* Main Content */}
      <div className="max-w-5xl mx-auto px-6 lg:px-8 pb-20">
        <form onSubmit={handleSubmit} noValidate>
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-12">
            {/* Left: Form */}
            <div className="lg:col-span-3 space-y-8">
              {/* Delivery Information */}
              <div>
                <h2 className="font-display text-2xl text-brand-white tracking-wider mb-1">
                  DELIVERY INFORMATION
                </h2>
                <div className="w-10 h-0.5 bg-brand-red mb-6" />
                <div className="space-y-4">
                  <InputField
                    label="Full Name"
                    id="fullName"
                    value={form.fullName}
                    onChange={setField('fullName')}
                    error={errors.fullName}
                    placeholder="John Doe"
                    required
                  />
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <InputField
                      label="Email Address"
                      id="email"
                      type="email"
                      value={form.email}
                      onChange={setField('email')}
                      error={errors.email}
                      placeholder="john@example.com"
                      required
                    />
                    <InputField
                      label="Phone Number"
                      id="phone"
                      type="tel"
                      value={form.phone}
                      onChange={setField('phone')}
                      error={errors.phone}
                      placeholder="+91 98765 43210"
                      required
                    />
                  </div>
                  <InputField
                    label="Street Address"
                    id="address"
                    value={form.address}
                    onChange={setField('address')}
                    error={errors.address}
                    placeholder="123 Main Street, Apartment 4B"
                    required
                  />
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <InputField
                      label="City"
                      id="city"
                      value={form.city}
                      onChange={setField('city')}
                      error={errors.city}
                      placeholder="Mumbai"
                      required
                    />
                    <InputField
                      label="Pincode"
                      id="pincode"
                      value={form.pincode}
                      onChange={setField('pincode')}
                      error={errors.pincode}
                      placeholder="400001"
                      required
                    />
                  </div>
                </div>
              </div>

              {/* Payment Method */}
              <div>
                <h2 className="font-display text-2xl text-brand-white tracking-wider mb-1">
                  PAYMENT METHOD
                </h2>
                <div className="w-10 h-0.5 bg-brand-red mb-6" />
                <div className="space-y-3">
                  {PAYMENT_OPTIONS.map((option) => (
                    <label
                      key={option.id}
                      className={`flex items-center gap-4 p-4 border cursor-pointer transition-all duration-200 ${
                        form.paymentMethod === option.id
                          ? 'border-brand-red bg-brand-red/5'
                          : 'border-brand-black-border bg-brand-black-card hover:border-brand-white-muted/30'
                      }`}
                    >
                      <input
                        type="radio"
                        name="paymentMethod"
                        value={option.id}
                        checked={form.paymentMethod === option.id}
                        onChange={() => setForm((prev) => ({ ...prev, paymentMethod: option.id }))}
                        className="sr-only"
                      />
                      {/* Custom radio */}
                      <div
                        className={`w-4 h-4 rounded-full border-2 flex items-center justify-center shrink-0 transition-all duration-200 ${
                          form.paymentMethod === option.id
                            ? 'border-brand-red'
                            : 'border-brand-black-border'
                        }`}
                      >
                        {form.paymentMethod === option.id && (
                          <div className="w-2 h-2 rounded-full bg-brand-red" />
                        )}
                      </div>
                      <div
                        className={`transition-colors duration-200 ${
                          form.paymentMethod === option.id ? 'text-brand-red' : 'text-brand-white-muted'
                        }`}
                      >
                        {option.icon}
                      </div>
                      <div className="flex-1">
                        <p
                          className={`text-sm font-semibold uppercase tracking-wider transition-colors duration-200 ${
                            form.paymentMethod === option.id ? 'text-brand-white' : 'text-brand-white-muted'
                          }`}
                        >
                          {option.label}
                        </p>
                        <p className="text-brand-white-muted text-xs mt-0.5">{option.description}</p>
                      </div>
                    </label>
                  ))}
                </div>
              </div>
            </div>

            {/* Right: Order Summary */}
            <div className="lg:col-span-2">
              <div className="sticky top-24">
                <h2 className="font-display text-2xl text-brand-white tracking-wider mb-1">
                  ORDER SUMMARY
                </h2>
                <div className="w-10 h-0.5 bg-brand-red mb-6" />

                {/* Product */}
                <div className="border border-brand-black-border bg-brand-black-card p-4 mb-4">
                  <div className="flex gap-4">
                    <div className="w-20 h-20 bg-brand-black-soft border border-brand-black-border overflow-hidden shrink-0">
                      <img
                        src="/assets/generated/product-stringer.dim_600x600.png"
                        alt="Iron Stringer"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1">
                      <p className="text-brand-white font-semibold text-sm uppercase tracking-wider">
                        Iron Stringer
                      </p>
                      <p className="text-brand-white-muted text-xs mt-1">Stringer · Premium</p>
                      <p className="text-brand-red font-bold text-sm mt-2">₹29.99</p>
                    </div>
                  </div>
                </div>

                {/* Totals */}
                <div className="border border-brand-black-border bg-brand-black-card p-4 space-y-3 mb-6">
                  <div className="flex justify-between text-sm">
                    <span className="text-brand-white-muted">Subtotal</span>
                    <span className="text-brand-white">₹29.99</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-brand-white-muted">Shipping</span>
                    <span className="text-brand-red font-semibold">FREE</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-brand-white-muted">Discount (23%)</span>
                    <span className="text-brand-red">-₹8.99</span>
                  </div>
                  <div className="border-t border-brand-black-border pt-3 flex justify-between">
                    <span className="text-brand-white font-bold uppercase tracking-wider text-sm">
                      Total
                    </span>
                    <span className="font-display text-2xl text-brand-red">₹29.99</span>
                  </div>
                </div>

                {/* Shipping info */}
                <div className="flex items-start gap-3 text-xs text-brand-white-muted mb-6 p-3 border border-brand-black-border bg-brand-black-card">
                  <Truck size={14} className="text-brand-red shrink-0 mt-0.5" />
                  <p>Estimated delivery: <span className="text-brand-white">5–7 business days</span> after order confirmation.</p>
                </div>

                {/* Place Order Button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="btn-red w-full text-base py-4 flex items-center justify-center gap-3 disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? (
                    <>
                      <svg className="animate-spin h-4 w-4 text-brand-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                      </svg>
                      Processing...
                    </>
                  ) : (
                    <>
                      <CheckCircle size={18} />
                      PLACE ORDER
                    </>
                  )}
                </button>

                <p className="text-brand-white-muted text-xs text-center mt-4">
                  🔒 Secure checkout. Your data is protected.
                </p>
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
