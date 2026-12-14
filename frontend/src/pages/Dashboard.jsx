
import { useState, useEffect } from "react";

import {
  LayoutDashboard,
  FileSearch,
  BriefcaseBusiness,
  Target,
  GraduationCap,
  ClipboardList,
  BrainCircuit,
  UserCircle,
  LogOut
} from "lucide-react";

import { useNavigate } from "react-router-dom";

import { useAuth } from "../context/AuthContext";

import { useAnalysis } from "../context/AnalysisContext";

import {
  getApplicationStatistics
} from "../services/api";


export default function Dashboard() {

  const { user, logout } = useAuth();

  const { analysis, clearAnalysis } = useAnalysis();

  const navigate = useNavigate();

  const [applicationStats, setApplicationStats] =
    useState(null);

  const [statsError, setStatsError] = useState(false);

  const token = user?.token;


  // Fetch application statistics

  useEffect(() => {

    if (!token) return;

    let active = true;

    setApplicationStats(null);
    setStatsError(false);

    async function loadStatistics() {

      try {

        const response =
          await getApplicationStatistics(token);

        if (active) {

          setApplicationStats(response.data);

        }

      } catch (error) {

        if (active) {

          setStatsError(true);

        }

      }

    }

    loadStatistics();

    return () => {

      active = false;

    };

  }, [token]);


  // Career modules

  const modules = [

    {
      icon: FileSearch,
      title: "Resume Analyzer",
      description:
        "Analyze your resume and extract technical skills.",
      enabled: true,
      path: "/resume-analyzer"
    },

    {
      icon: BriefcaseBusiness,
      title: "Job Matching",
      description:
        "Discover career roles matching your technical skills.",
      enabled: true,
      path: "/job-matching"
    },

    {
      icon: Target,
      title: "Skill Gap Analysis",
      description:
        "Discover the skills you need to improve.",
      enabled: true,
      path: "/skill-gap"
    },

    {
      icon: GraduationCap,
      title: "Learning Roadmap",
      description:
        "Explore your personalized learning plan.",
      enabled: true,
      path: "/learning-roadmap"
    },

    {
      icon: ClipboardList,
      title: "Application Tracker",
      description:
        "Track and manage your job applications.",
      enabled: true,
      path: "/application-tracker"
    },

    {
      icon: BrainCircuit,
      title: "Interview Preparation",
      description:
        "Practice personalized technical and HR interview questions based on your career goals and skill gaps.",
      enabled: true,
      path: "/interview-preparation"
    },

    {
      icon: BriefcaseBusiness,
      title: "Live Job Opportunities",
      description:
        "Search real job vacancies by skill and location, explore job listings and track your applications.",
      enabled: true,
      path: "/live-jobs"
    }

  ];


  // Logout

  function handleLogout() {

    clearAnalysis();

    logout();

    navigate("/login");

  }


  // Navigate to career modules

  function handleModuleClick(module) {

    if (module.enabled && module.path) {

      navigate(module.path);

    }

  }


  return (

    <div className="dashboard">

      {/* Sidebar */}

      <aside className="sidebar">

        <h3>Career Workspace</h3>

        <div className="sidebar-item active">

          <LayoutDashboard size={20} />

          Dashboard

        </div>


        {modules.map((module) => {

          const Icon = module.icon;

          return (

            <button

              type="button"

              className={`sidebar-item ${
                module.enabled ? "" : "pending"
              }`}

              key={module.title}

              disabled={!module.enabled}

              onClick={() =>
                handleModuleClick(module)
              }

              style={{
                cursor: module.enabled
                  ? "pointer"
                  : "not-allowed",
                background: "transparent",
                border: "none",
                textAlign: "left",
                width: "100%"
              }}

            >

              <Icon size={20} />

              {module.title}

            </button>

          );

        })}


        <button

          className="sidebar-item logout-btn"

          onClick={handleLogout}

        >

          <LogOut size={20} />

          Logout

        </button>

      </aside>


      {/* Dashboard content */}

      <main className="dashboard-content">


        {/* Welcome banner */}

        <div className="welcome-banner">

          <div>

            <h1>Welcome, {user.name}!</h1>

            <p>
              Let's take the next step towards
              your dream career.
            </p>

          </div>

          <UserCircle size={55} />

        </div>


        {/* Dynamic statistics */}

        <div className="stats-grid">

          <div className="stat-card">

            <p>Resume Status</p>

            <h3
              style={{
                color: analysis
                  ? "#059669"
                  : undefined
              }}
            >

              {analysis
                ? "Analyzed"
                : "Not uploaded"}

            </h3>

          </div>


          <div className="stat-card">

            <p>Job Matches</p>

            <h3>

              {analysis?.total_recommendations ?? "—"}

            </h3>

          </div>


          <div className="stat-card">

            <p>Compatibility</p>

            <h3>

              {analysis?.best_match
                ? `${analysis.best_match.match_percentage}%`
                : "—"}

            </h3>

          </div>


          <div className="stat-card">

            <p>Applications</p>

            <h3>

              {applicationStats?.totalApplications ?? "—"}

            </h3>

            {statsError && (

              <small className="text-red-500">

                Unable to load

              </small>

            )}

          </div>

        </div>


        {/* Best career recommendation */}

        {analysis?.best_match && (

          <section className="bg-white border border-violet-200 rounded-2xl p-6 my-6 shadow-sm">

            <div className="flex flex-wrap items-center justify-between gap-4 mb-4">

              <div className="flex items-center gap-3">

                <div className="bg-violet-100 text-violet-600 rounded-xl p-3">

                  <Target size={26} />

                </div>

                <div>

                  <p className="text-sm text-violet-600 font-semibold">

                    Your Best Career Match

                  </p>

                  <h2 className="text-xl font-bold text-slate-900">

                    {analysis.best_match.job_title}

                  </h2>

                </div>

              </div>


              <div className="text-right">

                <p className="text-3xl font-bold text-emerald-600">

                  {analysis.best_match.match_percentage}%

                </p>

                <p className="text-xs text-slate-500">

                  Career Compatibility

                </p>

              </div>

            </div>


            <div className="w-full bg-slate-100 rounded-full h-3 mb-5">

              <div

                className="bg-violet-600 h-3 rounded-full"

                style={{
                  width: `${Math.min(
                    100,
                    Math.max(
                      0,
                      analysis.best_match.match_percentage
                    )
                  )}%`
                }}

              />

            </div>


            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-5">

              <div className="bg-violet-50 p-4 rounded-xl">

                <p className="text-2xl font-bold text-violet-700">

                  {analysis.total_skills}

                </p>

                <p className="text-sm text-slate-600">

                  Skills Detected

                </p>

              </div>


              <div className="bg-emerald-50 p-4 rounded-xl">

                <p className="text-2xl font-bold text-emerald-700">

                  {analysis.best_match.total_matched_skills}

                </p>

                <p className="text-sm text-slate-600">

                  Matched Skills

                </p>

              </div>


              <div className="bg-orange-50 p-4 rounded-xl">

                <p className="text-2xl font-bold text-orange-700">

                  {analysis.best_match.total_missing_skills}

                </p>

                <p className="text-sm text-slate-600">

                  Skill Gaps

                </p>

              </div>

            </div>


            <div className="flex flex-wrap gap-3">

              <button

                type="button"

                onClick={() =>
                  navigate("/job-matching")
                }

                className="bg-violet-600 hover:bg-violet-700 text-white font-semibold px-5 py-3 rounded-xl cursor-pointer"

              >

                View Career Matches

              </button>


              <button

                type="button"

                onClick={() =>
                  navigate("/skill-gap")
                }

                className="border border-violet-300 text-violet-700 hover:bg-violet-50 font-semibold px-5 py-3 rounded-xl cursor-pointer"

              >

                View Skill Gaps

              </button>


              <button

                type="button"

                onClick={() =>
                  navigate("/learning-roadmap", {
                    state: {
                      jobId: analysis.best_match.job_id
                    }
                  })
                }

                className="border border-violet-300 text-violet-700 hover:bg-violet-50 font-semibold px-5 py-3 rounded-xl cursor-pointer"

              >

                View Learning Roadmap

              </button>

            </div>

          </section>

        )}


        {/* Application overview */}

        {applicationStats && (

          <section className="bg-white border border-slate-200 rounded-2xl p-6 my-6 shadow-sm">

            <div className="flex flex-wrap items-center justify-between gap-4 mb-5">

              <div className="flex items-center gap-3">

                <div className="bg-violet-100 text-violet-600 rounded-xl p-3">

                  <ClipboardList size={26} />

                </div>

                <div>

                  <h2 className="text-xl font-bold text-slate-900">

                    Application Overview

                  </h2>

                  <p className="text-sm text-slate-500">

                    Monitor your job application progress.

                  </p>

                </div>

              </div>

              <button

                type="button"

                onClick={() =>
                  navigate("/application-tracker")
                }

                className="bg-violet-600 hover:bg-violet-700 text-white font-semibold px-5 py-3 rounded-xl cursor-pointer"

              >

                Manage Applications

              </button>

            </div>


            <div className="grid grid-cols-2 lg:grid-cols-3 gap-3">

              {[

                {
                  title: "Applied",
                  value: applicationStats.applied,
                  style: "bg-blue-50 text-blue-700"
                },

                {
                  title: "Shortlisted",
                  value: applicationStats.shortlisted,
                  style: "bg-violet-50 text-violet-700"
                },

                {
                  title: "Interviews",
                  value: applicationStats.interviews,
                  style: "bg-orange-50 text-orange-700"
                },

                {
                  title: "Offers",
                  value: applicationStats.offered,
                  style: "bg-emerald-50 text-emerald-700"
                },

                {
                  title: "Rejected",
                  value: applicationStats.rejected,
                  style: "bg-red-50 text-red-700"
                },

                {
                  title: "Withdrawn",
                  value: applicationStats.withdrawn,
                  style: "bg-slate-100 text-slate-700"
                }

              ].map((item) => (

                <div

                  key={item.title}

                  className={`${item.style} rounded-xl p-4`}

                >

                  <p className="text-2xl font-bold">

                    {item.value ?? 0}

                  </p>

                  <p className="text-sm mt-1">

                    {item.title}

                  </p>

                </div>

              ))}

            </div>

          </section>

        )}


        {/* Live Job Opportunities banner */}

        <section className="my-6 rounded-2xl border border-violet-200 bg-gradient-to-r from-violet-50 to-indigo-50 p-6">

          <div className="flex flex-wrap items-center justify-between gap-5">

            <div className="flex items-center gap-4">

              <div className="rounded-xl bg-violet-600 p-4 text-white">

                <BriefcaseBusiness size={28} />

              </div>

              <div>

                <h2 className="text-xl font-bold text-slate-900">

                  Live Job Opportunities

                </h2>

                <p className="mt-1 text-sm text-slate-600">

                  Discover real job vacancies across India.

                </p>

                <p className="mt-2 text-xs font-semibold text-violet-600">

                  Powered by Adzuna

                </p>

              </div>

            </div>

            <button

              type="button"

              onClick={() => navigate("/live-jobs")}

              className="rounded-xl bg-violet-600 px-6 py-3 font-semibold text-white transition hover:bg-violet-700 cursor-pointer"

            >

              Explore Live Jobs →

            </button>

          </div>

        </section>


        {/* Career tools */}

        <h2>Your Career Tools</h2>

        <div className="features-grid">

          {modules.map((module) => {

            const Icon = module.icon;

            return (

              <article

                className="feature-card"

                key={module.title}

              >

                <div className="feature-icon">

                  <Icon size={28} />

                </div>

                <h3>{module.title}</h3>

                <p>{module.description}</p>

                <button

                  type="button"

                  className="module-btn"

                  disabled={!module.enabled}

                  onClick={() =>
                    handleModuleClick(module)
                  }

                  style={
                    module.enabled
                      ? {
                          background: "#7c3aed",
                          color: "#ffffff",
                          cursor: "pointer",
                          opacity: 1
                        }
                      : {}
                  }

                >

                  {module.enabled
                    ? "Open " + module.title
                    : "Coming Soon"}

                </button>

              </article>

            );

          })}

        </div>


        {/* User profile */}

        <div className="profile-summary">

          <UserCircle size={38} />

          <div>

            <h3>{user.name}</h3>

            <p>{user.email}</p>

            <small>

              Account type: {user.role}

            </small>

          </div>

        </div>

      </main>

    </div>

  );

}
