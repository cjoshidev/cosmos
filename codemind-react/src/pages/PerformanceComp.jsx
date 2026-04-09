import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

export default function PerformanceComp() {
  const navigate = useNavigate();
  return (
    <div className="w-full flex-grow">

      {/* Top Navigation Bar */}
      <header className="bg-[#121317] dark:bg-[#121317] docked full-width top-0 z-50 bg-[#1a1b20] flat no shadows flex justify-between items-center px-8 h-16 w-full">
        <div className="flex items-center gap-8">
          <div className="text-2xl font-bold tracking-tighter text-white font-['Space_Grotesk'] tracking-tight">CodeMind</div>
          <nav className="hidden md:flex gap-6 items-center">
            <a className="text-[#cbc3d9] hover:text-white transition-colors duration-200 cursor-pointer active:scale-95 font-['Space_Grotesk'] tracking-tight" href="#">Dashboard</a>
            <a className="text-[#cdbdff] border-b-2 border-[#6200EE] pb-1 transition-colors duration-200 cursor-pointer active:scale-95 font-['Space_Grotesk'] tracking-tight" href="#">Assessments</a>
            <a className="text-[#cbc3d9] hover:text-white transition-colors duration-200 cursor-pointer active:scale-95 font-['Space_Grotesk'] tracking-tight" href="#">Benchmarks</a>
            <a className="text-[#cbc3d9] hover:text-white transition-colors duration-200 cursor-pointer active:scale-95 font-['Space_Grotesk'] tracking-tight" href="#">Analytics</a>
          </nav>
        </div>
        <div className="flex items-center gap-4">
          <div className="hidden md:flex items-center bg-surface-container-lowest px-3 py-1.5 rounded-xl border border-outline-variant/20 mr-4">
            <span className="material-symbols-outlined text-sm text-on-surface-variant mr-2">search</span>
            <input className="bg-transparent border-none focus:ring-0 text-sm w-48 text-on-surface" placeholder="Jump to assessment..." type="text" />
          </div>
          <div className="flex items-center gap-2 ml-2">
            <span className="material-symbols-outlined text-on-surface-variant hover:text-primary cursor-pointer p-2">notifications</span>
            <span className="material-symbols-outlined text-on-surface-variant hover:text-primary cursor-pointer p-2">settings</span>
            <div className="h-8 w-8 rounded-full overflow-hidden border border-outline-variant ml-2">
              <img alt="User profile avatar" className="h-full w-full object-cover" data-alt="Portrait of a young professional man in a clean studio setting with soft blue ambient lighting" src="https://lh3.googleusercontent.com/aida-public/AB6AXuC2ZDzjpR3_E_xevTiM_8Er_OU4meIMjuw4u6lbiruGT3Rs94VrKywrgGt45F0nhvZ3BJKd5ggDuglxJLeudulJH1E4FkR4_HzCo3YM-xwNRt90EQYP7DXBUP75ma7j78I7sNbQZR1kd-rz4glL8XzFtx6YC1XbXFt3uEjecb_bFQQ3Qxo4scgaMSuzw08DiOjVVBeY-JE9NXGPxcOCw3SFxkBSD1RBcuHiCWg2UD2Dwk9ajLtbE2BRyOKqRlWmtF3sdts1rFKovg" />
            </div>
          </div>
        </div>
      </header>
      <main className="max-w-7xl mx-auto px-8 pt-12 pb-24">
        {/* Breadcrumb & Header Info */}
        <div className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <div className="flex items-center gap-2 text-on-surface-variant font-label text-sm mb-2">
              <span className="material-symbols-outlined text-xs">history</span>
              <span>Test Result: #8421</span>
              <span className="mx-1">•</span>
              <span>Completed 12 mins ago</span>
            </div>
            <h1 className="font-headline text-5xl font-bold tracking-tight text-on-surface">Performance Comparison</h1>
          </div>
          <div className="flex gap-3">
            <button className="px-6 py-3 rounded-xl bg-surface-container-high text-on-surface border border-outline-variant/10 hover:bg-surface-container-highest transition-all flex items-center gap-2">
              <span className="material-symbols-outlined text-xl">share</span>
              <span className="font-semibold">Export Result</span>
            </button>
            <button className="px-6 py-3 rounded-xl bg-gradient-to-r from-primary-container to-secondary-container text-white font-bold hover:shadow-[0_0_20px_rgba(93,33,223,0.3)] transition-all flex items-center gap-2">
              <span className="material-symbols-outlined text-xl">rocket_launch</span>
              <span>Retest Pipeline</span>
            </button>
          </div>
        </div>
        {/* Main Comparison Split */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 relative">
          {/* Center Connector (Desktop) */}
          <div className="hidden lg:flex absolute left-1/2 top-0 bottom-0 -translate-x-1/2 w-px bg-gradient-to-b from-transparent via-outline-variant/30 to-transparent z-0"></div>
          {/* Left Card: WITH AI */}
          <section className="flex flex-col gap-6 relative z-10">
            <div className="flex items-center gap-4 mb-2">
              <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
                <span className="material-symbols-outlined text-primary" style={{ fontVariationSettings: '\'FILL\' 1' }}>auto_awesome</span>
              </div>
              <h2 className="font-headline text-2xl font-bold text-primary">With CodeMind AI</h2>
            </div>
            <div className="bg-surface-container border-t-2 border-primary-container/50 rounded-2xl p-8 transition-all hover:bg-surface-container-high group relative overflow-hidden">
              {/* Subtle Glow Texture */}
              <div className="absolute -right-20 -top-20 w-48 h-48 bg-primary/5 blur-[100px] rounded-full"></div>
              <div className="space-y-10">
                {/* Metric: Time */}
                <div className="flex justify-between items-center">
                  <div>
                    <p className="text-on-surface-variant font-label text-sm uppercase tracking-widest mb-1">Time Taken</p>
                    <p className="text-4xl font-headline font-bold text-on-surface">12m 45s</p>
                  </div>
                  <div className="text-right">
                    <span className="bg-secondary/10 text-secondary px-3 py-1 rounded-full text-sm font-bold flex items-center gap-1">
                      <span className="material-symbols-outlined text-xs">keyboard_double_arrow_down</span>
                      70% Faster
                    </span>
                  </div>
                </div>
                {/* Metric: Quality */}
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <p className="text-on-surface-variant font-label text-sm uppercase tracking-widest">Code Quality Score</p>
                    <p className="text-2xl font-headline font-bold text-secondary">94%</p>
                  </div>
                  <div className="h-2 w-full bg-surface-container-low rounded-full overflow-hidden">
                    <div className="h-full w-[94%] bg-gradient-to-r from-primary-container to-secondary-container"></div>
                  </div>
                </div>
                {/* Metric: Errors */}
                <div className="flex justify-between items-end">
                  <div>
                    <p className="text-on-surface-variant font-label text-sm uppercase tracking-widest mb-1">Errors</p>
                    <p className="text-3xl font-headline font-bold text-on-surface">2 <span className="text-on-surface-variant text-base font-medium">Fixed</span></p>
                  </div>
                  <div className="p-4 bg-surface-container-low rounded-xl border border-outline-variant/10">
                    <span className="material-symbols-outlined text-secondary" style={{ fontVariationSettings: '\'FILL\' 1' }}>verified</span>
                  </div>
                </div>
              </div>
            </div>
            {/* AI Code Snippet Peek */}
            <div className="bg-surface-container-lowest rounded-2xl border border-outline-variant/20 overflow-hidden">
              <div className="px-4 py-2 bg-surface-container-low flex items-center justify-between">
                <span className="text-xs font-label text-on-surface-variant">optimized_refactor.py</span>
                <div className="flex gap-1">
                  <div className="w-2 h-2 rounded-full bg-error/40"></div>
                  <div className="w-2 h-2 rounded-full bg-secondary/40"></div>
                  <div className="w-2 h-2 rounded-full bg-primary/40"></div>
                </div>
              </div>
              <div className="p-6 font-mono text-sm leading-relaxed text-[#948da2]">
                <p><span className="text-primary">def</span> <span className="text-secondary">process_stream</span>(data):</p>
                <p className="pl-4">results = [<span className="text-tertiary-fixed-dim">val</span> * 2 <span className="text-primary">for</span> val <span className="text-primary">in</span> data <span className="text-primary">if</span> val &gt; 0]</p>
                <p className="pl-4 text-secondary/60"># AI optimized via list comprehension</p>
                <p className="pl-4"><span className="text-primary">return</span> <span className="text-secondary">sum</span>(results)</p>
              </div>
            </div>
          </section>
          {/* Right Card: WITHOUT AI */}
          <section className="flex flex-col gap-6 relative z-10">
            <div className="flex items-center gap-4 mb-2">
              <div className="h-10 w-10 rounded-lg bg-surface-variant flex items-center justify-center">
                <span className="material-symbols-outlined text-on-surface-variant">person</span>
              </div>
              <h2 className="font-headline text-2xl font-bold text-on-surface-variant">Standard Manual</h2>
            </div>
            <div className="bg-surface-container border-t-2 border-error/30 rounded-2xl p-8 transition-all hover:bg-surface-container-high group relative">
              <div className="space-y-10">
                {/* Metric: Time */}
                <div className="flex justify-between items-center">
                  <div>
                    <p className="text-on-surface-variant font-label text-sm uppercase tracking-widest mb-1">Time Taken</p>
                    <p className="text-4xl font-headline font-bold text-on-surface-variant">42m 10s</p>
                  </div>
                  <div className="text-right">
                    <span className="bg-error/10 text-error px-3 py-1 rounded-full text-sm font-bold">
                      Manual Baseline
                    </span>
                  </div>
                </div>
                {/* Metric: Quality */}
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <p className="text-on-surface-variant font-label text-sm uppercase tracking-widest">Code Quality Score</p>
                    <p className="text-2xl font-headline font-bold text-error">82%</p>
                  </div>
                  <div className="h-2 w-full bg-surface-container-low rounded-full overflow-hidden">
                    <div className="h-full w-[82%] bg-error/40"></div>
                  </div>
                </div>
                {/* Metric: Errors */}
                <div className="flex justify-between items-end">
                  <div>
                    <p className="text-on-surface-variant font-label text-sm uppercase tracking-widest mb-1">Errors</p>
                    <p className="text-3xl font-headline font-bold text-on-surface">7 <span className="text-error text-base font-medium">Remaining</span></p>
                  </div>
                  <div className="p-4 bg-surface-container-low rounded-xl border border-outline-variant/10">
                    <span className="material-symbols-outlined text-error" style={{ fontVariationSettings: '\'FILL\' 1' }}>warning</span>
                  </div>
                </div>
              </div>
            </div>
            {/* Manual Code Snippet Peek */}
            <div className="bg-surface-container-lowest rounded-2xl border border-outline-variant/20 overflow-hidden opacity-60 grayscale hover:grayscale-0 transition-all">
              <div className="px-4 py-2 bg-surface-container-low flex items-center justify-between">
                <span className="text-xs font-label text-on-surface-variant">manual_legacy_v1.py</span>
              </div>
              <div className="p-6 font-mono text-sm leading-relaxed text-[#948da2]">
                <p><span className="text-on-surface/40">def</span> process(d):</p>
                <p className="pl-4">res = []</p>
                <p className="pl-4"><span className="text-on-surface/40">for</span> x <span className="text-on-surface/40">in</span> d:</p>
                <p className="pl-8">if x &gt; 0:</p>
                <p className="pl-12">res.append(x * 2)</p>
                <p className="pl-4">total = 0</p>
                <p className="pl-4 text-error/60"># Inefficient loop structure</p>
                <p className="pl-4"><span className="text-on-surface/40">return</span> total</p>
              </div>
            </div>
          </section>
        </div>
        {/* Data Visualization: Performance Delta */}
        <div className="mt-16 bg-surface-container-low rounded-[2rem] p-10 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-tr from-primary-container/5 via-transparent to-secondary-container/5 pointer-events-none"></div>
          <div className="flex flex-col items-center mb-12 text-center">
            <h3 className="font-headline text-3xl font-bold mb-3">Core Performance Delta</h3>
            <p className="text-on-surface-variant max-w-xl">CodeMind AI outperforms manual development across all four critical logic metrics by an average of 42%.</p>
          </div>
          {/* Custom Data Viz Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {/* Speed */}
            <div className="flex flex-col items-center gap-6 p-6 rounded-2xl bg-surface-container border border-outline-variant/10">
              <div className="relative w-24 h-24 flex items-center justify-center">
                <svg className="absolute inset-0 w-full h-full -rotate-90">
                  <circle className="text-surface-container-highest" cx="48" cy="48" fill="transparent" r="40" stroke="currentColor" strokeWidth="8"></circle>
                  <circle className="text-secondary" cx="48" cy="48" fill="transparent" r="40" stroke="currentColor" stroke-dasharray="251" stroke-dashoffset="25" strokeWidth="8"></circle>
                </svg>
                <span className="font-headline font-bold text-xl">+92%</span>
              </div>
              <span className="font-label font-medium uppercase tracking-widest text-xs text-on-surface-variant">Speed</span>
            </div>
            {/* Logic */}
            <div className="flex flex-col items-center gap-6 p-6 rounded-2xl bg-surface-container border border-outline-variant/10">
              <div className="relative w-24 h-24 flex items-center justify-center">
                <svg className="absolute inset-0 w-full h-full -rotate-90">
                  <circle className="text-surface-container-highest" cx="48" cy="48" fill="transparent" r="40" stroke="currentColor" strokeWidth="8"></circle>
                  <circle className="text-primary" cx="48" cy="48" fill="transparent" r="40" stroke="currentColor" stroke-dasharray="251" stroke-dashoffset="60" strokeWidth="8"></circle>
                </svg>
                <span className="font-headline font-bold text-xl">+74%</span>
              </div>
              <span className="font-label font-medium uppercase tracking-widest text-xs text-on-surface-variant">Logic</span>
            </div>
            {/* Syntax */}
            <div className="flex flex-col items-center gap-6 p-6 rounded-2xl bg-surface-container border border-outline-variant/10">
              <div className="relative w-24 h-24 flex items-center justify-center">
                <svg className="absolute inset-0 w-full h-full -rotate-90">
                  <circle className="text-surface-container-highest" cx="48" cy="48" fill="transparent" r="40" stroke="currentColor" strokeWidth="8"></circle>
                  <circle className="text-secondary" cx="48" cy="48" fill="transparent" r="40" stroke="currentColor" stroke-dasharray="251" stroke-dashoffset="40" strokeWidth="8"></circle>
                </svg>
                <span className="font-headline font-bold text-xl">+88%</span>
              </div>
              <span className="font-label font-medium uppercase tracking-widest text-xs text-on-surface-variant">Syntax</span>
            </div>
            {/* Optimization */}
            <div className="flex flex-col items-center gap-6 p-6 rounded-2xl bg-surface-container border border-outline-variant/10">
              <div className="relative w-24 h-24 flex items-center justify-center">
                <svg className="absolute inset-0 w-full h-full -rotate-90">
                  <circle className="text-surface-container-highest" cx="48" cy="48" fill="transparent" r="40" stroke="currentColor" strokeWidth="8"></circle>
                  <circle className="text-primary" cx="48" cy="48" fill="transparent" r="40" stroke="currentColor" stroke-dasharray="251" stroke-dashoffset="85" strokeWidth="8"></circle>
                </svg>
                <span className="font-headline font-bold text-xl">+66%</span>
              </div>
              <span className="font-label font-medium uppercase tracking-widest text-xs text-on-surface-variant">Optimization</span>
            </div>
          </div>
          {/* Detailed Breakdown Button */}
          <div className="mt-12 flex justify-center">
            <button onClick={() => navigate('/dashboard')} className="group flex flex-col items-center gap-2">
              <div className="px-10 py-4 bg-surface-container-highest rounded-full border border-outline-variant/20 hover:border-primary/50 text-on-surface font-bold transition-all flex items-center gap-3">
                <span>View Detailed Breakdown</span>
                <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">arrow_forward</span>
              </div>
              <span className="text-[10px] uppercase tracking-[0.2em] text-on-surface-variant font-label">Scrolled for more data</span>
            </button>
          </div>
        </div>
        {/* Bento Secondary Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
          <div className="bg-surface-container p-6 rounded-2xl border border-outline-variant/10 flex flex-col gap-4">
            <span className="material-symbols-outlined text-secondary">memory</span>
            <div>
              <h4 className="font-headline font-bold text-lg">Memory Efficiency</h4>
              <p className="text-sm text-on-surface-variant">CodeMind refactor reduced heap allocation by 32MB.</p>
            </div>
          </div>
          <div className="bg-surface-container p-6 rounded-2xl border border-outline-variant/10 flex flex-col gap-4">
            <span className="material-symbols-outlined text-primary">security</span>
            <div>
              <h4 className="font-headline font-bold text-lg">Security Scan</h4>
              <p className="text-sm text-on-surface-variant">0 high-risk vulnerabilities found in AI-generated modules.</p>
            </div>
          </div>
          <div className="bg-surface-container p-6 rounded-2xl border border-outline-variant/10 flex flex-col gap-4">
            <span className="material-symbols-outlined text-secondary">database</span>
            <div>
              <h4 className="font-headline font-bold text-lg">Query Optimization</h4>
              <p className="text-sm text-on-surface-variant">Database calls reduced from 14 to 3 per cycle.</p>
            </div>
          </div>
        </div>
      </main>
      {/* Footer */}
      <footer className="w-full py-12 bg-[#121317] dark:bg-[#121317] border-t border-[#494456]/20">
        <div className="flex flex-col md:flex-row justify-between items-center px-12 max-w-screen-2xl mx-auto">
          <div className="flex flex-col items-center md:items-start gap-2 mb-8 md:mb-0">
            <div className="text-lg font-bold text-white font-headline">CodeMind AI</div>
            <p className="text-[#cbc3d9] text-sm font-body">© 2024 CodeMind AI. Built for the neon architect.</p>
          </div>
          <div className="flex gap-8">
            <a className="text-[#cbc3d9] hover:text-[#6200EE] transition-colors text-sm font-body" href="#">Documentation</a>
            <a className="text-[#cbc3d9] hover:text-[#6200EE] transition-colors text-sm font-body" href="#">API Reference</a>
            <a className="text-[#cbc3d9] hover:text-[#6200EE] transition-colors text-sm font-body" href="#">Terms of Service</a>
            <a className="text-[#cbc3d9] hover:text-[#6200EE] transition-colors text-sm font-body" href="#">System Status</a>
          </div>
        </div>
      </footer>

    </div>
  );
}
