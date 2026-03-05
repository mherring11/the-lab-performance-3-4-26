import React from 'react';
import { ClipboardCheck, Activity, FileText, TrendingUp } from 'lucide-react';

const steps = [
  {
    number: '01',
    icon: ClipboardCheck,
    title: 'Assess First',
    description: "No guessing. Coach Mike evaluates how your athlete moves, accelerates, and controls their body — then builds a plan around what they actually need."
  },
  {
    number: '02',
    icon: Activity,
    title: 'Fix Movement',
    description: 'Most kids run, jump, and change direction wrong. We correct the mechanics early — before bad habits become permanent and injuries become the story.'
  },
  {
    number: '03',
    icon: FileText,
    title: 'Build Real Strength',
    description: "Not random reps. Age-appropriate strength and explosive power that shows up on the field — in speed, in confidence, in how coaches see your athlete."
  },
  {
    number: '04',
    icon: TrendingUp,
    title: 'Track Progress',
    description: 'Athletes move through structured phases with real feedback and real coaching. Parents see the difference. Coaches notice within weeks.'
  }
];

export default function Process() {
  return (
    <section className="py-8 md:py-20 bg-gradient-to-b from-slate-50 to-white relative overflow-hidden">
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-20 w-96 h-96 bg-amber-400 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-blue-400 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-6 md:mb-12">
          <h2 className="text-xs md:text-sm font-bold text-amber-600 uppercase tracking-wider mb-2 md:mb-4">
            The Process
          </h2>
          <h3 className="text-2xl md:text-5xl font-black text-slate-900 mb-2 md:mb-4">
            The Lab Athlete Development System
          </h3>
          <p className="text-sm md:text-lg text-slate-600 max-w-2xl mx-auto">
            Every athlete goes through the same proven process. No shortcuts, no templates — just a system that works.
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-8">
          {steps.map((step, idx) => {
            const Icon = step.icon;
            return (
              <div key={idx} className="relative group">
                {/* Connecting Line (desktop) */}
                {idx < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-24 left-[calc(50%+2rem)] w-full h-0.5 bg-gradient-to-r from-amber-400 to-transparent" />
                )}

                <div className="relative bg-white rounded-2xl p-4 md:p-8 shadow-lg hover:shadow-2xl transition-all border border-slate-100 h-full">
                  <div className="absolute -top-3 md:-top-6 left-4 md:left-8 bg-gradient-to-br from-amber-400 to-yellow-500 w-8 h-8 md:w-12 md:h-12 rounded-xl flex items-center justify-center font-black text-white shadow-lg text-xs md:text-base">
                    {step.number}
                  </div>

                  <div className="mt-4 md:mt-6 mb-3 md:mb-6">
                    <div className="w-10 h-10 md:w-16 md:h-16 bg-amber-100 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                      <Icon className="w-5 h-5 md:w-8 md:h-8 text-amber-600" />
                    </div>
                  </div>

                  <h4 className="text-sm md:text-xl font-bold text-slate-900 mb-2 md:mb-3">{step.title}</h4>
                  <p className="text-xs md:text-base text-slate-600 leading-relaxed">{step.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}