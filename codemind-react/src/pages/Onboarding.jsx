import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

export default function Onboarding() {
  const navigate = useNavigate();
  return (
    <div className="w-full flex-grow">
      
{/* Hero Ambient Background */}
<div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
<div className="absolute -top-[10%] -left-[10%] w-[40%] h-[40%] bg-primary-container opacity-10 blur-[120px] rounded-full"></div>
<div className="absolute top-[20%] -right-[5%] w-[30%] h-[30%] bg-secondary-container opacity-10 blur-[120px] rounded-full"></div>
</div>
{/* Main Content Canvas */}
<main className="flex-grow flex items-center justify-center px-6 py-12">
<div className="max-w-xl w-full">
{/* Logo Section (Centered for Onboarding) */}
<div className="flex justify-center mb-10">
<div className="flex items-center gap-2">
<span className="material-symbols-outlined text-primary text-3xl" style={{fontVariationSettings: '\'FILL\' 1'}}>psychology</span>
<h1 className="font-headline font-bold text-2xl tracking-tighter text-white">CodeMind</h1>
</div>
</div>
{/* Onboarding Card */}
<div className="glass-panel rounded-full p-8 md:p-12 shadow-2xl relative overflow-hidden group">
{/* Subtle Top Edge Highlight */}
<div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-surface-bright/40 to-transparent"></div>
{/* Header Content */}
<div className="mb-10 text-center">
<div className="flex justify-between items-center mb-6">
<span className="font-label text-xs uppercase tracking-widest text-on-surface-variant font-semibold">Step 1 of 3</span>
<div className="flex gap-1.5">
<div className="h-1 w-8 rounded-full bg-primary shadow-[0_0_8px_rgba(205,189,255,0.4)]"></div>
<div className="h-1 w-8 rounded-full bg-surface-variant"></div>
<div className="h-1 w-8 rounded-full bg-surface-variant"></div>
</div>
</div>
<h2 className="font-headline text-3xl md:text-4xl font-bold tracking-tight text-on-surface mb-3">
                        Let’s measure your coding brain
                    </h2>
<p className="text-on-surface-variant text-lg leading-relaxed">
                        Complete your profile to customize your technical assessment journey.
                    </p>
</div>
{/* Form */}
<form className="space-y-8">
{/* Name Input */}
<div className="space-y-2">
<label className="font-label text-sm font-medium text-on-surface-variant ml-1" htmlFor="name">Full Name</label>
<input className="w-full bg-surface-container-lowest border-none ring-1 ring-outline-variant/20 focus:ring-2 focus:ring-primary/50 rounded-xl px-4 py-3.5 text-on-surface placeholder:text-outline transition-all outline-none" id="name" placeholder="John Doe" type="text"/>
</div>
{/* Experience Dropdown */}
<div className="space-y-2">
<label className="font-label text-sm font-medium text-on-surface-variant ml-1" htmlFor="experience">Experience level</label>
<div className="relative">
<select className="w-full appearance-none bg-surface-container-lowest border-none ring-1 ring-outline-variant/20 focus:ring-2 focus:ring-primary/50 rounded-xl px-4 py-3.5 text-on-surface transition-all outline-none cursor-pointer" id="experience">
<option value="beginner">Beginner</option>
<option value="intermediate">Intermediate</option>
<option value="senior">Senior</option>
</select>
<span className="material-symbols-outlined absolute right-4 top-1/2 -translate-y-1/2 text-on-surface-variant pointer-events-none">expand_more</span>
</div>
</div>
{/* Primary Language (Chips) */}
<div className="space-y-3">
<label className="font-label text-sm font-medium text-on-surface-variant ml-1">Primary language</label>
<div className="flex flex-wrap gap-2">
<button className="px-4 py-2 rounded-xl bg-secondary-container text-on-secondary-container text-sm font-semibold border border-secondary/20 shadow-[0_0_15px_rgba(0,175,254,0.15)]" type="button" onClick={() => navigate('/test-intro')}>JavaScript</button>
<button className="px-4 py-2 rounded-xl bg-surface-variant text-on-surface-variant text-sm font-medium hover:bg-surface-container-high transition-colors" type="button">Python</button>
<button className="px-4 py-2 rounded-xl bg-surface-variant text-on-surface-variant text-sm font-medium hover:bg-surface-container-high transition-colors" type="button">Go</button>
<button className="px-4 py-2 rounded-xl bg-surface-variant text-on-surface-variant text-sm font-medium hover:bg-surface-container-high transition-colors" type="button">Rust</button>
<button className="px-4 py-2 rounded-xl bg-surface-variant text-on-surface-variant text-sm font-medium hover:bg-surface-container-high transition-colors" type="button">TypeScript</button>
</div>
</div>
{/* Toggle: AI Tools */}
<div className="flex items-center justify-between p-4 bg-surface-container-low/50 rounded-xl ring-1 ring-outline-variant/10">
<div className="flex flex-col">
<span className="text-sm font-semibold text-on-surface">Do you use AI tools daily?</span>
<span className="text-xs text-on-surface-variant">Copilot, ChatGPT, or Cursor</span>
</div>
<button className="relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent bg-primary-container transition-colors duration-200 focus:outline-none ring-2 ring-offset-2 ring-offset-surface ring-primary/20" role="switch" type="button">
<span className="translate-x-5 pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200"></span>
</button>
</div>
{/* CTA */}
<div className="pt-4">
<button className="w-full bg-gradient-to-r from-primary-container to-secondary-container hover:scale-[1.01] active:scale-[0.98] transition-all py-4 rounded-full font-headline font-bold text-white text-lg flex items-center justify-center gap-2 shadow-lg shadow-primary-container/20 group" type="button">
                            Start Assessment
                            <span className="material-symbols-outlined transition-transform group-hover:translate-x-1">arrow_forward</span>
</button>
</div>
</form>
</div>
{/* Secondary Action */}
<div className="mt-8 text-center">
<button className="text-on-surface-variant hover:text-primary text-sm font-medium transition-colors">
                    Already have an account? Sign In
                </button>
</div>
</div>
</main>
{/* Shared Footer from JSON */}
<footer className="flex flex-col md:flex-row justify-between items-center w-full px-8 py-6 gap-4 border-t border-[#494456]/20 bg-[#121317]">
<span className="font-['Manrope'] text-sm text-[#cbc3d9]">© 2024 CodeMind Systems. Built for the neon architect.</span>
<div className="flex gap-6">
<a className="font-['Manrope'] text-sm text-[#cbc3d9] hover:text-[#6200EE] transition-opacity" href="#">Privacy</a>
<a className="font-['Manrope'] text-sm text-[#cbc3d9] hover:text-[#6200EE] transition-opacity" href="#">Terms</a>
<a className="font-['Manrope'] text-sm text-[#cbc3d9] hover:text-[#6200EE] transition-opacity" href="#">Security</a>
</div>
</footer>

    </div>
  );
}
