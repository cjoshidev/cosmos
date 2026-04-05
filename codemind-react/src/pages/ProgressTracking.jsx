import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

export default function ProgressTracking() {
  const navigate = useNavigate();
  return (
    <div className="w-full flex-grow">
      
{/* Top Navigation Anchor */}
<header className="bg-[#121317] dark:bg-[#121317] font-['Space_Grotesk'] tracking-tight w-full top-0 sticky z-50 shadow-[0_40px_40px_0_rgba(205,189,255,0.06)]">
<nav className="flex justify-between items-center px-8 h-16 w-full max-w-[1440px] mx-auto">
<div className="flex items-center gap-8">
<span className="text-xl font-bold tracking-tighter text-white">CodeMind AI</span>
<div className="hidden md:flex gap-6 items-center">
<a className="text-[#cbc3d9] dark:text-[#cbc3d9] hover:text-white transition-colors" href="#">Tests</a>
<a className="text-[#6200EE] dark:text-[#cdbdff] font-bold border-b-2 border-[#6200EE] pb-1" href="#">Analytics</a>
<a className="text-[#cbc3d9] dark:text-[#cbc3d9] hover:text-white transition-colors" href="#">Plan</a>
</div>
</div>
<div className="flex items-center gap-4">
<div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-surface-container-high">
<span className="material-symbols-outlined text-sm text-secondary">search</span>
<input className="bg-transparent border-none focus:ring-0 text-sm w-32 font-label" placeholder="Search..." type="text"/>
</div>
<button className="material-symbols-outlined p-2 rounded-xl text-on-surface-variant hover:bg-[#292a2e] transition-all duration-200">notifications</button>
<button className="material-symbols-outlined p-2 rounded-xl text-on-surface-variant hover:bg-[#292a2e] transition-all duration-200">settings</button>
<button className="bg-primary-container text-white px-5 py-2 rounded-xl font-headline font-bold text-sm hover:opacity-90 active:scale-95 duration-150">Deploy</button>
</div>
</nav>
</header>
<div className="flex min-h-screen">
{/* Side Navigation Anchor */}
<aside className="bg-[#121317] dark:bg-[#121317] font-['Manrope'] text-sm h-screen w-64 fixed left-0 border-r border-white/5 flex flex-col h-full py-6 z-40 hidden lg:flex">
<div className="px-6 mb-10">
<div className="flex items-center gap-3">
<div className="w-10 h-10 rounded-lg bg-primary-container flex items-center justify-center">
<span className="material-symbols-outlined text-white">developer_board</span>
</div>
<div>
<div className="font-bold text-white">Project Alpha</div>
<div className="text-[10px] text-on-surface-variant uppercase tracking-widest">v2.4.0-stable</div>
</div>
</div>
</div>
<div className="flex-1 px-4 space-y-1">
<a className="flex items-center gap-3 px-4 py-3 rounded-xl text-[#cbc3d9] hover:bg-[#1a1b20] transition-all duration-200 ease-in-out" href="#">
<span className="material-symbols-outlined" data-icon="dashboard">dashboard</span>
<span>Overview</span>
</a>
<a className="flex items-center gap-3 px-4 py-3 rounded-xl text-[#cbc3d9] hover:bg-[#1a1b20] transition-all duration-200 ease-in-out" href="#">
<span className="material-symbols-outlined" data-icon="account_tree">account_tree</span>
<span>Dependencies</span>
</a>
<a className="flex items-center gap-3 px-4 py-3 rounded-xl text-[#cbc3d9] hover:bg-[#1a1b20] transition-all duration-200 ease-in-out" href="#">
<span className="material-symbols-outlined" data-icon="security">security</span>
<span>Vulnerabilities</span>
</a>
<a className="flex items-center gap-3 px-4 py-3 rounded-xl bg-[#1f1f24] text-white border-r-2 border-[#6200EE] transition-all duration-200 ease-in-out" href="#">
<span className="material-symbols-outlined" data-icon="history">history</span>
<span>History</span>
</a>
</div>
<div className="px-4 pt-6 mt-6 border-t border-white/5 space-y-1">
<a className="flex items-center gap-3 px-4 py-3 rounded-xl text-[#cbc3d9] hover:bg-[#1a1b20] transition-all duration-200 ease-in-out" href="#">
<span className="material-symbols-outlined" data-icon="description">description</span>
<span>Docs</span>
</a>
<a className="flex items-center gap-3 px-4 py-3 rounded-xl text-[#cbc3d9] hover:bg-[#1a1b20] transition-all duration-200 ease-in-out" href="#">
<span className="material-symbols-outlined" data-icon="help">help</span>
<span>Support</span>
</a>
</div>
</aside>
{/* Main Content Canvas */}
<main className="flex-1 lg:ml-64 p-8 bg-surface">
<div className="max-w-6xl mx-auto space-y-8">
{/* Page Header */}
<div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
<div className="space-y-1">
<h1 className="text-4xl md:text-5xl font-headline font-bold text-white tracking-tight">AI Dependency Analyzer</h1>
<p className="text-on-surface-variant font-medium">Cognitive Load Tracking &amp; Synthetic Intel Dashboard</p>
</div>
<div className="flex items-center gap-4">
<div className="flex flex-col items-end">
<span className="text-[10px] text-on-surface-variant font-label uppercase tracking-widest">Last Analysis</span>
<span className="text-secondary font-bold font-headline">02:45:12 UTC</span>
</div>
<div className="h-10 w-px bg-outline-variant/30"></div>
<button className="bg-surface-container-high text-on-surface border border-outline-variant/20 px-4 py-2 rounded-xl flex items-center gap-2 hover:bg-surface-container-highest transition-all duration-200">
<span className="material-symbols-outlined text-sm">download</span>
<span className="text-sm font-label">Export Data</span>
</button>
</div>
</div>
{/* Stats Grid (Bento Style) */}
<div className="grid grid-cols-1 md:grid-cols-12 gap-6">
{/* Main Trend Chart Card */}
<div className="md:col-span-8 glass-panel rounded-xl border border-outline-variant/10 p-6 flex flex-col gap-6 relative overflow-hidden">
<div className="absolute top-0 right-0 w-64 h-64 bg-primary-container/10 blur-[100px] -z-10 rounded-full"></div>
<div className="flex items-center justify-between">
<div>
<h3 className="font-headline font-bold text-xl text-white">AI Dependency Score</h3>
<p className="text-sm text-on-surface-variant">Cognitive shift over the last 30 days</p>
</div>
<div className="flex gap-2">
<span className="px-3 py-1 rounded bg-surface-container text-xs font-label text-on-surface">30 Days</span>
<span className="px-3 py-1 rounded hover:bg-surface-container text-xs font-label text-on-surface-variant cursor-pointer transition-all">90 Days</span>
</div>
</div>
{/* Pseudo Line Chart Visualization */}
<div className="h-64 w-full flex items-end justify-between gap-1 relative">
<svg className="absolute inset-0 w-full h-full overflow-visible" preserveaspectratio="none">
<defs>
<lineargradient id="line-grad" x1="0%" x2="0%" y1="0%" y2="100%">
<stop offset="0%" style={{stopColor: '#cdbdff', stopOpacity: '0.5'}}></stop>
<stop offset="100%" style={{stopColor: '#cdbdff', stopOpacity: '0'}}></stop>
</lineargradient>
</defs>
<path d="M0 160 Q 50 140, 100 150 T 200 100 T 300 120 T 400 60 T 500 80 T 600 40 T 700 70 T 800 30" fill="transparent" stroke="#cdbdff" strokeWidth="3"></path>
<path d="M0 160 Q 50 140, 100 150 T 200 100 T 300 120 T 400 60 T 500 80 T 600 40 T 700 70 T 800 30 V 256 H 0 Z" fill="url(#line-grad)"></path>
{/* Points */}
<circle cx="400" cy="60" fill="#cdbdff" r="4"></circle>
<circle cx="800" cy="30" fill="#00affe" r="4"></circle>
</svg>
{/* Y Axis Markers */}
<div className="absolute left-0 h-full flex flex-col justify-between text-[10px] text-on-surface-variant/40 font-label pointer-events-none">
<span>100%</span>
<span>75%</span>
<span>50%</span>
<span>25%</span>
<span>0%</span>
</div>
</div>
<div className="flex justify-between text-[10px] text-on-surface-variant uppercase tracking-widest font-label mt-2">
<span>April 01</span>
<span>April 10</span>
<span>April 20</span>
<span>Current</span>
</div>
</div>
{/* Streak Counter Widget */}
<div className="md:col-span-4 bg-primary-container rounded-xl p-6 flex flex-col justify-between relative overflow-hidden">
<div className="absolute -right-4 -top-4">
<span className="material-symbols-outlined text-[120px] text-white/10 rotate-12">local_fire_department</span>
</div>
<div className="space-y-1">
<span className="text-xs font-label uppercase tracking-widest text-primary-fixed-dim">Status: Unshackled</span>
<h3 className="text-3xl font-headline font-extrabold text-white leading-none">14 Day Streak</h3>
<p className="text-sm text-primary-fixed-dim/80">No AI code assistance used.</p>
</div>
<div className="mt-8 flex items-end justify-between">
<div className="flex -space-x-2">
<div className="w-8 h-8 rounded-full bg-secondary-container border-2 border-primary-container flex items-center justify-center">
<span className="material-symbols-outlined text-sm text-white">bolt</span>
</div>
<div className="w-8 h-8 rounded-full bg-tertiary-container border-2 border-primary-container flex items-center justify-center">
<span className="material-symbols-outlined text-sm text-white">psychology</span>
</div>
<div className="w-8 h-8 rounded-full bg-surface-container-highest border-2 border-primary-container flex items-center justify-center">
<span className="text-[10px] font-bold text-white">+5</span>
</div>
</div>
<span className="text-[10px] font-bold bg-white/20 px-2 py-1 rounded uppercase">Master Tier</span>
</div>
</div>
{/* Weekly Improvement Card */}
<div className="md:col-span-4 glass-panel rounded-xl border border-outline-variant/10 p-6 flex flex-col gap-2">
<div className="flex items-center gap-3 mb-2">
<div className="w-10 h-10 rounded-full bg-secondary/10 flex items-center justify-center">
<span className="material-symbols-outlined text-secondary">trending_up</span>
</div>
<h4 className="font-headline font-bold text-lg">Weekly Growth</h4>
</div>
<div className="flex items-baseline gap-2">
<span className="text-4xl font-headline font-bold text-white text-glow-primary">+12%</span>
<span className="text-sm text-on-surface-variant font-label">Cognitive Recall</span>
</div>
<div className="mt-4 h-1.5 w-full bg-surface-container-highest rounded-full overflow-hidden">
<div className="h-full bg-secondary rounded-full w-[12%]"></div>
</div>
<p className="text-[11px] text-on-surface-variant/70 mt-2">Comparison vs Previous Period (Mar 24 - Mar 31)</p>
</div>
{/* Milestones Bento Section */}
<div className="md:col-span-8 glass-panel rounded-xl border border-outline-variant/10 p-6">
<div className="flex items-center justify-between mb-8">
<h4 className="font-headline font-bold text-xl text-white">Operational Milestones</h4>
<a className="text-xs text-primary font-bold hover:underline" href="#">View All Roadmap</a>
</div>
<div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
{/* Milestone 1 */}
<div className="flex gap-4">
<div className="relative shrink-0">
<div className="w-12 h-12 rounded-xl bg-surface-container-highest flex items-center justify-center border border-outline-variant/20">
<span className="material-symbols-outlined text-primary" style={{fontVariationSettings: '\'FILL\' 1'}}>verified</span>
</div>
<div className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-secondary-container flex items-center justify-center border-2 border-surface">
<span className="material-symbols-outlined text-[10px] text-white">check</span>
</div>
</div>
<div>
<h5 className="text-sm font-bold text-white">Syntax Recall Level 2</h5>
<p className="text-xs text-on-surface-variant mt-1 leading-relaxed">Achieved 95% accuracy in native JS method implementation without documentation.</p>
<span className="text-[10px] font-label text-on-surface-variant/40 mt-2 block uppercase">Unlocked: 2 Days Ago</span>
</div>
</div>
{/* Milestone 2 */}
<div className="flex gap-4 opacity-75">
<div className="shrink-0">
<div className="w-12 h-12 rounded-xl bg-surface-container flex items-center justify-center border border-outline-variant/10 border-dashed">
<span className="material-symbols-outlined text-on-surface-variant/40">lock</span>
</div>
</div>
<div>
<h5 className="text-sm font-bold text-on-surface-variant">Architecture Autonomy</h5>
<p className="text-xs text-on-surface-variant/60 mt-1 leading-relaxed">Design a full system schema without AI brainstorming prompts.</p>
<div className="w-full h-1 bg-surface-container-highest rounded-full mt-3 overflow-hidden">
<div className="h-full bg-primary w-[65%]"></div>
</div>
<span className="text-[10px] font-label text-on-surface-variant/40 mt-1 block uppercase">Progress: 65%</span>
</div>
</div>
</div>
</div>
{/* Skill Distribution (Donut) */}
<div className="md:col-span-4 glass-panel rounded-xl border border-outline-variant/10 p-6 flex flex-col items-center justify-center text-center gap-4">
<div className="relative w-32 h-32 flex items-center justify-center">
<svg className="w-full h-full -rotate-90">
<circle className="text-surface-container-highest" cx="64" cy="64" fill="transparent" r="58" stroke="currentColor" strokeWidth="10"></circle>
<circle className="text-primary" cx="64" cy="64" fill="transparent" r="58" stroke="currentColor" stroke-dasharray="364.4" stroke-dashoffset="109.3" strokeWidth="10"></circle>
<circle className="text-secondary" cx="64" cy="64" fill="transparent" r="58" stroke="currentColor" stroke-dasharray="364.4" stroke-dashoffset="291.5" strokeWidth="10"></circle>
</svg>
<div className="absolute inset-0 flex flex-col items-center justify-center">
<span className="text-2xl font-headline font-extrabold text-white">70%</span>
<span className="text-[9px] font-label uppercase text-on-surface-variant tracking-widest">Autonomy</span>
</div>
</div>
<div className="w-full space-y-2 mt-2">
<div className="flex items-center justify-between text-xs">
<div className="flex items-center gap-2">
<span className="w-2 h-2 rounded-full bg-primary"></span>
<span className="text-on-surface-variant">Logic Drafting</span>
</div>
<span className="text-white font-bold">45%</span>
</div>
<div className="flex items-center justify-between text-xs">
<div className="flex items-center gap-2">
<span className="w-2 h-2 rounded-full bg-secondary"></span>
<span className="text-on-surface-variant">Refactoring</span>
</div>
<span className="text-white font-bold">25%</span>
</div>
</div>
</div>
{/* Code Insights Terminal Widget */}
<div className="md:col-span-8 bg-surface-container-lowest border border-outline-variant/10 rounded-xl overflow-hidden">
<div className="bg-surface-container px-4 py-2 flex items-center gap-2">
<div className="flex gap-1.5">
<div className="w-2.5 h-2.5 rounded-full bg-red-500/30"></div>
<div className="w-2.5 h-2.5 rounded-full bg-yellow-500/30"></div>
<div className="w-2.5 h-2.5 rounded-full bg-green-500/30"></div>
</div>
<span className="text-[10px] text-on-surface-variant font-label ml-4">codemind_v2.4 --analyze-cognitive-load</span>
</div>
<div className="p-6 font-mono text-sm space-y-4">
<div className="flex gap-4">
<span className="text-secondary-fixed-dim">[INFO]</span>
<span className="text-on-surface-variant">Detected reduction in 'Copilot' tab switching by <span className="text-white font-bold">24%</span> this week.</span>
</div>
<div className="flex gap-4">
<span className="text-primary">[RECALL]</span>
<span className="text-on-surface-variant">Mastery of <span className="text-white font-bold">React.useEffect</span> dependencies confirmed via manual linting.</span>
</div>
<div className="flex gap-4">
<span className="text-error">[CRITICAL]</span>
<span className="text-on-surface-variant">Deep reliance on AI for 'RegEx' generation still detected. Suggested drill: <span className="text-secondary underline underline-offset-4 cursor-pointer">Pattern Mastery Module</span>.</span>
</div>
<div className="pt-4 animate-pulse">
<span className="text-secondary">_</span>
</div>
</div>
</div>
</div>
</div>
</main>
</div>
{/* Background Decoration */}
<div className="fixed top-0 left-0 w-full h-full -z-50 pointer-events-none">
<div className="absolute top-[10%] left-[5%] w-[400px] h-[400px] bg-primary-container/5 blur-[120px] rounded-full"></div>
<div className="absolute bottom-[10%] right-[5%] w-[500px] h-[500px] bg-secondary-container/5 blur-[150px] rounded-full"></div>
</div>

    </div>
  );
}
