import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useTelemetry } from '../hooks/useTelemetry';
import { evaluateCode } from '../utils/evaluator';
import { useAppContext } from '../context/AppContext';
import { supabase } from '../lib/supabase';

export default function AssessmentEditor() {
  const navigate = useNavigate();
  const location = useLocation();
  const { session, assessment } = location.state || {};
  const { userState, updateState } = useAppContext();
  const telemetry = useTelemetry();

  const [code, setCode] = useState(assessment?.starter_code || '// No started code linked');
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

  const handleRunCode = async (isSubmit = false) => {
    if (!assessment) return;
    setIsEvaluating(true);
    setConsoleOutput([]);

    const onLog = (msg) => {
      setConsoleOutput(prev => [...prev, msg]);
    }

    onLog(isSubmit ? 'Initiating final submission...' : 'Running tests...');

    try {
      // Evaluate uses the updated evaluateCode that supports real Judge0
      const results = await evaluateCode(code, assessment.test_cases || [], userState.metrics, onLog);
      
      if (isSubmit) {
        onLog('Saving results to database...');
        
        if (session) {
          // 1. Flush telemetry
          await supabase.from('telemetry_events').insert([
            { session_id: session.id, event_type: 'blur_count', value: userState.metrics.blurCount },
            { session_id: session.id, event_type: 'paste_count', value: userState.metrics.pasteCount }
          ]);

          // 2. Update session to submitted
          await supabase.from('sessions').update({
            status: 'submitted',
            submitted_code: code,
            submitted_at: new Date().toISOString()
          }).eq('id', session.id);

          // 3. Create Score record
          const { error: scoreError } = await supabase.from('scores').insert({
            session_id: session.id,
            user_id: session.user_id,
            raw_score: results.rawScore,
            autonomy_score: results.autonomyScore,
            blur_penalty: results.blurPenalty,
            paste_penalty: results.pastePenalty,
            breakdown: results.breakdown
          });
          
          if (scoreError) throw scoreError;
        }

        updateState({ assessmentScore: results.autonomyScore });
        onLog('Submission successful! Redirecting...');
        setTimeout(() => {
          navigate('/dashboard'); // Go to dashboard after
        }, 1500);
      } else {
        onLog(`Run completed. Raw score: ${results.rawScore}%`);
      }
    } catch (err) {
       onLog(`<span class="text-error">Error during evaluation: ${err.message}</span>`);
    } finally {
      if (!isSubmit) setIsEvaluating(false);
    }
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
          <button onClick={() => handleRunCode(false)} disabled={isEvaluating} className="px-5 py-2 text-sm font-bold font-headline bg-surface-container-highest text-on-surface rounded-xl active:scale-95 transition-transform hover:bg-surface-bright">{isEvaluating ? 'Running...' : 'Run Code'}</button>
          <button onClick={() => handleRunCode(true)} disabled={isEvaluating} className="px-6 py-2 text-sm font-bold font-headline bg-gradient-to-r from-primary-container to-secondary-container text-white rounded-xl active:scale-95 transition-transform">Submit</button>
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
              <span className="bg-secondary-container/20 text-secondary-fixed text-[10px] font-bold uppercase tracking-widest px-2 py-0.5 rounded">{assessment?.difficulty || 'Medium'}</span>
              <span className="text-on-surface-variant text-xs">Challenge Type: {assessment?.challenge_type || 'Unknown'}</span>
            </div>
            <h2 className="text-3xl font-headline font-bold mb-6 tracking-tight text-on-surface">{assessment?.title || 'Unknown Problem'}</h2>
            <p className="text-on-surface-variant leading-relaxed mb-6 font-body whitespace-pre-wrap">
              {assessment?.instructions || assessment?.description || 'No instructions provided.'}
            </p>
            <div className="mt-8">
              <div className="flex items-center justify-between mb-4">
                <h4 className="text-lg font-headline font-bold text-on-surface">Test Cases</h4>
                <span className="text-xs font-label text-primary-fixed-dim">{assessment?.test_cases?.length || 0} Cases</span>
              </div>
              {assessment?.test_cases?.map((tc, idx) => (
                <div key={idx} className="bg-surface-container-lowest rounded-xl p-6 font-mono text-xs border border-outline-variant/10 shadow-inner mb-4">
                  <div className="mb-4">
                    <div className="text-on-surface-variant mb-1 uppercase text-[10px] tracking-widest">Input:</div>
                    <div className="text-secondary">{tc.input}</div>
                  </div>
                  <div>
                    <div className="text-on-surface-variant mb-1 uppercase text-[10px] tracking-widest">Expected Output:</div>
                    <div className="text-tertiary">{tc.expected_output}</div>
                  </div>
                </div>
              ))}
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
