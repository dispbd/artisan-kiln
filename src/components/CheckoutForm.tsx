'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

type PaymentMethod = 'credit-card' | 'paypal' | 'apple-pay' | 'bank-transfer';

interface FormData {
  name: string;
  email: string;
  paymentMethod: PaymentMethod;
  cardNumber: string;
  expiry: string;
  cvv: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  cardNumber?: string;
  expiry?: string;
  cvv?: string;
}

const PAYMENT_METHODS: { id: PaymentMethod; label: string }[] = [
  { id: 'credit-card',    label: 'Credit Card'    },
  { id: 'paypal',         label: 'PayPal'          },
  { id: 'apple-pay',      label: 'Apple Pay'       },
  { id: 'bank-transfer',  label: 'Bank Transfer'   },
];

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function formatCardNumber(raw: string): string {
  return raw.replace(/\D/g, '').slice(0, 16).replace(/(.{4})/g, '$1 ').trim();
}

function formatExpiry(raw: string): string {
  const digits = raw.replace(/\D/g, '').slice(0, 4);
  return digits.length >= 3 ? `${digits.slice(0, 2)}/${digits.slice(2)}` : digits;
}

const inputClass =
  'w-full px-3 py-2.5 rounded-lg bg-dark-800 border border-divider text-white text-sm placeholder:text-muted focus:outline-none focus:border-gold-500 transition-colors';

export default function CheckoutForm() {
  const [form, setForm] = useState<FormData>({
    name: '',
    email: '',
    paymentMethod: 'credit-card',
    cardNumber: '',
    expiry: '',
    cvv: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  function validate(): FormErrors {
    const e: FormErrors = {};
    if (!form.name.trim() || form.name.trim().length < 2)
      e.name = 'Full name is required (min 2 characters)';
    if (!EMAIL_RE.test(form.email))
      e.email = 'A valid email address is required';
    if (form.paymentMethod === 'credit-card') {
      if (form.cardNumber.replace(/\s/g, '').length !== 16)
        e.cardNumber = 'Card number must be 16 digits';
      if (!/^\d{2}\/\d{2}$/.test(form.expiry))
        e.expiry = 'Enter expiry as MM/YY';
      if (!/^\d{3,4}$/.test(form.cvv))
        e.cvv = 'CVV must be 3 or 4 digits';
    }
    return e;
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setErrors({});
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="text-center py-10 space-y-4"
      >
        <div className="text-5xl text-gold-400">✓</div>
        <h3 className="text-white font-bold text-xl">Order Placed!</h3>
        <p className="text-muted text-sm">
          Thank you! You&apos;ll receive a confirmation email shortly.
        </p>
        <button
          onClick={() => setSubmitted(false)}
          className="mt-2 px-5 py-2 text-sm rounded-lg bg-dark-600 text-white hover:bg-dark-500 transition-colors"
        >
          Place Another Order
        </button>
      </motion.div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5 pt-2">
      <h3 className="font-bold text-white text-base tracking-wide">Checkout</h3>

      {/* Name + Email */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs text-muted mb-1.5 tracking-wide uppercase">
            Full Name
          </label>
          <input
            type="text"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            placeholder="Jane Smith"
            className={inputClass}
          />
          {errors.name && <p className="mt-1 text-xs text-red-400">{errors.name}</p>}
        </div>
        <div>
          <label className="block text-xs text-muted mb-1.5 tracking-wide uppercase">
            Email
          </label>
          <input
            type="email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            placeholder="jane@example.com"
            className={inputClass}
          />
          {errors.email && <p className="mt-1 text-xs text-red-400">{errors.email}</p>}
        </div>
      </div>

      {/* Payment method tabs */}
      <div>
        <label className="block text-xs text-muted mb-2 tracking-wide uppercase">
          Payment Method
        </label>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {PAYMENT_METHODS.map(({ id, label }) => (
            <button
              key={id}
              type="button"
              onClick={() => setForm({ ...form, paymentMethod: id })}
              className={`py-2 px-2 rounded-lg text-xs font-semibold transition-all ${
                form.paymentMethod === id
                  ? 'bg-gold-500 text-dark-900 ring-2 ring-gold-400/60'
                  : 'bg-dark-700 text-muted hover:bg-dark-600 hover:text-white'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* Payment-specific section */}
      <AnimatePresence mode="wait">
        {form.paymentMethod === 'credit-card' ? (
          <motion.div
            key="credit-card"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.18 }}
            className="space-y-4"
          >
            <div>
              <label className="block text-xs text-muted mb-1.5 tracking-wide uppercase">
                Card Number
              </label>
              <input
                type="text"
                inputMode="numeric"
                value={form.cardNumber}
                onChange={(e) =>
                  setForm({ ...form, cardNumber: formatCardNumber(e.target.value) })
                }
                placeholder="1234 5678 9012 3456"
                maxLength={19}
                className={`${inputClass} font-mono tracking-widest`}
              />
              {errors.cardNumber && (
                <p className="mt-1 text-xs text-red-400">{errors.cardNumber}</p>
              )}
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs text-muted mb-1.5 tracking-wide uppercase">
                  Expiry Date
                </label>
                <input
                  type="text"
                  inputMode="numeric"
                  value={form.expiry}
                  onChange={(e) =>
                    setForm({ ...form, expiry: formatExpiry(e.target.value) })
                  }
                  placeholder="MM/YY"
                  maxLength={5}
                  className={inputClass}
                />
                {errors.expiry && (
                  <p className="mt-1 text-xs text-red-400">{errors.expiry}</p>
                )}
              </div>
              <div>
                <label className="block text-xs text-muted mb-1.5 tracking-wide uppercase">
                  CVV
                </label>
                <input
                  type="text"
                  inputMode="numeric"
                  value={form.cvv}
                  onChange={(e) =>
                    setForm({ ...form, cvv: e.target.value.replace(/\D/g, '').slice(0, 4) })
                  }
                  placeholder="123"
                  maxLength={4}
                  className={inputClass}
                />
                {errors.cvv && (
                  <p className="mt-1 text-xs text-red-400">{errors.cvv}</p>
                )}
              </div>
            </div>
          </motion.div>
        ) : (
          <motion.p
            key="redirect"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.18 }}
            className="text-sm text-muted bg-dark-700 rounded-lg px-4 py-3"
          >
            You will be redirected to{' '}
            <span className="text-white font-semibold">
              {PAYMENT_METHODS.find((m) => m.id === form.paymentMethod)?.label}
            </span>{' '}
            to complete your payment securely.
          </motion.p>
        )}
      </AnimatePresence>

      <button
        type="submit"
        className="w-full py-3 rounded-lg bg-gold-500 text-dark-900 font-bold text-sm tracking-wide hover:bg-gold-400 active:bg-gold-600 transition-colors"
      >
        Place Order
      </button>
    </form>
  );
}
