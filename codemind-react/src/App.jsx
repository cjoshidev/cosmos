import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import Onboarding from './pages/Onboarding';
import TestIntro from './pages/TestIntro';
import AssessmentEditor from './pages/AssessmentEditor';
import DebuggingChallenge from './pages/DebuggingChallenge';
import ProgressTracking from './pages/ProgressTracking';
import PerformanceComp from './pages/PerformanceComp';
import AnalyticsDashboard from './pages/AnalyticsDashboard';
import ShareableResults from './pages/ShareableResults';
import RecoveryPlan from './pages/RecoveryPlan';
import Methodology from './pages/Methodology';
import TargetAudience from './pages/TargetAudience';
import { AppProvider } from './context/AppContext';

function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/onboarding" element={<Onboarding />} />
          <Route path="/methodology" element={<Methodology />} />
          <Route path="/audience" element={<TargetAudience />} />
          <Route path="/test-intro" element={<TestIntro />} />
          <Route path="/assessment" element={<AssessmentEditor />} />
          <Route path="/debugging" element={<DebuggingChallenge />} />
          <Route path="/progress" element={<ProgressTracking />} />
          <Route path="/performance" element={<PerformanceComp />} />
          <Route path="/dashboard" element={<AnalyticsDashboard />} />
          <Route path="/results" element={<ShareableResults />} />
          <Route path="/recovery" element={<RecoveryPlan />} />
        </Routes>
      </BrowserRouter>
    </AppProvider>
  );
}

export default App;
