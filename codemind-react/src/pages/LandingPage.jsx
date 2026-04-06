import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';

export default function LandingPage() {
    const navigate = useNavigate();
    const { isAuthenticated, authLoading, signOut } = useAppContext();
    return (
        <div className="w-full flex-grow">

            {/* TopNavBar */}
            <header className="fixed top-0 w-full z-50 bg-[#121317]/80 backdrop-blur-xl shadow-[0_0_40px_rgba(205,189,255,0.06)]">
                <div className="flex justify-between items-center px-8 py-4 max-w-7xl mx-auto">
                    <div className="text-2xl font-bold tracking-tighter text-slate-50 font-headline">CodeMind</div>
                    <nav className="hidden md:flex gap-8 items-center font-headline tracking-tight">
                        <a className="text-slate-50 font-semibold border-b-2 border-[#6200EE] pb-1" href="#">Features</a>
                        <a className="text-slate-400 font-medium hover:text-slate-50 transition-colors cursor-pointer" onClick={() => navigate('/audience')}>Who We Serve</a>
                    </nav>
                    <div className="flex items-center gap-4">
                        {!authLoading && (
                            isAuthenticated ? (
                                <>
                                    <button
                                        onClick={() => navigate('/dashboard')}
                                        className="text-slate-300 font-medium hover:text-white transition-colors"
                                    >
                                        Dashboard
                                    </button>
                                    <button
                                        onClick={signOut}
                                        className="bg-surface-container-high border border-outline-variant/30 text-slate-300 hover:text-white px-5 py-2.5 rounded-xl font-semibold active:scale-95 duration-200 transition-all hover:bg-surface-bright"
                                    >
                                        Sign Out
                                    </button>
                                </>
                            ) : (
                                <button
                                    onClick={() => navigate('/signin')}
                                    className="bg-[#6200EE] text-white px-6 py-2.5 rounded-xl font-semibold active:scale-95 duration-200 transition-all hover:brightness-110"
                                >
                                    Sign In
                                </button>
                            )
                        )}
                    </div>
                </div>
            </header>
            <main className="pt-24 overflow-hidden">
                {/* Hero Section */}
                <section className="relative px-8 pt-20 pb-32 max-w-7xl mx-auto flex flex-col items-start min-h-[819px] justify-center">
                    <div className="absolute -top-20 -right-20 w-[600px] h-[600px] bg-primary/10 rounded-full blur-[120px] pointer-events-none"></div>
                    <div className="absolute top-40 -left-20 w-[400px] h-[400px] bg-secondary-container/10 rounded-full blur-[100px] pointer-events-none"></div>
                    <span className="inline-block px-4 py-1.5 mb-6 text-xs font-bold tracking-widest uppercase bg-surface-container-high text-primary-fixed-dim rounded-full font-label border border-outline-variant/20">
                        Technical Autonomy Protocol
                    </span>
                    <h1 className="text-6xl md:text-8xl font-bold font-headline text-on-surface leading-[1.05] tracking-tighter mb-8 max-w-4xl">
                        How much has AI taken over your <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">coding brain?</span>
                    </h1>
                    <p className="text-xl md:text-2xl text-on-surface-variant max-w-2xl mb-12 font-body leading-relaxed">
                        The modern engineer is at a crossroads. As LLMs write the code, the muscle for deep architectural thinking begins to waste away. It’s time to audit your edge.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-6">
                        {isAuthenticated ? (
                            <button
                                className="px-10 py-5 bg-gradient-to-r from-primary-container to-secondary-container text-on-surface font-bold text-lg rounded-xl shadow-[0_0_30px_rgba(93,33,223,0.3)] hover:shadow-[0_0_50px_rgba(93,33,223,0.5)] transition-all active:scale-95"
                                onClick={() => navigate('/dashboard')}
                            >
                                Go to Dashboard
                            </button>
                        ) : (
                            <button
                                className="px-10 py-5 bg-gradient-to-r from-primary-container to-secondary-container text-on-surface font-bold text-lg rounded-xl shadow-[0_0_30px_rgba(93,33,223,0.3)] hover:shadow-[0_0_50px_rgba(93,33,223,0.5)] transition-all active:scale-95"
                                onClick={() => navigate('/onboarding')}
                            >
                                Get Started
                            </button>
                        )}
                        <button onClick={() => navigate('/methodology')} className="px-10 py-5 bg-surface-container-highest text-on-surface font-bold text-lg rounded-xl hover:bg-surface-bright transition-all active:scale-95 flex items-center gap-3 group">
                            View Methodology
                            <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">arrow_forward</span>
                        </button>
                    </div>
                </section>
                {/* Problem Section: The Silent Atrophy */}
                <section className="bg-surface-container-low py-32 relative overflow-hidden">
                    <div className="max-w-7xl mx-auto px-8 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
                        <div className="space-y-10">
                            <h2 className="text-4xl md:text-5xl font-bold font-headline leading-tight">
                                The Silent Atrophy of <br />Modern Engineering
                            </h2>
                            <div className="space-y-6 text-lg text-on-surface-variant/80 font-body leading-relaxed max-w-xl">
                                <p>
                                    You’ve outsourced the syntax, but you might be outsourcing the soul. High-velocity code generation is masking a growing cognitive deficit.
                                </p>
                                <p>
                                    When the AI suggests the solution before you've even fully defined the problem, the critical pathways of engineering logic remain dormant. This isn't just about efficiency—it's about the erosion of technical sovereignty.
                                </p>
                                <ul className="space-y-4 pt-4">
                                    <li className="flex gap-4 items-start">
                                        <span className="material-symbols-outlined text-primary">warning</span>
                                        <span>Reduced capacity for complex pattern recognition</span>
                                    </li>
                                    <li className="flex gap-4 items-start">
                                        <span className="material-symbols-outlined text-primary">warning</span>
                                        <span>Blind trust in hallucinated architectural patterns</span>
                                    </li>
                                    <li className="flex gap-4 items-start">
                                        <span className="material-symbols-outlined text-primary">warning</span>
                                        <span>The disappearance of the "Debugging Instinct"</span>
                                    </li>
                                </ul>
                            </div>
                        </div>
                        <div className="relative">
                            <div className="absolute inset-0 bg-primary/20 blur-3xl opacity-30"></div>
                            <div className="glass-card p-10 rounded-xl border-t border-surface-bright/30 relative z-10">
                                <div className="font-mono text-sm text-secondary mb-6 flex justify-between">
                                    <span>$ analyze --human-in-loop</span>
                                    <span className="text-on-surface-variant/40">v2.0.4</span>
                                </div>
                                <div className="space-y-4 font-mono text-on-surface-variant">
                                    <div className="flex gap-4">
                                        <span className="text-primary opacity-50">01</span>
                                        <span>Calculating syntactic dependency... 84%</span>
                                    </div>
                                    <div className="flex gap-4">
                                        <span className="text-primary opacity-50">02</span>
                                        <span>Detecting heuristic shortcuts... [CRITICAL]</span>
                                    </div>
                                    <div className="flex gap-4">
                                        <span className="text-primary opacity-50">03</span>
                                        <span>Logic pathway activation: 12% baseline</span>
                                    </div>
                                    <div className="flex gap-4 pt-6 text-error">
                                        <span className="text-primary opacity-50">04</span>
                                        <span>Warning: Developer autonomy falling below threshold.</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
                {/* Insight/Shift */}
                <section className="py-40 bg-surface">
                    <div className="max-w-5xl mx-auto px-8 text-center">
                        <div className="mb-12 inline-flex items-center justify-center w-20 h-20 rounded-full bg-surface-container">
                            <span className="material-symbols-outlined text-4xl text-primary" data-weight="fill">psychology</span>
                        </div>
                        <h3 className="text-5xl md:text-7xl font-bold font-headline mb-8 leading-none tracking-tight">
                            AI isn’t the problem. <br />
                            <span className="text-on-surface-variant/40">Blind reliance is.</span>
                        </h3>
                        <p className="text-xl md:text-2xl text-on-surface-variant max-w-3xl mx-auto font-body">
                            CodeMind re-centers the engineer. We use high-precision diagnostics to ensure you’re driving the model, not riding in the backseat of your own career.
                        </p>
                    </div>
                </section>
                {/* Solution & Features (Bento Grid) */}
                <section className="bg-surface-container-low py-32">
                    <div className="max-w-7xl mx-auto px-8">
                        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                            {/* AI Dependency Score */}
                            <div className="md:col-span-8 glass-card p-12 rounded-xl flex flex-col justify-between overflow-hidden relative group">
                                <div className="relative z-10">
                                    <span className="material-symbols-outlined text-4xl text-primary mb-6">analytics</span>
                                    <h4 className="text-3xl font-bold font-headline mb-4">AI Dependency Score</h4>
                                    <p className="text-on-surface-variant max-w-md text-lg">
                                        A multidimensional metric measuring your reliance on copilot prompts vs. first-principles reasoning.
                                    </p>
                                </div>
                                <img className="absolute right-0 bottom-0 w-2/3 h-2/3 object-cover opacity-20 grayscale group-hover:grayscale-0 group-hover:opacity-40 transition-all duration-700" data-alt="Cyberpunk style data visualization dashboard with neon blue lines and floating metrics against a dark digital background" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAgcTK0ZOMVMgSjdkMnJuRNW9FU5hYFIoSfcg5WwtwPCeE8WLnXgEHg7TiruVYVvy6DaC8NV29TVwBMYIEx7k6uxmUknQAPWjBcdNpCFRmR2TSwxHihlsOdKg19LHcorQQDh3gL_lQbuqomw-aMXAbSb6s5JI3afjLXnmQxbMeKgvxiBUFh8sNy8H9ybygLMAhzF6s9TZMjrOJ57jL1H7ijARV7CTEKfH_cMP_aVi9RR0-90VUflpw1RmIEtTmy7b98WUWvbPMZsA" />
                            </div>
                            {/* Real-World Audits */}
                            <div className="md:col-span-4 bg-surface-container-highest p-12 rounded-xl flex flex-col">
                                <span className="material-symbols-outlined text-4xl text-secondary mb-6">code_blocks</span>
                                <h4 className="text-2xl font-bold font-headline mb-4">Real-World Coding Audits</h4>
                                <p className="text-on-surface-variant">
                                    Live challenges that strip away AI tools to measure your raw architectural performance.
                                </p>
                            </div>
                            {/* Deep Debugging */}
                            <div className="md:col-span-4 bg-surface-container-highest p-12 rounded-xl flex flex-col">
                                <span className="material-symbols-outlined text-4xl text-primary-fixed-dim mb-6">bug_report</span>
                                <h4 className="text-2xl font-bold font-headline mb-4">Deep Debugging Analysis</h4>
                                <p className="text-on-surface-variant">
                                    Assess your ability to trace state and memory issues without model-provided hints.
                                </p>
                            </div>
                            {/* Personalized Recovery */}
                            <div className="md:col-span-8 glass-card p-12 rounded-xl flex flex-col md:flex-row gap-12 items-center">
                                <div className="flex-1">
                                    <span className="material-symbols-outlined text-4xl text-secondary mb-6">fitness_center</span>
                                    <h4 className="text-3xl font-bold font-headline mb-4">Personalized Recovery Plan</h4>
                                    <p className="text-on-surface-variant text-lg">
                                        Tailored exercises and prompts designed to rebuild your mental modeling capabilities.
                                    </p>
                                </div>
                                <div className="w-full md:w-64 aspect-square bg-gradient-to-br from-primary/20 to-secondary/20 rounded-full flex items-center justify-center border border-outline-variant/30">
                                    <div className="text-center">
                                        <div className="text-4xl font-bold font-headline text-on-surface">90%</div>
                                        <div className="text-xs font-label uppercase tracking-widest text-primary">Autonomy</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
                {/* How it Works: 3-step numbered flow */}
                <section className="py-32 bg-surface">
                    <div className="max-w-7xl mx-auto px-8">
                        <h2 className="text-4xl font-bold font-headline mb-20 text-center">The Autonomy Protocol</h2>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
                            <div className="relative">
                                <div className="text-9xl font-bold font-headline text-primary/5 absolute -top-16 -left-8 pointer-events-none">01</div>
                                <div className="relative z-10">
                                    <h5 className="text-2xl font-bold font-headline mb-4">Audit</h5>
                                    <p className="text-on-surface-variant leading-relaxed">Connect your GitHub or IDE profile. We analyze your commit velocity vs. complexity to establish your baseline dependency profile.</p>
                                </div>
                            </div>
                            <div className="relative">
                                <div className="text-9xl font-bold font-headline text-primary/5 absolute -top-16 -left-8 pointer-events-none">02</div>
                                <div className="relative z-10">
                                    <h5 className="text-2xl font-bold font-headline mb-4">Analysis</h5>
                                    <p className="text-on-surface-variant leading-relaxed">Execute a 30-minute "Silent Sprint." Solve a novel architectural problem with all AI assists disabled. We measure cognitive load.</p>
                                </div>
                            </div>
                            <div className="relative">
                                <div className="text-9xl font-bold font-headline text-primary/5 absolute -top-16 -left-8 pointer-events-none">03</div>
                                <div className="relative z-10">
                                    <h5 className="text-2xl font-bold font-headline mb-4">Reclaim</h5>
                                    <p className="text-on-surface-variant leading-relaxed">Receive your Scorecard and a 4-week mental gym plan. Rebuild the neural pathways that make you an irreplaceable architect.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
                {/* Outcomes: The Engineer's Advantage */}
                <section className="py-32 bg-surface-container-low border-y border-outline-variant/10">
                    <div className="max-w-7xl mx-auto px-8">
                        <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
                            <div className="max-w-2xl">
                                <h2 className="text-5xl font-bold font-headline mb-6">The Engineer's Advantage</h2>
                                <p className="text-xl text-on-surface-variant">True velocity isn't about typing speed. It's about how many cycles it takes to arrive at the correct architecture.</p>
                            </div>
                            <div className="flex gap-4">
                                <div className="px-6 py-3 bg-surface-container rounded-lg border border-outline-variant/20 flex flex-col items-center">
                                    <span className="text-2xl font-bold font-headline text-primary">Precision</span>
                                </div>
                                <div className="px-6 py-3 bg-surface-container rounded-lg border border-outline-variant/20 flex flex-col items-center">
                                    <span className="text-2xl font-bold font-headline text-secondary">Velocity</span>
                                </div>
                                <div className="px-6 py-3 bg-surface-container rounded-lg border border-outline-variant/20 flex flex-col items-center">
                                    <span className="text-2xl font-bold font-headline text-on-surface">Confidence</span>
                                </div>
                            </div>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-outline-variant/20">
                            <div className="bg-surface-container-low p-12">
                                <h6 className="text-xl font-bold font-headline mb-4">Model Sovereignty</h6>
                                <p className="text-on-surface-variant">Know exactly when the AI is wrong. Stop wasting hours debugging hallucinated logic because you didn't trust your gut.</p>
                            </div>
                            <div className="bg-surface-container-low p-12">
                                <h6 className="text-xl font-bold font-headline mb-4">Elite Interview Prep</h6>
                                <p className="text-on-surface-variant">Technical interviews are moving back to first-principles. Be the engineer who doesn't panic when the suggestion box is empty.</p>
                            </div>
                        </div>
                    </div>
                </section>
                {/* Final CTA */}
                <section className="py-40 relative">
                    <div className="absolute inset-0 bg-gradient-to-t from-primary-container/20 to-transparent"></div>
                    <div className="max-w-4xl mx-auto px-8 text-center relative z-10">
                        <h2 className="text-5xl md:text-7xl font-bold font-headline mb-8 leading-tight">Ready to find out <br />where you stand?</h2>
                        <p className="text-xl text-on-surface-variant mb-12 max-w-xl mx-auto">
                            Join 45,000+ senior engineers who have audited their autonomy. The diagnostic takes 15 minutes. The edge lasts a lifetime.
                        </p>
                        <button
                            className="px-12 py-6 bg-on-surface text-surface font-black text-xl rounded-xl hover:scale-105 transition-all shadow-[0_20px_50px_rgba(255,255,255,0.1)]"
                            onClick={() => navigate(isAuthenticated ? '/dashboard' : '/onboarding')}
                        >
                            {isAuthenticated ? 'Go to Dashboard' : 'Start Your Audit Now'}
                        </button>
                    </div>
                </section>
            </main>
            {/* Footer */}
            <footer className="w-full border-t border-[#494456]/20 bg-[#121317]">
                <div className="flex flex-col md:flex-row justify-between items-center px-12 py-16 max-w-7xl mx-auto gap-8">
                    <div className="flex flex-col items-center md:items-start gap-4">
                        <div className="text-lg font-bold text-slate-50 font-headline">CodeMind AI</div>
                        <p className="text-slate-500 font-['Manrope'] text-sm">© 2024 CodeMind AI. Built for the neon architect.</p>
                    </div>
                    <div className="flex flex-wrap justify-center gap-8 font-['Manrope'] text-sm">
                        <a className="text-slate-500 hover:text-[#cdbdff] transition-colors" href="#">Documentation</a>
                        <a className="text-slate-500 hover:text-[#cdbdff] transition-colors" href="#">API Reference</a>
                        <a className="text-slate-500 hover:text-[#cdbdff] transition-colors" href="#">Privacy Policy</a>
                        <a className="text-slate-500 hover:text-[#cdbdff] transition-colors" href="#">Terms of Service</a>
                        <a className="text-slate-500 hover:text-[#cdbdff] transition-colors" href="#">Security</a>
                    </div>
                </div>
            </footer>

        </div>
    );
}
