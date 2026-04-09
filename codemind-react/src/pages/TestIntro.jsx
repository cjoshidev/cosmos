import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import { supabase } from '../lib/supabase';

export default function TestIntro() {
  const navigate = useNavigate();
  const { signOut, authUser } = useAppContext();
  const [isStarting, setIsStarting] = useState(false);

  const handleSignOut = async () => {
    if (signOut) await signOut();
    navigate('/');
  };

  const handleBeginTest = async () => {
    if (!authUser) {
      alert("You must be logged in to start.");
      return;
    }
    
    setIsStarting(true);
    try {
      // 1. Fetch an assessment. Let's just grab the first one for MVP.
      const { data: assessments, error: fetchError } = await supabase
        .from('assessments')
        .select('*')
        .limit(1);

      if (fetchError || !assessments || assessments.length === 0) {
        throw new Error("Could not load assessment data. Make sure judgements are seeded in DB.");
      }
      
      const assessment = assessments[0];

      // 2. Create a session for this assessment
      const { data: sessionData, error: sessionError } = await supabase
        .from('sessions')
        .insert({
          user_id: authUser.id,
          assessment_id: assessment.id,
          status: 'in_progress'
        })
        .select()
        .single();
        
      if (sessionError) throw sessionError;

      // 3. Navigate to AssessmentEditor with data
      navigate('/assessment', { 
        state: { 
          session: sessionData,
          assessment: assessment
        } 
      });
      
    } catch (err) {
      console.error(err);
      alert(err.message || 'Failed to start test.');
    } finally {
      setIsStarting(false);
    }
  };

  return (
    <div className="w-full flex-grow">

      {/* Shared Component: TopAppBar */}
      <header className="w-full top-0 sticky z-50 bg-[#121317]">
        <nav className="flex justify-between items-center px-8 h-16 w-full max-w-screen-2xl mx-auto">
          <div className="text-2xl font-bold tracking-tighter text-white font-headline cursor-pointer" onClick={() => navigate('/dashboard')}>
            CodeMind
          </div>
          <div className="flex items-center space-x-4">
            <button onClick={handleSignOut} className="text-[#cbc3d9] hover:text-white transition-colors duration-200 font-headline text-sm font-bold">Sign Out</button>
            <img alt="Developer Profile Avatar" className="w-8 h-8 rounded-full border border-outline-variant/30" data-alt="close-up of a professional developer avatar with futuristic neon lighting highlights" src="https://lh3.googleusercontent.com/aida-public/AB6AXuB9VxU-OvVjYdh4Cfq0fR8kxToiIVnGwdRemY7xPdLt968IS1xB8ijGw22g4cADTRMo_EX0xk0ict3NDmt9Qlo8n4fa0cCVoPkZJcsJXhZMr3hhEP45N-T1SeRKqkct9d9CetM6qMcXUt65s8vPWvC9XjLwwyq24g9C6VidsOerrTLI3T1pFHYOIQtljkFYxcob7u1k3U84LX_fqkrcoJ-Sg91ewAyROgY_iuswG6kdA4EGtPhwKVOkaKLy6CHJNWCZsmUeogTUUw" />
          </div>
        </nav>
      </header>
      <main className="relative min-h-screen pt-12 pb-24 overflow-hidden">
        <div className="hero-glow"></div>
        <div className="max-w-screen-xl mx-auto px-8 relative z-10">
          {/* Hero Section */}
          <div className="mb-16">
            <h1 className="text-5xl md:text-7xl font-headline font-bold tracking-tighter text-white mb-6">
              AI Dependency <span className="gradient-text">Test</span>
            </h1>
            <p className="text-on-surface-variant text-lg max-w-2xl font-body leading-relaxed">
              Calibrate your cognitive mapping and raw problem-solving speed. This benchmark measures your ability to architect systems and resolve logic puzzles without algorithmic assistance.
            </p>
          </div>
          {/* Progress Roadmap Visualization */}
          <div className="mb-20">
            <div className="relative flex items-center justify-between w-full max-w-4xl">
              {/* Connector Line */}
              <div className="absolute h-0.5 w-full bg-outline-variant/30 top-1/2 -translate-y-1/2 z-0"></div>
              {/* Roadmap Points */}
              <div className="relative z-10 flex flex-col items-center">
                <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-on-primary ring-4 ring-background shadow-[0_0_15px_rgba(205,189,255,0.4)]">
                  <span className="material-symbols-outlined text-sm">history_edu</span>
                </div>
                <span className="mt-3 font-label text-[10px] uppercase tracking-widest text-primary font-bold">Recall</span>
              </div>
              <div className="relative z-10 flex flex-col items-center">
                <div className="w-10 h-10 rounded-full bg-surface-container-highest border border-outline-variant flex items-center justify-center text-on-surface-variant ring-4 ring-background">
                  <span className="material-symbols-outlined text-sm">bug_report</span>
                </div>
                <span className="mt-3 font-label text-[10px] uppercase tracking-widest text-on-surface-variant font-bold">Debug</span>
              </div>
              <div className="relative z-10 flex flex-col items-center">
                <div className="w-10 h-10 rounded-full bg-surface-container-highest border border-outline-variant flex items-center justify-center text-on-surface-variant ring-4 ring-background">
                  <span className="material-symbols-outlined text-sm">bolt</span>
                </div>
                <span className="mt-3 font-label text-[10px] uppercase tracking-widest text-on-surface-variant font-bold">Challenge</span>
              </div>
              <div className="relative z-10 flex flex-col items-center">
                <div className="w-10 h-10 rounded-full bg-surface-container-highest border border-outline-variant flex items-center justify-center text-on-surface-variant ring-4 ring-background">
                  <span className="material-symbols-outlined text-sm">emoji_events</span>
                </div>
                <span className="mt-3 font-label text-[10px] uppercase tracking-widest text-on-surface-variant font-bold">Result</span>
              </div>
            </div>
          </div>
          {/* Test Sections Bento Grid */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 mb-16">
            {/* Recall Test Card */}
            <div className="md:col-span-4 glass-effect p-8 rounded-xl border-t border-white/5 relative overflow-hidden group hover:bg-surface-container-high transition-all duration-300">
              <div className="absolute -right-4 -top-4 w-24 h-24 bg-primary/5 rounded-full blur-2xl group-hover:bg-primary/10 transition-all"></div>
              <div className="flex items-center justify-between mb-6">
                <div className="p-3 bg-primary-container/20 rounded-lg text-primary">
                  <span className="material-symbols-outlined">psychology</span>
                </div>
                <div className="flex items-center space-x-1 text-xs font-label text-on-surface-variant bg-surface-container-highest px-2 py-1 rounded">
                  <span className="material-symbols-outlined text-xs">schedule</span>
                  <span>5 MINS</span>
                </div>
              </div>
              <h3 className="text-xl font-headline font-bold text-white mb-3">Recall Test</h3>
              <p className="text-on-surface-variant text-sm leading-relaxed mb-6 font-body">
                Assess your fundamental knowledge retention. Solve complex logic puzzles and architectural patterns using purely mental models.
              </p>
              <div className="flex items-center text-xs font-label text-primary font-bold tracking-widest">
                PHASE 01 <span className="mx-2 opacity-30">/</span> COGNITIVE LOAD
              </div>
            </div>
            {/* Debugging Test Card */}
            <div className="md:col-span-4 glass-effect p-8 rounded-xl border-t border-white/5 relative overflow-hidden group hover:bg-surface-container-high transition-all duration-300">
              <div className="absolute -right-4 -top-4 w-24 h-24 bg-secondary/5 rounded-full blur-2xl group-hover:bg-secondary/10 transition-all"></div>
              <div className="flex items-center justify-between mb-6">
                <div className="p-3 bg-secondary-container/20 rounded-lg text-secondary">
                  <span className="material-symbols-outlined">data_object</span>
                </div>
                <div className="flex items-center space-x-1 text-xs font-label text-on-surface-variant bg-surface-container-highest px-2 py-1 rounded">
                  <span className="material-symbols-outlined text-xs">schedule</span>
                  <span>10 MINS</span>
                </div>
              </div>
              <h3 className="text-xl font-headline font-bold text-white mb-3">Debugging Test</h3>
              <p className="text-on-surface-variant text-sm leading-relaxed mb-6 font-body">
                Identify and resolve critical security vulnerabilities and performance bottlenecks in a live-updating raw code environment.
              </p>
              <div className="flex items-center text-xs font-label text-secondary font-bold tracking-widest">
                PHASE 02 <span className="mx-2 opacity-30">/</span> RESOLUTION SPEED
              </div>
            </div>
            {/* AI vs No-AI Challenge Card */}
            <div className="md:col-span-4 glass-effect p-8 rounded-xl border-t border-white/5 relative overflow-hidden group hover:bg-surface-container-high transition-all duration-300">
              <div className="absolute -right-4 -top-4 w-24 h-24 bg-tertiary/5 rounded-full blur-2xl group-hover:bg-tertiary/10 transition-all"></div>
              <div className="flex items-center justify-between mb-6">
                <div className="p-3 bg-tertiary-container/20 rounded-lg text-tertiary">
                  <span className="material-symbols-outlined">smart_toy</span>
                </div>
                <div className="flex items-center space-x-1 text-xs font-label text-on-surface-variant bg-surface-container-highest px-2 py-1 rounded">
                  <span className="material-symbols-outlined text-xs">schedule</span>
                  <span>15 MINS</span>
                </div>
              </div>
              <h3 className="text-xl font-headline font-bold text-white mb-3">AI vs No-AI Challenge</h3>
              <p className="text-on-surface-variant text-sm leading-relaxed mb-6 font-body">
                The ultimate benchmark. Complete a full stack module build. We'll measure the delta between your manual speed and your AI-assisted baseline.
              </p>
              <div className="flex items-center text-xs font-label text-tertiary font-bold tracking-widest">
                PHASE 03 <span className="mx-2 opacity-30">/</span> SYNERGY DELTA
              </div>
            </div>
          </div>
          {/* Rules & CTA Container */}
          <div className="flex flex-col md:flex-row items-center justify-between gap-12 bg-surface-container-low p-10 rounded-2xl border border-outline-variant/10">
            <div className="flex-1 max-w-xl">
              <div className="flex items-start space-x-4">
                <div className="mt-1 p-2 bg-error-container/20 rounded-lg text-error">
                  <span className="material-symbols-outlined" style={{ fontVariationSettings: '\'FILL\' 1' }}>warning</span>
                </div>
                <div>
                  <h4 className="text-lg font-headline font-bold text-white mb-2 uppercase tracking-tight">Standard Integrity Protocol</h4>
                  <p className="text-on-surface-variant font-body">
                    No external help allowed. This includes Copilot, ChatGPT, or external documentation. Browser focus is tracked; switching tabs will invalidate the session.
                  </p>
                </div>
              </div>
            </div>
            <div className="flex flex-col sm:flex-row items-center gap-4 w-full md:w-auto">
              <button 
                onClick={handleBeginTest} 
                disabled={isStarting}
                className="px-12 py-5 rounded-full bg-gradient-to-r from-primary-container to-secondary-container text-white font-headline font-bold shadow-[0_8px_30px_rgb(93,33,223,0.3)] hover:shadow-[0_8px_40px_rgb(93,33,223,0.5)] transition-all active:scale-95 w-full sm:w-auto flex items-center justify-center space-x-3 disabled:opacity-50"
              >
                <span>{isStarting ? 'Loading...' : 'Begin Test'}</span>
                { !isStarting && <span className="material-symbols-outlined text-lg">arrow_forward</span> }
              </button>
            </div>
          </div>
        </div>
      </main>
      {/* Shared Component: Footer */}
      <footer className="w-full bg-[#121317] border-t border-[#494456]/20">
        <div className="flex flex-col md:flex-row justify-between items-center px-8 py-12 w-full max-w-screen-2xl mx-auto font-['Manrope'] text-sm">
          <div className="mb-6 md:mb-0">
            <div className="text-lg font-bold text-white mb-2">CodeMind AI</div>
            <div className="text-[#cbc3d9]">© 2026 CodeMind AI.</div>
          </div>
          <div className="flex flex-wrap justify-center gap-8 text-[#cbc3d9]">
            <a className="hover:text-white transition-colors" href="#">Privacy Policy</a>
            <a className="hover:text-white transition-colors" href="#">Terms of Service</a>
            <a className="hover:text-white transition-colors" href="#">System Status</a>
          </div>
        </div>
      </footer>

    </div>
  );
}
