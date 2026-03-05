import React from 'react';
import { Button } from '@/components/ui/button';
import { ChevronRight, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';

export default function Hero() {
  return (
    <>
      <section className="relative min-h-[70vh] md:min-h-[90vh] flex items-center justify-center overflow-hidden bg-gradient-to-br from-slate-950 via-slate-900 to-slate-800">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          {/* Mobile overlay — slightly darker for readability */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/75 z-10 md:hidden" />
          {/* Desktop overlay */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/70 z-10 hidden md:block" />
          <img
            src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/69234111cd92a5db1dcb3e37/33e86f828_bootcamp-cones.jpg"
            alt="Bootcamp training"
            className="w-full h-full object-cover opacity-50"
            style={{ objectPosition: 'var(--hero-img-pos, center center)' }}
          />
          {/* Mobile image position override */}
          <style>{`
            @media (max-width: 767px) {
              img[alt="Bootcamp training"] { object-position: 50% 15% !important; }
            }
          `}</style>
        </div>

        {/* Content */}
        <div className="relative z-20 max-w-7xl mx-auto px-6 lg:px-8 py-8 md:py-20 text-center">

          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-amber-400/20 border border-amber-400/40 rounded-full px-5 py-2 mb-8">
            <Zap className="w-4 h-4 text-amber-400" />
            {/* Desktop: one line */}
            <span className="text-amber-400 font-bold text-sm uppercase tracking-widest hidden md:inline">
              Built in The Lab. Validated by Effort.
            </span>
            {/* Mobile: two lines so VALIDATED is on its own line */}
            <span className="text-amber-400 font-bold text-sm uppercase tracking-widest md:hidden text-center leading-snug">
              Built in The Lab.<br />Validated by Effort.
            </span>
          </div>

          {/* Headline */}
          <h1 className="text-3xl md:text-6xl lg:text-7xl font-black text-white mb-4 md:mb-6 leading-tight">
            Youth Performance Training{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-orange-500">
              That Builds Better Athletes
            </span>
          </h1>

          {/* MOBILE: age qualifier only */}
          <div className="block md:hidden mb-8">
            <p className="text-base text-white/90 font-medium">Ages 7–16 Youth Athletes</p>
          </div>

          {/* DESKTOP: full qualification line */}
          <p className="hidden md:block text-base text-amber-200/80 font-semibold tracking-wide mb-12">
            Ages 7–16 • Speed • Strength • Confidence • Injury Prevention
          </p>

          {/* CTA */}
          <div className="flex justify-center">
            <Link to={createPageUrl('Contact')} className="w-full md:w-auto">
              <Button size="lg" className="w-full md:w-auto bg-amber-400 hover:bg-amber-500 text-slate-900 font-bold px-6 py-4 md:px-10 md:py-7 rounded-xl shadow-2xl shadow-amber-400/20 transition-all hover:scale-105 hover:shadow-amber-400/40 text-base md:text-lg">
                Book Athlete Evaluation
                <ChevronRight className="ml-2 w-4 h-4 md:w-5 md:h-5" />
              </Button>
            </Link>
          </div>

          {/* DESKTOP: trust signal at bottom of hero */}
          <p className="hidden md:block text-base text-slate-400 mt-8">
            Trusted by San Antonio athletes &amp; families
          </p>
        </div>
      </section>
      <div className="block md:hidden bg-slate-900 text-center py-3 px-6">
        <p className="text-slate-400 text-sm">Trusted by San Antonio families</p>
      </div>
    </>
  );
}