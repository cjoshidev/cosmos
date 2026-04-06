import React from 'react';
import { useNavigate } from 'react-router-dom';

export default function RecoveryPlan() {
  const navigate = useNavigate();
  return (
    <div className="w-full flex-grow">
      
{/* TopAppBar */}
<header className="w-full top-0 sticky z-50 bg-[#121317] dark:bg-[#121317] bg-[#1a1b20] h-16">
<div className="flex justify-between items-center px-8 h-16 w-full max-w-screen-2xl mx-auto">
<div className="text-2xl font-bold tracking-tighter text-white font-['Space_Grotesk'] tracking-tight">CodeMind</div>
<nav className="hidden md:flex items-center gap-8 font-['Space_Grotesk'] tracking-tight">
<a className="text-[#cbc3d9] hover:text-white transition-colors cursor-pointer" onClick={() => navigate('/dashboard')}>Dashboard</a>
<a className="text-white border-b-2 border-[#6200EE] pb-1 cursor-pointer" onClick={() => navigate('/recovery')}>Training</a>
<a className="text-[#cbc3d9] hover:text-white transition-colors cursor-pointer" onClick={() => navigate('/dashboard')}>Analytics</a>
</nav>
<div className="flex items-center gap-4">
<button className="material-symbols-outlined text-[#cbc3d9] hover:text-[#cdbdff] transition-all scale-95 duration-200">notifications</button>
<button className="material-symbols-outlined text-[#cbc3d9] hover:text-[#cdbdff] transition-all scale-95 duration-200">settings</button>
<div className="w-8 h-8 rounded-full overflow-hidden border border-outline-variant/30">
<img alt="User profile" data-alt="close-up portrait of a tech professional with soft blue terminal lighting reflecting on their face, professional and focused aesthetic" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCyAgrcgfRQxZORJ40YFJ4k51dsOk3gP5tlFaQJCcnVgEg4BYG64kjTxI_lWwi8JjHdTUeixjLZOWXyyIrBwd8rv4rkct_H9ZJGHoOLEkZPWsWUJORsQ1jWX6fzvfzKv5MN7hogrmPKDAVFznYacpuQJ5mQ9VVPjKqcME9LF4te1Swm7yAa3FZf00cY7yI7h2_tLt23dN-wxhzqqMJQ8SVoGicAml72CvR7M3_-9MaT3-IGxh1ti4UKd0q_HWGSVA0dbG_lw0SOuw"/>
</div>
</div>
</div>
</header>
<div className="flex min-h-[calc(100vh-64px)] w-full max-w-screen-2xl mx-auto">
{/* SideNavBar */}
<aside className="h-[calc(100vh-64px)] w-64 sticky top-16 hidden md:flex flex-col p-4 gap-2 bg-[#121317] border-r border-[#494456]/20 shadow-[40px_0_40px_rgba(104,33,223,0.06)] font-['Manrope'] antialiased">
<div className="mb-6 px-4">
<div className="flex items-center gap-3 mb-2">
<div className="w-10 h-10 rounded-lg bg-surface-container-highest flex items-center justify-center">
<span className="material-symbols-outlined text-primary">psychology</span>
</div>
<div>
<div className="text-sm font-bold text-white leading-tight">Senior Dev Track</div>
<div className="text-xs text-on-surface-variant">84% Progress</div>
</div>
</div>
</div>
<nav className="flex flex-col gap-1">
<a className="text-[#cbc3d9] hover:bg-[#1f1f24] rounded-lg px-4 py-3 flex items-center gap-3 hover:translate-x-1 duration-300 cursor-pointer" onClick={() => navigate('/dashboard')}>
<span className="material-symbols-outlined">map</span> Roadmap
                </a>
<a className="bg-[#292a2e] text-white font-semibold rounded-lg px-4 py-3 flex items-center gap-3 hover:translate-x-1 duration-300 cursor-pointer" onClick={() => navigate('/recovery')}>
<span className="material-symbols-outlined">bolt</span> Daily Drill
                </a>
<a className="text-[#cbc3d9] hover:bg-[#1f1f24] rounded-lg px-4 py-3 flex items-center gap-3 hover:translate-x-1 duration-300 cursor-pointer" onClick={() => navigate('/recovery')}>
<span className="material-symbols-outlined">calendar_view_week</span> Weekly Sprints
                </a>
<a className="text-[#cbc3d9] hover:bg-[#1f1f24] rounded-lg px-4 py-3 flex items-center gap-3 hover:translate-x-1 duration-300 cursor-pointer" onClick={() => navigate('/methodology')}>
<span className="material-symbols-outlined">menu_book</span> Knowledge Base
                </a>
<a className="text-[#cbc3d9] hover:bg-[#1f1f24] rounded-lg px-4 py-3 flex items-center gap-3 hover:translate-x-1 duration-300 cursor-pointer" onClick={() => navigate('/')}>
<span className="material-symbols-outlined text-primary" style={{fontVariationSettings: "'FILL' 1"}}>home</span> Home
                </a>
</nav>
<div className="mt-auto p-4">
<button className="w-full py-3 bg-gradient-to-r from-primary-container to-secondary-container text-white font-bold rounded-xl shadow-lg shadow-primary-container/20 active:scale-95 transition-transform">
                    Start Training
                </button>
</div>
</aside>
{/* Main Content Area */}
<main className="flex-1 p-6 md:p-12 bg-surface-container-low overflow-y-auto no-scrollbar">
{/* Hero Header */}
<section className="max-w-4xl mx-auto mb-16 relative">
<div className="absolute -top-20 -left-20 w-64 h-64 bg-primary-container/10 blur-[100px] rounded-full"></div>
<div className="relative z-10">
<h1 className="text-5xl md:text-6xl font-headline font-bold text-white tracking-tighter mb-4">
                        Your Recovery Plan
                    </h1>
<p className="text-xl text-on-surface-variant font-medium tracking-wide">
                        Break the cycle. <span className="text-secondary">Reclaim your logic.</span>
</p>
</div>
</section>
{/* Bento Grid Layout */}
<div className="grid grid-cols-1 md:grid-cols-12 gap-6 max-w-6xl mx-auto">
{/* Progress Tracker (Large Card) */}
<div className="md:col-span-8 glass-card border border-outline-variant/10 rounded-full p-8 flex flex-col justify-center items-center relative overflow-hidden group">
<div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-secondary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
<div className="relative w-64 h-64 md:w-80 md:h-80 mb-8">
<svg className="w-full h-full transform -rotate-90">
<circle className="text-surface-container-highest" cx="50%" cy="50%" fill="transparent" r="45%" stroke="currentColor" strokeWidth="12"></circle>
<circle cx="50%" cy="50%" fill="transparent" r="45%" stroke="url(#recoveryGradient)" strokeDasharray="283" strokeDashoffset="164" strokeLinecap="round" strokeWidth="12"></circle>
<defs>
<linearGradient id="recoveryGradient" x1="0%" x2="100%" y1="0%" y2="0%">
<stop offset="0%" style={{stopColor: '#5d21df'}}></stop>
<stop offset="100%" style={{stopColor: '#00affe'}}></stop>
</linearGradient>
</defs>
</svg>
<div className="absolute inset-0 flex flex-col items-center justify-center text-center">
<span className="text-sm font-label uppercase tracking-[0.2em] text-on-surface-variant mb-1">Overall</span>
<span className="text-6xl font-headline font-bold text-white leading-none">42%</span>
<span className="text-sm font-label text-secondary mt-2">Logic Recovery</span>
</div>
</div>
<div className="flex gap-8 w-full justify-center">
<div className="text-center">
<div className="text-xs font-label text-on-surface-variant uppercase mb-1">Current Streak</div>
<div className="text-2xl font-headline font-bold text-white">12 Days</div>
</div>
<div className="w-px h-10 bg-outline-variant/20"></div>
<div className="text-center">
<div className="text-xs font-label text-on-surface-variant uppercase mb-1">Modules Passed</div>
<div className="text-2xl font-headline font-bold text-white">08/19</div>
</div>
</div>
</div>
{/* Contextual Terminal Image */}
<div className="md:col-span-4 rounded-full overflow-hidden border border-outline-variant/20 relative group">
<img alt="Code terminal" className="w-full h-full object-cover grayscale opacity-60 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700" data-alt="high contrast macro shot of a code terminal window with violet and cyan syntax highlighting on a dark screen with bokeh lights" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAnMQJmWkVqN2WfCYwZ2oVOqiznmDT-Y_ZizcVSdi99lz2FmoX_RMhqxIYPQ6OqJYe2_eTA5IJaCCI911PnuaXAlXnzKHKjisnigObXLPa-HzOtg5fZN_COadgX6vKtVd7bpPACL6rExb36B5ba-hi2BlAMDTQcVTiJsk1ZJue0FkjFvbpNwn8gmfW0OehCE9WJrZ9b-bTJzqp-hGbimq35e676Xxre_j4CVkr23I2fY54zO9-tGNyFF1-efs_GnlVP-Uynuz8u5A"/>
<div className="absolute inset-0 bg-gradient-to-t from-surface to-transparent opacity-80"></div>
<div className="absolute bottom-6 left-6 right-6">
<div className="inline-flex items-center px-2 py-1 bg-primary/20 border border-primary/30 rounded-lg mb-2">
<span className="material-symbols-outlined text-[12px] mr-1 text-primary">terminal</span>
<span className="text-[10px] font-label text-primary font-bold uppercase tracking-widest">Active Core</span>
</div>
<p className="text-sm text-on-surface leading-tight font-medium">Neural pathways restructuring...</p>
</div>
</div>
{/* Daily Exercises */}
<div className="md:col-span-6 surface-container rounded-full p-8 border-t border-surface-bright/20">
<div className="flex items-center justify-between mb-8">
<h3 className="text-2xl font-headline font-bold text-white">Daily Exercises</h3>
<span className="text-xs font-label text-secondary bg-secondary/10 px-3 py-1 rounded-full">TODAY</span>
</div>
<div className="space-y-4">
<label className="flex items-center gap-4 group cursor-pointer p-4 rounded-xl hover:bg-surface-container-high transition-colors">
<div className="w-6 h-6 border-2 border-outline-variant rounded-lg flex items-center justify-center group-hover:border-primary transition-colors">
<input className="hidden peer" type="checkbox"/>
<span className="material-symbols-outlined text-sm text-white opacity-0 peer-checked:opacity-100">check</span>
</div>
<div className="flex flex-col">
<span className="text-on-surface font-medium group-hover:text-white transition-colors">Solve 2 problems without AI</span>
<span className="text-xs text-on-surface-variant font-label">Algorithmic focus • 45 min</span>
</div>
</label>
<label className="flex items-center gap-4 group cursor-pointer p-4 rounded-xl hover:bg-surface-container-high transition-colors">
<div className="w-6 h-6 border-2 border-primary bg-primary-container rounded-lg flex items-center justify-center">
<input checked="" className="hidden peer" type="checkbox"/>
<span className="material-symbols-outlined text-sm text-white peer-checked:opacity-100">check</span>
</div>
<div className="flex flex-col">
<span className="text-on-surface-variant line-through font-medium">15 min Syntax Recall Drill</span>
<span className="text-xs text-on-surface-variant font-label">Completed • 09:30 AM</span>
</div>
</label>
<label className="flex items-center gap-4 group cursor-pointer p-4 rounded-xl hover:bg-surface-container-high transition-colors">
<div className="w-6 h-6 border-2 border-outline-variant rounded-lg flex items-center justify-center group-hover:border-primary transition-colors">
<input className="hidden peer" type="checkbox"/>
<span className="material-symbols-outlined text-sm text-white opacity-0 peer-checked:opacity-100">check</span>
</div>
<div className="flex flex-col">
<span className="text-on-surface font-medium group-hover:text-white transition-colors">Architecture Whiteboarding</span>
<span className="text-xs text-on-surface-variant font-label">System Design • 30 min</span>
</div>
</label>
</div>
</div>
{/* Weekly Goals */}
<div className="md:col-span-6 surface-container rounded-full p-8 border-t border-surface-bright/20">
<div className="flex items-center justify-between mb-8">
<h3 className="text-2xl font-headline font-bold text-white">Weekly Goals</h3>
<span className="text-xs font-label text-on-surface-variant uppercase tracking-widest">Wk 04</span>
</div>
<div className="space-y-6">
<div className="bg-surface-container-low p-5 rounded-xl border border-outline-variant/10">
<div className="flex justify-between items-center mb-3">
<span className="text-on-surface font-medium">Debug 5 legacy modules</span>
<span className="text-xs font-label text-white bg-primary-container px-2 py-0.5 rounded">2/5</span>
</div>
<div className="w-full bg-surface-variant h-1.5 rounded-full overflow-hidden">
<div className="bg-primary w-[40%] h-full"></div>
</div>
</div>
<div className="bg-surface-container-low p-5 rounded-xl border border-outline-variant/10">
<div className="flex justify-between items-center mb-3">
<span className="text-on-surface font-medium">Complete 3 'No-AI' Challenges</span>
<span className="text-xs font-label text-on-surface-variant">0/3</span>
</div>
<div className="w-full bg-surface-variant h-1.5 rounded-full overflow-hidden">
<div className="bg-secondary w-[0%] h-full"></div>
</div>
</div>
<button className="w-full py-4 border-2 border-dashed border-outline-variant/30 rounded-xl text-on-surface-variant hover:border-primary/50 hover:text-primary transition-all flex items-center justify-center gap-2 group">
<span className="material-symbols-outlined group-hover:scale-110 transition-transform">add_circle</span>
<span className="font-bold">Add Custom Goal</span>
</button>
</div>
</div>
</div>
<div className="h-24 md:hidden"></div>
</main>
</div>
{/* BottomNavBar */}
<nav className="fixed bottom-0 left-0 w-full flex justify-around items-center px-4 py-3 md:hidden bg-[#121317]/70 backdrop-blur-xl border-t border-[#494456]/20 z-50 rounded-t-xl shadow-2xl shadow-[#6200EE]/10">
<a className="flex flex-col items-center justify-center text-[#cbc3d9] p-2 hover:text-white transition-colors active:scale-90 duration-150" href="#">
<span className="material-symbols-outlined">home</span>
<span className="text-[10px] font-['Inter'] uppercase tracking-widest mt-1">Home</span>
</a>
<a className="flex flex-col items-center justify-center text-white bg-[#5d21df] rounded-xl p-2 active:scale-90 duration-150" href="#">
<span className="material-symbols-outlined">checklist</span>
<span className="text-[10px] font-['Inter'] uppercase tracking-widest mt-1">Checklist</span>
</a>
<a className="flex flex-col items-center justify-center text-[#cbc3d9] p-2 hover:text-white transition-colors active:scale-90 duration-150" href="#">
<span className="material-symbols-outlined">monitoring</span>
<span className="text-[10px] font-['Inter'] uppercase tracking-widest mt-1">Stats</span>
</a>
<a className="flex flex-col items-center justify-center text-[#cbc3d9] p-2 hover:text-white transition-colors active:scale-90 duration-150" href="#">
<span className="material-symbols-outlined">person</span>
<span className="text-[10px] font-['Inter'] uppercase tracking-widest mt-1">Profile</span>
</a>
</nav>

    </div>
  );
}
