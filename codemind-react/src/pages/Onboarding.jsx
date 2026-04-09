import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import { supabase } from '../lib/supabase';

export default function Onboarding() {
  const navigate = useNavigate();
  const { userState, updateState, authUser } = useAppContext();

  // Local state for the wizard step
  const [currentStep, setCurrentStep] = useState(1);
  const [isChecking, setIsChecking] = useState(true);

  // Local state for the form fields
  const [formData, setFormData] = useState({
    name: userState.name || '',
    experienceLevel: userState.experienceLevel || 'intermediate',
    primaryLanguage: userState.primaryLanguage || 'JavaScript',
    aiToolsUsedDaily: userState.aiToolsUsedDaily ?? true,
    githubUsername: userState.githubUsername || '',
    ide: userState.ide || 'vscode',
    primaryGoal: userState.primaryGoal || 'personal_audit'
  });

  // Check once authUser is resolved (after onAuthStateChange fires).
  // If full_name is already set in the DB, the user has done onboarding — skip to dashboard.
  useEffect(() => {
    if (!authUser) return; // wait until session is confirmed

    const checkExistingProfile = async () => {
      const { data: profile } = await supabase
        .from('users')
        .select('full_name, experience_level, primary_language, ai_tools_used_daily, github_username, preferred_ide, primary_goal')
        .eq('id', authUser.id)
        .single();

      if (profile?.full_name) {
        // Already onboarded — go straight to dashboard
        navigate('/dashboard', { replace: true });
      } else {
        if (profile) {
          // Row exists but no name yet — pre-fill whatever is saved
          setFormData(prev => ({
            ...prev,
            name: profile.full_name || prev.name,
            experienceLevel: profile.experience_level || prev.experienceLevel,
            primaryLanguage: profile.primary_language || prev.primaryLanguage,
            aiToolsUsedDaily: profile.ai_tools_used_daily ?? prev.aiToolsUsedDaily,
            githubUsername: profile.github_username || prev.githubUsername,
            ide: profile.preferred_ide || prev.ide,
            primaryGoal: profile.primary_goal || prev.primaryGoal,
          }));
        }
        setIsChecking(false);
      }
    };

    checkExistingProfile();
  }, [authUser]); // re-run whenever auth resolves

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const nextStep = () => {
    // Basic validation
    if (currentStep === 1 && !formData.name.trim()) {
      alert("Please enter your name to continue.");
      return;
    }
    if (currentStep < 3) {
      setCurrentStep(prev => prev + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(prev => prev - 1);
    }
  };

  const [isSaving, setIsSaving] = useState(false);
  const [saveError, setSaveError] = useState('');

  const handleFinalize = async () => {
    setIsSaving(true);
    setSaveError('');

    // Get current auth user so we know the row ID
    const { data: { user } } = await supabase.auth.getUser();

    if (user) {
      const { error } = await supabase.from('users').upsert({
        id: user.id,
        email: user.email,
        full_name: formData.name,
        experience_level: formData.experienceLevel,
        primary_language: formData.primaryLanguage,
        ai_tools_used_daily: formData.aiToolsUsedDaily,
        github_username: formData.githubUsername,
        preferred_ide: formData.ide,
        primary_goal: formData.primaryGoal,
      });

      if (error) {
        // Non-blocking: log the error but don't trap the user.
        // This usually means the SQL schema hasn't been run yet.
        console.warn('[CodeMind] Profile upsert failed (DB schema may not be set up yet):', error.message);
        setSaveError(`Profile not saved to DB: ${error.message}. Continuing anyway…`);
      }
    }

    // Push local state back to global context as well (for in-memory reads)
    updateState({
      name: formData.name,
      experienceLevel: formData.experienceLevel,
      primaryLanguage: formData.primaryLanguage,
      aiToolsUsedDaily: formData.aiToolsUsedDaily,
      githubUsername: formData.githubUsername,
      ide: formData.ide,
      primaryGoal: formData.primaryGoal,
    });

    setIsSaving(false);
    navigate('/test-intro');
  };

  const renderStepIndicators = () => {
    return (
      <div className="flex gap-1.5">
        <div className={`h-1 w-8 rounded-full transition-colors ${currentStep >= 1 ? 'bg-primary shadow-[0_0_8px_rgba(205,189,255,0.4)]' : 'bg-surface-variant'}`}></div>
        <div className={`h-1 w-8 rounded-full transition-colors ${currentStep >= 2 ? 'bg-primary shadow-[0_0_8px_rgba(205,189,255,0.4)]' : 'bg-surface-variant'}`}></div>
        <div className={`h-1 w-8 rounded-full transition-colors ${currentStep >= 3 ? 'bg-primary shadow-[0_0_8px_rgba(205,189,255,0.4)]' : 'bg-surface-variant'}`}></div>
      </div>
    );
  };

  const renderStep1 = () => (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="space-y-2">
        <label className="font-label text-sm font-medium text-on-surface-variant ml-1" htmlFor="name">Full Name</label>
        <input 
          value={formData.name}
          onChange={(e) => handleInputChange('name', e.target.value)}
          className="w-full bg-surface-container-lowest border-none ring-1 ring-outline-variant/20 focus:ring-2 focus:ring-primary/50 rounded-xl px-4 py-3.5 text-on-surface placeholder:text-outline transition-all outline-none" 
          id="name" placeholder="John Doe" type="text"
        />
      </div>

      <div className="space-y-2">
        <label className="font-label text-sm font-medium text-on-surface-variant ml-1" htmlFor="experience">Experience level</label>
        <div className="relative">
          <select 
            value={formData.experienceLevel}
            onChange={(e) => handleInputChange('experienceLevel', e.target.value)}
            className="w-full appearance-none bg-surface-container-lowest border-none ring-1 ring-outline-variant/20 focus:ring-2 focus:ring-primary/50 rounded-xl px-4 py-3.5 text-on-surface transition-all outline-none cursor-pointer" id="experience"
          >
            <option value="beginner">Junior (0-2 years)</option>
            <option value="intermediate">Mid-Level (3-5 years)</option>
            <option value="senior">Senior (5+ years)</option>
            <option value="lead">Lead/Staff/Principal</option>
          </select>
          <span className="material-symbols-outlined absolute right-4 top-1/2 -translate-y-1/2 text-on-surface-variant pointer-events-none">expand_more</span>
        </div>
      </div>

      <div className="space-y-3">
        <label className="font-label text-sm font-medium text-on-surface-variant ml-1">Primary language</label>
        <div className="flex flex-wrap gap-2">
          {['JavaScript', 'TypeScript', 'Python', 'Go', 'Rust'].map(lang => (
            <button 
              key={lang}
              onClick={() => handleInputChange('primaryLanguage', lang)}
              className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all ${formData.primaryLanguage === lang ? 'bg-secondary-container text-on-secondary-container border border-secondary/20 shadow-[0_0_15px_rgba(0,175,254,0.15)]' : 'bg-surface-variant text-on-surface-variant hover:bg-surface-container-high'}`} 
              type="button" 
            >
              {lang}
            </button>
          ))}
        </div>
      </div>

      <div className="flex items-center justify-between p-4 bg-surface-container-low/50 rounded-xl ring-1 ring-outline-variant/10">
        <div className="flex flex-col">
          <span className="text-sm font-semibold text-on-surface">Do you use AI tools daily?</span>
          <span className="text-xs text-on-surface-variant">Copilot, ChatGPT, or Cursor</span>
        </div>
        <button 
          onClick={() => handleInputChange('aiToolsUsedDaily', !formData.aiToolsUsedDaily)}
          className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 focus:outline-none ring-2 ring-offset-2 ring-offset-surface ${formData.aiToolsUsedDaily ? 'bg-primary-container ring-primary/20' : 'bg-surface-variant ring-transparent'}`} 
          role="switch" type="button"
        >
          <span className={`${formData.aiToolsUsedDaily ? 'translate-x-5' : 'translate-x-0'} pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200`}></span>
        </button>
      </div>
    </div>
  );

  const renderStep2 = () => (
    <div className="space-y-8 animate-in fade-in slide-in-from-right-8 duration-500">
      <div className="text-center mb-6">
        <div className="inline-flex p-3 rounded-xl bg-primary/10 text-primary mb-4">
          <span className="material-symbols-outlined text-3xl">commit</span>
        </div>
        <h3 className="font-headline font-bold text-xl text-white">Connect Your Ecosystem</h3>
        <p className="text-sm text-on-surface-variant mt-2">We analyze your historical commit velocity to establish an accurate assessment baseline.</p>
      </div>

      <div className="space-y-2">
        <label className="font-label text-sm font-medium text-on-surface-variant ml-1" htmlFor="github">GitHub Username (Optional)</label>
        <div className="relative flex items-center">
          <span className="material-symbols-outlined absolute left-4 text-on-surface-variant">code</span>
          <input 
            value={formData.githubUsername}
            onChange={(e) => handleInputChange('githubUsername', e.target.value)}
            className="w-full bg-surface-container-lowest border-none ring-1 ring-outline-variant/20 focus:ring-2 focus:ring-primary/50 rounded-xl pl-12 pr-4 py-3.5 text-on-surface placeholder:text-outline transition-all outline-none" 
            id="github" placeholder="octocat" type="text"
          />
        </div>
      </div>

      <div className="space-y-3">
        <label className="font-label text-sm font-medium text-on-surface-variant ml-1">Preferred Environment</label>
        <div className="grid grid-cols-2 gap-3">
          {[
            { id: 'vscode', label: 'VS Code' },
            { id: 'cursor', label: 'Cursor' },
            { id: 'jetbrains', label: 'JetBrains' },
            { id: 'vim', label: 'Vim / Neovim' }
          ].map(env => (
            <div 
              key={env.id}
              onClick={() => handleInputChange('ide', env.id)}
              className={`p-4 rounded-xl cursor-pointer text-center font-semibold text-sm transition-all border ${formData.ide === env.id ? 'bg-primary/20 border-primary/50 text-white shadow-[0_0_15px_rgba(205,189,255,0.2)]' : 'bg-surface-container-low border-outline-variant/10 text-on-surface-variant hover:bg-surface-container-high'}`}
            >
              {env.label}
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const renderStep3 = () => (
    <div className="space-y-6 animate-in fade-in slide-in-from-right-8 duration-500">
      <div className="text-center mb-6">
        <div className="inline-flex p-3 rounded-xl bg-secondary/10 text-secondary mb-4">
          <span className="material-symbols-outlined text-3xl">flag</span>
        </div>
        <h3 className="font-headline font-bold text-xl text-white">Define Your Objective</h3>
        <p className="text-sm text-on-surface-variant mt-2">How will you be using the CodeMind platform?</p>
      </div>

      <div className="grid gap-4">
        {[
          { id: 'personal_audit', icon: 'psychology', label: 'Personal Cognitive Audit', desc: 'Identify AI dependencies in my own workflow.' },
          { id: 'interview_prep', icon: 'workspace_premium', label: 'Elite Interview Prep', desc: 'Sharpen raw logic for upcoming technical screenings.' },
          { id: 'team_benchmark', icon: 'groups', label: 'Team Benchmarking', desc: 'Audit engineering autonomy across my organization.' }
        ].map(goal => (
           <div 
            key={goal.id}
            onClick={() => handleInputChange('primaryGoal', goal.id)}
            className={`p-5 rounded-2xl cursor-pointer flex gap-4 transition-all border ${formData.primaryGoal === goal.id ? 'bg-secondary/10 border-secondary/50 shadow-[0_0_20px_rgba(0,175,254,0.15)]' : 'bg-surface-container-low border-outline-variant/10 hover:bg-surface-container-high'}`}
          >
            <div className={`p-2 rounded-lg shrink-0 h-fit ${formData.primaryGoal === goal.id ? 'bg-secondary/20 text-secondary' : 'bg-surface-variant text-on-surface-variant'}`}>
              <span className="material-symbols-outlined">{goal.icon}</span>
            </div>
            <div>
               <h4 className={`font-headline font-bold mb-1 ${formData.primaryGoal === goal.id ? 'text-white' : 'text-on-surface'}`}>{goal.label}</h4>
               <p className="text-sm text-on-surface-variant">{goal.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  if (isChecking) {
    return (
      <div className="w-full min-h-screen bg-surface flex items-center justify-center">
        <span className="material-symbols-outlined text-primary text-5xl animate-spin">refresh</span>
      </div>
    );
  }

  return (
    <div className="w-full flex-grow flex flex-col min-h-screen">
      
      {/* Hero Ambient Background */}
      <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-[10%] -left-[10%] w-[40%] h-[40%] bg-primary-container opacity-10 blur-[120px] rounded-full"></div>
        <div className="absolute top-[20%] -right-[5%] w-[30%] h-[30%] bg-secondary-container opacity-10 blur-[120px] rounded-full"></div>
      </div>

      {/* Main Content Canvas */}
      <main className="flex-grow flex items-center justify-center px-6 py-12 relative z-10">
        <div className="max-w-xl w-full">
          
          {/* Logo Section */}
          <div className="flex justify-center mb-10">
            <div className="flex items-center gap-2 cursor-pointer hover:opacity-80 transition-opacity" onClick={() => navigate('/')}>
              <span className="material-symbols-outlined text-primary text-3xl" style={{fontVariationSettings: "'FILL' 1"}}>psychology</span>
              <h1 className="font-headline font-bold text-2xl tracking-tighter text-white">CodeMind</h1>
            </div>
          </div>

          {/* Onboarding Card */}
          <div className="glass-panel rounded-[2.5rem] p-8 md:p-12 shadow-2xl relative overflow-hidden group border border-outline-variant/10">
            {/* Subtle Top Edge Highlight */}
            <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-surface-bright/40 to-transparent"></div>
            
            {/* Header Content */}
            <div className="mb-10 text-center">
              <div className="flex justify-between items-center mb-6">
                <span className="font-label text-xs uppercase tracking-widest text-on-surface-variant font-semibold">
                  Step {currentStep} of 3
                </span>
                {renderStepIndicators()}
              </div>
              <h2 className="font-headline text-3xl md:text-4xl font-bold tracking-tight text-on-surface mb-3">
                {currentStep === 1 && "Let's measure your coding brain"}
                {currentStep === 2 && "Ecosystem Synchronization"}
                {currentStep === 3 && "Establish Target Baseline"}
              </h2>
              <p className="text-on-surface-variant text-lg leading-relaxed">
                {currentStep === 1 && "Complete your profile to customize your technical assessment journey."}
                {currentStep === 2 && "Syncing provides a clearer heuristic for your capability delta."}
                {currentStep === 3 && "Determines your assessment difficulty threshold and score curve."}
              </p>
            </div>

            {/* Save-error banner — shown when DB upsert fails */}
            {saveError && (
              <div className="mb-6 px-4 py-3 rounded-xl bg-yellow-500/10 border border-yellow-500/30 text-yellow-300 text-sm font-medium">
                ⚠️ {saveError}
              </div>
            )}

            {/* Form Area */}
            <div className="min-h-[300px]">
               {currentStep === 1 && renderStep1()}
               {currentStep === 2 && renderStep2()}
               {currentStep === 3 && renderStep3()}
            </div>

            {/* CTA Group */}
            <div className="pt-8 mt-8 border-t border-outline-variant/10 flex gap-4">
              {currentStep > 1 && (
                <button 
                  onClick={prevStep}
                  className="px-6 py-4 rounded-xl font-bold text-on-surface-variant hover:text-white bg-surface-container hover:bg-surface-container-high transition-all" 
                  type="button"
                >
                  Back
                </button>
              )}
              
              {currentStep < 3 ? (
                <button 
                  onClick={nextStep}
                  className="flex-1 bg-gradient-to-r from-primary-container to-secondary-container hover:scale-[1.01] active:scale-[0.98] transition-all py-4 rounded-xl font-headline font-bold text-white text-lg flex items-center justify-center gap-2 shadow-lg shadow-primary-container/20 group" 
                  type="button"
                >
                  Next Step
                  <span className="material-symbols-outlined transition-transform group-hover:translate-x-1">arrow_forward</span>
                </button>
              ) : (
                 <button 
                  onClick={handleFinalize}
                  disabled={isSaving}
                  className="flex-1 bg-gradient-to-r from-primary-container to-secondary-container hover:scale-[1.01] active:scale-[0.98] transition-all py-4 rounded-xl font-headline font-bold text-white text-lg flex items-center justify-center gap-2 shadow-lg shadow-primary-container/20 group disabled:opacity-60 disabled:cursor-not-allowed disabled:scale-100" 
                  type="button"
                >
                  {isSaving ? (
                    <span className="material-symbols-outlined animate-spin">refresh</span>
                  ) : (
                    <>
                      Finalize Profile
                      <span className="material-symbols-outlined transition-transform group-hover:translate-x-1">check_circle</span>
                    </>
                  )}
                </button>
              )}
            </div>

          </div>

          {/* Secondary Action */}
          <div className="mt-8 text-center">
            <button className="text-on-surface-variant hover:text-primary text-sm font-medium transition-colors">
              Already have an account? Sign In
            </button>
           </div>

        </div>
      </main>

      {/* Shared Footer */}
      <footer className="w-full bg-[#121317] border-t border-outline-variant/10 py-6 relative z-10">
        <div className="max-w-screen-2xl mx-auto px-8 flex justify-center text-on-surface-variant text-sm font-label uppercase tracking-widest opacity-60">
          © 2024 CodeMind AI. Built for the neon architect.
        </div>
      </footer>

    </div>
  );
}
