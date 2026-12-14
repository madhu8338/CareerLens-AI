
import { useState } from "react";

import { Link, useNavigate } from "react-router-dom";

import {
  BriefcaseBusiness,
  Search,
  Target,
  TrendingUp,
  ArrowLeft,
  FileSearch,
  Filter
} from "lucide-react";

import { useAnalysis } from "../context/AnalysisContext";

import CareerMatchCard from "../components/CareerMatchCard";


export default function JobMatching() {

  const { analysis } = useAnalysis();

  const navigate = useNavigate();

  const [search, setSearch] = useState("");

  const [category, setCategory] = useState("All");

  const [sortOrder, setSortOrder] = useState("highest");


  const jobs = analysis?.job_recommendations || [];


  // Extract unique career categories

  const categories = [
    "All",
    ...new Set(jobs.map((job) => job.category))
  ];


  // Search, filter and sort career recommendations

  const filteredJobs = jobs

    .filter((job) => {

      const query = search.trim().toLowerCase();

      const matchesSearch =

        job.job_title.toLowerCase().includes(query) ||

        job.category.toLowerCase().includes(query) ||

        (job.matched_skills || []).some((skill) =>
          skill.toLowerCase().includes(query)
        ) ||

        (job.missing_skills || []).some((skill) =>
          skill.toLowerCase().includes(query)
        );

      const matchesCategory =

        category === "All" ||

        job.category === category;

      return matchesSearch && matchesCategory;

    })

    .sort((a, b) => {

      if (sortOrder === "lowest") {

        return a.match_percentage - b.match_percentage;

      }

      return b.match_percentage - a.match_percentage;

    });


  const excellentMatches = jobs.filter(
    (job) => job.match_percentage >= 80
  ).length;


  function handleViewRoadmap(jobId) {

    navigate("/learning-roadmap", {
      state: { jobId }
    });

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


        {/* Page header */}

        <div className="flex items-center gap-4 mb-8">

          <div className="bg-violet-600 text-white rounded-2xl p-4">

            <BriefcaseBusiness size={32} />

          </div>

          <div>

            <h1 className="text-3xl font-bold text-slate-900">

              AI Career Matching

            </h1>

            <p className="text-slate-500 mt-1">

              Discover career opportunities aligned with
              your technical skills.

            </p>

          </div>

        </div>


        {/* No resume analysis available */}

        {!analysis ? (

          <div className="bg-white border border-slate-200 rounded-2xl p-12 text-center shadow-sm">

            <FileSearch
              size={60}
              className="mx-auto text-violet-500 mb-5"
            />

            <h2 className="text-2xl font-bold text-slate-900">

              Discover Your Career Matches

            </h2>

            <p className="text-slate-500 mt-3 mb-6">

              Upload and analyze your resume to receive
              personalized career recommendations.

            </p>

            <Link
              to="/resume-analyzer"
              className="inline-flex bg-violet-600 hover:bg-violet-700 text-white font-semibold px-6 py-3 rounded-xl"
            >

              Analyze My Resume

            </Link>

          </div>

        ) : (

          <>


            {/* Career statistics */}

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">


              <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">

                <div className="bg-violet-100 text-violet-600 rounded-xl w-12 h-12 flex items-center justify-center mb-4">

                  <BriefcaseBusiness size={24} />

                </div>

                <h2 className="text-3xl font-bold text-slate-900">

                  {jobs.length}

                </h2>

                <p className="text-sm text-slate-500 mt-2">

                  Career Matches

                </p>

              </div>


              <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">

                <div className="bg-emerald-100 text-emerald-600 rounded-xl w-12 h-12 flex items-center justify-center mb-4">

                  <Target size={24} />

                </div>

                <h2 className="text-3xl font-bold text-emerald-600">

                  {analysis.best_match
                    ? `${analysis.best_match.match_percentage}%`
                    : "N/A"}

                </h2>

                <p className="text-sm text-slate-500 mt-2">

                  Highest Compatibility

                </p>

              </div>


              <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">

                <div className="bg-blue-100 text-blue-600 rounded-xl w-12 h-12 flex items-center justify-center mb-4">

                  <TrendingUp size={24} />

                </div>

                <h2 className="text-3xl font-bold text-slate-900">

                  {excellentMatches}

                </h2>

                <p className="text-sm text-slate-500 mt-2">

                  Excellent Matches (80%+)

                </p>

              </div>

            </div>


            {/* Best career match */}

            {analysis.best_match && (

              <section className="bg-gradient-to-r from-violet-600 to-purple-700 text-white rounded-2xl p-7 mb-8">

                <p className="text-violet-200 text-sm font-semibold">

                  YOUR TOP CAREER RECOMMENDATION

                </p>

                <div className="flex flex-wrap items-center justify-between gap-4 mt-3">

                  <div>

                    <h2 className="text-3xl font-bold">

                      {analysis.best_match.job_title}

                    </h2>

                    <p className="text-violet-100 mt-2">

                      {analysis.best_match.description}

                    </p>

                  </div>

                  <div>

                    <p className="text-4xl font-bold">

                      {analysis.best_match.match_percentage}%

                    </p>

                    <p className="text-sm text-violet-200">

                      Compatibility Score

                    </p>

                  </div>

                </div>

              </section>

            )}


            {/* Search and filters */}

            <section className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm mb-8">

              <div className="flex items-center gap-2 mb-5">

                <Filter
                  size={20}
                  className="text-violet-600"
                />

                <h2 className="text-lg font-bold text-slate-900">

                  Explore Career Opportunities

                </h2>

              </div>


              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">


                {/* Search */}

                <div className="relative">

                  <Search
                    size={19}
                    className="absolute left-3 top-3.5 text-slate-400"
                  />

                  <input

                    type="text"

                    aria-label="Search career roles or skills"

                    value={search}

                    onChange={(event) =>
                      setSearch(event.target.value)
                    }

                    placeholder="Search roles or skills..."

                    className="w-full border border-slate-200 rounded-xl pl-10 pr-4 py-3 outline-none focus:border-violet-500"

                  />

                </div>


                {/* Category filter */}

                <select

                  aria-label="Career category"

                  value={category}

                  onChange={(event) =>
                    setCategory(event.target.value)
                  }

                  className="w-full border border-slate-200 rounded-xl px-4 py-3 bg-white outline-none focus:border-violet-500"

                >

                  {categories.map((item) => (

                    <option key={item} value={item}>

                      {item === "All"
                        ? "All Categories"
                        : item}

                    </option>

                  ))}

                </select>


                {/* Sort by compatibility */}

                <select

                  aria-label="Sort by compatibility"

                  value={sortOrder}

                  onChange={(event) =>
                    setSortOrder(event.target.value)
                  }

                  className="w-full border border-slate-200 rounded-xl px-4 py-3 bg-white outline-none focus:border-violet-500"

                >

                  <option value="highest">

                    Highest Compatibility

                  </option>

                  <option value="lowest">

                    Lowest Compatibility

                  </option>

                </select>

              </div>

            </section>


            {/* Career recommendations */}

            <div className="flex items-center justify-between mb-5">

              <h2 className="text-2xl font-bold text-slate-900">

                Recommended Careers

              </h2>

              <span className="text-sm text-slate-500">

                {filteredJobs.length} results

              </span>

            </div>


            {filteredJobs.length > 0 ? (

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

                {filteredJobs.map((job) => (

                  <CareerMatchCard

                    key={job.job_id}

                    job={job}

                    isSelected={
                      job.job_id === analysis.best_match?.job_id
                    }

                    onViewRoadmap={handleViewRoadmap}

                  />

                ))}

              </div>

            ) : (

              <div className="bg-white border border-slate-200 rounded-2xl p-12 text-center">

                <Search
                  size={45}
                  className="mx-auto text-slate-400 mb-4"
                />

                <h3 className="text-xl font-semibold text-slate-800">

                  No matching careers found

                </h3>

                <p className="text-slate-500 mt-2 mb-5">

                  Try another search term or category.

                </p>

                <button

                  type="button"

                  onClick={() => {

                    setSearch("");
                    setCategory("All");
                    setSortOrder("highest");

                  }}

                  className="bg-violet-600 text-white px-5 py-3 rounded-xl"

                >

                  Reset Filters

                </button>

              </div>

            )}


            {/* Compatibility information */}

            <p className="text-xs text-slate-500 mt-8">

              Career recommendations are generated using
              technical skill matching, TF-IDF and cosine
              similarity. Compatibility scores are estimates
              based on curated career profiles, not hiring
              probabilities or live job vacancies.

            </p>

          </>

        )}

      </div>

    </main>

  );

}
