import React from 'react';
import { useNavigate } from 'react-router-dom';

export default function TargetAudience() {
  const navigate = useNavigate();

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
      <main className="flex-1 w-full max-w-6xl px-6 py-20 flex flex-col gap-24 relative z-10">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-secondary/10 rounded-full blur-[150px] pointer-events-none -z-10"></div>
        <div className="absolute top-[40%] left-0 w-[400px] h-[400px] bg-primary/10 rounded-full blur-[150px] pointer-events-none -z-10"></div>

        <section className="text-center max-w-4xl mx-auto">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 mb-6 text-xs font-bold tracking-widest uppercase bg-surface-container-highest text-secondary rounded-full font-label border border-secondary/20">
            <span className="material-symbols-outlined text-sm">target</span>
            Product Fit
          </span>
          <h1 className="text-5xl md:text-7xl font-headline font-black tracking-tight text-white mb-6 leading-tight">
            Who is CodeMind for?
          </h1>
          <p className="text-xl md:text-2xl text-on-surface-variant font-body leading-relaxed">
            The CodeMind Assessment Protocol is mathematically calibrated to serve three distinct pillars of modern software engineering. 
          </p>
        </section>

        {/* Target Audience Grid: 3 Equal Pillars */}
        <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* Audience 1: All Engineers */}
          <div className="glass-card rounded-[2rem] p-10 border border-outline-variant/20 hover:border-primary/50 transition-all flex flex-col gap-6 group overflow-hidden relative">
            <div className="absolute top-0 right-0 p-4 opacity-[0.03] group-hover:opacity-[0.08] transition-opacity pointer-events-none">
               <span className="material-symbols-outlined text-[150px]">architecture</span>
            </div>
            <div className="relative z-10 flex-1">
              <div className="p-4 bg-primary/10 text-primary rounded-2xl w-fit mb-6">
                <span className="material-symbols-outlined text-4xl">architecture</span>
              </div>
              <h3 className="text-2xl font-headline font-bold text-white mb-4">All Software Engineers</h3>
              <p className="text-on-surface-variant leading-relaxed mb-6">
                From junior devs to lead architects, AI tools are finishing your thoughts before you've fully traced the logic. <strong className="text-primary font-medium">Have you outsourced your most valuable asset?</strong> CodeMind acts as a mental gym to restore your first-principles capability.
              </p>
              <ul className="space-y-3 font-body text-sm text-on-surface-variant mb-8">
                <li className="flex items-start gap-3">
                  <span className="material-symbols-outlined text-primary text-base">check_circle</span>
                  <span>Calibrate your raw architectural recall.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="material-symbols-outlined text-primary text-base">check_circle</span>
                  <span>Prevent cognitive atrophy from over-reliance on LLMs.</span>
                </li>
              </ul>
            </div>
            <div className="relative z-10 pt-6 border-t border-outline-variant/10">
               <span className="font-headline font-black text-5xl text-primary tracking-tighter">94%</span>
               <p className="text-[10px] uppercase tracking-widest text-on-surface-variant font-label mt-2">of Engineers report over-reliance on AI</p>
            </div>
          </div>

          {/* Audience 2: B2B Engineering Teams / Managers */}
          <div className="glass-card rounded-[2rem] p-10 border border-outline-variant/20 hover:border-secondary/50 transition-all flex flex-col gap-6 group overflow-hidden relative">
            <div className="absolute top-0 right-0 p-4 opacity-[0.03] group-hover:opacity-[0.08] transition-opacity pointer-events-none">
               <span className="material-symbols-outlined text-[150px]">admin_panel_settings</span>
            </div>
            <div className="relative z-10 flex-1">
              <div className="p-4 bg-secondary/10 text-secondary rounded-2xl w-fit mb-6">
                 <span className="material-symbols-outlined text-4xl">groups</span>
              </div>
              <h3 className="text-2xl font-headline font-bold text-white mb-4">B2B Engineering Teams</h3>
              <p className="text-on-surface-variant leading-relaxed mb-6">
                <strong>Audit your engineering org's true autonomy.</strong> Ensure your team isn't blindly committing hallucinated code, trading systemic safety for superficial velocity.
              </p>
              <ul className="space-y-3 font-body text-sm text-on-surface-variant mb-8">
                <li className="flex items-start gap-3">
                  <span className="material-symbols-outlined text-secondary text-base">trending_up</span>
                  <span>Identify and mitigate AI-driven code regression.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="material-symbols-outlined text-secondary text-base">policy</span>
                  <span>Measure true team "First-Principles" capacity.</span>
                </li>
              </ul>
            </div>
            <div className="relative z-10 pt-6 border-t border-outline-variant/10">
               <span className="font-headline font-black text-5xl text-secondary tracking-tighter">Org</span>
               <p className="text-[10px] uppercase tracking-widest text-on-surface-variant font-label mt-2">Level diagnostic analytics dashboard</p>
            </div>
          </div>

          {/* Audience 3: Tech Recruiting */}
          <div className="glass-card rounded-[2rem] p-10 border border-outline-variant/20 hover:border-tertiary-fixed-dim/50 transition-all flex flex-col gap-6 group overflow-hidden relative">
             <div className="absolute top-0 right-0 p-4 opacity-[0.03] group-hover:opacity-[0.08] transition-opacity pointer-events-none">
               <span className="material-symbols-outlined text-[150px]">verified</span>
            </div>
            <div className="relative z-10 flex-1">
              <div className="p-4 bg-tertiary-fixed-dim/10 text-tertiary-fixed-dim rounded-2xl w-fit mb-6">
                 <span className="material-symbols-outlined text-4xl">workspace_premium</span>
              </div>
              <h3 className="text-2xl font-headline font-bold text-white mb-4">Tech Recruiting</h3>
               <p className="text-on-surface-variant leading-relaxed mb-6">
                <strong>Stop sending LeetCode links.</strong> Start sending a CodeMind Silent Sprint. Validate a candidate's actual architectural reasoning in an environment where auto-complete is mathematically disabled.
              </p>
              <ul className="space-y-3 font-body text-sm text-on-surface-variant mb-8">
                <li className="flex items-start gap-3">
                  <span className="material-symbols-outlined text-tertiary-fixed-dim text-base">fitness_center</span>
                  <span>Filter out candidates who rely purely on generative prompts.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="material-symbols-outlined text-tertiary-fixed-dim text-base">share</span>
                  <span>Assess real-world logic, not memorized algorithm puzzles.</span>
                </li>
              </ul>
            </div>
            <div className="relative z-10 pt-6 border-t border-outline-variant/10">
               <span className="font-headline font-black text-5xl text-tertiary-fixed-dim tracking-tighter">0%</span>
               <p className="text-[10px] uppercase tracking-widest text-on-surface-variant font-label mt-2">Algorithm memorization required</p>
            </div>
          </div>

        </section>

        {/* Action Call */}
        <section className="mt-10 py-16 px-8 rounded-[2rem] bg-gradient-to-br from-surface-container-highest to-[#121317] border border-outline-variant/20 text-center relative overflow-hidden">
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20 pointer-events-none"></div>
          <h2 className="text-3xl md:text-5xl font-headline font-bold text-white mb-6 relative z-10">
            Find out if you still have the edge.
          </h2>
          <p className="text-on-surface-variant text-lg mb-10 max-w-xl mx-auto relative z-10">
            Join the ranks of top-tier architects and product leaders mapping their cognitive sovereignty.
          </p>
          <button 
            onClick={() => navigate('/onboarding')}
            className="px-12 py-5 rounded-full bg-white text-black hover:bg-surface-bright hover:text-white border border-transparent transition-all active:scale-95 font-headline font-bold text-lg relative z-10 shadow-[0_10px_30px_rgba(255,255,255,0.1)]"
          >
            Measure My Autonomy
          </button>
        </section>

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
