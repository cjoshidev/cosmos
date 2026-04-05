import React, { createContext, useState, useContext } from 'react';

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [userState, setUserState] = useState({
    name: 'Neon Architect',
    experienceLevel: 'senior',
    primaryLanguage: 'Python',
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
      keyStrokes: 0
    }
  });

  const updateState = (updates) => {
    setUserState(prev => ({ ...prev, ...updates }));
  };

  const incrementMetric = (metric, amount = 1) => {
    setUserState(prev => ({
      ...prev,
      metrics: {
        ...prev.metrics,
        [metric]: (prev.metrics[metric] || 0) + amount
      }
    }));
  };

  const resetMetrics = () => {
    setUserState(prev => ({
      ...prev,
      metrics: {
        blurCount: 0,
        pasteCount: 0,
        copyCount: 0,
        timeSpentSeconds: 0,
        keyStrokes: 0
      }
    }));
  };

  return (
    <AppContext.Provider value={{ userState, updateState, incrementMetric, resetMetrics }}>
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => useContext(AppContext);
