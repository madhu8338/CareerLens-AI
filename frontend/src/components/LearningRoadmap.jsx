
import {
  BookOpen,
  Clock,
  GraduationCap,
  ExternalLink,
  CheckCircle2,
  Code2,
  Target,
} from "lucide-react";

export default function LearningRoadmap({ roadmap }) {

  if (!roadmap) {
    return null;
  }

  return (

    <section
      id="learning-roadmap"
      className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm scroll-mt-24"
    >

      {/* Roadmap heading */}

      <div className="flex items-center gap-3 mb-5">

        <div className="bg-violet-100 rounded-xl p-3">

          <GraduationCap
            className="text-violet-600"
            size={28}
          />

        </div>

        <div>

          <h2 className="text-xl font-bold text-slate-900">
            Personalized Learning Roadmap
          </h2>

          <p className="text-slate-500 text-sm">
            {roadmap.job_title}
          </p>

        </div>

      </div>

      <p className="text-slate-600 text-sm leading-relaxed mb-5">
        {roadmap.message}
      </p>

      {/* Roadmap statistics */}

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">

        <div className="bg-violet-50 rounded-xl p-4">

          <Target className="text-violet-600 mb-2" />

          <p className="text-2xl font-bold text-violet-700">
            {roadmap.match_percentage}%
          </p>

          <p className="text-sm text-slate-600">
            Current Match
          </p>

        </div>

        <div className="bg-blue-50 rounded-xl p-4">

          <BookOpen className="text-blue-600 mb-2" />

          <p className="text-2xl font-bold text-blue-700">
            {roadmap.total_skills_to_learn}
          </p>

          <p className="text-sm text-slate-600">
            Skills to Learn
          </p>

        </div>

        <div className="bg-amber-50 rounded-xl p-4">

          <Clock className="text-amber-600 mb-2" />

          <p className="text-2xl font-bold text-amber-700">
            {roadmap.estimated_learning_days} days
          </p>

          <p className="text-sm text-slate-600">
            Estimated Duration
          </p>

        </div>

      </div>

      {/* No detected skill gaps */}

      {roadmap.learning_steps.length === 0 && (

        <div className="bg-emerald-50 border border-emerald-100 rounded-xl p-5 flex items-start gap-3 mb-6">

          <CheckCircle2
            size={24}
            className="text-emerald-600 shrink-0"
          />

          <div>

            <h3 className="font-semibold text-emerald-800">
              Great job!
            </h3>

            <p className="text-sm text-emerald-700 mt-1">
              Your resume mentions all required skills.
              Focus on practical projects and interview
              preparation.
            </p>

          </div>

        </div>

      )}

      {/* Learning timeline */}

      <div className="space-y-6">

        {roadmap.learning_steps.map((step) => (

          <div
            key={`${step.phase}-${step.skill}`}
            className="relative border-l-2 border-violet-200 pl-6 ml-3 pb-5"
          >

            <div className="absolute -left-4 top-0 w-8 h-8 bg-violet-600 text-white rounded-full flex items-center justify-center font-bold text-sm">

              {step.phase}

            </div>

            <div className="border border-slate-200 rounded-xl p-5">

              <div className="flex flex-wrap justify-between items-start gap-3 mb-4">

                <div>

                  <p className="text-xs text-violet-600 font-semibold uppercase">
                    Phase {step.phase}
                  </p>

                  <h3 className="text-lg font-bold text-slate-900">
                    {step.skill}
                  </h3>

                </div>

                <div className="flex flex-wrap gap-2">

                  <span className="bg-orange-50 text-orange-700 text-xs font-medium px-3 py-1 rounded-full">
                    {step.priority} Priority
                  </span>

                  <span className="bg-slate-100 text-slate-600 text-xs px-3 py-1 rounded-full">
                    {step.estimated_days} days
                  </span>

                </div>

              </div>

              <h4 className="text-sm font-semibold text-slate-700 mb-3">
                Topics to Learn
              </h4>

              <ul className="space-y-2 mb-5">

                {step.topics.map((topic) => (

                  <li
                    key={topic}
                    className="flex items-center gap-2 text-sm text-slate-600"
                  >

                    <CheckCircle2
                      size={15}
                      className="text-violet-500 shrink-0"
                    />

                    {topic}

                  </li>

                ))}

              </ul>

              {/* Practical exercise */}

              <div className="bg-slate-50 rounded-xl p-4 mb-4">

                <h4 className="flex items-center gap-2 text-sm font-semibold text-slate-700 mb-2">

                  <Code2 size={17} />

                  Practical Exercise

                </h4>

                <p className="text-sm text-slate-600">
                  {step.practice}
                </p>

              </div>

              {/* Learning resource */}

              {step.resource ? (

                <a
                  href={step.resource}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-violet-600 font-medium text-sm hover:underline"
                >

                  Start Learning

                  <ExternalLink size={15} />

                </a>

              ) : (

                <p className="text-xs text-slate-500">
                  General learning plan. Refer to official
                  documentation and suitable tutorials.
                </p>

              )}

            </div>

          </div>

        ))}

      </div>

      {/* Final project */}

      <div className="bg-violet-600 text-white rounded-2xl p-6 mt-6">

        <GraduationCap size={30} className="mb-3" />

        <h3 className="text-lg font-bold mb-2">
          Final Portfolio Project
        </h3>

        <p className="text-violet-100 text-sm leading-relaxed">
          {roadmap.final_project}
        </p>

      </div>

      <p className="text-xs text-slate-500 mt-4">
        Learning durations are estimates. Skill gaps represent
        skills not detected in your resume, not confirmed
        lack of knowledge.
      </p>

    </section>

  );
}
