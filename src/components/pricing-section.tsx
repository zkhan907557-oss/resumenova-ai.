'use client';

import { useRef } from 'react';
import Link from 'next/link';
import { motion, useInView } from 'framer-motion';
import { Check, Sparkles, Star } from 'lucide-react';

const PLANS = [
  {
    name: 'Free',
    price: '$0',
    period: 'forever',
    description: 'Perfect for getting started',
    features: [
      '3 Resume Templates',
      'Basic AI Suggestions',
      'PDF Export',
      '1 Active Resume',
      'Basic ATS Check',
    ],
    cta: 'Get Started',
    href: '/builder',
    popular: false,
    gradient: 'from-slate-600 to-slate-700',
  },
  {
    name: 'Professional',
    price: '$12',
    period: '/month',
    description: 'Best for job seekers',
    features: [
      'All 30+ Templates',
      'Advanced AI Writer (GPT-4)',
      'PDF, DOCX, PNG Export',
      'Unlimited Resumes',
      'Full ATS Optimization',
      'AI Cover Letters',
      'Resume Analytics',
      'Priority Support',
    ],
    cta: 'Start Pro Trial',
    href: '/builder',
    popular: true,
    gradient: 'from-indigo-500 to-purple-600',
  },
  {
    name: 'Enterprise',
    price: '$49',
    period: '/month',
    description: 'For teams & recruiters',
    features: [
      'Everything in Pro',
      'Recruiter Dashboard',
      'Candidate Ranking',
      'Team Collaboration',
      'Custom Branding',
      'API Access',
      'Bulk Export',
      'Dedicated Support',
    ],
    cta: 'Contact Sales',
    href: '/builder',
    popular: false,
    gradient: 'from-amber-500 to-orange-600',
  },
];

export default function PricingSection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="pricing" className="relative py-32 overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute w-[600px] h-[600px] rounded-full blur-[150px] opacity-10 bg-indigo-600 left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2" />
      </div>

      <div ref={ref} className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card text-sm mb-6"
          >
            <Star className="w-4 h-4 text-amber-400" />
            <span className="text-slate-300">Simple Pricing</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-4xl lg:text-5xl font-bold font-display mb-6"
          >
            <span className="text-white">Choose Your</span>{' '}
            <span className="gradient-text">Perfect Plan</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2 }}
            className="text-lg text-slate-400"
          >
            Start free and upgrade as you grow. Cancel anytime.
          </motion.p>
        </div>

        {/* Plans */}
        <div className="grid md:grid-cols-3 gap-6 lg:gap-8 max-w-5xl mx-auto">
          {PLANS.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.1 * i + 0.3, duration: 0.6 }}
              className={`relative group ${plan.popular ? 'md:-mt-4 md:mb-[-16px]' : ''}`}
            >
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-gradient-to-r from-indigo-500 to-purple-600 text-xs font-semibold text-white shadow-lg shadow-indigo-500/30 z-10">
                  Most Popular
                </div>
              )}

              <div
                className={`relative h-full rounded-2xl p-[1px] ${
                  plan.popular
                    ? 'bg-gradient-to-b from-indigo-500/50 via-purple-500/20 to-transparent'
                    : 'bg-white/[0.06]'
                }`}
              >
                <div className={`h-full rounded-2xl p-6 lg:p-8 ${
                  plan.popular ? 'bg-[#020617]/90' : 'bg-[#020617]/60'
                } backdrop-blur-xl`}>
                  {/* Plan header */}
                  <div className="mb-6">
                    <h3 className="text-xl font-semibold text-white mb-1">{plan.name}</h3>
                    <p className="text-sm text-slate-500">{plan.description}</p>
                  </div>

                  {/* Price */}
                  <div className="flex items-baseline gap-1 mb-8">
                    <span className="text-4xl lg:text-5xl font-bold text-white">{plan.price}</span>
                    <span className="text-slate-500">{plan.period}</span>
                  </div>

                  {/* Features */}
                  <ul className="space-y-3 mb-8">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-3">
                        <Check className="w-4 h-4 text-emerald-400 mt-0.5 flex-shrink-0" />
                        <span className="text-sm text-slate-300">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  {/* CTA */}
                  <Link
                    href={plan.href}
                    className={`block w-full text-center py-3 rounded-xl font-semibold text-sm transition-all duration-300 ${
                      plan.popular
                        ? 'btn-premium'
                        : 'btn-outline-premium'
                    }`}
                  >
                    {plan.cta}
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
