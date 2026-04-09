import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useTelemetry } from '../hooks/useTelemetry';
import { evaluateCode } from '../utils/evaluator';
import { useAppContext } from '../context/AppContext';

export default function AssessmentEditor() {
  const navigate = useNavigate();
  const { userState, updateState } = useAppContext();
  const telemetry = useTelemetry();

  const [code, setCode] = useState(`import numpy as np\nfrom collections import deque\n\nclass LabyrinthWeaver:\n    def __init__(self, dimensions, seed):\n        self.dim = dimensions\n        self.rng = np.random.default_rng(hash(seed))\n        self.grid = np.zeros(dimensions, dtype=np.uint8)\n\n    def generate(self):\n        # Start weaving the 3D structure\n        visited = set()\n        start_node = (0, 0, 0)\n        # TODO: Implement Prim's algorithm for 3D sparse matrix\n        pass\n\n    def verify_non_euclidean(self):\n        return True\n\n# Main execution entry\nsolver = LabyrinthWeaver([10, 10, 5], "NEON_ARCHITECT")\nresult = solver.generate()`);
  const [consoleOutput, setConsoleOutput] = useState([]);
  const [isEvaluating, setIsEvaluating] = useState(false);
  const [warningMsg, setWarningMsg] = useState(null);

  useEffect(() => {
    const onWarning = (e) => {
      setWarningMsg(e.detail.message);
      setTimeout(() => setWarningMsg(null), 3000);
    };
    window.addEventListener('telemetry_warning', onWarning);
    return () => window.removeEventListener('telemetry_warning', onWarning);
  }, []);

  const handleRunCode = async () => {
    setIsEvaluating(true);
    setConsoleOutput([]);

    const onLog = (msg) => {
      setConsoleOutput(prev => [...prev, msg]);
    }

    const results = await evaluateCode(code, userState.metrics, onLog);
    updateState({ assessmentScore: results.finalScore });
    setIsEvaluating(false);
  };

  return (
    <div className="w-full flex-grow">

      {/* TopAppBar */}
      <header className="bg-[#121317] dark:bg-[#121317] docked full-width top-0 z-50 shadow-[0px_4px_40px_rgba(205,189,255,0.06)] flex justify-between items-center w-full px-6 h-16 fixed top-0 left-0 right-0">
        <div className="flex items-center gap-8 cursor-pointer" onClick={() => navigate('/dashboard')}>
          <h1 className="text-xl font-bold tracking-tighter text-[#6200EE] dark:text-[#cdbdff] font-['Space_Grotesk']">CodeMind</h1>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 px-3 py-1.5 bg-surface-container-low rounded-lg border border-outline-variant/10">
            <span className="material-symbols-outlined text-primary text-lg" data-icon="timer">timer</span>
            <span className="font-label text-sm font-medium tracking-tight">42:15</span>
          </div>
          <button onClick={handleRunCode} disabled={isEvaluating} className="px-5 py-2 text-sm font-bold font-headline bg-surface-container-highest text-on-surface rounded-xl active:scale-95 transition-transform hover:bg-surface-bright">{isEvaluating ? 'Running...' : 'Run Code'}</button>
          <button onClick={() => navigate('/debugging')} className="px-6 py-2 text-sm font-bold font-headline bg-gradient-to-r from-primary-container to-secondary-container text-white rounded-xl active:scale-95 transition-transform">Submit</button>
        </div>
      </header>
      {/* SideNavBar */}
      <aside className="bg-[#1a1b20] dark:bg-[#1a1b20] fixed left-0 top-16 bottom-0 w-16 flex flex-col items-center py-4 border-r border-[#494456]/20 z-40">
        <div className="flex flex-col gap-6 items-center flex-1 w-full">
          <div className="group flex flex-col items-center gap-1 w-full py-2 cursor-pointer text-[#6200EE] dark:text-[#cdbdff] border-l-2 border-[#6200EE] dark:border-[#cdbdff] scale-110 duration-150">
            <span className="material-symbols-outlined" data-icon="code">code</span>
            <span className="font-['Manrope'] text-[8px] uppercase tracking-widest text-center">Editor</span>
          </div>
          <div className="group flex flex-col items-center gap-1 w-full py-2 cursor-pointer text-gray-500 dark:text-[#494456] hover:bg-[#292a2e] hover:text-white transition-all">
            <span className="material-symbols-outlined" data-icon="description">description</span>
            <span className="font-['Manrope'] text-[8px] uppercase tracking-widest text-center">Explorer</span>
          </div>
          <div className="group flex flex-col items-center gap-1 w-full py-2 cursor-pointer text-gray-500 dark:text-[#494456] hover:bg-[#292a2e] hover:text-white transition-all">
            <span className="material-symbols-outlined" data-icon="search">search</span>
            <span className="font-['Manrope'] text-[8px] uppercase tracking-widest text-center">Search</span>
          </div>
          <div className="group flex flex-col items-center gap-1 w-full py-2 cursor-pointer text-gray-500 dark:text-[#494456] hover:bg-[#292a2e] hover:text-white transition-all">
            <span className="material-symbols-outlined" data-icon="bug_report">bug_report</span>
            <span className="font-['Manrope'] text-[8px] uppercase tracking-widest text-center">Debug</span>
          </div>
          <div className="group flex flex-col items-center gap-1 w-full py-2 cursor-pointer text-gray-500 dark:text-[#494456] hover:bg-[#292a2e] hover:text-white transition-all">
            <span className="material-symbols-outlined" data-icon="extension">extension</span>
            <span className="font-['Manrope'] text-[8px] uppercase tracking-widest text-center">Extensions</span>
          </div>
        </div>
        <div className="flex flex-col gap-4 items-center w-full mb-2">
          {/* AI Disabled Badge */}
          <div className="w-10 h-10 flex items-center justify-center rounded-lg bg-error-container/20 text-error group relative cursor-help">
            <span className="material-symbols-outlined" data-icon="smart_toy">smart_toy</span>
            <div className="absolute left-14 bg-surface-container-highest text-[10px] px-2 py-1 whitespace-nowrap rounded opacity-0 group-hover:opacity-100 transition-opacity">AI Disabled Mode</div>
          </div>
          <div className="group flex flex-col items-center gap-1 w-full py-2 cursor-pointer text-gray-500 dark:text-[#494456] hover:bg-[#292a2e] hover:text-white transition-all">
            <span className="material-symbols-outlined" data-icon="settings">settings</span>
            <span className="font-['Manrope'] text-[8px] uppercase tracking-widest text-center">Settings</span>
          </div>
        </div>
      </aside>
      {/* Main Workspace */}
      <main className="pl-16 pt-16 flex h-screen w-full bg-background overflow-hidden">
        {/* Left Panel: Problem Description */}
        <section className="w-1/3 flex flex-col border-r border-outline-variant/10 bg-surface-container-low">
          <div className="flex h-12 border-b border-outline-variant/10 px-2 items-center gap-1">
            <button className="px-4 h-full text-sm font-headline font-bold text-primary border-b-2 border-primary bg-surface-container">Problem</button>
            <button className="px-4 h-full text-sm font-headline text-on-surface-variant hover:text-on-surface hover:bg-surface-container transition-colors">Constraints</button>
            <button className="px-4 h-full text-sm font-headline text-on-surface-variant hover:text-on-surface hover:bg-surface-container transition-colors">Examples</button>
          </div>
          <div className="flex-1 overflow-y-auto p-8 prose prose-invert max-w-none">
            <div className="flex items-center gap-2 mb-4">
              <span className="bg-secondary-container/20 text-secondary-fixed text-[10px] font-bold uppercase tracking-widest px-2 py-0.5 rounded">Hard</span>
              <span className="text-on-surface-variant text-xs">Problem ID: 4092-A</span>
            </div>
            <h2 className="text-3xl font-headline font-bold mb-6 tracking-tight text-on-surface">Recursive Labyrinth Weaver</h2>
            <p className="text-on-surface-variant leading-relaxed mb-6 font-body">
              Design an algorithm that generates a perfectly solvable, 3D non-Euclidean maze structure using a modified Prim's algorithm. The output must be represented as a sparse matrix where each cell <span className="font-mono text-primary bg-surface-container px-1 rounded">C(x,y,z)</span> contains a 6-bit bitmask representing potential passage openings.
            </p>
            <div className="bg-surface-container p-4 rounded-xl border-l-4 border-primary mb-6">
              <p className="text-sm font-body italic text-on-surface">"The architect does not just build walls; they define the void between them."</p>
            </div>
            <h4 className="text-lg font-headline font-bold mb-3 text-on-surface">Requirements</h4>
            <ul className="space-y-2 text-on-surface-variant list-disc pl-5 mb-6">
              <li>Temporal complexity must not exceed O(V log E).</li>
              <li>Memory footprint should be optimized for large-scale matrices (10^6+ nodes).</li>
              <li>Zero-cycles guarantee: The graph must remain a tree at all times.</li>
            </ul>
            <div className="mt-8">
              <div className="flex items-center justify-between mb-4">
                <h4 className="text-lg font-headline font-bold text-on-surface">Example Cases</h4>
                <span className="text-xs font-label text-primary-fixed-dim">Sample 1/3</span>
              </div>
              <div className="bg-surface-container-lowest rounded-xl p-6 font-mono text-xs border border-outline-variant/10 shadow-inner">
                <div className="mb-4">
                  <div className="text-on-surface-variant mb-1 uppercase text-[10px] tracking-widest">Input:</div>
                  <div className="text-secondary">dimensions: [10, 10, 5], seed: "NEON_ARCHITECT"</div>
                </div>
                <div>
                  <div className="text-on-surface-variant mb-1 uppercase text-[10px] tracking-widest">Output:</div>
                  <div className="text-tertiary">Matrix[10][10][5] -&gt; Checksum: 0x8F2A</div>
                </div>
              </div>
            </div>
          </div>
        </section>
        {/* Right Panel: Editor */}
        <section className="flex-1 flex flex-col bg-surface-container-lowest">
          {/* Editor Tabs & Meta */}
          <div className="flex h-12 bg-surface-container-low items-center justify-between px-4 border-b border-outline-variant/10">
            <div className="flex items-center gap-0.5">
              <div className="flex items-center gap-2 px-4 py-3 bg-surface-container-lowest border-t-2 border-primary-container">
                <span className="material-symbols-outlined text-sm text-secondary" data-icon="terminal">terminal</span>
                <span className="text-xs font-label text-on-surface">solution.py</span>
                <span className="material-symbols-outlined text-[14px] text-on-surface-variant/40 hover:text-on-surface cursor-pointer" data-icon="close">close</span>
              </div>
              <div className="flex items-center gap-2 px-4 py-3 hover:bg-surface-container transition-colors">
                <span className="material-symbols-outlined text-sm text-primary" data-icon="data_object">data_object</span>
                <span className="text-xs font-label text-on-surface-variant">utils.py</span>
              </div>
            </div>
            <div className="flex items-center gap-4 text-on-surface-variant">
              <div className="flex items-center gap-1.5 text-xs font-label">
                <span className="material-symbols-outlined text-sm" data-icon="language">language</span>
                <span>Python 3.10</span>
              </div>
              <span className="material-symbols-outlined text-lg cursor-pointer hover:text-white" data-icon="fullscreen">fullscreen</span>
            </div>
          </div>
          {/* Monaco Style Content */}
          <div className="flex-1 flex font-mono text-sm leading-relaxed overflow-hidden relative">
            <textarea
              value={code}
              onChange={(e) => setCode(e.target.value)}
              onCopy={telemetry.handleCopy}
              onPaste={telemetry.handlePaste}
              onKeyDown={telemetry.handleKeyDown}
              className="w-full h-full bg-surface-container-lowest text-[#e3e2e7] p-6 font-mono text-sm outline-none resize-none whitespace-pre relative z-20"
              spellCheck="false"
            />
            {warningMsg && (
              <div className="absolute top-4 right-4 bg-error-container text-on-error-container px-4 py-2 rounded shadow-lg z-50 animate-bounce">
                {warningMsg}
              </div>
            )}
          </div>
          {/* Bottom Console Area */}
          <div className="h-32 bg-surface-container-lowest border-t border-outline-variant/20 flex flex-col">
            <div className="flex items-center gap-6 h-8 px-4 bg-surface-container-low border-b border-outline-variant/10">
              <span className="text-[10px] font-headline font-extrabold uppercase tracking-widest text-on-surface">Terminal</span>
              <span className="text-[10px] font-headline font-bold uppercase tracking-widest text-on-surface-variant hover:text-white cursor-pointer">Problems</span>
              <span className="text-[10px] font-headline font-bold uppercase tracking-widest text-on-surface-variant hover:text-white cursor-pointer">Output</span>
              <span className="text-[10px] font-headline font-bold uppercase tracking-widest text-on-surface-variant hover:text-white cursor-pointer">Debug Console</span>
            </div>
            <div className="flex-1 p-4 font-mono text-xs text-on-surface-variant overflow-y-auto">
              {consoleOutput.length === 0 && (
                <div className="flex gap-2 mt-2 group cursor-pointer">
                  <span className="text-primary">_</span>
                  <span className="bg-surface-container-highest/50 px-1 rounded animate-pulse">Waiting for execution...</span>
                </div>
              )}
              {consoleOutput.map((msg, idx) => (
                <div key={idx} className="flex gap-2 mt-1">
                  <span className="text-secondary">➜</span>
                  <span className="text-on-surface" dangerouslySetInnerHTML={{ __html: msg }} />
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      {/* Floating AI Warning (Subtle Overlay) */}
      <div className="fixed bottom-6 right-6 z-50">
        <div className="bg-surface-container-high/70 backdrop-blur-xl border border-outline-variant/20 p-4 rounded-xl shadow-2xl flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-error/10 flex items-center justify-center text-error">
            <span className="material-symbols-outlined text-lg" data-icon="visibility_off">visibility_off</span>
          </div>
          <div>
            <div className="text-[10px] font-headline font-black uppercase tracking-tighter text-on-surface">Assessment Mode Active</div>
            <div className="text-[9px] font-body text-on-surface-variant">External models &amp; AI auto-complete are strictly disabled.</div>
          </div>
        </div>
      </div>

    </div>
  );
}
