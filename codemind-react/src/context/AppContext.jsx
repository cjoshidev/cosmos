import React, { createContext, useState, useContext } from 'react';

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [userState, setUserState] = useState({
    name: 'Neon Architect',
    experienceLevel: 'senior',
    primaryLanguage: 'JavaScript',
    aiToolsUsedDaily: true,
    assessmentScore: null,
    testProgress: 0,
  });

  const updateState = (updates) => {
    setUserState(prev => ({ ...prev, ...updates }));
  };

  return (
    <AppContext.Provider value={{ userState, updateState }}>
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => useContext(AppContext);
