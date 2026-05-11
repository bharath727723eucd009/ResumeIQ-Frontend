import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import { Check } from 'lucide-react';

const PLANS = [
  {
    id: 'starter',
    name: 'STARTER',
    monthlyPrice: 0,
    annualPrice: 0,
    billingNote: 'free forever',
    cta: 'Get Started Free',
    tagline: 'Perfect for students and job seekers',
    popular: false,
    features: [
      '5 Resume Analyses / month',
      'AI-Powered ATS Score',
      'Basic Keyword Analysis',
      '1 Cover Letter / month',
      'PDF Download',
      'Email Support',
    ],
  },
  {
    id: 'pro',
    name: 'PROFESSIONAL',
    monthlyPrice: 499,
    annualPrice: 399,
    billingNote: 'billed monthly',
    cta: 'Get Started',
    tagline: 'Ideal for growing teams and businesses',
    popular: true,
    features: [
      'Unlimited Resume Analyses',
      'Advanced AI Insights',
      'Full ATS Optimization',
      'Unlimited Cover Letters',
      'All Tones & Lengths',
      'Priority Processing',
      'Analysis History',
      'Score Tracker',
    ],
  },
  {
    id: 'enterprise',
    name: 'ENTERPRISE',
    monthlyPrice: 1999,
    annualPrice: 1599,
    billingNote: 'billed monthly',
    cta: 'Get Started',
    tagline: 'For large organizations with specific needs',
    popular: false,
    features: [
      'Everything in Professional',
      'Unlimited Team Members',
      'Bulk Resume Processing',
      'Custom AI Fine-tuning',
      'API Access',
      'Dedicated Account Manager',
      'SLA Guarantee',
      'Custom Integrations',
    ],
  },
];

function useCountUp(target, duration = 1000, start = false) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    if (!start || target === 0) { setValue(target); return; }
    setValue(0);
    const t0 = performance.now();
    const tick = (now) => {
      const p = Math.min((now - t0) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setValue(Math.round(eased * target));
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }, [target, start, duration]);
  return value;
}

function PriceDisplay({ price, isFree, animKey, inView }) {
  const counted = useCountUp(price, 1000, inView);
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={animKey}
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 10 }}
        transition={{ duration: 0.2 }}
        className="flex items-end gap-2 leading-none"
      >
        {isFree ? (
          <span className="text-5xl font-black text-slate-900 tracking-tight">Free</span>
        ) : (
          <>
            <span className="text-5xl font-black text-slate-900 tracking-tight">
              ₹{counted.toLocaleString('en-IN')}
            </span>
            <span className="text-sm text-slate-400 font-medium mb-2">/ per month</span>
          </>
        )}
      </motion.div>
    </AnimatePresence>
  );
}

export default function PricingSection() {
  const [annual, setAnnual] = useState(false);
  const [animKey, setAnimKey] = useState(0);
  const sectionRef = useRef(null);
  const inView = useInView(sectionRef, { once: true, margin: '-60px' });

  const handleBillingChange = (isAnnual) => {
    if (annual === isAnnual) return;
    setAnnual(isAnnual);
    setAnimKey(k => k + 1);
  };

  return (
    <section ref={sectionRef} className="py-16 sm:py-28 px-4 sm:px-6 bg-slate-50 relative overflow-hidden">

      {/* Blue ambient blobs — matches app UI */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-64 bg-blue-100/50 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-blue-50/60 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">

        {/* Header */}
        <motion.div
          className="text-center mb-12 sm:mb-16"
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.55 }}
        >
          <div className="inline-flex items-center gap-2 border border-blue-200 bg-blue-50 rounded-full px-4 py-1.5 text-[11px] font-semibold text-blue-600 tracking-[0.15em] uppercase mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-blue-500 inline-block" />
            Pricing
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-slate-900 mb-4 leading-tight">
            Simple,{' '}
            <span className="gradient-text">Transparent</span>{' '}
            Pricing
          </h2>
          <p className="text-slate-500 max-w-lg mx-auto text-base leading-relaxed">
            Choose the plan that works for you. All plans include access to our platform, secure storage, and dedicated support.
          </p>

          {/* Toggle */}
          <div className="mt-8 flex justify-center">
            <div
              role="radiogroup"
              aria-label="Billing cycle"
              className="inline-flex items-center rounded-2xl border border-slate-200 bg-white p-1.5 shadow-lg shadow-slate-200/60"
            >
              <button
                role="radio"
                aria-checked={!annual}
                onClick={() => handleBillingChange(false)}
                className="relative px-5 py-2.5 text-sm font-semibold rounded-xl transition-colors duration-300"
              >
                {!annual && (
                  <motion.span
                    layoutId="billing-active-pill"
                    className="absolute inset-0 rounded-xl bg-slate-900"
                    transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                  />
                )}
                <span className={`relative z-10 ${!annual ? 'text-white' : 'text-slate-600'}`}>
                  Monthly
                </span>
              </button>

              <button
                role="radio"
                aria-checked={annual}
                onClick={() => handleBillingChange(true)}
                className="relative px-5 py-2.5 text-sm font-semibold rounded-xl transition-colors duration-300"
              >
                {annual && (
                  <motion.span
                    layoutId="billing-active-pill"
                    className="absolute inset-0 rounded-xl bg-blue-600"
                    transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                  />
                )}
                <span className={`relative z-10 inline-flex items-center gap-2 ${annual ? 'text-white' : 'text-slate-600'}`}>
                  Annual
                  <span className={`text-[10px] font-bold uppercase tracking-[0.08em] ${annual ? 'text-blue-100' : 'text-blue-600'}`}>
                    Save 20%
                  </span>
                </span>
              </button>
            </div>
          </div>
        </motion.div>

        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-4 sm:gap-6 items-stretch">
          {PLANS.map((plan, i) => {
            const price = annual ? plan.annualPrice : plan.monthlyPrice;
            const isFree = plan.monthlyPrice === 0;
            const savings = !isFree && annual
              ? ((plan.monthlyPrice - plan.annualPrice) * 12).toLocaleString('en-IN')
              : null;

            return (
              <motion.div
                key={plan.id}
                initial={{ opacity: 0, y: 36 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.1 + i * 0.13, duration: 0.5 }}
                whileHover={{ y: -5, transition: { duration: 0.22 } }}
                className={`relative bg-white flex flex-col rounded-2xl border overflow-hidden transition-shadow duration-300 ${
                  plan.popular
                    ? 'border-blue-200 shadow-2xl shadow-blue-100/70'
                    : 'border-slate-200 shadow-sm hover:shadow-lg hover:shadow-slate-200/60'
                }`}
              >
                {/* Blue top bar on popular card */}
                {plan.popular && (
                  <div className="h-1 w-full bg-gradient-to-r from-blue-600 to-blue-400" />
                )}

                {/* Popular badge */}
                {plan.popular && (
                  <div className="absolute top-4 right-4">
                    <span className="inline-flex items-center gap-1 bg-blue-600 text-white text-[10px] font-bold px-3 py-1 rounded-full tracking-wider shadow-md">
                      ★ POPULAR
                    </span>
                  </div>
                )}

                <div className="flex flex-col flex-1 p-8">

                  {/* Plan name */}
                  <p className={`text-[11px] font-extrabold tracking-[0.2em] mb-6 ${
                    plan.popular ? 'text-blue-600' : 'text-slate-700'
                  }`}>
                    {plan.name}
                  </p>

                  {/* Price */}
                  <div className="mb-1 min-h-[56px]">
                    <PriceDisplay
                      price={price}
                      isFree={isFree}
                      animKey={`${plan.id}-${animKey}`}
                      inView={inView}
                    />
                  </div>

                  {/* Billing note */}
                  <p className="text-xs font-medium text-blue-500 mt-2 mb-6 min-h-[18px]">
                    {savings ? `save ₹${savings} / year` : plan.billingNote}
                  </p>

                  {/* Divider */}
                  <div className={`h-px mb-6 ${plan.popular ? 'bg-blue-100' : 'bg-slate-100'}`} />

                  {/* Features */}
                  <ul className="space-y-4 flex-1 mb-8">
                    {plan.features.map((f, fi) => (
                      <motion.li
                        key={f}
                        initial={{ opacity: 0, x: -10 }}
                        animate={inView ? { opacity: 1, x: 0 } : {}}
                        transition={{ delay: 0.35 + i * 0.08 + fi * 0.045, duration: 0.3 }}
                        className="flex items-start gap-3"
                      >
                        <div className={`w-4 h-4 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 ${
                          plan.popular ? 'bg-blue-100' : 'bg-slate-100'
                        }`}>
                          <Check className={`w-2.5 h-2.5 ${plan.popular ? 'text-blue-600' : 'text-slate-600'}`} strokeWidth={3} />
                        </div>
                        <span className="text-sm text-slate-600 leading-snug">{f}</span>
                      </motion.li>
                    ))}
                  </ul>

                  {/* CTA */}
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.97 }}
                    className={`w-full h-12 text-sm font-semibold rounded-xl transition-all ${
                      plan.popular
                        ? 'bg-gradient-to-r from-blue-600 to-blue-500 text-white shadow-lg shadow-blue-200 hover:shadow-blue-300 hover:shadow-xl'
                        : 'bg-slate-900 text-white hover:bg-slate-700'
                    }`}
                  >
                    {plan.cta}
                  </motion.button>

                  {/* Tagline */}
                  <p className="text-[11.5px] text-blue-500 text-center mt-3 leading-snug">
                    {plan.tagline}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Footer */}
        <motion.p
          className="text-center text-xs text-slate-400 mt-12"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.7 }}
        >
          * All prices are in Indian Rupees (₹) and subject to applicable taxes.
        </motion.p>
      </div>
    </section>
  );
}
