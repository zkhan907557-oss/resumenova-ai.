'use client';

import Link from 'next/link';
import { Zap, Github, Twitter, Linkedin, Mail, Heart } from 'lucide-react';

export default function Footer() {
  const links = {
    Product: [
      { label: 'Resume Builder', href: '/builder' },
      { label: 'Templates', href: '/templates' },
      { label: 'ATS Checker', href: '/ats-checker' },
      { label: 'Pricing', href: '/pricing' },
      { label: 'Dashboard', href: '/dashboard' },
    ],
    Resources: [
      { label: 'Resume Guide', href: '#' },
      { label: 'Cover Letter Tips', href: '#' },
      { label: 'Career Blog', href: '#' },
      { label: 'Interview Prep', href: '#' },
      { label: 'ATS Guide', href: '#' },
    ],
    Company: [
      { label: 'About', href: '#' },
      { label: 'Careers', href: '#' },
      { label: 'Contact', href: '#' },
      { label: 'Privacy', href: '#' },
      { label: 'Terms', href: '#' },
    ],
  };

  return (
    <footer className="relative border-t border-white/[0.04]">
      <div className="absolute inset-0 mesh-bg opacity-30" />
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-2.5 mb-4">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-lg shadow-indigo-500/30">
                <Zap className="w-5 h-5 text-white" />
              </div>
              <div>
                <span className="text-lg font-bold">
                  <span className="text-white">ResumeNova</span>{' '}
                  <span className="gradient-text">AI</span>
                </span>
              </div>
            </Link>
            <p className="text-sm text-slate-500 max-w-xs mb-6 leading-relaxed">
              The world&apos;s most powerful AI resume builder. Create premium, ATS-optimized resumes that land interviews.
            </p>
            <div className="flex gap-3">
              {[Github, Twitter, Linkedin, Mail].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-9 h-9 rounded-lg glass-light flex items-center justify-center text-slate-500 hover:text-white hover:bg-white/[0.08] transition-all duration-300"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(links).map(([category, items]) => (
            <div key={category}>
              <h4 className="text-sm font-semibold text-white mb-4">{category}</h4>
              <ul className="space-y-2.5">
                {items.map((item) => (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      className="text-sm text-slate-500 hover:text-slate-300 transition-colors duration-200"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom */}
        <div className="mt-12 pt-8 border-t border-white/[0.04] flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-sm text-slate-600">
            © {new Date().getFullYear()} ResumeNova AI. All rights reserved.
          </p>
          <p className="text-sm text-slate-600 flex items-center gap-1">
            Made with <Heart className="w-3.5 h-3.5 text-red-500 fill-red-500" /> by ResumeNova
          </p>
        </div>
      </div>
    </footer>
  );
}
