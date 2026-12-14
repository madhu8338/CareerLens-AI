
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import {
  Target,
  ArrowLeft,
  CheckCircle2,
  AlertCircle,
  Code2,
  GraduationCap,
  FileSearch,
  TrendingUp,
  BookOpen,
  ArrowRight
} from "lucide-react";

import { useAnalysis } from "../context/AnalysisContext";


export default function SkillGapAnalysis() {

  const { analysis } = useAnalysis();
  const navigate = useNavigate();

  const jobs = analysis?.job_recommendations || [];

  const [selectedJobId, setSelectedJobId] = useState(
    analysis?.best_match?.job_id ?? ""
  );


  // Find selected career

  const selectedJob =
    jobs.find(
      (job) =>
        String(job.job_id) === String(selectedJobId)
    ) || jobs[0];


  // Skill information

  const matchedSkills = selectedJob?.matched_skills || [];

  const missingSkills = selectedJob?.missing_skills || [];

  const totalRequired =
    selectedJob?.total_required_skills ?? 0;

  const totalMatched = matchedSkills.length;

  const totalMissing = missingSkills.length;


  // Calculate skill coverage

  const coverage = totalRequired > 0
    ? Math.round((totalMatched / totalRequired) * 100)
    : 0;


  // Find selected career roadmap

  const selectedRoadmap =
    analysis?.learning_roadmaps?.find(
      (roadmap) =>
        roadmap.job_id === selectedJob?.job_id
    );

  const learningSteps =
    selectedRoadmap?.learning_steps || [];


  // Navigate to learning roadmap

  function handleViewRoadmap() {

    if (!selectedJob) return;

    navigate("/learning-roadmap", {
      state: {
        jobId: selectedJob.job_id
      }
    });

  }


  // Skill statistics

  const statistics = [

    {
      title: "Required Skills",
      value: totalRequired,
      icon: Code2,
      color: "text-blue-600",
      background: "bg-blue-100"
    },

    {
      title: "Matched Skills",
      value: totalMatched,
      icon: CheckCircle2,
      color: "text-emerald-600",
      background: "bg-emerald-100"
    },

    {
      title: "Missing Skills",
      value: totalMissing,
      icon: AlertCircle,
      color: "text-orange-600",
      background: "bg-orange-100"
    },

    {
      title: "Skill Coverage",
      value: `${coverage}%`,
      icon: TrendingUp,
      color: "text-violet-600",
      background: "bg-violet-100"
    }

  ];


  return (

    <main className="min-h-screen bg-slate-50">

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">


        {/* Back navigation */}

        <Link
          to="/dashboard"
          className="inline-flex items-center gap-2 text-slate-600 hover:text-violet-600 mb-6 text-sm font-medium"
        >
          <ArrowLeft size={18} />
          Back to Dashboard
        </Link>


        {/* Page heading */}

        <div className="flex items-center gap-4 mb-8">

          <div className="bg-violet-600 text-white rounded-2xl p-4">
            <Target size={32} />
          </div>

          <div>

            <h1 className="text-3xl font-bold text-slate-900">
              AI Skill Gap Analysis
            </h1>

            <p className="text-slate-500 mt-1">
              Identify the skills you need to develop
              for your target career.
            </p>

          </div>

        </div>


        {/* No resume analysis */}

        {!analysis ? (

          <div className="bg-white border border-slate-200 rounded-2xl p-12 text-center shadow-sm">

            <FileSearch
              size={60}
              className="mx-auto text-violet-500 mb-5"
            />

            <h2 className="text-2xl font-bold text-slate-900">
              Discover Your Skill Gaps
            </h2>

            <p className="text-slate-500 mt-3 mb-6">
              Analyze your resume to compare your current
              skills with career requirements.
            </p>

            <Link
              to="/resume-analyzer"
              className="inline-flex bg-violet-600 hover:bg-violet-700 text-white font-semibold px-6 py-3 rounded-xl"
            >
              Analyze My Resume
            </Link>

          </div>

        ) : !selectedJob ? (

          <div className="bg-white border border-slate-200 rounded-2xl p-10 text-center">

            <AlertCircle
              size={45}
              className="mx-auto text-orange-500 mb-4"
            />

            <h2 className="text-xl font-bold text-slate-900">
              No Career Matches Available
            </h2>

            <p className="text-slate-500 mt-3 mb-5">
              Upload a resume containing relevant
              technical skills.
            </p>

            <Link
              to="/resume-analyzer"
              className="text-violet-600 font-semibold"
            >
              Return to Resume Analyzer
            </Link>

          </div>

        ) : (

          <>


            {/* Target career selection */}

            <section className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm mb-8">

              <label
                htmlFor="career-select"
                className="block text-lg font-bold text-slate-900 mb-2"
              >
                Select Your Target Career
              </label>

              <p className="text-sm text-slate-500 mb-4">
                Choose a career role to compare its
                requirements with your resume skills.
              </p>

              <select
                id="career-select"
                value={selectedJob.job_id}
                onChange={(event) =>
                  setSelectedJobId(event.target.value)
                }
                className="w-full border border-slate-200 rounded-xl px-4 py-4 bg-white outline-none focus:border-violet-500"
              >

                {jobs.map((job) => (

                  <option
                    key={job.job_id}
                    value={job.job_id}
                  >
                    {job.job_title} — {job.match_percentage}%
                  </option>

                ))}

              </select>

              <p className="text-sm text-slate-500 mt-4">
                {selectedJob.description}
              </p>

            </section>


            {/* Statistics cards */}

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">

              {statistics.map((item) => {

                const Icon = item.icon;

                return (

                  <div
                    key={item.title}
                    className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm"
                  >

                    <div className={`${item.background} ${item.color} w-12 h-12 rounded-xl flex items-center justify-center mb-4`}>
                      <Icon size={25} />
                    </div>

                    <p className="text-3xl font-bold text-slate-900">
                      {item.value}
                    </p>

                    <p className="text-sm text-slate-500 mt-2">
                      {item.title}
                    </p>

                  </div>

                );

              })}

            </div>


            {/* Skill coverage visualization */}

            <section className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm mb-8">

              <div className="flex flex-wrap items-center justify-between gap-4 mb-6">

                <div>

                  <h2 className="text-xl font-bold text-slate-900">
                    Career Skill Coverage
                  </h2>

                  <p className="text-sm text-slate-500 mt-1">
                    {selectedJob.job_title}
                  </p>

                </div>

                <p className="text-4xl font-bold text-violet-600">
                  {coverage}%
                </p>

              </div>


              <div
                className="w-full h-5 bg-orange-100 rounded-full overflow-hidden"
                role="progressbar"
                aria-label="Skill coverage"
                aria-valuenow={coverage}
                aria-valuemin={0}
                aria-valuemax={100}
              >

                <div
                  className="h-full bg-emerald-500 rounded-full transition-all duration-500"
                  style={{
                    width: `${coverage}%`
                  }}
                />

              </div>


              <div className="flex flex-wrap justify-between gap-3 mt-4">

                <div className="flex items-center gap-2">

                  <span className="w-3 h-3 bg-emerald-500 rounded-full" />

                  <span className="text-sm text-slate-600">
                    Matched Skills ({totalMatched})
                  </span>

                </div>

                <div className="flex items-center gap-2">

                  <span className="w-3 h-3 bg-orange-300 rounded-full" />

                  <span className="text-sm text-slate-600">
                    Missing Skills ({totalMissing})
                  </span>

                </div>

              </div>

              <p className="text-xs text-slate-500 mt-5">
                Skill coverage represents the proportion
                of required skills detected in your resume.
                It does not measure your proficiency.
              </p>

            </section>


            {/* Matched and missing skills */}

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">


              {/* Matched skills */}

              <section className="bg-white border border-emerald-200 rounded-2xl p-6 shadow-sm">

                <div className="flex items-center gap-3 mb-5">

                  <div className="bg-emerald-100 text-emerald-600 p-3 rounded-xl">
                    <CheckCircle2 size={25} />
                  </div>

                  <div>

                    <h2 className="text-xl font-bold text-slate-900">
                      Your Matched Skills
                    </h2>

                    <p className="text-sm text-slate-500">
                      Skills already detected in your resume
                    </p>

                  </div>

                </div>


                {matchedSkills.length > 0 ? (

                  <div className="space-y-3">

                    {matchedSkills.map((skill) => (

                      <div
                        key={skill}
                        className="flex items-center justify-between gap-3 bg-emerald-50 rounded-xl p-4"
                      >

                        <span className="font-medium text-emerald-800">
                          {skill}
                        </span>

                        <CheckCircle2
                          size={19}
                          className="text-emerald-600"
                        />

                      </div>

                    ))}

                  </div>

                ) : (

                  <p className="text-sm text-slate-500">
                    No required skills were detected.
                  </p>

                )}

              </section>


              {/* Missing skills */}

              <section className="bg-white border border-orange-200 rounded-2xl p-6 shadow-sm">

                <div className="flex items-center gap-3 mb-5">

                  <div className="bg-orange-100 text-orange-600 p-3 rounded-xl">
                    <AlertCircle size={25} />
                  </div>

                  <div>

                    <h2 className="text-xl font-bold text-slate-900">
                      Skills to Develop
                    </h2>

                    <p className="text-sm text-slate-500">
                      Required skills not detected in your resume
                    </p>

                  </div>

                </div>


                {missingSkills.length > 0 ? (

                  <div className="space-y-3">

                    {missingSkills.map((skill) => (

                      <div
                        key={skill}
                        className="flex items-center justify-between gap-3 bg-orange-50 rounded-xl p-4"
                      >

                        <span className="font-medium text-orange-800">
                          {skill}
                        </span>

                        <AlertCircle
                          size={19}
                          className="text-orange-500"
                        />

                      </div>

                    ))}

                  </div>

                ) : (

                  <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-6 text-center">

                    <CheckCircle2
                      size={40}
                      className="mx-auto text-emerald-600 mb-3"
                    />

                    <h3 className="font-bold text-emerald-800">
                      All Required Skills Detected!
                    </h3>

                    <p className="text-sm text-emerald-700 mt-2">
                      Continue strengthening your skills
                      through practical projects.
                    </p>

                  </div>

                )}

              </section>

            </div>


            {/* Improvement priorities */}

            <section className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm mb-8">

              <div className="flex items-center gap-3 mb-5">

                <div className="bg-violet-100 text-violet-600 p-3 rounded-xl">
                  <BookOpen size={25} />
                </div>

                <div>

                  <h2 className="text-xl font-bold text-slate-900">
                    Recommended Improvement Priorities
                  </h2>

                  <p className="text-sm text-slate-500">
                    Focus on these skills in the suggested order.
                  </p>

                </div>

              </div>


              {learningSteps.length > 0 ? (

                <div className="space-y-3">

                  {learningSteps.map((step, index) => (

                    <div
                      key={step.skill}
                      className="flex flex-wrap items-center justify-between gap-4 border border-slate-200 rounded-xl p-4"
                    >

                      <div className="flex items-center gap-4">

                        <span className="bg-violet-100 text-violet-700 w-9 h-9 rounded-full flex items-center justify-center font-bold">
                          {index + 1}
                        </span>

                        <div>

                          <h3 className="font-semibold text-slate-900">
                            {step.skill}
                          </h3>

                          <p className="text-sm text-slate-500">
                            Estimated {step.estimated_days} days
                          </p>

                        </div>

                      </div>


                      <span
                        className={`px-3 py-1 rounded-full text-xs font-semibold capitalize ${
                          step.priority?.toLowerCase() === "high"
                            ? "bg-red-100 text-red-700"
                            : step.priority?.toLowerCase() === "medium"
                            ? "bg-orange-100 text-orange-700"
                            : "bg-blue-100 text-blue-700"
                        }`}
                      >
                        {step.priority} Priority
                      </span>

                    </div>

                  ))}

                </div>

              ) : (

                <p className="text-sm text-slate-500">

                  {totalMissing === 0
                    ? "No additional skill gaps were identified for this career."
                    : "Learning priorities are currently unavailable."}

                </p>

              )}

            </section>


            {/* Learning roadmap navigation */}

            <section className="bg-gradient-to-r from-violet-600 to-purple-700 rounded-2xl p-7 text-white">

              <div className="flex flex-wrap items-center justify-between gap-5">

                <div>

                  <GraduationCap
                    size={35}
                    className="mb-3"
                  />

                  <h2 className="text-2xl font-bold">
                    Turn Your Skill Gaps Into a Learning Plan
                  </h2>

                  <p className="text-violet-100 mt-3">
                    Explore personalized learning topics,
                    practical exercises and resources for
                    your selected career.
                  </p>

                </div>


                <button
                  type="button"
                  onClick={handleViewRoadmap}
                  className="inline-flex items-center gap-2 bg-white text-violet-700 font-semibold px-6 py-3 rounded-xl cursor-pointer hover:bg-violet-50"
                >
                  View Learning Roadmap
                  <ArrowRight size={20} />
                </button>

              </div>

            </section>


            <p className="text-xs text-slate-500 mt-6">
              Skill gaps are estimated using recognized
              resume skills and curated career requirements.
              A missing skill may be known to you but not
              mentioned in your resume.
            </p>

          </>

        )}

      </div>

    </main>

  );

}
