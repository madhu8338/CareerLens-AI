
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate
} from "react-router-dom";

import {
  AuthProvider,
  useAuth
} from "./context/AuthContext";

import { AnalysisProvider } from "./context/AnalysisContext";

import Navbar from "./components/Navbar";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import ResumeAnalyzer from "./pages/ResumeAnalyzer";
import JobMatching from "./pages/JobMatching";
import SkillGapAnalysis from "./pages/SkillGapAnalysis";
import LearningRoadmapPage from "./pages/LearningRoadmapPage";
import ApplicationTracker from "./pages/ApplicationTracker";
import InterviewPreparation from "./pages/InterviewPreparation";
import LiveJobs from "./pages/LiveJobs";
import AdminDashboard from "./pages/AdminDashboard";


// Protected Route

function ProtectedRoute({ children }) {

  const { user } = useAuth();

  return user
    ? children
    : <Navigate to="/login" replace />;

}


// Admin Route

function AdminRoute({ children }) {

  const { user } = useAuth();

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (user.role !== "ADMIN") {
    return <Navigate to="/dashboard" replace />;
  }

  return children;

}


// Application Routes

function AppRoutes() {

  const { user } = useAuth();

  return (

    <AnalysisProvider key={user?.email || "guest"}>

      <Navbar />

      <Routes>

        <Route path="/" element={<Home />} />

        <Route path="/login" element={<Login />} />

        <Route path="/register" element={<Register />} />

        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/resume-analyzer"
          element={
            <ProtectedRoute>
              <ResumeAnalyzer />
            </ProtectedRoute>
          }
        />

        <Route
          path="/job-matching"
          element={
            <ProtectedRoute>
              <JobMatching />
            </ProtectedRoute>
          }
        />

        <Route
          path="/skill-gap"
          element={
            <ProtectedRoute>
              <SkillGapAnalysis />
            </ProtectedRoute>
          }
        />

        <Route
          path="/learning-roadmap"
          element={
            <ProtectedRoute>
              <LearningRoadmapPage />
            </ProtectedRoute>
          }
        />

        <Route
          path="/application-tracker"
          element={
            <ProtectedRoute>
              <ApplicationTracker />
            </ProtectedRoute>
          }
        />

        <Route
          path="/interview-preparation"
          element={
            <ProtectedRoute>
              <InterviewPreparation />
            </ProtectedRoute>
          }
        />

        <Route
          path="/live-jobs"
          element={
            <ProtectedRoute>
              <LiveJobs />
            </ProtectedRoute>
          }
        />

        {/* Administrator Dashboard */}

        <Route
          path="/admin"
          element={
            <AdminRoute>
              <AdminDashboard />
            </AdminRoute>
          }
        />

        <Route
          path="*"
          element={<Navigate to="/" replace />}
        />

      </Routes>

    </AnalysisProvider>

  );

}


// Main Application

export default function App() {

  return (

    <BrowserRouter>

      <AuthProvider>

        <AppRoutes />

      </AuthProvider>

    </BrowserRouter>

  );

}
