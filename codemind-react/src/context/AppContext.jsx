import React, { createContext, useState, useContext, useEffect } from 'react';
import { supabase } from '../lib/supabase';

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  // ── Auth state ──────────────────────────────────────────────────────────────
  const [session, setSession] = useState(null);
  const [authUser, setAuthUser] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);

  // ── Profile / assessment state (unchanged shape) ────────────────────────────
  const [userState, setUserState] = useState({
    name: '',
    experienceLevel: 'intermediate',
    primaryLanguage: 'JavaScript',
    aiToolsUsedDaily: true,
    githubUsername: '',
    ide: 'vscode',
    primaryGoal: 'personal_audit',
    assessmentScore: null,
    testProgress: 0,
    metrics: {
      blurCount: 0,
      pasteCount: 0,
      copyCount: 0,
      timeSpentSeconds: 0,
      keyStrokes: 0,
    },
  });

  // ── Subscribe to Supabase auth changes ──────────────────────────────────────
  useEffect(() => {
    // onAuthStateChange fires synchronously with INITIAL_SESSION on mount,
    // giving us the stored token from localStorage. We do NOT call getSession()
    // separately — having both caused a race condition where onAuthStateChange
    // could fire with session=null before the token was validated, which set
    // authLoading=false too early and triggered ProtectedRoute to redirect.
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
      setAuthUser(session?.user ?? null);
      setAuthLoading(false); // Only set to false after first real event
    });

    return () => subscription.unsubscribe();
  }, []);

  // ── Helpers ─────────────────────────────────────────────────────────────────
  const updateState = (updates) => {
    setUserState((prev) => ({ ...prev, ...updates }));
  };

  const incrementMetric = (metric, amount = 1) => {
    setUserState((prev) => ({
      ...prev,
      metrics: {
        ...prev.metrics,
        [metric]: (prev.metrics[metric] || 0) + amount,
      },
    }));
  };

  const resetMetrics = () => {
    setUserState((prev) => ({
      ...prev,
      metrics: {
        blurCount: 0,
        pasteCount: 0,
        copyCount: 0,
        timeSpentSeconds: 0,
        keyStrokes: 0,
      },
    }));
  };

  const signOut = async () => {
    await supabase.auth.signOut();
  };

  return (
    <AppContext.Provider
      value={{
        // Auth
        session,
        authUser,
        authLoading,
        isAuthenticated: !!session,
        signOut,
        // Profile + assessment
        userState,
        updateState,
        incrementMetric,
        resetMetrics,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => useContext(AppContext);
