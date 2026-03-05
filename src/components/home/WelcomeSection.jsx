import React, { useState } from 'react';
import { Trophy, Shield, ChevronDown, ChevronUp } from 'lucide-react';

const phases = [
  {
    age: '7–9',
    label: 'Movement Foundation',
    tagline: 'Learn to Move Right',
    body: "This is where it all begins. At The Lab, we wire in the correct sprint mechanics, footwork, and body control during the years the nervous system is most receptive. Most programs skip this. We don't.",
    wins: [
      'Proper sprint mechanics & acceleration',
      'Footwork, agility & change-of-direction',
      'Coordination drills built for young athletes',
      'Confidence through early wins'
    ],
    cost: 'Skip this stage and bad habits get locked in permanently.',
    image: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/69234111cd92a5db1dcb3e37/88516eeff_image.png'
  },
  {
    age: '9–12',
    label: 'Athletic Development',
    tagline: 'Build the Athlete',
    body: "This is the golden window — the years where effort translates fastest into results. We introduce real strength, explosive power, and advanced speed work. Athletes who train right during this phase separate themselves permanently.",
    wins: [
      'Explosive fast-twitch power development',
      'Foundational strength movements',
      'Advanced speed & agility progressions',
      'Competitive drive built into every session'
    ],
    cost: 'Miss this window and the gap between your athlete and their peers becomes nearly impossible to close.',
    image: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/69234111cd92a5db1dcb3e37/82c84cea9_image.png'
  },
  {
    age: '12–16',
    label: 'Performance Phase',
    tagline: 'Compete at the Top',
    body: "High school is right around the corner. Coaches are watching. This is when everything built in earlier phases gets turned into a competitive edge — real power, real speed, real presence. This is how you earn playing time.",
    wins: [
      'Loaded strength training for real power',
      'Plyometrics & reactive speed work',
      'Sport-specific movement patterns',
      'Mental toughness & competitive preparation'
    ],
    cost: "Athletes who trained properly in earlier phases will simply outcompete those who didn't.",
    image: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/69234111cd92a5db1dcb3e37/fe393a6cc_image.png'
  }
];

export default function WelcomeSection() {
  const [activePhase, setActivePhase] = useState(0);

  return (
    <>
      {/* ── THE HARD TRUTH SECTION ── */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <p className="text-amber-600 font-bold uppercase tracking-widest text-sm mb-4">The hard truth</p>
              <h2 className="text-4xl md:text-5xl font-black mb-8 leading-tight text-slate-900">
                Hard work alone<br />
                <span className="text-slate-400 line-through decoration-red-500">is enough.</span>
                <br />
                <span className="text-amber-500">is not enough.</span>
              </h2>
              <div className="space-y-5 text-lg text-slate-600 leading-relaxed">
                <p>I see it every week in San Antonio.</p>
                <div className="space-y-2 leading-relaxed">
                  <p>Hardworking kids still plateau.</p>
                  <p>Same speed as last year.</p>
                  <p>Still getting beat to the ball.</p>
                  <p>Still watching from the bench.</p>
                </div>
                <div className="pt-2" />
                <p>The problem isn't their effort. It's that they're following a program that wasn't built for where their body actually is right now.</p>
                <p className="text-slate-900 font-bold text-xl border-l-4 border-amber-400 pl-4">
                  Generic programs produce generic athletes. We don't.
                </p>
                <p>Between ages 7 and 16, your athlete's body has a narrow window to build the speed, power, and coordination that defines what kind of athlete they become. Train it right and the ceiling rises. Miss it and the ceiling gets set — permanently.</p>
              </div>
            </div>
            <div className="relative">
              <div className="rounded-3xl overflow-hidden shadow-2xl">
                <img
                  src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/69234111cd92a5db1dcb3e37/1fcaffdc0_IMG_6997HEIC.jpg"
                  alt="Coach Mike with youth athletes"
                  className="w-full h-[440px] md:h-[480px] object-cover object-top"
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

      {/* ── PHASE SELECTOR SECTION ── */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-6xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-14">
            <p className="text-amber-600 font-bold uppercase tracking-widest text-sm mb-4">The Lab Method</p>
            <h2 className="text-4xl md:text-5xl font-black mb-4 text-slate-900">Every age. A different plan.</h2>
            <p className="text-slate-500 text-lg max-w-xl mx-auto">Select your athlete's age range to see exactly how Coach Mike trains them — and why it matters.</p>
            <p className="text-slate-400 text-sm mt-2 italic">Based on long-term athletic development principles.</p>
          </div>

          {/* Phase tabs */}
          <div className="flex flex-col sm:flex-row gap-3 mb-10 justify-center items-center">
            {phases.map((p, i) => (
              <button
                key={i}
                onClick={() => setActivePhase(i)}
                className={`w-full sm:flex-1 sm:max-w-xs px-6 py-5 rounded-2xl font-black text-lg transition-all duration-300 border-2 ${
                  activePhase === i
                    ? 'bg-amber-400 text-slate-900 border-amber-400 scale-105 shadow-lg'
                    : 'bg-white text-slate-700 border-slate-200 hover:border-amber-400/60 shadow-sm'
                }`}
              >
                <div className="text-2xl mb-1">Ages {p.age}</div>
                <div className="text-sm font-bold opacity-75">{p.label}</div>
              </button>
            ))}
          </div>

          {/* Phase content */}
          <div className="grid lg:grid-cols-2 gap-8 items-stretch">
            <div className="bg-white rounded-3xl overflow-hidden shadow-lg border border-slate-200">
              <img
                src={phases[activePhase].image}
                alt={phases[activePhase].label}
                className="w-full h-56 object-cover"
              />
              <div className="p-8">
                <div className="inline-block bg-amber-400 text-slate-900 font-black px-4 py-1 rounded-lg text-sm mb-4">
                  Ages {phases[activePhase].age} · {phases[activePhase].label}
                </div>
                <h3 className="text-3xl font-black mb-4 text-slate-900">{phases[activePhase].tagline}</h3>
                <p className="text-slate-600 text-lg leading-relaxed">{phases[activePhase].body}</p>
              </div>
            </div>

            <div className="flex flex-col gap-5">
              <div className="bg-white rounded-3xl p-8 flex-1 shadow-lg border border-slate-200">
                <p className="text-slate-900 font-black text-lg mb-5 flex items-center gap-2">
                  <Trophy className="w-5 h-5 text-amber-500" />
                  What we build at The Lab:
                </p>
                <ul className="space-y-3">
                  {phases[activePhase].wins.map((w, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <div className="w-2 h-2 rounded-full bg-amber-400 mt-2.5 flex-shrink-0" />
                      <span className="text-slate-700">{w}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="bg-red-50 border border-red-200 rounded-3xl p-8 shadow-sm">
                <p className="text-red-600 font-black text-lg mb-3 flex items-center gap-2">
                  <Shield className="w-5 h-5" />
                  The cost of skipping this:
                </p>
                <p className="text-slate-600">{phases[activePhase].cost}</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}