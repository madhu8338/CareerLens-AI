
import {
  BriefcaseBusiness,
  CheckCircle2,
  Target,
  ArrowRight,
} from "lucide-react";

export default function CareerMatchCard({
  job,
  onViewRoadmap,
  isSelected,
}) {

  const score = Number(job.match_percentage);

  const scoreColor =
    score >= 80
      ? "text-emerald-600"
      : score >= 60
      ? "text-blue-600"
      : score >= 40
      ? "text-amber-600"
      : "text-slate-500";

  const progressColor =
    score >= 80
      ? "bg-emerald-500"
      : score >= 60
      ? "bg-blue-500"
      : score >= 40
      ? "bg-amber-500"
      : "bg-slate-400";

  return (
    <div
      className={`bg-white rounded-2xl border p-6 shadow-sm
      transition-all hover:shadow-md
      ${
        isSelected
          ? "border-violet-500 ring-2 ring-violet-100"
          : "border-slate-200"
      }`}
    >

      {/* Career title */}

      <div className="flex items-start justify-between gap-4">

        <div className="flex items-start gap-3">

          <div className="bg-violet-100 p-3 rounded-xl">
            <BriefcaseBusiness
              className="text-violet-600"
              size={22}
            />
          </div>

          <div>
            <h3 className="text-lg font-bold text-slate-900">
              {job.job_title}
            </h3>

            <p className="text-sm text-slate-500">
              {job.category}
            </p>
          </div>

        </div>

        <div className="text-right">

          <p className={`text-2xl font-bold ${scoreColor}`}>
            {score.toFixed(1)}%
          </p>

          <p className="text-xs text-slate-500">
            {job.match_level}
          </p>

        </div>

      </div>

      {/* Compatibility progress */}

      <div className="w-full bg-slate-100 rounded-full h-2.5 mt-5">

        <div
          className={`${progressColor} h-2.5 rounded-full`}
          style={{
            width: `${Math.min(100, Math.max(0, score))}%`,
          }}
        />

      </div>

      <p className="text-sm text-slate-600 mt-4 leading-relaxed">
        {job.description}
      </p>

      {/* Skill statistics */}

      <div className="grid grid-cols-3 gap-3 my-5">

        <div className="bg-slate-50 rounded-xl p-3 text-center">

          <p className="font-bold text-slate-900 text-xl">
            {job.total_required_skills}
          </p>

          <p className="text-xs text-slate-500">
            Required
          </p>

        </div>

        <div className="bg-emerald-50 rounded-xl p-3 text-center">

          <p className="font-bold text-emerald-600 text-xl">
            {job.total_matched_skills}
          </p>

          <p className="text-xs text-emerald-700">
            Matched
          </p>

        </div>

        <div className="bg-orange-50 rounded-xl p-3 text-center">

          <p className="font-bold text-orange-600 text-xl">
            {job.total_missing_skills}
          </p>

          <p className="text-xs text-orange-700">
            Skill Gaps
          </p>

        </div>

      </div>

      {/* Matched skills */}

      <div className="mb-4">

        <h4 className="flex items-center gap-2 text-sm font-semibold text-slate-700 mb-3">

          <CheckCircle2 size={16} className="text-emerald-600" />

          Matched Skills

        </h4>

        <div className="flex flex-wrap gap-2">

          {job.matched_skills.map((skill) => (

            <span
              key={skill}
              className="bg-emerald-50 text-emerald-700 px-3 py-1 rounded-full text-xs font-medium"
            >
              {skill}
            </span>

          ))}

        </div>

      </div>

      {/* Missing skills */}

      <div className="mb-5">

        <h4 className="flex items-center gap-2 text-sm font-semibold text-slate-700 mb-3">

          <Target size={16} className="text-orange-500" />

          Skills to Improve

        </h4>

        <div className="flex flex-wrap gap-2">

          {job.missing_skills.length === 0 ? (

            <span className="text-sm text-emerald-600">
              All required skills detected!
            </span>

          ) : (

            job.missing_skills.map((skill) => (

              <span
                key={skill}
                className="bg-orange-50 text-orange-700 px-3 py-1 rounded-full text-xs font-medium"
              >
                {skill}
              </span>

            ))

          )}

        </div>

      </div>

      {/* Roadmap button */}

      <button
        type="button"
        onClick={() => onViewRoadmap(job.job_id)}
        className="w-full flex items-center justify-center gap-2 bg-violet-50 text-violet-700 font-semibold py-3 rounded-xl hover:bg-violet-100 transition-colors cursor-pointer"
      >

        View Learning Roadmap

        <ArrowRight size={18} />

      </button>

    </div>
  );
}
