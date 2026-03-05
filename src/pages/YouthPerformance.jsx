import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { Button } from '@/components/ui/button';
import { ArrowRight, Zap, Shield, Trophy, ChevronDown } from 'lucide-react';

const phases = [
  {
    age: '7–9',
    label: 'Foundation',
    color: 'from-blue-500 to-blue-700',
    accent: 'blue',
    tagline: 'Learn to Move Right',
    body: "This is where it all begins. At The Lab, we wire in the correct sprint mechanics, footwork, and body control during the years the nervous system is most receptive. Most programs skip this. We don't.",
    wins: [
      'Proper sprint mechanics & acceleration',
      'Footwork, agility & change-of-direction',
      'Coordination drills built for young athletes',
      'Confidence through early wins'
    ],
    cost: 'Skip this stage and bad habits get locked in permanently.',
    image: 'https://images.unsplash.com/photo-1598136490929-292a0a7890c2?w=800&q=80'
  },
  {
    age: '9–12',
    label: 'Development',
    color: 'from-amber-500 to-orange-600',
    accent: 'amber',
    tagline: 'Build the Athlete',
    body: "This is the golden window — the years where effort translates fastest into results. We introduce real strength, explosive power, and advanced speed work. Athletes who train right during this phase separate themselves permanently.",
    wins: [
      'Explosive fast-twitch power development',
      'Foundational strength movements',
      'Advanced speed & agility progressions',
      'Competitive drive built into every session'
    ],
    cost: 'Miss this window and the gap between your athlete and their peers becomes nearly impossible to close.',
    image: 'https://images.unsplash.com/photo-1547347298-4074fc3086f0?w=800&q=80'
  },
  {
    age: '12–16',
    label: 'Advancement',
    color: 'from-emerald-500 to-teal-700',
    accent: 'emerald',
    tagline: 'Compete at the Top',
    body: "High school is right around the corner. Coaches are watching. This is when everything built in earlier phases gets turned into a competitive edge — real power, real speed, real presence. This is how you earn playing time.",
    wins: [
      'Loaded strength training for real power',
      'Plyometrics & reactive speed work',
      'Sport-specific movement patterns',
      'Mental toughness & competitive preparation'
    ],
    cost: 'Athletes who trained properly in earlier phases will simply outcompete those who didn\'t.',
    image: 'https://images.unsplash.com/photo-1574680096145-d05b474e2155?w=800&q=80'
  }
];

const faqs = [
  {
    q: 'My kid plays travel ball already. Do they need this?',
    a: "Yes — and this is actually where the biggest breakthroughs happen. Travel ball sharpens sport skills. The Lab builds the athleticism underneath. Most athletes immediately become more effective in games within weeks of starting."
  },
  {
    q: "What if they've never trained before?",
    a: "That's often the best starting point. We assess every athlete before anything else — no assumptions, no templates. We build from exactly where they are."
  },
  {
    q: 'How fast will we see results?',
    a: "Most parents and coaches notice a visible difference within 4–6 weeks. Speed, footwork, and confidence tend to be the first things that show up on the field."
  },
  {
    q: "What's the first session like?",
    a: "Free, no pressure, and focused entirely on your athlete. Coach Mike will assess their movement, hear about their goals, and lay out an honest plan. You'll leave with clarity."
  }
];

export default function YouthPerformance() {
  const [activePhase, setActivePhase] = useState(0);
  const [openFaq, setOpenFaq] = useState(null);

  return (
    <div className="bg-slate-950 text-white overflow-x-hidden">

      {/* ── HERO ── */}
      <section className="relative min-h-screen flex flex-col justify-center items-center text-center px-6 overflow-hidden">
        {/* Background image with overlay */}
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=1600&q=80"
            alt="Youth athlete training"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-slate-950/80 via-slate-950/70 to-slate-950" />
        </div>

        <div className="relative z-10 max-w-5xl mx-auto">
          <div className="inline-flex items-center gap-2 bg-amber-400/20 border border-amber-400/40 rounded-full px-5 py-2 mb-8">
            <Zap className="w-4 h-4 text-amber-400" />
            <span className="text-amber-400 font-bold text-sm uppercase tracking-widest">Youth Performance · The Lab · San Antonio</span>
          </div>

          <h1 className="text-5xl md:text-8xl font-black leading-none mb-6 tracking-tight">
            STOP LEAVING<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-orange-500">
              YOUR ATHLETE'S
            </span><br />
            POTENTIAL ON<br />
            THE BENCH.
          </h1>

          <p className="text-xl md:text-2xl text-slate-300 max-w-2xl mx-auto mb-10 leading-relaxed">
            Coach Mike Herring develops athletes ages 7–16 the right way — with stage-specific training that actually translates to game day.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to={createPageUrl('Contact')}>
              <Button className="bg-amber-400 hover:bg-amber-500 text-slate-900 font-black text-lg px-10 py-7 rounded-2xl group">
                Claim Free Session
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
          </div>
          <p className="text-slate-500 text-sm mt-4">No commitment · Ages 7–16 · San Antonio, TX</p>
        </div>

        {/* Scroll hint */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <ChevronDown className="w-6 h-6 text-slate-500" />
        </div>
      </section>

      {/* ── THE TRUTH SECTION ── */}
      <section className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <p className="text-amber-400 font-bold uppercase tracking-widest text-sm mb-4">The hard truth</p>
              <h2 className="text-4xl md:text-5xl font-black mb-8 leading-tight">
                Hard work alone<br />
                <span className="text-slate-500 line-through decoration-red-500">is enough.</span>
                <br />
                <span className="text-amber-400">is not enough.</span>
              </h2>
              <div className="space-y-5 text-lg text-slate-300 leading-relaxed">
                <p>I see it every week in San Antonio. A hardworking kid — motivated, coachable, showing up every day — who just can't seem to break through. Same speed. Same hesitation. Same bench time.</p>
                <p>The problem isn't their effort. It's that they're following a program that wasn't built for where their body actually is right now.</p>
                <p className="text-white font-bold text-xl border-l-4 border-amber-400 pl-4">
                  Generic programs produce generic athletes. The Lab doesn't do generic.
                </p>
                <p>Between ages 7 and 16, your athlete's body has a narrow window to build the speed, power, and coordination that defines what kind of athlete they become. Train it right and the ceiling rises. Miss it and the ceiling gets set — permanently.</p>
              </div>
            </div>
            <div className="relative">
              <div className="rounded-3xl overflow-hidden">
                <img
                  src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/69234111cd92a5db1dcb3e37/1fcaffdc0_IMG_6997HEIC.jpg"
                  alt="Coach Mike with youth athletes"
                  className="w-full h-[500px] object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 bg-amber-400 rounded-2xl p-6 shadow-2xl">
                <p className="text-slate-900 font-black text-3xl">7–16</p>
                <p className="text-slate-900 font-bold text-sm">The development window.<br />It closes. Don't miss it.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── PHASE SELECTOR ── */}
      <section className="py-24 px-6 bg-slate-900">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-amber-400 font-bold uppercase tracking-widest text-sm mb-4">The Lab Method</p>
            <h2 className="text-4xl md:text-5xl font-black mb-4">Every age. A different plan.</h2>
            <p className="text-slate-400 text-lg max-w-xl mx-auto">Select your athlete's age range to see exactly how Coach Mike trains them — and why it matters.</p>
          </div>

          {/* Phase tabs */}
          <div className="flex flex-col sm:flex-row gap-3 mb-12 justify-center">
            {phases.map((p, i) => (
              <button
                key={i}
                onClick={() => setActivePhase(i)}
                className={`flex-1 max-w-xs px-6 py-5 rounded-2xl font-black text-lg transition-all duration-300 border-2 ${
                  activePhase === i
                    ? 'bg-amber-400 text-slate-900 border-amber-400 scale-105'
                    : 'bg-slate-800 text-slate-300 border-slate-700 hover:border-amber-400/50'
                }`}
              >
                <div className="text-2xl mb-1">Ages {p.age}</div>
                <div className="text-sm font-bold opacity-75">{p.label}</div>
              </button>
            ))}
          </div>

          {/* Phase content */}
          <div className="grid lg:grid-cols-2 gap-10 items-stretch">
            <div className="bg-slate-800 rounded-3xl overflow-hidden">
              <img
                src={phases[activePhase].image}
                alt={phases[activePhase].label}
                className="w-full h-64 object-cover"
              />
              <div className="p-8">
                <div className={`inline-block bg-gradient-to-r ${phases[activePhase].color} text-white font-black px-4 py-1 rounded-lg text-sm mb-4`}>
                  Ages {phases[activePhase].age} · {phases[activePhase].label}
                </div>
                <h3 className="text-3xl font-black mb-4">{phases[activePhase].tagline}</h3>
                <p className="text-slate-300 text-lg leading-relaxed">{phases[activePhase].body}</p>
              </div>
            </div>

            <div className="flex flex-col gap-6">
              <div className="bg-slate-800 rounded-3xl p-8 flex-1">
                <p className="text-white font-black text-lg mb-5 flex items-center gap-2">
                  <Trophy className="w-5 h-5 text-amber-400" />
                  What we build at The Lab:
                </p>
                <ul className="space-y-3">
                  {phases[activePhase].wins.map((w, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <div className="w-2 h-2 rounded-full bg-amber-400 mt-2.5 flex-shrink-0" />
                      <span className="text-slate-200">{w}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="bg-red-950/40 border border-red-900/50 rounded-3xl p-8">
                <p className="text-red-400 font-black text-lg mb-3 flex items-center gap-2">
                  <Shield className="w-5 h-5" />
                  The cost of skipping this:
                </p>
                <p className="text-slate-300">{phases[activePhase].cost}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA BANNER ── */}
      <section className="relative py-24 px-6 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-amber-500 to-orange-500" />
        <div className="absolute inset-0 opacity-10"
          style={{ backgroundImage: 'repeating-linear-gradient(45deg, #000 0, #000 1px, transparent 0, transparent 50%)', backgroundSize: '20px 20px' }} />
        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-6xl font-black text-slate-900 mb-6 leading-tight">
            See the difference<br />in 6 weeks or less.
          </h2>
          <p className="text-slate-800 text-xl mb-10 font-medium max-w-xl mx-auto">
            Start with a free session. Coach Mike will assess your athlete, build a real plan, and show you exactly what's possible.
          </p>
          <Link to={createPageUrl('Contact')}>
            <Button className="bg-slate-900 hover:bg-slate-800 text-white font-black text-xl px-12 py-8 rounded-2xl">
              Book the Free Session →
            </Button>
          </Link>
        </div>
      </section>

      {/* ── WHAT MAKES THE LAB DIFFERENT ── */}
      <section className="py-24 px-6 bg-slate-900">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-black mb-4">Why San Antonio families<br />choose The Lab</h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { number: '01', title: 'Coach Mike is hands-on. Always.', body: "No interns, no delegation. Your athlete gets real eyes on them every session — real feedback, real corrections, real coaching." },
              { number: '02', title: 'Built around your athlete.', body: "No templates pulled off the internet. Every plan is built from Coach Mike's assessment of where your athlete is and where they need to go." },
              { number: '03', title: 'Athleticism — not just fitness.', body: "Speed, explosiveness, footwork, coordination, confidence. The full picture. Everything transfers directly to game performance." },
              { number: '04', title: 'Results that show up on game day.', body: "Every drill, every rep is designed with a purpose. Coaches and parents consistently notice visible changes within weeks." }
            ].map((item, i) => (
              <div key={i} className="bg-slate-800 rounded-3xl p-8 border border-slate-700 hover:border-amber-400/50 transition-colors">
                <div className="text-5xl font-black text-amber-400/20 mb-4">{item.number}</div>
                <h3 className="text-xl font-black text-white mb-3">{item.title}</h3>
                <p className="text-slate-400 leading-relaxed">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section className="py-24 px-6 bg-slate-950">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-amber-400 font-bold uppercase tracking-widest text-sm mb-4">Real results</p>
            <h2 className="text-4xl md:text-5xl font-black">San Antonio families.<br />Real transformations.</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                quote: "We tried two other programs before The Lab. Night and day. My son's footwork and first-step quickness completely changed. He went from JV to starting varsity.",
                name: "David L.",
                detail: "Dad of a 14-year-old football player",
                emoji: "🏈"
              },
              {
                quote: "My daughter was losing her love for the sport. A few months with Coach Mike and she's one of the fastest on her team. Her confidence is completely different now.",
                name: "Angela M.",
                detail: "Mom of an 11-year-old basketball player",
                emoji: "🏀"
              },
              {
                quote: "Coach Mike actually knows my son — his goals, his struggles, what he needs. That personal attention is rare. The results are real and we keep coming back.",
                name: "Tony R.",
                detail: "Dad of a 9-year-old multi-sport athlete",
                emoji: "⚡"
              }
            ].map((t, i) => (
              <div key={i} className="bg-slate-900 rounded-3xl p-8 border border-slate-800 flex flex-col">
                <div className="text-4xl mb-6">{t.emoji}</div>
                <div className="flex mb-4">
                  {[...Array(5)].map((_, si) => (
                    <span key={si} className="text-amber-400 text-lg">★</span>
                  ))}
                </div>
                <p className="text-slate-200 text-lg leading-relaxed italic flex-1 mb-6">"{t.quote}"</p>
                <div>
                  <p className="font-black text-white">{t.name}</p>
                  <p className="text-slate-500 text-sm">{t.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section className="py-24 px-6 bg-slate-900">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-black">Got questions?</h2>
            <p className="text-slate-400 mt-3 text-lg">Here's what parents ask most often.</p>
          </div>
          <div className="space-y-3">
            {faqs.map((faq, i) => (
              <div key={i} className="bg-slate-800 rounded-2xl overflow-hidden border border-slate-700">
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full flex items-center justify-between gap-4 p-6 text-left"
                >
                  <span className="font-black text-lg text-white">{faq.q}</span>
                  <ChevronDown className={`w-5 h-5 text-amber-400 flex-shrink-0 transition-transform ${openFaq === i ? 'rotate-180' : ''}`} />
                </button>
                {openFaq === i && (
                  <div className="px-6 pb-6">
                    <p className="text-slate-300 leading-relaxed">{faq.a}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FINAL CTA ── */}
      <section className="relative py-32 px-6 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=1600&q=80"
            alt="Training background"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-slate-950/85" />
        </div>
        <div className="relative z-10 max-w-3xl mx-auto text-center">
          <h2 className="text-5xl md:text-7xl font-black mb-6 leading-none">
            Your athlete<br />
            <span className="text-amber-400">is ready.</span>
          </h2>
          <p className="text-slate-300 text-xl mb-10 leading-relaxed">
            The first session is free. No pressure, no commitment. Just Coach Mike, your athlete, and an honest look at what they're capable of. Come find out why San Antonio families keep choosing The Lab.
          </p>
          <Link to={createPageUrl('Contact')}>
            <Button className="bg-amber-400 hover:bg-amber-500 text-slate-900 font-black text-2xl px-14 py-9 rounded-2xl group">
              Start Free — No Commitment
              <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
            </Button>
          </Link>
          <p className="text-slate-500 text-sm mt-6">San Antonio, TX · Ages 7–16 · Spots are limited</p>
        </div>
      </section>

    </div>
  );
}