import React from 'react';
import { useNavigate } from 'react-router-dom';

export default function Methodology() {
  const navigate = useNavigate();

  const steps = [
    {
      id: '01',
      title: 'The Baseline Audit',
      icon: 'account_tree',
      desc: 'We analyze your current stack, historical complexities, and usual AI utilization ratios.',
      color: 'from-primary/30 to-primary/5',
      textColor: 'text-primary'
    },
    {
      id: '02',
      title: 'The Silent Sprint',
      icon: 'psychology',
      desc: 'All LLMs are disabled. The Telemetry Engine monitors context switching and raw typing velocity.',
      color: 'from-secondary/30 to-secondary/5',
      textColor: 'text-secondary'
    },
    {
      id: '03',
      title: 'Vector Analysis',
      icon: 'analytics',
      desc: 'We calculate your Dependency Score based on syntax recall, structural integrity, and logic speed.',
      color: 'from-tertiary-fixed-dim/30 to-tertiary-fixed-dim/5',
      textColor: 'text-tertiary-fixed-dim'
    },
    {
      id: '04',
      title: 'Cognitive Recovery',
      icon: 'fitness_center',
      desc: 'Receive a personalized "mental gym" roadmap designed to rebuild atrophied architectural logic.',
      color: 'from-primary/30 to-primary/5',
      textColor: 'text-primary'
    }
  ];

  return (
    <div className="w-full min-h-screen bg-surface flex flex-col items-center overflow-x-hidden">
      
      {/* Top Navbar */}
      <header className="w-full top-0 sticky z-50 bg-[#121317]/80 backdrop-blur-xl border-b border-outline-variant/10">
        <nav className="flex justify-between items-center px-8 h-16 w-full max-w-screen-2xl mx-auto">
          <div 
            className="text-2xl font-bold tracking-tighter text-white font-headline cursor-pointer hover:opacity-80 transition-opacity flex items-center gap-2"
            onClick={() => navigate('/')}
          >
            <span className="material-symbols-outlined text-primary text-2xl" style={{fontVariationSettings: "'FILL' 1"}}>psychology</span>
            CodeMind
          </div>
          <div className="flex items-center space-x-4">
            <button 
              onClick={() => navigate('/onboarding')} 
              className="px-6 py-2 bg-gradient-to-r from-primary-container to-secondary-container text-white rounded-xl font-semibold hover:shadow-[0_0_20px_rgba(93,33,223,0.3)] transition-all text-sm active:scale-95"
            >
              Start Full Audit
            </button>
          </div>
        </nav>
      </header>

      {/* Hero Section */}
      <main className="flex-1 w-full max-w-6xl px-6 py-20 flex flex-col gap-16 relative z-10">
        <div className="absolute top-20 right-0 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[120px] pointer-events-none -z-10"></div>
        <div className="absolute top-80 left-0 w-[400px] h-[400px] bg-secondary/10 rounded-full blur-[100px] pointer-events-none -z-10"></div>

        <section className="text-center">
          <span className="inline-block px-4 py-1.5 mb-6 text-xs font-bold tracking-widest uppercase bg-surface-container-highest text-primary rounded-full font-label border border-primary/20">
            How It Works
          </span>
          <h1 className="text-5xl md:text-6xl font-headline font-black tracking-tight text-white mb-6">The Assessment Protocol</h1>
          <p className="text-xl text-on-surface-variant font-body leading-relaxed max-w-3xl mx-auto">
            CodeMind's framework is designed to bypass the illusions of productivity. We measure the deep architectural intuition that remains when the generative crutches are removed.
          </p>
        </section>

        {/* Visual Flow Diagram */}
        <section className="relative w-full py-16">
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center relative gap-8 lg:gap-0 z-10">
            
            {/* Desktop Connective Line */}
            <div className="hidden lg:block absolute top-[100px] left-10 right-10 h-1 bg-surface-container-high z-0">
              <div className="h-full w-full bg-gradient-to-r from-primary via-secondary to-primary opacity-50"></div>
            </div>

            {/* Mobile Connective Line */}
            <div className="lg:hidden absolute top-10 bottom-10 left-[52px] w-1 bg-surface-container-high z-0">
               <div className="w-full h-full bg-gradient-to-b from-primary via-secondary to-primary opacity-50"></div>
            </div>

            {steps.map((step, index) => (
              <div key={step.id} className="relative z-10 flex flex-row lg:flex-col items-center lg:items-center gap-6 lg:gap-8 w-full lg:w-1/4 group px-4">
                {/* Node Icon */}
                <div className={`relative w-20 h-20 shrink-0 rounded-2xl flex items-center justify-center bg-gradient-to-br ${step.color} border border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.3)] backdrop-blur-xl group-hover:scale-110 transition-transform duration-500`}>
                  <div className="absolute inset-0 bg-white/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
                  <span className={`material-symbols-outlined text-4xl ${step.textColor} drop-shadow-md`}>
                    {step.icon}
                  </span>
                  {/* Step Badge */}
                  <div className="absolute -top-3 -right-3 w-8 h-8 rounded-full bg-surface-container-highest border border-outline-variant/30 flex items-center justify-center text-[10px] font-bold font-label text-white shadow-lg">
                    {step.id}
                  </div>
                </div>

                {/* Content Box */}
                <div className="flex-1 lg:text-center text-left max-w-sm">
                  <h4 className="text-xl font-headline font-bold text-white mb-2 group-hover:text-primary transition-colors">{step.title}</h4>
                  <p className="text-sm font-body text-on-surface-variant leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Deep Dive Bento Boxes */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
          <div className="bg-surface-container p-8 md:p-12 rounded-[2rem] border border-outline-variant/5 hover:border-primary/20 transition-all group relative overflow-hidden">
             <div className="absolute -right-10 -bottom-10 opacity-5 pointer-events-none group-hover:opacity-10 transition-opacity">
               <span className="material-symbols-outlined text-[150px]">data_object</span>
             </div>
             <h3 className="text-2xl font-headline font-bold text-white mb-4">Precision Telemetry</h3>
             <p className="text-on-surface-variant leading-relaxed">
               Our browser isolation doesn't just watch your code output. It captures micro-hesitations, context switching frequencies (blur events), and clipboard dependencies (paste density). We mathematically determine if you are recalling architecture from memory or from a separate screen.
             </p>
          </div>

          <div className="bg-surface-container p-8 md:p-12 rounded-[2rem] border border-outline-variant/5 hover:border-secondary/20 transition-all group relative overflow-hidden">
             <div className="absolute -right-10 -bottom-10 opacity-5 pointer-events-none group-hover:opacity-10 transition-opacity">
               <span className="material-symbols-outlined text-[150px]">hub</span>
             </div>
             <h3 className="text-2xl font-headline font-bold text-white mb-4">Algorithmic Scoring</h3>
             <p className="text-on-surface-variant leading-relaxed">
               Code completion speed is meaningless without structural safety. Your code is evaluated for zero-cycle guarantees, memory footprint, and locking mechanisms alongside pure speed. The final <strong className="text-secondary font-semibold">Dependency Score</strong> is a composite reflection of your total engineering sovereignty.
             </p>
          </div>
        </section>

        {/* CTA */}
        <div className="text-center mt-12 mb-20">
          <button 
            onClick={() => navigate('/onboarding')}
            className="px-14 py-6 rounded-2xl bg-on-surface text-surface font-headline font-black hover:scale-105 active:scale-95 transition-all text-xl shadow-[0_20px_50px_rgba(255,255,255,0.1)] inline-flex items-center gap-3"
          >
            Audit Your Own Edge
            <span className="material-symbols-outlined text-2xl">arrow_forward</span>
          </button>
        </div>
      </main>
      
      {/* Footer */}
      <footer className="w-full bg-[#121317] border-t border-outline-variant/10 py-12 mt-auto">
        <div className="max-w-screen-2xl mx-auto px-12 md:flex justify-between items-center text-on-surface-variant text-sm font-label">
          <div className="uppercase tracking-widest opacity-60 mb-4 md:mb-0">
            © 2024 CodeMind AI. Precision diagnostics for modern engineers.
          </div>
          <div className="flex gap-8 opacity-80">
            <a href="#" className="hover:text-primary transition-colors">Documentation</a>
            <a href="#" className="hover:text-primary transition-colors">Privacy</a>
            <a href="#" className="hover:text-primary transition-colors">Terms</a>
          </div>
        </div>
      </footer>

    </div>
  );
}
