import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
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
import SignIn from './pages/SignIn';
import { AppProvider, useAppContext } from './context/AppContext';

// ── Protected route: redirects to /signin when there is no active session ────
function ProtectedRoute({ children }) {
  const { isAuthenticated, authLoading } = useAppContext();

  if (authLoading) {
    // Show a minimal full-screen spinner while Supabase resolves the session
    return (
      <div className="w-full min-h-screen bg-surface flex items-center justify-center">
        <span className="material-symbols-outlined text-primary text-5xl animate-spin">refresh</span>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/signin" replace />;
  }

  return children;
}

function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <Routes>
          {/* Public routes */}
          <Route path="/" element={<LandingPage />} />
          <Route path="/signin" element={<SignIn />} />
          <Route path="/methodology" element={<Methodology />} />
          <Route path="/audience" element={<TargetAudience />} />

          {/* Protected routes — require a valid Supabase session */}
          <Route path="/onboarding" element={<ProtectedRoute><Onboarding /></ProtectedRoute>} />
          <Route path="/test-intro" element={<ProtectedRoute><TestIntro /></ProtectedRoute>} />
          <Route path="/assessment" element={<ProtectedRoute><AssessmentEditor /></ProtectedRoute>} />
          <Route path="/debugging" element={<ProtectedRoute><DebuggingChallenge /></ProtectedRoute>} />
          <Route path="/progress" element={<ProtectedRoute><ProgressTracking /></ProtectedRoute>} />
          <Route path="/performance" element={<ProtectedRoute><PerformanceComp /></ProtectedRoute>} />
          <Route path="/dashboard" element={<ProtectedRoute><AnalyticsDashboard /></ProtectedRoute>} />
          <Route path="/results" element={<ProtectedRoute><ShareableResults /></ProtectedRoute>} />
          <Route path="/recovery" element={<ProtectedRoute><RecoveryPlan /></ProtectedRoute>} />
        </Routes>
      </BrowserRouter>
    </AppProvider>
  );
}

export default App;
