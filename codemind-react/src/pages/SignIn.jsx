import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../lib/supabase';

export default function SignIn() {
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [mode, setMode] = useState('signin'); // 'signin' | 'signup'
  const [error, setError] = useState('');
  const [info, setInfo] = useState('');

  // ── OAuth ──────────────────────────────────────────────────────────────────
  const handleOAuth = async (provider) => {
    setError('');
    const { error } = await supabase.auth.signInWithOAuth({
      provider,
      options: {
        redirectTo: `${window.location.origin}/onboarding`,
      },
    });
    if (error) setError(error.message);
  };

  // ── Email / Password ───────────────────────────────────────────────────────
  const handleEmailAuth = async (e) => {
    e.preventDefault();
    setError('');
    setInfo('');
    setIsLoading(true);

    try {
      if (mode === 'signup') {
        const { error } = await supabase.auth.signUp({ email, password });
        if (error) throw error;
        setInfo('Check your email for a confirmation link, then come back to sign in.');
      } else {
        const { data, error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
        
        // Fetch profile to see if they are returning or new user
        const { data: profile } = await supabase
          .from('users')
          .select('full_name')
          .eq('id', data.user.id)
          .single();

        if (profile?.full_name) {
          navigate('/dashboard');
        } else {
          navigate('/onboarding');
        }
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  // ── Forgot password ────────────────────────────────────────────────────────
  const handleForgotPassword = async () => {
    if (!email) {
      setError('Enter your email address above first.');
      return;
    }
    setError('');
    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/signin`,
    });
    if (error) setError(error.message);
    else setInfo('Password reset email sent — check your inbox.');
  };

  return (
    <div className="w-full min-h-screen bg-surface flex flex-col items-center justify-center relative overflow-hidden">

      {/* Background Ambience */}
      <div className="absolute top-1/4 -right-[20%] w-[800px] h-[800px] bg-primary/10 rounded-full blur-[150px] pointer-events-none"></div>
      <div className="absolute -bottom-1/4 -left-[20%] w-[600px] h-[600px] bg-secondary-container/10 rounded-full blur-[150px] pointer-events-none"></div>

      {/* Main Container */}
      <div className="w-full max-w-md px-6 relative z-10 animate-in fade-in slide-in-from-bottom-8 duration-700">

        {/* Logo Header */}
        <div className="flex flex-col items-center space-y-4 mb-10">
          <div className="flex justify-center items-center cursor-pointer hover:opacity-80 transition-opacity" onClick={() => navigate('/')}>
            <span className="material-symbols-outlined text-primary text-4xl" style={{ fontVariationSettings: "'FILL' 1" }}>psychology</span>
          </div>
          <h1 className="font-headline font-bold text-3xl tracking-tight text-white">
            {mode === 'signin' ? 'Welcome back' : 'Create account'}
          </h1>
          <p className="text-on-surface-variant font-body">
            {mode === 'signin'
              ? 'Sign in to access your assessment analytics.'
              : 'Join CodeMind and measure your autonomy score.'}
          </p>
        </div>

        {/* Auth Card */}
        <div className="glass-panel p-8 md:p-10 rounded-[2rem] border border-outline-variant/10 shadow-2xl relative overflow-hidden">
          {/* Top edge glow */}
          <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-primary/30 to-transparent"></div>

          {/* Error / Info banners */}
          {error && (
            <div className="mb-6 px-4 py-3 rounded-xl bg-error/10 border border-error/30 text-error text-sm font-medium">
              {error}
            </div>
          )}
          {info && (
            <div className="mb-6 px-4 py-3 rounded-xl bg-primary/10 border border-primary/30 text-primary text-sm font-medium">
              {info}
            </div>
          )}

          {/* OAuth Buttons */}
          <div className="space-y-4 mb-8">
            <button
              id="btn-github-oauth"
              onClick={() => handleOAuth('github')}
              className="w-full bg-surface-container-highest border border-outline-variant/20 hover:bg-surface-bright text-white font-semibold py-3.5 px-4 rounded-xl flex items-center justify-center gap-3 transition-all active:scale-95"
            >
              <img src="https://cdn-icons-png.flaticon.com/512/25/25231.png" alt="GitHub" className="w-5" style={{ filter: 'invert(1)' }} />
              Continue with GitHub
            </button>
            <button
              id="btn-google-oauth"
              onClick={() => handleOAuth('google')}
              className="w-full bg-surface-container-highest border border-outline-variant/20 hover:bg-surface-bright text-white font-semibold py-3.5 px-4 rounded-xl flex items-center justify-center gap-3 transition-all active:scale-95"
            >
              <img src="https://upload.wikimedia.org/wikipedia/commons/c/c1/Google_%22G%22_logo.svg" alt="Google" className="w-5" />
              Continue with Google
            </button>
          </div>

          {/* Divider */}
          <div className="flex items-center gap-4 mb-8">
            <div className="flex-1 h-px bg-outline-variant/20"></div>
            <span className="text-on-surface-variant text-sm font-label uppercase tracking-widest font-semibold">Or</span>
            <div className="flex-1 h-px bg-outline-variant/20"></div>
          </div>

          {/* Email Form */}
          <form onSubmit={handleEmailAuth} className="space-y-5">
            <div className="space-y-2">
              <label className="text-sm font-medium text-on-surface-variant ml-1 font-label" htmlFor="signin-email">Email address</label>
              <input
                id="signin-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@company.com"
                className="w-full bg-surface-container-lowest border border-outline-variant/20 focus:border-primary/50 focus:ring-1 focus:ring-primary/50 text-white rounded-xl px-4 py-3 outline-none transition-all placeholder:text-outline"
                required
              />
            </div>

            <div className="space-y-2">
              <div className="flex justify-between items-center ml-1">
                <label className="text-sm font-medium text-on-surface-variant font-label" htmlFor="signin-password">Password</label>
                {mode === 'signin' && (
                  <button
                    type="button"
                    onClick={handleForgotPassword}
                    className="text-xs text-primary hover:text-primary-fixed-dim transition-colors"
                  >
                    Forgot password?
                  </button>
                )}
              </div>
              <input
                id="signin-password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full bg-surface-container-lowest border border-outline-variant/20 focus:border-primary/50 focus:ring-1 focus:ring-primary/50 text-white rounded-xl px-4 py-3 outline-none transition-all placeholder:text-outline"
                required
                minLength={6}
              />
            </div>

            <button
              id="btn-email-auth-submit"
              type="submit"
              disabled={isLoading}
              className="w-full bg-gradient-to-r from-primary-container to-secondary-container text-white font-bold py-4 rounded-xl mt-2 flex justify-center items-center transition-all hover:scale-[1.02] active:scale-[0.98] shadow-lg shadow-primary-container/20 overflow-hidden relative disabled:opacity-60 disabled:cursor-not-allowed disabled:scale-100"
            >
              {isLoading ? (
                <span className="material-symbols-outlined animate-spin">refresh</span>
              ) : mode === 'signin' ? (
                'Sign In'
              ) : (
                'Create Account'
              )}
            </button>
          </form>
        </div>

        {/* Toggle sign-in / sign-up */}
        <p className="text-center text-on-surface-variant mt-8 font-body">
          {mode === 'signin' ? (
            <>Don't have an account?{' '}
              <span
                className="text-primary hover:text-primary-fixed-dim cursor-pointer font-semibold transition-colors"
                onClick={() => { setMode('signup'); setError(''); setInfo(''); }}
              >
                Get Started
              </span>
            </>
          ) : (
            <>Already have an account?{' '}
              <span
                className="text-primary hover:text-primary-fixed-dim cursor-pointer font-semibold transition-colors"
                onClick={() => { setMode('signin'); setError(''); setInfo(''); }}
              >
                Sign In
              </span>
            </>
          )}
        </p>

      </div>
    </div>
  );
}
