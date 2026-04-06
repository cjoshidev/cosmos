import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';

export default function AnalyticsDashboard() {
  const navigate = useNavigate();
  const { userState } = useAppContext();
  const score = userState.assessmentScore !== null ? Math.round(userState.assessmentScore) : 72;
  const metrics = userState.metrics;

  return (
    <div className="w-full flex-grow">
      
{/* TopNavBar */}
<nav className="flex justify-between items-center px-8 h-16 w-full fixed top-0 bg-[#121317]/70 backdrop-blur-3xl z-50 shadow-[0_40px_40px_0_rgba(205,189,255,0.06)]">
<div className="flex items-center gap-12">
<span className="text-2xl font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-[#5d21df] to-[#00affe] font-headline">CodeMind</span>
<div className="hidden md:flex gap-8">
<a className="font-headline font-bold tracking-tight text-[#cbc3d9] hover:text-[#cdbdff] transition-colors" href="#">Dashboard</a>
<a className="font-headline font-bold tracking-tight text-[#cdbdff] border-b-2 border-[#5d21df] pb-1" href="#">Benchmarks</a>
<a className="font-headline font-bold tracking-tight text-[#cbc3d9] hover:text-[#cdbdff] transition-colors" href="#">Team</a>
<a className="font-headline font-bold tracking-tight text-[#cbc3d9] hover:text-[#cdbdff] transition-colors" href="#">Docs</a>
</div>
</div>
<div className="flex items-center gap-6">
<span className="material-symbols-outlined text-[#cbc3d9] cursor-pointer hover:bg-[#292a2e] p-2 rounded-full transition-all">notifications</span>
<span className="material-symbols-outlined text-[#cbc3d9] cursor-pointer hover:bg-[#292a2e] p-2 rounded-full transition-all">settings</span>
<div className="w-8 h-8 rounded-full overflow-hidden bg-surface-container-high">
<img alt="User profile avatar" className="w-full h-full object-cover" data-alt="Portrait of a modern software engineer in a high-tech studio with soft neon blue lighting" src="https://lh3.googleusercontent.com/aida-public/AB6AXuB9MHK6THmlw589HxgJbtw6DUXDWyqJU4EQ7hl5QKdXFwVjxT5RqCpw60bas2uRTu5P8MY0aGixFEiqpWc9FNxaKCjl6frz_dVI4G2EBwo10Imq-52tOZO2dTUM72dt9PbgGo2iLOcKts_tfTQuK0-Rj1q_CZMVQKc_qjfaeiprFoNXC3uR3rUCyAIHKkvZRVbkq1ZI_0QZaPqtNkafW10eGBE5YWiub_Ktj6h-kBPE-BqAN733_1Pt-Q5g15ByFo0h7IzG1fKiyQ"/>
</div>
</div>
</nav>
{/* SideNavBar */}
<aside className="fixed left-0 top-0 h-screen flex flex-col pt-20 pb-8 bg-[#1a1b20] w-64 border-r border-[#494456]/20 transition-all duration-300 ease-in-out hidden lg:flex">
<div className="px-6 mb-8">
<h3 className="text-[#00affe] font-['Manrope'] text-sm font-medium uppercase tracking-widest opacity-60">Developer Engine</h3>
<p className="text-xs text-on-surface-variant">V2.4.0-Stable</p>
</div>
<nav className="flex-1 space-y-1">
<a className="flex items-center gap-4 px-6 py-3 text-[#cbc3d9] hover:bg-[#292a2e] transition-all cursor-pointer" onClick={() => navigate('/dashboard')}>
<span className="material-symbols-outlined">dashboard</span>
<span className="font-['Manrope'] text-sm font-medium">Overview</span>
</a>
<a className="flex items-center gap-4 px-6 py-3 text-[#cbc3d9] hover:bg-[#292a2e] transition-all cursor-pointer" onClick={() => navigate('/performance')}>
<span className="material-symbols-outlined">psychology</span>
<span className="font-['Manrope'] text-sm font-medium">Skill Matrix</span>
</a>
<a className="flex items-center gap-4 px-6 py-3 text-[#cdbdff] bg-gradient-to-r from-[#5d21df]/20 to-transparent border-l-4 border-[#5d21df] transition-all cursor-pointer" onClick={() => navigate('/dashboard')}>
<span className="material-symbols-outlined">insights</span>
<span className="font-['Manrope'] text-sm font-medium">AI Insights</span>
</a>
<a className="flex items-center gap-4 px-6 py-3 text-[#cbc3d9] hover:bg-[#292a2e] transition-all cursor-pointer" onClick={() => navigate('/recovery')}>
<span className="material-symbols-outlined">fitness_center</span>
<span className="font-['Manrope'] text-sm font-medium">Recovery Plan</span>
</a>
<a className="flex items-center gap-4 px-6 py-3 text-[#cbc3d9] hover:bg-[#292a2e] transition-all cursor-pointer" onClick={() => navigate('/results')}>
<span className="material-symbols-outlined">share</span>
<span className="font-['Manrope'] text-sm font-medium">Share Results</span>
</a>
</nav>
<div className="px-6 mb-8">
<button onClick={() => navigate('/onboarding')} className="w-full py-3 bg-gradient-to-r from-primary-container to-secondary-container text-white font-bold rounded-xl scale-95 active:scale-90 transition-transform duration-200 shadow-[0_0_15px_rgba(93,33,223,0.3)]">
                New Assessment
            </button>
</div>
<div className="mt-auto border-t border-outline-variant/20 pt-4">
<a className="flex items-center gap-4 px-6 py-3 text-[#cbc3d9] hover:bg-[#292a2e] transition-all cursor-pointer">
<span className="material-symbols-outlined">help_outline</span>
<span className="font-['Manrope'] text-sm font-medium">Support</span>
</a>
<a className="flex items-center gap-4 px-6 py-3 text-[#cbc3d9] hover:bg-[#292a2e] transition-all cursor-pointer" onClick={() => navigate('/')}>
<span className="material-symbols-outlined">logout</span>
<span className="font-['Manrope'] text-sm font-medium">Sign Out</span>
</a>
</div>
</aside>
{/* Main Canvas */}
<main className="lg:ml-64 pt-24 px-8 pb-12 min-h-screen bg-surface">
{/* Dashboard Header */}
<header className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
<div>
<h1 className="font-headline font-black text-4xl lg:text-5xl tracking-tight text-on-surface mb-2">AI Dependency</h1>
<p className="text-on-surface-variant text-lg">Detailed analysis of your interaction with LLM coding assistants.</p>
</div>
<div className="flex gap-3">
<div className="bg-surface-container px-4 py-2 rounded-xl flex items-center gap-2 text-sm font-label text-on-surface-variant">
<span className="material-symbols-outlined text-xs">calendar_today</span>
                    Last 30 Days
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
<circle cx="144" cy="144" fill="transparent" r="130" stroke="url(#gradient)" strokeDasharray="816" strokeDashoffset={816 - (816 * score / 100)} strokeLinecap="round" strokeWidth="16"></circle>
<defs>
<linearGradient id="gradient" x1="0%" x2="100%" y1="0%" y2="0%">
<stop offset="0%" style={{stopColor: '#5d21df'}}></stop>
<stop offset="100%" style={{stopColor: '#00affe'}}></stop>
</linearGradient>
</defs>
</svg>
<div className="absolute inset-0 flex flex-col items-center justify-center">
<span className="font-headline font-black text-8xl tracking-tighter">{score}</span>
<span className="text-on-surface-variant font-medium">Your Score</span>
</div>
</div>
<div className="mt-8">
<span className="bg-primary/10 text-primary-fixed px-6 py-2 rounded-full font-headline font-bold text-lg tracking-tight">High AI Dependency</span>
<p className="mt-4 text-on-surface-variant max-w-xs mx-auto text-sm leading-relaxed">
                            Your coding speed is 40% higher than average, but recall patterns suggest potential skill atrophy in syntax.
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
<span className="material-symbols-outlined text-secondary" style={{fontVariationSettings: '\'FILL\' 1'}}>bolt</span>
</div>
<div className="space-y-6">
<div className="space-y-2">
<div className="flex justify-between text-sm">
<span className="text-on-surface">Architectural Logic</span>
<span className="text-secondary font-bold">92%</span>
</div>
<div className="w-full bg-surface-container-lowest h-2 rounded-full overflow-hidden">
<div className="bg-secondary h-full rounded-full" style={{width: '92%'}}></div>
</div>
</div>
<div className="space-y-2">
<div className="flex justify-between text-sm">
<span className="text-on-surface">Debugging Complexity</span>
<span className="text-secondary font-bold">88%</span>
</div>
<div className="w-full bg-surface-container-lowest h-2 rounded-full overflow-hidden">
<div className="bg-secondary h-full rounded-full" style={{width: '88%'}}></div>
</div>
</div>
<div className="space-y-2">
<div className="flex justify-between text-sm">
<span className="text-on-surface">Refactoring Systems</span>
<span className="text-secondary font-bold">84%</span>
</div>
<div className="w-full bg-surface-container-lowest h-2 rounded-full overflow-hidden">
<div className="bg-secondary h-full rounded-full" style={{width: '84%'}}></div>
</div>
</div>
</div>
</div>
{/* Weaknesses */}
<div className="bg-surface-container-low p-8 rounded-full border border-outline-variant/5">
<div className="flex items-center justify-between mb-8">
<h3 className="font-headline font-bold text-xl">Weaknesses</h3>
<span className="material-symbols-outlined text-primary" style={{fontVariationSettings: '\'FILL\' 1'}}>warning</span>
</div>
<div className="space-y-6">
<div className="space-y-2">
<div className="flex justify-between text-sm">
<span className="text-on-surface">Syntax Recall</span>
<span className="text-primary font-bold">34%</span>
</div>
<div className="w-full bg-surface-container-lowest h-2 rounded-full overflow-hidden">
<div className="bg-primary h-full rounded-full" style={{width: '34%'}}></div>
</div>
</div>
<div className="space-y-2">
<div className="flex justify-between text-sm">
<span className="text-on-surface">Boilerplate Creation</span>
<span className="text-primary font-bold">42%</span>
</div>
<div className="w-full bg-surface-container-lowest h-2 rounded-full overflow-hidden">
<div className="bg-primary h-full rounded-full" style={{width: '42%'}}></div>
</div>
</div>
<div className="space-y-2">
<div className="flex justify-between text-sm">
<span className="text-on-surface">API Documentation Memory</span>
<span className="text-primary font-bold">28%</span>
</div>
<div className="w-full bg-surface-container-lowest h-2 rounded-full overflow-hidden">
<div className="bg-primary h-full rounded-full" style={{width: '28%'}}></div>
</div>
</div>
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
                            You rely heavily on AI for code recall. While productivity is up, your baseline knowledge of core library methods has decreased by 12% this quarter. Recommend "No-Pilot" sessions for CRUD tasks.
                        </p>
</div>
</div>
</div>
{/* Detailed Charts Section */}
<section className="md:col-span-12 lg:col-span-8 bg-surface-container-low p-8 rounded-full border border-outline-variant/5">
<div className="flex items-center justify-between mb-10">
<div>
<h3 className="font-headline font-bold text-2xl">Time vs Accuracy</h3>
<p className="text-on-surface-variant text-sm">Correlating prompt engineering effort with code reliability.</p>
</div>
<div className="flex items-center gap-4 text-xs font-label uppercase tracking-widest">
<div className="flex items-center gap-2"><span className="w-3 h-3 rounded-full bg-primary"></span> Time</div>
<div className="flex items-center gap-2"><span className="w-3 h-3 rounded-full bg-secondary"></span> Accuracy</div>
</div>
</div>
<div className="h-64 flex items-end gap-4 md:gap-8 px-4">
{/* Fake Bar Chart */}
<div className="flex-1 flex flex-col justify-end gap-2 group cursor-pointer">
<div className="w-full bg-primary/20 rounded-t-lg transition-all group-hover:bg-primary/40" style={{height: '45%'}}></div>
<div className="w-full bg-secondary/80 rounded-t-lg transition-all group-hover:bg-secondary" style={{height: '80%'}}></div>
<span className="text-[10px] text-center text-on-surface-variant mt-2 font-label">WK 1</span>
</div>
<div className="flex-1 flex flex-col justify-end gap-2 group cursor-pointer">
<div className="w-full bg-primary/20 rounded-t-lg transition-all group-hover:bg-primary/40" style={{height: '60%'}}></div>
<div className="w-full bg-secondary/80 rounded-t-lg transition-all group-hover:bg-secondary" style={{height: '75%'}}></div>
<span className="text-[10px] text-center text-on-surface-variant mt-2 font-label">WK 2</span>
</div>
<div className="flex-1 flex flex-col justify-end gap-2 group cursor-pointer">
<div className="w-full bg-primary/20 rounded-t-lg transition-all group-hover:bg-primary/40" style={{height: '35%'}}></div>
<div className="w-full bg-secondary/80 rounded-t-lg transition-all group-hover:bg-secondary" style={{height: '90%'}}></div>
<span className="text-[10px] text-center text-on-surface-variant mt-2 font-label">WK 3</span>
</div>
<div className="flex-1 flex flex-col justify-end gap-2 group cursor-pointer">
<div className="w-full bg-primary/20 rounded-t-lg transition-all group-hover:bg-primary/40" style={{height: '55%'}}></div>
<div className="w-full bg-secondary/80 rounded-t-lg transition-all group-hover:bg-secondary" style={{height: '85%'}}></div>
<span className="text-[10px] text-center text-on-surface-variant mt-2 font-label">WK 4</span>
</div>
<div className="flex-1 flex flex-col justify-end gap-2 group cursor-pointer">
<div className="w-full bg-primary/20 rounded-t-lg transition-all group-hover:bg-primary/40" style={{height: '70%'}}></div>
<div className="w-full bg-secondary/80 rounded-t-lg transition-all group-hover:bg-secondary" style={{height: '65%'}}></div>
<span className="text-[10px] text-center text-on-surface-variant mt-2 font-label">WK 5</span>
</div>
</div>
</section>
{/* AI vs No-AI Stats */}
<section className="md:col-span-12 lg:col-span-4 flex flex-col gap-6">
<div className="bg-surface-container-high p-8 rounded-full flex-1 relative overflow-hidden border border-outline-variant/10">
<div className="absolute top-0 right-0 p-4 opacity-10">
<span className="material-symbols-outlined text-8xl">bolt</span>
</div>
<h4 className="font-label text-xs uppercase tracking-widest text-secondary mb-6">AI Performance Boost</h4>
<div className="space-y-4">
<div className="flex items-center justify-between">
<span className="text-sm">With AI Assist</span>
<span className="font-headline font-bold text-xl">184 lines/hr</span>
</div>
<div className="flex items-center justify-between opacity-60">
<span className="text-sm">Manual Dev</span>
<span className="font-headline font-bold text-xl">72 lines/hr</span>
</div>
<div className="pt-4 border-t border-outline-variant/20">
<p className="text-2xl font-headline font-black text-secondary">+155% Velocity</p>
</div>
</div>
</div>
<div className="bg-surface-container-lowest p-8 rounded-full flex-1 border border-outline-variant/20">
<h4 className="font-label text-xs uppercase tracking-widest text-primary mb-6">Error Density Comparison</h4>
<div className="flex items-end gap-2 h-20">
<div className="flex-1 bg-surface-container rounded-t-md relative group">
<div className="absolute bottom-0 w-full bg-primary/40 rounded-t-md transition-all group-hover:bg-primary/60" style={{height: '40%'}}></div>
</div>
<div className="flex-1 bg-surface-container rounded-t-md relative group">
<div className="absolute bottom-0 w-full bg-secondary/40 rounded-t-md transition-all group-hover:bg-secondary/60" style={{height: '85%'}}></div>
</div>
</div>
<div className="flex justify-between mt-4 text-[10px] font-label text-on-surface-variant">
<span>MANUAL (4.2%)</span>
<span>AI GENERATED (1.8%)</span>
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
<p><span className="text-primary-fixed">warn:</span> Critical skill gap identified: <span className="text-error">{metrics.pasteCount > 0 ? "High Clipboard Reliance" : "Slow Code Navigation"}</span></p>
<p className="mt-4"><span className="text-on-surface">Recommendation:</span> Engage in "Dark Mode Implementation" without AI autocomplete to reinforce memory of color tokens and layout constraints. Current dependency is at 94% for this specific module.</p>
<p className="mt-4 animate-pulse">_</p>
</div>
</div>
</main>
{/* BottomNavBar (Mobile Only) */}
<nav className="md:hidden fixed bottom-0 left-0 w-full bg-[#121317]/90 backdrop-blur-3xl border-t border-outline-variant/10 flex justify-around items-center h-16 z-50">
<a className="flex flex-col items-center gap-1 text-[#cbc3d9]" href="#">
<span className="material-symbols-outlined">dashboard</span>
<span className="text-[10px] font-label">Home</span>
</a>
<a className="flex flex-col items-center gap-1 text-[#cdbdff]" href="#">
<span className="material-symbols-outlined" style={{fontVariationSettings: '\'FILL\' 1'}}>insights</span>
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
