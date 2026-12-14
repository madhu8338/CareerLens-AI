
import { useState } from "react";

import { Link, useLocation } from "react-router-dom";

import {
  GraduationCap,
  ArrowLeft,
  FileSearch,
  Target,
  BookOpen,
  Clock,
  CheckCircle2,
  ClipboardCheck,
  TrendingUp,
  AlertCircle,
  RotateCcw
} from "lucide-react";

import { useAnalysis } from "../context/AnalysisContext";

import LearningRoadmap from "../components/LearningRoadmap";


export default function LearningRoadmapPage() {

  const { analysis } = useAnalysis();

  const location = useLocation();

  const jobs = analysis?.job_recommendations || [];

  const roadmaps = analysis?.learning_roadmaps || [];


  // Selected career

  const [selectedJobId, setSelectedJobId] = useState(
    location.state?.jobId ??
    analysis?.best_match?.job_id ??
    ""
  );


  // Track completed learning skills

  const [completedSkills, setCompletedSkills] =
    useState({});


  // Find selected career

  const selectedJob =

    jobs.find(
      (job) =>
        String(job.job_id) === String(selectedJobId)
    ) ||

    jobs[0];


  // Find selected career roadmap

  const selectedRoadmap = roadmaps.find(
    (roadmap) =>
      String(roadmap.job_id) ===
      String(selectedJob?.job_id)
  );


  const learningSteps =
    selectedRoadmap?.learning_steps || [];


  const careerKey =
    String(selectedJob?.job_id ?? "");


  const completedForCareer =
    completedSkills[careerKey] || [];


  const completedCount = learningSteps.filter(
    (step) => completedForCareer.includes(step.skill)
  ).length;


  const totalSkills = learningSteps.length;


  const progress = totalSkills > 0

    ? Math.round(
        (completedCount / totalSkills) * 100
      )

    : selectedRoadmap ? 100 : 0;


  const remainingDays = learningSteps

    .filter(
      (step) =>
        !completedForCareer.includes(step.skill)
    )

    .reduce(
      (total, step) =>
        total + Number(step.estimated_days || 0),
      0
    );


  // Mark skill as completed

  function toggleSkill(skill) {

    setCompletedSkills((previous) => {

      const existing =
        previous[careerKey] || [];

      const updated = existing.includes(skill)

        ? existing.filter(
            (item) => item !== skill
          )

        : [...existing, skill];

      return {
        ...previous,
        [careerKey]: updated
      };

    });

  }


  // Reset selected career progress

  function resetProgress() {

    setCompletedSkills((previous) => ({
      ...previous,
      [careerKey]: []
    }));

  }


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

            <GraduationCap size={32} />

          </div>

          <div>

            <h1 className="text-3xl font-bold text-slate-900">

              AI Learning Roadmap

            </h1>

            <p className="text-slate-500 mt-1">

              Build the right skills for your dream career
              with a personalized learning plan.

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

              Create Your Personalized Roadmap

            </h2>

            <p className="text-slate-500 mt-3 mb-6">

              Analyze your resume first to generate
              a learning roadmap based on your skill gaps.

            </p>

            <Link
              to="/resume-analyzer"
              className="inline-flex bg-violet-600 hover:bg-violet-700 text-white font-semibold px-6 py-3 rounded-xl"
            >

              Analyze My Resume

            </Link>

          </div>

        ) : !selectedRoadmap ? (

          <div className="bg-white border border-slate-200 rounded-2xl p-10 text-center">

            <AlertCircle
              size={45}
              className="mx-auto text-orange-500 mb-4"
            />

            <h2 className="text-xl font-bold text-slate-900">

              No Learning Roadmap Available

            </h2>

            <p className="text-slate-500 mt-3 mb-6">

              Analyze a resume containing relevant
              technical skills to receive career roadmaps.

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


            {/* Career selection */}

            <section className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm mb-8">

              <label
                htmlFor="roadmap-career"
                className="block text-lg font-bold text-slate-900 mb-2"
              >

                Choose Your Career Goal

              </label>

              <p className="text-sm text-slate-500 mb-4">

                Select a career to explore its personalized
                learning roadmap.

              </p>

              <select

                id="roadmap-career"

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

            </section>


            {/* Learning statistics */}

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">

              {[

                {
                  title: "Current Compatibility",
                  value: `${selectedJob.match_percentage}%`,
                  icon: Target,
                  color: "text-violet-600",
                  background: "bg-violet-100"
                },

                {
                  title: "Skills to Learn",
                  value: totalSkills,
                  icon: BookOpen,
                  color: "text-blue-600",
                  background: "bg-blue-100"
                },

                {
                  title: "Estimated Duration",
                  value: `${selectedRoadmap.estimated_learning_days} days`,
                  icon: Clock,
                  color: "text-orange-600",
                  background: "bg-orange-100"
                },

                {
                  title: "Completed Skills",
                  value: `${completedCount}/${totalSkills}`,
                  icon: CheckCircle2,
                  color: "text-emerald-600",
                  background: "bg-emerald-100"
                }

              ].map((item) => {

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


            {/* Learning progress */}

            <section className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm mb-8">

              <div className="flex flex-wrap items-center justify-between gap-4 mb-5">

                <div className="flex items-center gap-3">

                  <div className="bg-violet-100 text-violet-600 rounded-xl p-3">

                    <TrendingUp size={25} />

                  </div>

                  <div>

                    <h2 className="text-xl font-bold text-slate-900">

                      Your Learning Progress

                    </h2>

                    <p className="text-sm text-slate-500">

                      Track your completed learning goals.

                    </p>

                  </div>

                </div>


                <p className="text-4xl font-bold text-violet-600">

                  {progress}%

                </p>

              </div>


              <div
                className="w-full bg-slate-100 rounded-full h-4 overflow-hidden"
                role="progressbar"
                aria-label="Learning progress"
                aria-valuenow={progress}
                aria-valuemin={0}
                aria-valuemax={100}
              >

                <div

                  className="bg-gradient-to-r from-violet-600 to-purple-500 h-full rounded-full transition-all duration-500"

                  style={{
                    width: `${progress}%`
                  }}

                />

              </div>


              <div className="flex flex-wrap justify-between gap-3 mt-4">

                <p className="text-sm text-slate-600">

                  {completedCount} of {totalSkills} skills completed

                </p>

                <p className="text-sm text-orange-600 font-semibold">

                  {remainingDays} estimated days remaining

                </p>

              </div>


              {progress === 100 && (

                <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4 mt-5 flex items-center gap-3">

                  <CheckCircle2
                    size={25}
                    className="text-emerald-600 shrink-0"
                  />

                  <div>

                    <p className="font-semibold text-emerald-800">

                      {totalSkills === 0
                        ? "All Required Skills Detected!"
                        : "Congratulations! Roadmap Completed!"}

                    </p>

                    <p className="text-sm text-emerald-700">

                      Continue practicing and strengthening
                      your knowledge through projects.

                    </p>

                  </div>

                </div>

              )}

            </section>


            {/* Skill completion checklist */}

            {learningSteps.length > 0 && (

              <section className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm mb-8">

                <div className="flex flex-wrap items-center justify-between gap-4 mb-6">

                  <div className="flex items-center gap-3">

                    <div className="bg-blue-100 text-blue-600 rounded-xl p-3">

                      <ClipboardCheck size={25} />

                    </div>

                    <div>

                      <h2 className="text-xl font-bold text-slate-900">

                        Learning Checklist

                      </h2>

                      <p className="text-sm text-slate-500">

                        Mark each skill after completing
                        its learning activities.

                      </p>

                    </div>

                  </div>


                  <button

                    type="button"

                    onClick={resetProgress}

                    disabled={completedCount === 0}

                    className="inline-flex items-center gap-2 text-sm text-slate-500 hover:text-red-600 disabled:opacity-40 cursor-pointer"

                  >

                    <RotateCcw size={17} />

                    Reset Progress

                  </button>

                </div>


                <div className="space-y-3">

                  {learningSteps.map((step, index) => {

                    const completed =
                      completedForCareer.includes(step.skill);

                    return (

                      <label

                        key={step.skill}

                        className={`flex items-center gap-4 border rounded-xl p-4 cursor-pointer transition-colors ${

                          completed

                            ? "bg-emerald-50 border-emerald-200"

                            : "bg-white border-slate-200 hover:bg-violet-50"

                        }`}

                      >

                        <input

                          type="checkbox"

                          checked={completed}

                          onChange={() =>
                            toggleSkill(step.skill)
                          }

                          className="w-5 h-5 accent-violet-600 cursor-pointer"

                        />


                        <div className="flex-1">

                          <p className="text-xs text-violet-600 font-semibold">

                            PHASE {index + 1}

                          </p>

                          <h3 className={`font-semibold ${

                            completed

                              ? "line-through text-emerald-700"

                              : "text-slate-900"

                          }`}>

                            {step.skill}

                          </h3>

                          <p className="text-sm text-slate-500 mt-1">

                            {step.estimated_days} days · {step.priority} priority

                          </p>

                        </div>


                        {completed && (

                          <CheckCircle2
                            size={25}
                            className="text-emerald-600"
                          />

                        )}

                      </label>

                    );

                  })}

                </div>

                <p className="text-xs text-slate-500 mt-5">

                  Progress is tracked manually and retained
                  while this page remains open.

                </p>

              </section>

            )}


            {/* Complete personalized roadmap */}

            <LearningRoadmap
              roadmap={selectedRoadmap}
            />


            {/* Related career modules */}

            <section className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm mt-8">

              <h2 className="text-xl font-bold text-slate-900 mb-3">

                Continue Your Career Journey

              </h2>

              <p className="text-sm text-slate-500 mb-5">

                Explore alternative careers and understand
                your technical skill gaps.

              </p>

              <div className="flex flex-wrap gap-3">

                <Link
                  to="/job-matching"
                  className="bg-violet-600 hover:bg-violet-700 text-white font-semibold px-5 py-3 rounded-xl"
                >

                  Explore Career Matches

                </Link>


                <Link
                  to="/skill-gap"
                  className="border border-violet-300 text-violet-700 hover:bg-violet-50 font-semibold px-5 py-3 rounded-xl"
                >

                  View Skill Gaps

                </Link>

              </div>

            </section>


            <p className="text-xs text-slate-500 mt-6">

              Learning durations are estimates.
              Completion is self-reported and does not
              automatically establish technical proficiency
              or change your resume compatibility score.

            </p>

          </>

        )}

      </div>

    </main>

  );

}
