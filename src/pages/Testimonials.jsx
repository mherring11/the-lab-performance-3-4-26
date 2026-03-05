import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import { Star } from 'lucide-react';
import ContactCTA from '../components/shared/ContactCTA';

export default function Testimonials() {
  const { data: testimonials = [], isLoading } = useQuery({
    queryKey: ['testimonials-all'],
    queryFn: () => base44.entities.Testimonial.filter({ approved: true }),
    initialData: []
  });

  const { data: results = [] } = useQuery({
    queryKey: ['results-all'],
    queryFn: () => base44.entities.Result.filter({ approved: true }),
    initialData: []
  });

  return (
    <div>
      {/* Hero */}
      <section className="bg-gradient-to-br from-slate-950 via-slate-900 to-slate-800 py-24">
        <div className="max-w-5xl mx-auto px-6 lg:px-8 text-center">
          <p className="text-amber-400 font-bold uppercase tracking-widest text-sm mb-4">What Parents Are Saying</p>
          <h1 className="text-5xl md:text-6xl font-black text-white mb-6">
            Real Athletes. Real Growth.
          </h1>
          <p className="text-xl text-slate-300 max-w-3xl mx-auto">
            These are the families who trusted The Lab with their athlete's development — and watched them become faster, stronger, and more confident.
          </p>
        </div>
      </section>

      {/* Testimonials — horizontal scroll on mobile, grid on desktop */}
      <section className="py-16 bg-gradient-to-b from-white to-slate-50">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-black text-slate-900 mb-8 md:mb-12 text-center">Parent & Athlete Reviews</h2>

          {isLoading ? (
            <div className="text-center text-slate-600">Loading testimonials...</div>
          ) : testimonials.length === 0 ? (
            <div className="text-center text-slate-600">No testimonials available yet.</div>
          ) : (
            <>
              {/* Mobile: horizontal scroll */}
              <div className="md:hidden flex gap-4 overflow-x-auto pb-4 snap-x snap-mandatory -mx-6 px-6" style={{ scrollbarWidth: 'none' }}>
                {testimonials.map((testimonial) => (
                  <div
                    key={testimonial.id}
                    className="bg-white rounded-2xl p-6 shadow-lg border border-slate-100 flex-shrink-0 w-[85vw] snap-start flex flex-col"
                  >
                    <div className="flex mb-3">
                      {Array.from({ length: testimonial.rating || 5 }).map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                      ))}
                    </div>
                    <blockquote className="text-slate-700 leading-relaxed mb-4 text-sm flex-1">
                      "{testimonial.quote}"
                    </blockquote>
                    <div className="flex items-center gap-3 mt-auto">
                      {testimonial.client_photo_url ? (
                        <img src={testimonial.client_photo_url} alt={testimonial.client_name} className="w-10 h-10 rounded-full object-cover border-2 border-amber-400" />
                      ) : (
                        <div className="w-10 h-10 rounded-full bg-amber-400 flex items-center justify-center text-slate-900 font-black text-lg flex-shrink-0">
                          {testimonial.client_name[0]}
                        </div>
                      )}
                      <div>
                        <div className="font-bold text-slate-900 text-sm">{testimonial.client_name}</div>
                        {testimonial.program_type && (
                          <div className="text-xs text-slate-500 capitalize">{testimonial.program_type.replace(/_/g, ' ')}</div>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Desktop: grid */}
              <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {testimonials.map((testimonial) => (
                  <div
                    key={testimonial.id}
                    className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all border border-slate-100 flex flex-col"
                  >
                    <div className="flex items-center gap-4 mb-6">
                      {testimonial.client_photo_url ? (
                        <img src={testimonial.client_photo_url} alt={testimonial.client_name} className="w-16 h-16 rounded-full object-cover border-4 border-amber-400" />
                      ) : (
                        <div className="w-16 h-16 rounded-full bg-amber-400 flex items-center justify-center text-slate-900 font-black text-2xl">
                          {testimonial.client_name[0]}
                        </div>
                      )}
                      <div>
                        <div className="font-bold text-slate-900">{testimonial.client_name}</div>
                        {testimonial.program_type && (
                          <div className="text-sm text-slate-600 capitalize">{testimonial.program_type.replace(/_/g, ' ')}</div>
                        )}
                      </div>
                    </div>
                    <div className="flex mb-4">
                      {Array.from({ length: testimonial.rating || 5 }).map((_, i) => (
                        <Star key={i} className="w-5 h-5 fill-amber-400 text-amber-400" />
                      ))}
                    </div>
                    <blockquote className="text-slate-700 leading-relaxed mb-4 flex-1">
                      "{testimonial.quote}"
                    </blockquote>
                    {testimonial.result_category && (
                      <div className="inline-block bg-amber-100 text-amber-900 px-3 py-1 rounded-full text-xs font-bold capitalize">
                        {testimonial.result_category.replace(/_/g, ' ')}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      </section>

      <ContactCTA />
    </div>
  );
}