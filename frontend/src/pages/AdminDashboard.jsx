
import { useState, useEffect, useCallback } from "react";

import { Link } from "react-router-dom";

import {
  ShieldCheck,
  Users,
  User,
  BriefcaseBusiness,
  BrainCircuit,
  GraduationCap,
  BookOpen,
  Layers,
  Code,
  Database,
  Server,
  Activity,
  RefreshCw,
  AlertCircle,
  CheckCircle,
  ArrowLeft,
  ClipboardList,
  Search
} from "lucide-react";

import { useAuth } from "../context/AuthContext";
import api from "../services/api";


// Statistics card

function StatCard({ title, value, icon: Icon, color }) {

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">

      <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${color}`}>
        <Icon size={24} />
      </div>

      <p className="text-sm text-slate-500 mt-4">
        {title}
      </p>

      <h3 className="text-3xl font-bold text-slate-900 mt-1">
        {value == null ? "—" : Number(value).toLocaleString()}
      </h3>

    </div>
  );

}


// System health row

function HealthRow({ name, status, icon: Icon }) {

  const healthy =
    status === "UP" ||
    status === "CONFIGURED";

  return (

    <div className="flex items-center justify-between border-b border-slate-100 py-4">

      <div className="flex items-center gap-3">

        <Icon size={20} className="text-purple-600" />

        <span className="text-sm font-medium text-slate-700">
          {name}
        </span>

      </div>

      <span
        className={`text-xs font-semibold px-3 py-1 rounded-full ${
          healthy
            ? "bg-green-100 text-green-700"
            : "bg-amber-100 text-amber-700"
        }`}
      >
        {status || "UNKNOWN"}
      </span>

    </div>

  );

}


// Main Admin Dashboard

export default function AdminDashboard() {

  const { user } = useAuth();

  const token = user?.token;

  const [statistics, setStatistics] = useState(null);
  const [aiStatistics, setAiStatistics] = useState(null);
  const [health, setHealth] = useState(null);
  const [registeredUsers, setRegisteredUsers] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("ALL");
  const [lastRefreshed, setLastRefreshed] = useState(null);


  // Load dashboard data

  const loadDashboard = useCallback(async () => {

    if (!token) {
      setError("Please log in again.");
      setLoading(false);
      return;
    }

    setLoading(true);
    setError("");

    const config = {
      headers: {
        Authorization: `Bearer ${token}`
      },
      timeout: 60000
    };

    try {

      const results = await Promise.allSettled([

        api.get("/admin/statistics", config),

        api.get("/admin/ai-statistics", config),

        api.get("/admin/system-health", config),

        api.get("/admin/users", config)

      ]);

      const errors = [];

      if (results[0].status === "fulfilled") {
        setStatistics(results[0].value.data);
      } else {
        setStatistics(null);
        errors.push("Platform statistics");
      }

      if (results[1].status === "fulfilled") {
        setAiStatistics(results[1].value.data);
      } else {
        setAiStatistics(null);
        errors.push("AI statistics");
      }

      if (results[2].status === "fulfilled") {
        setHealth(results[2].value.data);
      } else {
        setHealth(null);
        errors.push("System health");
      }

      if (results[3].status === "fulfilled") {

        const data = results[3].value.data;

        setRegisteredUsers(
          Array.isArray(data) ? data : []
        );

      } else {

        setRegisteredUsers([]);
        errors.push("Registered users");

      }

      const unauthorized = results.some(
        result =>
          result.status === "rejected" &&
          result.reason?.response?.status === 401
      );

      const forbidden = results.some(
        result =>
          result.status === "rejected" &&
          result.reason?.response?.status === 403
      );

      if (unauthorized) {

        setError("Your session has expired. Please log in again.");

      } else if (forbidden) {

        setError("Administrator access is required.");

      } else if (errors.length > 0) {

        setError(
          "Unable to load: " + errors.join(", ")
        );

      }

      if (results.some(result => result.status === "fulfilled")) {
        setLastRefreshed(new Date());
      }

    } catch (err) {

      setError("Unable to load the Admin Dashboard.");

    } finally {

      setLoading(false);

    }

  }, [token]);


  useEffect(() => {

    loadDashboard();

  }, [loadDashboard]);


  // User search and role filtering

  const filteredUsers = registeredUsers.filter(item => {

    const query = search.toLowerCase().trim();

    const matchesSearch =
      String(item.name || "").toLowerCase().includes(query) ||
      String(item.email || "").toLowerCase().includes(query);

    const matchesRole =
      roleFilter === "ALL" ||
      item.role === roleFilter;

    return matchesSearch && matchesRole;

  });


  const difficulty =
    aiStatistics?.difficultyDistribution || {};

  const totalQuestions =
    aiStatistics?.totalInterviewQuestions || 0;

  const applicationStatuses = [

    {
      title: "Applied",
      value: statistics?.applied,
      color: "bg-blue-100 text-blue-700"
    },
    {
      title: "Shortlisted",
      value: statistics?.shortlisted,
      color: "bg-purple-100 text-purple-700"
    },
    {
      title: "Interviews",
      value: statistics?.interviews,
      color: "bg-amber-100 text-amber-700"
    },
    {
      title: "Offered",
      value: statistics?.offered,
      color: "bg-green-100 text-green-700"
    },
    {
      title: "Rejected",
      value: statistics?.rejected,
      color: "bg-red-100 text-red-700"
    },
    {
      title: "Withdrawn",
      value: statistics?.withdrawn,
      color: "bg-slate-100 text-slate-700"
    }

  ];


  return (

    <div className="min-h-screen bg-slate-50">

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">

        {/* Back navigation */}

        <Link
          to="/dashboard"
          className="inline-flex items-center gap-2 text-purple-600 font-medium mb-6"
        >
          <ArrowLeft size={18} />
          Back to Dashboard
        </Link>


        {/* Admin header */}

        <section className="rounded-3xl bg-gradient-to-r from-purple-950 via-purple-800 to-indigo-700 p-6 md:p-9 text-white">

          <div className="flex flex-wrap items-center justify-between gap-5">

            <div>

              <div className="flex items-center gap-2 text-purple-200 mb-3">

                <ShieldCheck size={20} />

                <span className="text-sm font-medium">
                  Administration Portal
                </span>

              </div>

              <h1 className="text-3xl md:text-4xl font-bold">
                Admin Dashboard
              </h1>

              <p className="text-purple-200 mt-3">
                Welcome, {user?.name || "Administrator"}
              </p>

              <p className="text-purple-200 text-sm mt-2">
                Monitor platform activity, AI resources and system health.
              </p>

            </div>

            <button
              onClick={loadDashboard}
              disabled={loading}
              className="bg-white text-purple-800 px-5 py-3 rounded-xl font-semibold flex items-center gap-2 disabled:opacity-60"
            >

              <RefreshCw
                size={18}
                className={loading ? "animate-spin" : ""}
              />

              {loading ? "Refreshing..." : "Refresh Data"}

            </button>

          </div>

        </section>


        {/* Error message */}

        {error && (

          <div className="mt-6 bg-red-50 border border-red-200 text-red-700 rounded-xl p-4 flex items-center gap-3">

            <AlertCircle size={20} />

            <span>{error}</span>

          </div>

        )}


        {loading && (

          <div className="flex items-center justify-center gap-3 py-8 text-purple-600">

            <RefreshCw size={22} className="animate-spin" />

            Loading platform data...

          </div>

        )}


        {/* Platform overview */}

        <section className="mt-8">

          <div className="flex flex-wrap items-center justify-between gap-2 mb-5">

            <h2 className="text-2xl font-bold text-slate-900">
              Platform Overview
            </h2>

            <span className="text-xs text-slate-500">

              {lastRefreshed &&
                `Updated: ${lastRefreshed.toLocaleString()}`}

            </span>

          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">

            <StatCard
              title="Registered Users"
              value={statistics?.totalUsers}
              icon={Users}
              color="bg-purple-100 text-purple-700"
            />

            <StatCard
              title="Normal Users"
              value={statistics?.totalStudents}
              icon={User}
              color="bg-blue-100 text-blue-700"
            />

            <StatCard
              title="Administrators"
              value={statistics?.totalAdmins}
              icon={ShieldCheck}
              color="bg-indigo-100 text-indigo-700"
            />

            <StatCard
              title="Job Applications"
              value={statistics?.totalApplications}
              icon={ClipboardList}
              color="bg-green-100 text-green-700"
            />

          </div>

        </section>


        {/* AI resource statistics */}

        <section className="mt-10">

          <h2 className="text-2xl font-bold text-slate-900 mb-5">
            AI Knowledge Base
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">

            <StatCard
              title="Career Profiles"
              value={aiStatistics?.totalCareerProfiles}
              icon={BriefcaseBusiness}
              color="bg-purple-100 text-purple-700"
            />

            <StatCard
              title="Skill Entries"
              value={aiStatistics?.totalSkills}
              icon={Code}
              color="bg-blue-100 text-blue-700"
            />

            <StatCard
              title="Skill Categories"
              value={aiStatistics?.totalSkillCategories}
              icon={Layers}
              color="bg-indigo-100 text-indigo-700"
            />

            <StatCard
              title="Learning Profiles"
              value={aiStatistics?.totalLearningProfiles}
              icon={GraduationCap}
              color="bg-green-100 text-green-700"
            />

            <StatCard
              title="Interview Questions"
              value={aiStatistics?.totalInterviewQuestions}
              icon={BrainCircuit}
              color="bg-pink-100 text-pink-700"
            />

            <StatCard
              title="Interview Topics"
              value={aiStatistics?.totalInterviewTopics}
              icon={BookOpen}
              color="bg-orange-100 text-orange-700"
            />

            <StatCard
              title="Interview Categories"
              value={aiStatistics?.totalInterviewCategories}
              icon={Layers}
              color="bg-cyan-100 text-cyan-700"
            />

          </div>

        </section>


        {/* Analytics and system health */}

        <section className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-10">

          {/* Interview analytics */}

          <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">

            <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">

              <BrainCircuit className="text-purple-600" />

              Interview Analytics

            </h2>

            <p className="text-sm text-slate-500 mt-2">
              Question difficulty distribution
            </p>

            <div className="space-y-6 mt-8">

              {[

                {
                  name: "Easy",
                  color: "bg-green-500"
                },
                {
                  name: "Medium",
                  color: "bg-amber-500"
                },
                {
                  name: "Hard",
                  color: "bg-red-500"
                }

              ].map(item => {

                const count = difficulty[item.name];

                const percentage = totalQuestions
                  ? ((count || 0) / totalQuestions) * 100
                  : 0;

                return (

                  <div key={item.name}>

                    <div className="flex justify-between text-sm mb-2">

                      <span className="font-medium">
                        {item.name}
                      </span>

                      <span className="text-slate-600">
                        {count ?? "—"} questions
                      </span>

                    </div>

                    <div className="h-3 bg-slate-100 rounded-full overflow-hidden">

                      <div
                        className={`h-full rounded-full ${item.color}`}
                        style={{ width: `${percentage}%` }}
                      />

                    </div>

                    <p className="text-xs text-slate-500 mt-1 text-right">

                      {aiStatistics
                        ? `${percentage.toFixed(1)}%`
                        : "Unavailable"}

                    </p>

                  </div>

                );

              })}

            </div>

          </div>


          {/* System health */}

          <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">

            <div className="flex flex-wrap items-center justify-between gap-3">

              <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">

                <Activity className="text-purple-600" />

                System Health

              </h2>

              <span
                className={`px-3 py-1 rounded-full text-xs font-semibold ${
                  health?.overallStatus === "HEALTHY"
                    ? "bg-green-100 text-green-700"
                    : "bg-amber-100 text-amber-700"
                }`}
              >

                {health?.overallStatus || "UNKNOWN"}

              </span>

            </div>

            <div className="mt-4">

              <HealthRow
                name="Java Spring Boot"
                status={health?.backend}
                icon={Server}
              />

              <HealthRow
                name="MySQL Database"
                status={health?.database}
                icon={Database}
              />

              <HealthRow
                name="Python AI Service"
                status={health?.aiService}
                icon={BrainCircuit}
              />

              <HealthRow
                name="Adzuna Configuration"
                status={health?.adzuna}
                icon={BriefcaseBusiness}
              />

            </div>

            <p className="text-xs text-slate-500 mt-4">

              Adzuna configuration does not indicate remaining
              API quota or external provider availability.

            </p>

          </div>

        </section>


        {/* Application analytics */}

        <section className="mt-10">

          <h2 className="text-2xl font-bold text-slate-900 mb-5">

            Application Analytics

          </h2>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">

            {applicationStatuses.map(item => (

              <div
                key={item.title}
                className={`rounded-2xl p-5 ${item.color}`}
              >

                <p className="text-sm font-medium">
                  {item.title}
                </p>

                <h3 className="text-3xl font-bold mt-2">
                  {item.value ?? "—"}
                </h3>

              </div>

            ))}

          </div>

        </section>


        {/* Registered user directory */}

        <section className="bg-white border border-slate-200 rounded-2xl p-6 mt-10 shadow-sm">

          <div className="flex flex-wrap justify-between items-center gap-4">

            <div>

              <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">

                <Users className="text-purple-600" />

                Registered Users

              </h2>

              <p className="text-sm text-slate-500 mt-1">

                Read-only user directory

              </p>

            </div>

            <span className="text-sm text-slate-500">

              {filteredUsers.length} of {registeredUsers.length} users

            </span>

          </div>


          {/* Search and filters */}

          <div className="flex flex-col sm:flex-row gap-3 mt-6 mb-5">

            <div className="flex items-center gap-2 border border-slate-200 rounded-xl px-3 flex-1">

              <Search size={18} className="text-slate-400" />

              <input
                type="text"
                placeholder="Search name or email..."
                value={search}
                onChange={e => setSearch(e.target.value)}
                className="w-full py-3 outline-none bg-transparent"
              />

            </div>

            <select
              value={roleFilter}
              onChange={e => setRoleFilter(e.target.value)}
              className="border border-slate-200 rounded-xl px-4 py-3 bg-white"
            >

              <option value="ALL">All Roles</option>

              <option value="USER">Normal Users</option>

              <option value="ADMIN">Administrators</option>

            </select>

          </div>


          <div className="overflow-x-auto">

            <table className="w-full text-sm text-left">

              <thead className="bg-slate-50 text-slate-600">

                <tr>

                  <th className="p-4">ID</th>

                  <th className="p-4">Name</th>

                  <th className="p-4">Email</th>

                  <th className="p-4">Role</th>

                  <th className="p-4">Applications</th>

                </tr>

              </thead>

              <tbody>

                {filteredUsers.map(item => (

                  <tr
                    key={item.id}
                    className="border-b border-slate-100 hover:bg-slate-50"
                  >

                    <td className="p-4">
                      {item.id}
                    </td>

                    <td className="p-4 font-medium text-slate-800">
                      {item.name}
                    </td>

                    <td className="p-4 text-slate-600">
                      {item.email}
                    </td>

                    <td className="p-4">

                      <span
                        className={`px-3 py-1 text-xs font-semibold rounded-full ${
                          item.role === "ADMIN"
                            ? "bg-purple-100 text-purple-700"
                            : "bg-blue-100 text-blue-700"
                        }`}
                      >

                        {item.role}

                      </span>

                    </td>

                    <td className="p-4">
                      {item.totalApplications}
                    </td>

                  </tr>

                ))}

              </tbody>

            </table>

            {!loading && filteredUsers.length === 0 && (

              <div className="py-10 text-center text-slate-500">
                No matching users found or directory unavailable.
              </div>

            )}

          </div>

        </section>


        {/* Footer */}

        <div className="flex items-center justify-center gap-2 text-sm text-slate-500 py-8">

          <ShieldCheck size={17} />

          CareerLens AI — Secure Administration Portal

        </div>

      </div>

    </div>

  );

}
