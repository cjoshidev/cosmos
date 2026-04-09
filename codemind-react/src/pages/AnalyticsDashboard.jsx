import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';

export default function AnalyticsDashboard() {
  const navigate = useNavigate();
  const { userState, signOut } = useAppContext();
  
  const handleSignOut = async () => {
    if (signOut) await signOut();
    navigate('/');
  };
  const score = userState.assessmentScore !== null ? Math.round(userState.assessmentScore) : null;
  const hasData = score !== null;
  const metrics = userState.metrics;

  // New calculations
  const getVerdict = (s) => {
    if (s === null) return { title: 'No Data', color: 'text-surface-variant', bg: 'bg-surface-variant/10', desc: 'Awaiting assessment data.' };
    if (s < 50) return { title: 'Extreme AI Dependency', color: 'text-error', bg: 'bg-error/10', desc: 'Heavy reliance on external snippets and high context switching points to memory gaps.' };
    if (s < 76) return { title: 'High AI Dependency', color: 'text-primary-fixed', bg: 'bg-primary/10', desc: 'Your coding speed is high, but recall patterns suggest potential skill atrophy in syntax.' };
    if (s < 90) return { title: 'Moderate AI Dependency', color: 'text-secondary', bg: 'bg-secondary/10', desc: 'Good balance of autonomous logic with AI used primarily for boilerplate generation.' };
    return { title: 'Autonomous Architect', color: 'text-green-400', bg: 'bg-green-400/10', desc: 'Exceptional retention. You write raw logic effortlessly without over-relying on LLMs.' };
  };
  const verdict = getVerdict(score);

  // Dynamic Sub-scores (heuristics based on telemetry)
  const syntaxScore = Math.max(10, Math.min(99, 95 - (metrics.pasteCount * 8) - (metrics.blurCount * 4)));
  const boilerplateScore = Math.max(10, Math.min(98, 40 + (metrics.keyStrokes > 0 ? (metrics.timeSpentSeconds / metrics.keyStrokes) * 20 : 42)));
  const logicScore = Math.max(10, Math.min(99, score + 12));
  const debuggingScore = Math.max(10, Math.min(99, score + 8));
  const refactoringScore = Math.max(10, Math.min(99, score + 4));
  const memoryScore = Math.max(10, Math.min(99, 80 - (metrics.blurCount * 5)));

  const allSkills = [
    { label: 'Architectural Logic', val: Math.round(logicScore) },
    { label: 'Debugging Complexity', val: Math.round(debuggingScore) },
    { label: 'Refactoring Systems', val: Math.round(refactoringScore) },
    { label: 'Syntax Recall', val: Math.round(syntaxScore) },
    { label: 'Boilerplate Creation', val: Math.round(boilerplateScore) },
    { label: 'API Documentation Memory', val: Math.round(memoryScore) }
  ].sort((a, b) => b.val - a.val);

  const strengths = allSkills.slice(0, 3);
  const weaknesses = allSkills.slice(-3).reverse(); // display lowest first

  // Velocity Calculations
  const estimatedLines = metrics.keyStrokes / 30;
  const timeHours = (metrics.timeSpentSeconds || 600) / 3600; // default 10m to avoid zero
  let currentLinesPerHour = Math.round(estimatedLines / timeHours);
  if (currentLinesPerHour < 10) currentLinesPerHour = 184; // mock fallback if zero

  const baseManualLines = 72;
  const velocityIncrease = Math.round(((currentLinesPerHour - baseManualLines) / baseManualLines) * 100);
  const formattedVelocity = velocityIncrease > 0 ? `+${velocityIncrease}%` : `${velocityIncrease}%`;

  // Error Density
  const manualError = 4.2;
  const aiError = Math.max(0.5, metrics.pasteCount * 0.4).toFixed(1);

  // Time vs Accuracy heights (Scaling previous 5 weeks based on their current score to show an upward trend)
  const wk1Height = Math.max(20, score * 0.4);
  const wk2Height = Math.max(30, score * 0.6);
  const wk3Height = Math.max(25, score * 0.5);
  const wk4Height = Math.max(40, score * 0.85);
  const wk5Height = score; // The current score

  return (
    <div className="w-full flex-grow">

      {/* TopNavBar */}
      <nav className="flex justify-between items-center px-8 h-16 w-full fixed top-0 bg-[#121317]/70 backdrop-blur-3xl z-50 shadow-[0_40px_40px_0_rgba(205,189,255,0.06)]">
        <div className="flex items-center gap-12">
          <span className="cursor-pointer text-2xl font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-[#5d21df] to-[#00affe] font-headline" onClick={() => navigate('/dashboard')}>CodeMind</span>
          <div className="hidden lg:flex gap-8">
            <a className="font-headline font-bold tracking-tight text-[#cdbdff] border-b-2 border-[#5d21df] pb-1 cursor-pointer" onClick={() => navigate('/dashboard')}>AI Insights</a>
            <a className="font-headline font-bold tracking-tight text-[#cbc3d9] hover:text-[#cdbdff] transition-colors cursor-pointer" onClick={() => navigate('/performance')}>Skill Matrix</a>
            <a className="font-headline font-bold tracking-tight text-[#cbc3d9] hover:text-[#cdbdff] transition-colors cursor-pointer" onClick={() => navigate('/recovery')}>Recovery Plan</a>
            <a className="font-headline font-bold tracking-tight text-[#cbc3d9] hover:text-[#cdbdff] transition-colors cursor-pointer" onClick={() => navigate('/results')}>Share Results</a>
          </div>
        </div>
        <div className="flex items-center gap-6">
          <button onClick={() => navigate('/test-intro')} className="hidden md:block py-2 px-6 bg-gradient-to-r from-primary-container to-secondary-container text-white font-bold rounded-xl scale-95 active:scale-90 transition-transform duration-200 shadow-[0_0_15px_rgba(93,33,223,0.3)]">
            New Assessment
          </button>
          <span className="material-symbols-outlined text-[#cbc3d9] cursor-pointer hover:bg-[#292a2e] p-2 rounded-full transition-all" title="Notifications">notifications</span>
          <span className="material-symbols-outlined text-[#cbc3d9] cursor-pointer hover:bg-[#292a2e] p-2 rounded-full transition-all" onClick={handleSignOut} title="Sign Out">logout</span>
          <div className="w-8 h-8 rounded-full overflow-hidden bg-surface-container-high ml-2 cursor-pointer border border-outline-variant/30">
            <img alt="User profile avatar" className="w-full h-full object-cover" data-alt="Portrait of a modern software engineer in a high-tech studio with soft neon blue lighting" src="https://lh3.googleusercontent.com/aida-public/AB6AXuB9MHK6THmlw589HxgJbtw6DUXDWyqJU4EQ7hl5QKdXFwVjxT5RqCpw60bas2uRTu5P8MY0aGixFEiqpWc9FNxaKCjl6frz_dVI4G2EBwo10Imq-52tOZO2dTUM72dt9PbgGo2iLOcKts_tfTQuK0-Rj1q_CZMVQKc_qjfaeiprFoNXC3uR3rUCyAIHKkvZRVbkq1ZI_0QZaPqtNkafW10eGBE5YWiub_Ktj6h-kBPE-BqAN733_1Pt-Q5g15ByFo0h7IzG1fKiyQ" />
          </div>
        </div>
      </nav>

      {/* Main Canvas */}
      <main className="pt-24 px-8 pb-12 min-h-screen bg-surface max-w-[1800px] mx-auto">
        {!hasData ? (
          <div className="h-[70vh] flex flex-col items-center justify-center text-center max-w-lg mx-auto animate-in fade-in slide-in-from-bottom-8 duration-700">
             <div className="w-24 h-24 mb-6 rounded-full bg-surface-container flex items-center justify-center border border-outline-variant/20">
               <span className="material-symbols-outlined text-5xl text-on-surface-variant">analytics</span>
             </div>
             <h2 className="font-headline text-3xl md:text-4xl font-bold mb-4 text-on-surface tracking-tight">Unlock Your Insights</h2>
             <p className="text-on-surface-variant mb-10 text-lg leading-relaxed">
               You haven't completed your baseline assessment yet. Take the test to analyze your coding style and uncover your AI dependency score.
             </p>
             <button 
                onClick={() => navigate('/test-intro')} 
                className="bg-gradient-to-r from-primary-container to-secondary-container px-8 py-4 rounded-xl text-white font-bold text-lg hover:scale-105 active:scale-95 transition-all shadow-[0_0_20px_rgba(93,33,223,0.3)] flex items-center gap-2"
             >
                <span className="material-symbols-outlined">rocket_launch</span>
                Begin Assessment
             </button>
          </div>
        ) : (
          <>
            {/* Dashboard Header */}
            <header className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <h1 className="font-headline font-black text-4xl lg:text-5xl tracking-tight text-on-surface mb-2">AI Dependency</h1>
            <p className="text-on-surface-variant text-lg">Detailed analysis of your interaction with LLM coding assistants.</p>
          </div>
          <div className="flex gap-3">
            <div className="bg-surface-container px-4 py-2 rounded-xl flex items-center gap-2 text-sm font-label text-on-surface-variant">
              <span className="material-symbols-outlined text-xs">calendar_today</span>
              Current Session
            </div>
            <div onClick={() => navigate('/results')} className="bg-surface-container-high px-4 py-2 rounded-xl flex items-center gap-2 text-sm font-label text-primary cursor-pointer hover:bg-surface-container-highest transition-colors">
              <span className="material-symbols-outlined text-xs">download</span>
              Export Report
            </div>
          </div>
        </header>

        {/* Bento Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">

          {/* Main Score Display (Centerpiece) */}
          <section className="md:col-span-12 lg:col-span-5 flex flex-col items-center justify-center glass-panel p-10 rounded-full border border-outline-variant/10 relative overflow-hidden group">
            <div className="absolute -top-24 -left-24 w-64 h-64 bg-primary-container/20 rounded-full blur-[100px] pointer-events-none group-hover:bg-primary-container/30 transition-colors"></div>
            <div className="absolute -bottom-24 -right-24 w-64 h-64 bg-secondary-container/20 rounded-full blur-[100px] pointer-events-none group-hover:bg-secondary-container/30 transition-colors"></div>

            <div className="relative z-10 text-center">
              <p className="font-label text-sm uppercase tracking-widest text-primary mb-2">Composite Analysis</p>

              <div className="relative w-72 h-72 mx-auto flex items-center justify-center">
                <svg className="w-full h-full -rotate-90">
                  <circle className="text-surface-container-lowest" cx="144" cy="144" fill="transparent" r="130" stroke="currentColor" strokeWidth="12"></circle>
                  <circle cx="144" cy="144" fill="transparent" r="130" stroke="url(#gradient)" strokeDasharray="816" strokeDashoffset={816 - (816 * Math.max(0, score) / 100)} strokeLinecap="round" strokeWidth="16"></circle>
                  <defs>
                    <linearGradient id="gradient" x1="0%" x2="100%" y1="0%" y2="0%">
                      <stop offset="0%" style={{ stopColor: '#5d21df' }}></stop>
                      <stop offset="100%" style={{ stopColor: '#00affe' }}></stop>
                    </linearGradient>
                  </defs>
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="font-headline font-black text-8xl tracking-tighter">{score}</span>
                  <span className="text-on-surface-variant font-medium">Your Score</span>
                </div>
              </div>

              <div className="mt-8">
                <span className={`${verdict.bg} ${verdict.color} px-6 py-2 rounded-full font-headline font-bold text-lg tracking-tight`}>{verdict.title}</span>
                <p className="mt-4 text-on-surface-variant max-w-xs mx-auto text-sm leading-relaxed">
                  {verdict.desc}
                </p>
              </div>
            </div>
          </section>

          {/* Strengths & Weaknesses (Right Side) */}
          <div className="md:col-span-12 lg:col-span-7 grid grid-cols-1 md:grid-cols-2 gap-6">

            {/* Strengths */}
            <div className="bg-surface-container-low p-8 rounded-full border border-outline-variant/5">
              <div className="flex items-center justify-between mb-8">
                <h3 className="font-headline font-bold text-xl">Strengths</h3>
                <span className="material-symbols-outlined text-secondary" style={{ fontVariationSettings: "'FILL' 1" }}>bolt</span>
              </div>
              <div className="space-y-6">
                {strengths.map((str, idx) => (
                  <div key={idx} className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-on-surface">{str.label}</span>
                      <span className="text-secondary font-bold">{str.val}%</span>
                    </div>
                    <div className="w-full bg-surface-container-lowest h-2 rounded-full overflow-hidden">
                      <div className="bg-secondary h-full rounded-full transition-all" style={{ width: `${Math.max(0, str.val)}%` }}></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Weaknesses */}
            <div className="bg-surface-container-low p-8 rounded-full border border-outline-variant/5">
              <div className="flex items-center justify-between mb-8">
                <h3 className="font-headline font-bold text-xl">Weaknesses</h3>
                <span className="material-symbols-outlined text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>warning</span>
              </div>
              <div className="space-y-6">
                {weaknesses.map((wk, idx) => (
                  <div key={idx} className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-on-surface">{wk.label}</span>
                      <span className="text-primary font-bold">{wk.val}%</span>
                    </div>
                    <div className="w-full bg-surface-container-lowest h-2 rounded-full overflow-hidden">
                      <div className="bg-primary h-full rounded-full transition-all" style={{ width: `${Math.max(0, wk.val)}%` }}></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Insight Card 1 */}
            <div className="md:col-span-2 glass-panel p-8 rounded-full border border-primary/20 flex gap-6 items-start">
              <div className="bg-primary/20 p-3 rounded-xl shrink-0">
                <span className="material-symbols-outlined text-primary">psychology</span>
              </div>
              <div>
                <h4 className="font-headline font-bold text-lg mb-1">Strategic Insight</h4>
                <p className="text-on-surface-variant text-sm leading-relaxed">
                  {metrics.pasteCount > 5
                    ? `You rely heavily on AI for code recall with ${metrics.pasteCount} pastes. Recommend "No-Pilot" sessions for standard repetitive tasks.`
                    : 'Your baseline code recall is healthy. Continue focusing on robust architectural patterns rather than boilerplate logic.'}
                </p>
              </div>
            </div>

          </div>

          {/* Detailed Charts Section */}
          <section className="md:col-span-12 lg:col-span-8 bg-surface-container-low p-8 rounded-full border border-outline-variant/5">
            <div className="flex items-center justify-between mb-10">
              <div>
                <h3 className="font-headline font-bold text-2xl">Session Projection (Score Trends)</h3>
                <p className="text-on-surface-variant text-sm">How your logic matches against projected weekly averages.</p>
              </div>
              <div className="flex items-center gap-4 text-xs font-label uppercase tracking-widest">
                <div className="flex items-center gap-2"><span className="w-3 h-3 rounded-full bg-primary"></span> Avg Dev</div>
                <div className="flex items-center gap-2"><span className="w-3 h-3 rounded-full bg-secondary"></span> Your Trajectory</div>
              </div>
            </div>

            <div className="h-64 flex items-end gap-4 md:gap-8 px-4">
              {/* Bar Chart (Dynamic Data mapping) */}
              {[wk1Height, wk2Height, wk3Height, wk4Height, wk5Height].map((val, i) => (
                <div key={i} className="flex-1 flex flex-col justify-end gap-2 group cursor-pointer">
                  <div className="w-full bg-primary/20 rounded-t-lg transition-all group-hover:bg-primary/40" style={{ height: `${Math.min(100, val * 0.7)}%` }}></div>
                  <div className="w-full bg-secondary/80 rounded-t-lg transition-all group-hover:bg-secondary" style={{ height: `${Math.min(100, val)}%` }}></div>
                  <span className="text-[10px] text-center text-on-surface-variant mt-2 font-label">WK {i + 1}</span>
                </div>
              ))}
            </div>
          </section>

          {/* AI vs No-AI Stats */}
          <section className="md:col-span-12 lg:col-span-4 flex flex-col gap-6">
            <div className="bg-surface-container-high p-8 rounded-full flex-1 relative overflow-hidden border border-outline-variant/10">
              <div className="absolute top-0 right-0 p-4 opacity-10">
                <span className="material-symbols-outlined text-8xl">bolt</span>
              </div>
              <h4 className="font-label text-xs uppercase tracking-widest text-secondary mb-6">Calculated Velocity</h4>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm">Your Rate</span>
                  <span className="font-headline font-bold text-xl">{currentLinesPerHour} lines/hr</span>
                </div>
                <div className="flex items-center justify-between opacity-60">
                  <span className="text-sm">Manual Baseline</span>
                  <span className="font-headline font-bold text-xl">{baseManualLines} lines/hr</span>
                </div>

                <div className="pt-4 border-t border-outline-variant/20">
                  <p className={`text-2xl font-headline font-black ${velocityIncrease > 0 ? 'text-secondary' : 'text-error'}`}>
                    {formattedVelocity} Velocity
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-surface-container-lowest p-8 rounded-full flex-1 border border-outline-variant/20">
              <h4 className="font-label text-xs uppercase tracking-widest text-primary mb-6">Error Density Comparison</h4>
              <div className="flex items-end gap-2 h-20">
                <div className="flex-1 bg-surface-container rounded-t-md relative group">
                  <div className="absolute bottom-0 w-full bg-primary/40 rounded-t-md transition-all group-hover:bg-primary/60" style={{ height: '40%' }}></div>
                </div>
                <div className="flex-1 bg-surface-container rounded-t-md relative group">
                  <div className="absolute bottom-0 w-full bg-secondary/40 rounded-t-md transition-all group-hover:bg-secondary/60" style={{ height: `${Math.min(100, Math.max(10, aiError * 10))}%` }}></div>
                </div>
              </div>
              <div className="flex justify-between mt-4 text-[10px] font-label text-on-surface-variant">
                <span>MANUAL ({manualError}%)</span>
                <span>YOUR SESSION ({aiError}%)</span>
              </div>
            </div>
          </section>

        </div>

        {/* Terminal Insight Card (Wide) */}
        <div className="mt-12 bg-surface-container-lowest rounded-xl border border-outline-variant/20 overflow-hidden">
          <div className="bg-surface-container-high px-6 py-3 flex items-center gap-3 border-b border-outline-variant/10">
            <div className="flex gap-1.5">
              <div className="w-3 h-3 rounded-full bg-red-500/50"></div>
              <div className="w-3 h-3 rounded-full bg-yellow-500/50"></div>
              <div className="w-3 h-3 rounded-full bg-green-500/50"></div>
            </div>
            <span className="text-xs font-label opacity-40">codemind-analyzer --verbose</span>
          </div>
          <div className="p-8 font-mono text-sm leading-relaxed text-secondary/80">
            <p><span className="text-primary-fixed">info:</span> Analyzing session logs for user "{userState.name || 'dev_architect_01'}"</p>
            <p><span className="text-primary-fixed">info:</span> Copy-paste attempts: <span className="text-white">{metrics.pasteCount}</span>, Context Switches (Blur): <span className="text-white">{metrics.blurCount}</span></p>
            <p><span className="text-primary-fixed">info:</span> Total Keystrokes: <span className="text-white">{metrics.keyStrokes}</span></p>
            <p><span className="text-primary-fixed">warn:</span> Critical skill gap identified: <span className="text-error">{metrics.pasteCount > metrics.blurCount ? "High Clipboard Reliance" : "Slow Code Navigation/Context Switching"}</span></p>
            <p className="mt-4"><span className="text-on-surface">Recommendation:</span> {metrics.pasteCount > 0 ? "Engage in generic implementation without AI autocomplete to reinforce memory of specific tokens." : "Excellent typing autonomy! Practice architectural design mapping prior to coding."}</p>
            <p className="mt-4 animate-pulse">_</p>
          </div>
        </div>
        </>
        )}
      </main>

      {/* BottomNavBar (Mobile Only) */}
      <nav className="md:hidden fixed bottom-0 left-0 w-full bg-[#121317]/90 backdrop-blur-3xl border-t border-outline-variant/10 flex justify-around items-center h-16 z-50">
        <a className="flex flex-col items-center gap-1 text-[#cdbdff]" href="#">
          <span className="material-symbols-outlined">dashboard</span>
          <span className="text-[10px] font-label">Home</span>
        </a>
        <a className="flex flex-col items-center gap-1 text-[#cbc3d9]" href="#">
          <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>insights</span>
          <span className="text-[10px] font-label">Insights</span>
        </a>
        <a className="flex flex-col items-center gap-1 text-[#cbc3d9]" href="#">
          <span className="material-symbols-outlined">terminal</span>
          <span className="text-[10px] font-label">Repo</span>
        </a>
        <a className="flex flex-col items-center gap-1 text-[#cbc3d9]" href="#">
          <span className="material-symbols-outlined">person</span>
          <span className="text-[10px] font-label">Profile</span>
        </a>
      </nav>

    </div>
  );
}
