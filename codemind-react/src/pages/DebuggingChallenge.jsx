import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

export default function DebuggingChallenge() {
  const navigate = useNavigate();
  return (
    <div className="w-full flex-grow">
      
{/* TopAppBar */}
<header className="bg-[#121317] flex justify-between items-center w-full px-6 h-16 z-50">
<div className="flex items-center gap-8">
<h1 className="font-['Space_Grotesk'] text-xl font-bold tracking-tighter text-white">CodeMind Assessment</h1>
<nav className="hidden md:flex items-center gap-6 font-['Space_Grotesk'] tracking-tight">
<a className="text-white border-b-2 border-[#6200EE] pb-1" href="#">Problem</a>
<a className="text-[#cbc3d9] hover:text-white transition-colors" href="#">Terminal</a>
<a className="text-[#cbc3d9] hover:text-white transition-colors" href="#">Output</a>
<a className="text-[#cbc3d9] hover:text-white transition-colors" href="#">History</a>
</nav>
</div>
<div className="flex items-center gap-4">
<div className="bg-surface-container-high px-4 py-1.5 rounded-lg border border-outline-variant/20">
<span className="text-secondary font-mono font-bold tracking-widest">Timer: 59:59</span>
</div>
<div className="bg-error-container/20 text-error px-3 py-1.5 rounded-lg border border-error/30 flex items-center gap-2 text-sm font-bold">
<span className="material-symbols-outlined text-sm">block</span>
                AI Disabled
            </div>
<div className="flex items-center gap-2 ml-2">
<button className="p-2 text-on-surface-variant hover:bg-[#292a2e] transition-all rounded-full" onClick={() => navigate('/performance')}>
<span className="material-symbols-outlined" data-icon="settings">settings</span>
</button>
<button className="p-2 text-on-surface-variant hover:bg-[#292a2e] transition-all rounded-full">
<span className="material-symbols-outlined" data-icon="help">help</span>
</button>
<div className="w-8 h-8 rounded-full bg-primary-container flex items-center justify-center overflow-hidden border border-outline-variant/30">
<img alt="Candidate Profile" data-alt="Close-up portrait of a professional developer in a dark room with soft blue monitor glow reflecting on face" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAepZfU_Ml9CpdYMNtHC--ssHKzYrFd9-N2THnwGysFU0HqfjzUJDBUHVBk6CP8HSDR4Wh5IdNKdAPPE2cGH5EaLRH3HR3o0i88zusAaSfUzXCp4bKavluB9FMxtvmy5gyu33m3pdkyWx5qvzfU4AGovmMPJw6Dkz9ouNyvNpvCfMi8iMZUJ070ctQrjUPeDJd3k0OLkm-9Rl0uypj1LXgGJeGEIaKR8o7mfoD8dlHSdY3r1F862ojxwrF9Y3d5K1Sa4o0HcSOglA"/>
</div>
</div>
</div>
</header>
{/* Main Workspace Grid */}
<main className="flex-grow grid grid-cols-[380px_1fr_300px] grid-rows-[1fr_240px] overflow-hidden">
{/* Left Panel: Task Description */}
<section className="row-span-2 bg-surface-container-low border-r border-outline-variant/10 p-6 overflow-y-auto flex flex-col gap-6">
<div className="space-y-4">
<div className="inline-flex items-center gap-2 px-2 py-1 rounded bg-secondary-container/10 text-secondary text-xs font-bold uppercase tracking-widest">
                    Challenge 04
                </div>
<h2 className="font-headline text-2xl font-bold text-white leading-tight">Fix the issue: Fix the race condition in the async data fetcher.</h2>
<div className="h-1 w-12 bg-primary rounded-full"></div>
</div>
<div className="space-y-6 text-on-surface-variant leading-relaxed">
<p>The current implementation of the <code className="bg-surface-container-highest px-1.5 py-0.5 rounded font-mono text-primary">DataStore.sync()</code> method exhibits non-deterministic behavior when multiple parallel fetch requests are initiated.</p>
<div className="space-y-3">
<h3 className="text-white font-bold text-sm uppercase tracking-wider">Instructions</h3>
<ul className="space-y-2 list-none text-sm">
<li className="flex gap-2">
<span className="text-secondary font-bold">01.</span>
<span>Identify the shared state variable being mutated without atomic locks.</span>
</li>
<li className="flex gap-2">
<span className="text-secondary font-bold">02.</span>
<span>Implement a queue or a semaphore to prevent overlapping execution.</span>
</li>
<li className="flex gap-2">
<span className="text-secondary font-bold">03.</span>
<span>Ensure the <code className="font-mono text-xs text-primary">last_modified</code> timestamp remains consistent with the server response.</span>
</li>
</ul>
</div>
<div className="p-4 bg-surface-container border-l-4 border-primary rounded-r-lg">
<p className="text-xs italic">Hint: Look at the global <code className="font-mono">cache_lock</code> variable and how it's handled during the try/catch block.</p>
</div>
<button className="w-full py-3 bg-surface-container-highest text-white font-bold rounded-xl hover:bg-surface-bright transition-all flex items-center justify-center gap-2 active:scale-[0.98]">
<span className="material-symbols-outlined text-lg" data-icon="lightbulb">lightbulb</span>
                    Reveal Hint
                </button>
</div>
</section>
{/* Center Panel: Editor */}
<section className="bg-surface relative overflow-hidden flex flex-col">
<div className="h-10 bg-surface-container-lowest flex items-center px-4 border-b border-outline-variant/10 justify-between">
<div className="flex items-center gap-4">
<div className="flex items-center gap-2 border-b-2 border-primary h-10 px-2">
<span className="material-symbols-outlined text-sm text-secondary" data-icon="javascript">javascript</span>
<span className="text-xs font-mono text-white">data-fetcher.ts</span>
</div>
</div>
<div className="text-[10px] font-mono text-on-surface-variant flex gap-4">
<span>UTF-8</span>
<span>TypeScript</span>
<span>Ln 24, Col 12</span>
</div>
</div>
<div className="flex-grow editor-bg p-6 font-mono text-sm leading-relaxed overflow-auto relative">
<div className="flex gap-4">
<div className="text-outline-variant/40 text-right select-none pr-4 border-r border-outline-variant/10 w-10">
                        1<br/>2<br/>3<br/>4<br/>5<br/>6<br/>7<br/>8<br/>9<br/>10<br/>11<br/>12<br/>13<br/>14<br/>15<br/>16<br/>17<br/>18<br/>19<br/>20<br/>21<br/>22<br/>23<br/>24
                    </div>
<div className="text-[#e3e2e7]">
<span className="text-primary-fixed">async function</span> <span className="text-secondary">syncData</span>(userId: <span className="text-secondary-fixed-dim">string</span>) {"{"}<br/>
                          <span className="text-primary-fixed">const</span> response = <span className="text-primary-fixed">await</span> fetch(`/api/user/{"${userId}"}`);<br/>
                          <span className="text-primary-fixed">const</span> data = <span className="text-primary-fixed">await</span> response.json();<br/><br/>
                          <span className="text-outline-variant">// Mutating global state without check</span><br/>
                          <span className="text-tertiary">globalStore</span>.pendingUpdates++;<br/><br/>
                          <span className="text-primary-fixed">if</span> (data.valid) {"{"}<br/>
                            <span className="squiggly text-white">Object.assign(this.cache, data.payload);</span><br/>
                            <span className="text-outline-variant">// Critical section missing mutex</span><br/>
                            <span className="text-primary-fixed">this</span>.lastSync = <span className="text-primary-fixed">new</span> Date().getTime();<br/>
                          {"}"}<br/><br/>
                          <span className="text-primary-fixed">return</span> <span className="text-tertiary-fixed-dim">this</span>.cache;<br/>
                        {"}"}<br/><br/>
<span className="text-outline-variant">// Test Runner</span><br/>
<span className="text-primary-fixed">const</span> results = <span className="text-primary-fixed">await</span> Promise.all([<br/>
                          syncData(<span className="text-secondary-fixed-dim">'user_1'</span>),<br/>
                          <span className="squiggly">syncData(<span className="text-secondary-fixed-dim">'user_1'</span>)</span> <span className="text-outline-variant">// Parallel call triggering race</span><br/>
                        ]);
                    </div>
</div>
{/* Inline Error Hover Overlay (Pseudo) */}
<div className="absolute top-[320px] left-[150px] bg-error-container border border-error/50 p-3 rounded-lg shadow-2xl z-20 max-w-xs">
<div className="flex gap-2 items-start">
<span className="material-symbols-outlined text-error text-sm" data-icon="error">error</span>
<div className="text-xs space-y-1">
<p className="font-bold text-white">Race Condition Detected</p>
<p className="text-on-error-container">The object 'this.cache' is being accessed concurrently. Multiple writes may lead to state inconsistency.</p>
</div>
</div>
</div>
</div>
</section>
{/* Right Panel: Constraints & Test Cases */}
<section className="row-span-1 bg-surface-container border-l border-outline-variant/10 p-6">
<h3 className="font-headline text-sm font-bold text-white uppercase tracking-widest mb-6">Constraints</h3>
<div className="space-y-4">
<div className="flex justify-between items-center text-xs">
<span className="text-on-surface-variant">Time Complexity</span>
<span className="text-primary font-mono">O(1) amortized</span>
</div>
<div className="flex justify-between items-center text-xs">
<span className="text-on-surface-variant">Memory Limit</span>
<span className="text-primary font-mono">128 MB</span>
</div>
<div className="h-px bg-outline-variant/10 my-4"></div>
<h3 className="font-headline text-[10px] font-bold text-outline uppercase tracking-[0.2em] mb-4">Test Status</h3>
<div className="space-y-3">
<div className="flex items-center justify-between p-3 bg-surface-container-high rounded-lg border-l-2 border-secondary">
<div className="flex items-center gap-3">
<span className="material-symbols-outlined text-secondary text-sm" data-icon="check_circle">check_circle</span>
<span className="text-xs font-mono">Basic Fetch</span>
</div>
<span className="text-[10px] text-on-surface-variant">12ms</span>
</div>
<div className="flex items-center justify-between p-3 bg-error-container/10 rounded-lg border-l-2 border-error">
<div className="flex items-center gap-3">
<span className="material-symbols-outlined text-error text-sm" data-icon="cancel">cancel</span>
<span className="text-xs font-mono">Parallel Sync</span>
</div>
<span className="text-[10px] text-error">Failed</span>
</div>
<div className="flex items-center justify-between p-3 bg-surface-container-lowest/50 rounded-lg border-l-2 border-outline-variant">
<div className="flex items-center gap-3">
<span className="material-symbols-outlined text-outline text-sm" data-icon="pending">pending</span>
<span className="text-xs font-mono">Large Payload</span>
</div>
<span className="text-[10px] text-on-surface-variant">Pending</span>
</div>
</div>
</div>
</section>
{/* Bottom Panel: Terminal Console */}
<section className="col-start-2 col-end-4 bg-surface-container-lowest border-t border-outline-variant/20 p-4 font-mono">
<div className="flex items-center gap-4 mb-3 border-b border-outline-variant/10 pb-2">
<span className="text-xs font-bold text-white uppercase tracking-widest flex items-center gap-2">
<span className="material-symbols-outlined text-sm" data-icon="terminal">terminal</span>
                    Debug Console
                </span>
<span className="text-[10px] text-error bg-error-container/20 px-2 py-0.5 rounded">2 Errors</span>
<span className="text-[10px] text-tertiary bg-tertiary-container/20 px-2 py-0.5 rounded">1 Warning</span>
</div>
<div className="text-sm space-y-1.5 h-[160px] overflow-y-auto">
<div className="flex gap-3">
<span className="text-outline-variant">[14:22:01]</span>
<span className="text-secondary-container">INFO:</span>
<span className="text-on-surface-variant">Worker thread initialized successfully.</span>
</div>
<div className="flex gap-3">
<span className="text-outline-variant">[14:22:04]</span>
<span className="text-error">ERROR:</span>
<span className="text-error font-bold">Unhandled Promise Rejection: TypeError: Cannot read property 'cache' of undefined</span>
</div>
<div className="flex gap-3 pl-20">
<span className="text-on-surface-variant/60 italic">at syncData (data-fetcher.ts:12:21)</span>
</div>
<div className="flex gap-3 pl-20">
<span className="text-on-surface-variant/60 italic">at async Promise.all (index 1)</span>
</div>
<div className="flex gap-3">
<span className="text-outline-variant">[14:22:04]</span>
<span className="text-tertiary">WARN:</span>
<span className="text-tertiary-fixed">Potential Memory Leak: Closure scope retaining massive 'data' object on line 8.</span>
</div>
<div className="flex gap-3">
<span className="text-outline-variant">[14:22:05]</span>
<span className="text-error">CRITICAL:</span>
<span className="text-error underline">RaceCondition: Global 'pendingUpdates' inconsistent state detected. Expected: 2, Got: 1.</span>
</div>
<div className="flex gap-2 mt-2 animate-pulse">
<span className="text-primary">❯</span>
<span className="w-2 h-5 bg-primary/50 block"></span>
</div>
</div>
</section>
</main>
{/* Footer Actions */}
<footer className="fixed bottom-0 w-full flex justify-between items-center px-8 py-4 z-50 bg-[#1a1b20] shadow-[0_-4px_24px_rgba(93,33,223,0.06)]">
<div className="flex items-center gap-4">
<button className="text-[#cbc3d9] px-4 py-2 hover:bg-surface-container-high transition-all rounded-lg text-sm font-bold flex items-center gap-2">
<span className="material-symbols-outlined text-sm" data-icon="refresh">refresh</span>
                Reset Environment
            </button>
</div>
<div className="flex items-center gap-4">
<button className="text-[#cbc3d9] px-6 py-2 hover:text-white transition-colors font-bold text-sm">
                Run Code
            </button>
<button className="bg-gradient-to-r from-[#6200EE] to-[#00affe] text-white px-8 py-2.5 rounded-lg font-bold text-sm glow-primary transition-all active:scale-95 flex items-center gap-2">
<span className="material-symbols-outlined text-sm" data-icon="publish" data-weight="fill">publish</span>
                Submit Solution
            </button>
</div>
</footer>

    </div>
  );
}
