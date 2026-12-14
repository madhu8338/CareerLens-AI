
import { useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";
import { useAuth } from "../context/AuthContext";
import { useAnalysis } from "../context/AnalysisContext";

const jobTypes = [
  { label: "All Jobs", value: "all" },
  { label: "Full Time", value: "full_time" },
  { label: "Part Time", value: "part_time" },
  { label: "Internship", value: "internship" },
  { label: "Remote", value: "remote" },
];

const popularSearches = [
  "Software Developer",
  "Java Developer",
  "Python Developer",
  "Data Analyst",
  "Frontend Developer",
  "Software Tester",
  "Machine Learning Engineer",
  "Full Stack Developer",
];

function getSafeUrl(value) {
  try {
    const url = new URL(value);

    if (
      ["http:", "https:"].includes(url.protocol) &&
      !url.username &&
      !url.password
    ) {
      return url.href;
    }
  } catch {
    return null;
  }

  return null;
}

function cleanText(value) {
  return String(value || "").replace(/<[^>]*>/g, "");
}

function getToday() {
  const date = new Date();

  const year = date.getFullYear();

  const month = String(date.getMonth() + 1).padStart(2, "0");

  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

function LiveJobs() {
  const { user } = useAuth();
  const token = user?.token;
  const { analysis } = useAnalysis();
  const [maxAge, setMaxAge] = useState("30");
  const recommendedSearches = [...new Set(
    (analysis?.job_recommendations || [])
      .map((role) => role.job_title)
      .filter((title) => typeof title === "string" && title.trim())
  )].slice(0, 6);

  const [keyword, setKeyword] = useState("Software Developer");

  const [location, setLocation] = useState("Hyderabad");

  const [jobType, setJobType] = useState("all");

  const [jobs, setJobs] = useState([]);

  const [totalJobs, setTotalJobs] = useState(0);

  const [page, setPage] = useState(1);

  const [pageSize, setPageSize] = useState(5);

  const [loading, setLoading] = useState(false);

  const [searched, setSearched] = useState(false);

  const [cached, setCached] = useState(false);

  const [error, setError] = useState("");

  const [success, setSuccess] = useState("");

  const [activeSearch, setActiveSearch] = useState(null);

  const [expandedJobs, setExpandedJobs] = useState({});

  const [trackedJobs, setTrackedJobs] = useState({});

  const [trackingId, setTrackingId] = useState(null);

  const [pendingJob, setPendingJob] = useState(null);


  // Authorization headers

  const authHeaders = {
    Authorization: `Bearer ${token}`,
  };


  // Search live jobs

  async function searchJobs(
    searchPage = 1,
    filters = {
      keyword,
      location,
      jobType,
    }
  ) {
    if (loading) return;

    if (!filters.keyword.trim()) {
      setError("Please enter a job title or skill.");
      return;
    }

    if (!token) {
      setError("Please log in again to search for jobs.");
      return;
    }

    setLoading(true);
    setError("");
    setSuccess("");

    try {
      const response = await api.get("/live-jobs/search", {
        headers: authHeaders,

        params: {
          keyword: filters.keyword.trim(),
          location: filters.location.trim(),
          jobType: filters.jobType,
          page: searchPage,
        },

        timeout: 90000,
      });

      const data = response.data;

      if (!Array.isArray(data.results)) {
        throw new Error("Unexpected job data format.");
      }

      setJobs(data.results);

      setTotalJobs(Number(data.count) || 0);

      setPage(Number(data.page) || searchPage);

      setPageSize(Number(data.results_per_page) || 5);

      setCached(Boolean(data.cached));

      setActiveSearch({ ...filters });

      setExpandedJobs({});

      setSearched(true);

    } catch (err) {
      const status = err.response?.status;

      if (status === 401) {
        setError("Your session has expired. Please log in again.");

      } else if (status === 429) {
        setError("The job provider usage limit has been reached. Please try again after your allowance resets, or browse jobs directly on Adzuna. Repeated searches may consume your allowance.");

      } else if (status === 503) {
        setError(
          "Live Jobs is temporarily unavailable. Please try again later."
        );

      } else if (status === 502) {
        setError(
          "The job provider could not complete your request."
        );

      } else if (
        status === 504 ||
        err.code === "ECONNABORTED"
      ) {
        setError("The job search timed out. Please try again later.");

      } else if (status === 400) {
        setError("Please check your search inputs.");

      } else {
        setError(
          "Unable to retrieve job listings. Check your backend connection."
        );
      }

    } finally {
      setLoading(false);
    }
  }


  // Search form submission

  function handleSearch(event) {
    event.preventDefault();

    searchJobs(1);
  }


  // Expand or collapse job descriptions

  function toggleDescription(jobId) {
    setExpandedJobs((previous) => ({
      ...previous,
      [jobId]: !previous[jobId],
    }));
  }


  // Save an application to Application Tracker

  async function trackApplication(job) {
    if (trackingId !== null) return;

    if (!token) {
      setError("Please log in again.");
      return;
    }

    const jobId = String(job.id ?? job.redirect_url ?? "unknown");

    const safeLink = getSafeUrl(job.redirect_url);

    const companyName =
      cleanText(job.company?.display_name) || "Company not specified";

    const jobRole =
      cleanText(job.title) || "Job Opportunity";

    setTrackingId(jobId);

    setPendingJob(null);

    setError("");

    setSuccess("");

    try {
      const existingResponse = await api.get("/applications", {
        headers: authHeaders,
      });

      const existing = existingResponse.data;

      if (!Array.isArray(existing)) {
        throw new Error("Unexpected application data.");
      }

      const alreadyTracked = existing.some((application) => {
        return (
          (safeLink && application.jobLink === safeLink) ||
          (
            application.companyName === companyName.slice(0, 150) &&
            application.jobRole === jobRole.slice(0, 150) &&
            application.location ===
              cleanText(job.location?.display_name).slice(0, 150)
          )
        );
      });

      if (alreadyTracked) {
        setTrackedJobs((previous) => ({
          ...previous,
          [jobId]: true,
        }));

        setSuccess("This job is already in your Application Tracker.");

        return;
      }

      await api.post(
        "/applications",
        {
          companyName: companyName.slice(0, 150),

          jobRole: jobRole.slice(0, 150),

          location: cleanText(
            job.location?.display_name
          ).slice(0, 150),

          applicationDate: getToday(),

          status: "APPLIED",

          jobLink: safeLink
            ? safeLink.slice(0, 1000)
            : "",

          notes:
            "Application recorded from CareerLens AI Live Jobs. Source: Adzuna.",
        },

        {
          headers: authHeaders,
        }
      );

      setTrackedJobs((previous) => ({
        ...previous,
        [jobId]: true,
      }));

      setSuccess(
        "Application successfully added to your Application Tracker."
      );

    } catch {
      setError(
        "Unable to save this application. Please check your login and try again."
      );

    } finally {
      setTrackingId(null);
    }
  }


  // Filter only the currently retrieved provider page.
  const visibleJobs = jobs.filter((job) => {
    if (maxAge === "all") return true;
    const posted = Date.parse(job.created);
    const age = Date.now() - posted;
    return Number.isFinite(posted) && age >= 0 &&
      age <= Number(maxAge) * 86400000;
  });

  // Pagination

  const totalPages = Math.min(
    20,
    Math.max(1, Math.ceil(totalJobs / pageSize))
  );


  function changePage(nextPage) {
    if (
      nextPage < 1 ||
      nextPage > totalPages ||
      !activeSearch ||
      loading
    ) {
      return;
    }

    searchJobs(nextPage, activeSearch);
  }


  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">

      {/* Page Header */}

      <section className="bg-gradient-to-r from-violet-700 to-indigo-700 text-white">

        <div className="mx-auto max-w-7xl px-6 py-12">

          <Link
            to="/dashboard"
            className="mb-6 inline-block text-sm font-medium text-violet-100 hover:text-white"
          >
            ← Back to Dashboard
          </Link>

          <div className="flex flex-wrap items-center justify-between gap-6">

            <div>

              <div className="mb-4 inline-block rounded-full bg-white/15 px-4 py-2 text-sm font-semibold">

                ● Live Job Search

              </div>

              <h1 className="text-4xl font-extrabold sm:text-5xl">

                Live Job Opportunities

              </h1>

              <p className="mt-4 max-w-2xl text-lg text-violet-100">

                Discover real job vacancies, explore career opportunities
                and manage your applications in one place.

              </p>

            </div>

            <div className="rounded-2xl border border-white/20 bg-white/10 p-5">

              <p className="text-4xl">💼</p>

              <p className="mt-2 text-sm font-semibold">

                Powered by Adzuna

              </p>

            </div>

          </div>

        </div>

      </section>


      <div className="mx-auto max-w-7xl space-y-8 px-6 py-8">

        {/* Search Panel */}

        <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">

          <h2 className="mb-6 text-2xl font-bold">

            Find Your Next Opportunity

          </h2>

          <form onSubmit={handleSearch}>

            <div className="grid gap-5 md:grid-cols-2">

              <div>

                <label
                  htmlFor="job-keyword"
                  className="mb-2 block text-sm font-semibold"
                >
                  Job Title or Skill
                </label>

                <input
                  id="job-keyword"
                  type="text"
                  maxLength={100}
                  required
                  value={keyword}
                  onChange={(event) =>
                    setKeyword(event.target.value)
                  }
                  placeholder="e.g. Software Developer"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-4 outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-100"
                />

              </div>

              <div>

                <label
                  htmlFor="job-location"
                  className="mb-2 block text-sm font-semibold"
                >
                  Location
                </label>

                <input
                  id="job-location"
                  type="text"
                  maxLength={100}
                  value={location}
                  onChange={(event) =>
                    setLocation(event.target.value)
                  }
                  placeholder="e.g. Hyderabad"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-4 outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-100"
                />

              </div>

            </div>


            {/* Employment Filters */}

            <div className="mt-6">

              <p className="mb-3 text-sm font-semibold">

                Employment Type

              </p>

              <div className="flex flex-wrap gap-3">

                {jobTypes.map((type) => (

                  <button
                    key={type.value}
                    type="button"
                    aria-pressed={jobType === type.value}
                    onClick={() => setJobType(type.value)}
                    className={`rounded-full border px-5 py-2.5 text-sm font-semibold transition ${
                      jobType === type.value
                        ? "border-violet-600 bg-violet-600 text-white"
                        : "border-slate-200 bg-white text-slate-600 hover:border-violet-400"
                    }`}
                  >

                    {type.label}

                  </button>

                ))}

              </div>

              <p className="mt-3 text-xs text-slate-500">

                Internship and remote filters use search keywords.

              </p>

            </div>


            <div className="mt-6">
              <label htmlFor="job-age" className="mb-2 block text-sm font-semibold">Posting Date</label>
              <select id="job-age" value={maxAge} onChange={(event) => setMaxAge(event.target.value)} className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 sm:w-auto">
                <option value="7">Last 7 days</option>
                <option value="15">Last 15 days</option>
                <option value="30">Last 30 days</option>
                <option value="90">Last 90 days</option>
                <option value="all">All dates</option>
              </select>
              <p className="mt-2 text-xs text-slate-500">Filters the current results page without another API request. Listings without valid dates are hidden unless All dates is selected.</p>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="mt-7 flex w-full items-center justify-center gap-3 rounded-xl bg-violet-600 px-6 py-4 font-bold text-white shadow-lg transition hover:bg-violet-700 disabled:cursor-not-allowed disabled:opacity-60"
            >

              {loading ? (
                <>
                  <span className="h-5 w-5 animate-spin rounded-full border-2 border-white border-t-transparent" />

                  Searching Jobs...
                </>
              ) : (
                "Search Jobs"
              )}

            </button>

          </form>


          {/* Resume-based suggestions */}
          <div className="mt-7 border-t border-slate-100 pt-6">
            <p className="mb-3 text-sm font-semibold text-slate-600">Recommended for Your Resume</p>
            {recommendedSearches.length ? (
              <div className="flex flex-wrap gap-2">
                {recommendedSearches.map((title) => (
                  <button key={title} type="button" onClick={() => setKeyword(title.slice(0, 100))} className="rounded-full bg-indigo-50 px-4 py-2 text-sm font-medium text-indigo-700 hover:bg-indigo-100">{title}</button>
                ))}
              </div>
            ) : (
              <p className="text-sm text-slate-500">Analyze your resume to unlock personalized suggestions. <Link to="/resume-analyzer" className="font-semibold underline">Analyze Resume</Link></p>
            )}
          </div>

          {/* Popular Searches */}

          <div className="mt-7 border-t border-slate-100 pt-6">

            <p className="mb-3 text-sm font-semibold text-slate-600">

              Popular Searches

            </p>

            <div className="flex flex-wrap gap-2">

              {popularSearches.map((search) => (

                <button
                  key={search}
                  type="button"
                  onClick={() => setKeyword(search)}
                  className="rounded-full bg-violet-50 px-4 py-2 text-sm font-medium text-violet-700 transition hover:bg-violet-100"
                >

                  {search}

                </button>

              ))}

            </div>

          </div>

        </section>


        {/* Error Message */}

        {error && (

          <div
            role="alert"
            className="rounded-xl border border-red-200 bg-red-50 p-5 text-red-700"
          >

            <p className="font-semibold">

              Unable to complete request

            </p>

            <p className="mt-1 text-sm">{error}</p>
            <a href="https://www.adzuna.in/" target="_blank" rel="noopener noreferrer" className="mt-2 inline-block text-sm font-semibold underline">Browse Adzuna directly</a>

          </div>

        )}


        {/* Success Message */}

        {success && (

          <div
            role="status"
            className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-5 text-emerald-700"
          >

            <p className="font-medium">

              ✓ {success}

            </p>

            <Link
              to="/application-tracker"
              className="font-semibold underline"
            >

              View Application Tracker

            </Link>

          </div>

        )}


        {/* Loading State */}

        {loading && (

          <section className="rounded-3xl border border-violet-100 bg-white p-12 text-center">

            <div className="mx-auto h-12 w-12 animate-spin rounded-full border-4 border-violet-100 border-t-violet-600" />

            <h3 className="mt-5 text-xl font-bold">

              Finding Your Opportunities

            </h3>

            <p className="mt-2 text-slate-500">

              Retrieving job listings from our external provider.

            </p>

          </section>

        )}


        {/* Initial Empty State */}

        {!searched && !loading && !error && (

          <section className="rounded-3xl border border-slate-200 bg-white p-12 text-center">

            <div className="text-6xl">🔎</div>

            <h2 className="mt-6 text-2xl font-bold">

              Your Next Career Starts Here

            </h2>

            <p className="mx-auto mt-3 max-w-lg leading-relaxed text-slate-500">

              Enter a job title, choose your preferred location and click
              Search Jobs to discover actual vacancies across India.

            </p>

          </section>

        )}


        {/* Search Results */}

        {searched && !loading && (

          <section>

            <div className="mb-6 flex flex-wrap items-center justify-between gap-4">

              <div>

                <h2 className="text-2xl font-bold">

                  {totalJobs.toLocaleString("en-IN")} Provider Matches (all dates)

                </h2>

                <p className="mt-1 text-sm text-slate-500">

                  Results for {activeSearch?.keyword}

                  {activeSearch?.location
                    ? ` in ${activeSearch.location}`
                    : " across India"}

                </p>

              </div>

              <div className="flex flex-wrap gap-2">

                <span className="rounded-full bg-violet-100 px-4 py-2 text-xs font-semibold text-violet-700">

                  {cached ? "Cached Results" : "Recently Retrieved"}

                </span>

                <a
                  href="https://www.adzuna.in/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full bg-white px-4 py-2 text-xs font-semibold text-slate-600 underline"
                >

                  Jobs by Adzuna

                </a>

              </div>

            </div>


            <p className="mb-4 text-sm text-slate-600">Showing {visibleJobs.length} of {jobs.length} listings on this page {maxAge === "all" ? "(all dates)" : `(last ${maxAge} days)`}. Provider totals are not date-filtered.</p>

            {/* No Results */}

            {visibleJobs.length === 0 && (

              <div className="rounded-3xl border border-slate-200 bg-white p-12 text-center">

                <div className="text-5xl">📭</div>

                <h3 className="mt-4 text-xl font-bold">

                  No Jobs Found

                </h3>

                <p className="mt-2 text-slate-500">

                  Try a wider date range, another results page if available, or a different search.

                </p>

              </div>

            )}


            {/* Individual Job Cards */}

            <div className="space-y-5">

              {visibleJobs.map((job, index) => {

                const jobId = String(job.id ?? job.redirect_url ?? `${page}-${index}`);

                const title = cleanText(job.title);

                const description = cleanText(job.description);

                const company =
                  cleanText(job.company?.display_name) ||
                  "Company not specified";

                const jobLocation =
                  cleanText(job.location?.display_name) ||
                  "Location not specified";

                const applyUrl = getSafeUrl(job.redirect_url);

                const date = job.created
                  ? new Date(job.created)
                  : null;

                const postedDate =
                  date && !Number.isNaN(date.getTime())
                    ? date.toLocaleDateString("en-IN")
                    : "Not specified";

                const isExpanded = expandedJobs[jobId];

                const isTracked = trackedJobs[jobId];

                const contract = job.contract_time
                  ? job.contract_time.replace(/_/g, " ")
                  : "Not specified";

                return (

                  <article
                    key={jobId}
                    className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:border-violet-200 hover:shadow-md"
                  >

                    <div className="flex items-start gap-4">

                      <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-violet-100 text-2xl font-bold text-violet-700">

                        {company.charAt(0).toUpperCase()}

                      </div>

                      <div className="min-w-0 flex-1">

                        <h3 className="break-words text-xl font-bold text-slate-900">

                          {title || "Job Opportunity"}

                        </h3>

                        <p className="mt-1 font-semibold text-violet-600">

                          {company}

                        </p>

                        <div className="mt-3 flex flex-wrap gap-4 text-sm text-slate-500">

                          <span>📍 {jobLocation}</span>

                          <span>📅 {postedDate}</span>

                        </div>

                      </div>

                    </div>


                    {/* Job Metadata */}

                    <div className="mt-5 flex flex-wrap gap-2">

                      <span className="rounded-full bg-slate-100 px-3 py-1.5 text-xs font-semibold capitalize text-slate-600">

                        {contract}

                      </span>

                      {job.category?.label && (

                        <span className="rounded-full bg-indigo-50 px-3 py-1.5 text-xs font-semibold text-indigo-700">

                          {cleanText(job.category.label)}

                        </span>

                      )}

                      {job.salary_min > 0 && (
                        <span className="rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-700">
                          ₹{Math.round(job.salary_min).toLocaleString("en-IN")}
                          {job.salary_max > job.salary_min
                            ? ` – ₹${Math.round(job.salary_max).toLocaleString("en-IN")}`
                            : ""}
                          {String(job.salary_is_predicted) === "1"
                            ? " (estimated)"
                            : " (provider figure)"}
                        </span>
                      )}

                    </div>


                    {/* Description */}

                    <div className="mt-5">

                      <h4 className="mb-2 text-sm font-semibold">

                        Job Description

                      </h4>

                      <p className="break-words text-sm leading-relaxed text-slate-600">

                        {description
                          ? isExpanded
                            ? description
                            : description.slice(0, 250) +
                              (description.length > 250 ? "..." : "")
                          : "View the original listing for further details."}

                      </p>

                      {description.length > 250 && (

                        <button
                          type="button"
                          onClick={() => toggleDescription(jobId)}
                          className="mt-2 text-sm font-semibold text-violet-600"
                        >

                          {isExpanded ? "Show Less" : "Read More"}

                        </button>

                      )}

                    </div>


                    {/* Job Actions */}

                    <div className="mt-6 flex flex-wrap gap-3 border-t border-slate-100 pt-5">

                      {applyUrl ? (

                        <a
                          style={{ color: "#ffffff" }}
                          href={applyUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex-1 rounded-xl bg-violet-600 px-5 py-3 text-center text-sm font-semibold text-white transition hover:bg-violet-700"
                        >

                          Apply Now ↗

                        </a>

                      ) : (

                        <span className="flex-1 rounded-xl bg-slate-100 px-5 py-3 text-center text-sm text-slate-500">

                          Application link unavailable

                        </span>

                      )}

                      <button
                        type="button"
                        disabled={isTracked || trackingId !== null}
                        onClick={() => setPendingJob({ ...job, id: jobId })}
                        className={`flex-1 rounded-xl border px-5 py-3 text-sm font-semibold transition ${
                          isTracked
                            ? "border-emerald-200 bg-emerald-50 text-emerald-700"
                            : "border-violet-200 bg-white text-violet-700 hover:bg-violet-50"
                        } disabled:cursor-not-allowed disabled:opacity-70`}
                      >

                        {isTracked
                          ? "✓ Tracked"
                          : trackingId === jobId
                          ? "Saving..."
                          : "Track Application"}

                      </button>

                    </div>

                  </article>

                );

              })}

            </div>


            {/* Pagination */}

            {totalPages > 1 && (

              <div className="mt-8 flex flex-wrap items-center justify-center gap-4">

                <button
                  type="button"
                  onClick={() => changePage(page - 1)}
                  disabled={page === 1 || loading}
                  className="rounded-xl border border-slate-200 bg-white px-5 py-3 font-semibold text-slate-600 disabled:cursor-not-allowed disabled:opacity-40"
                >

                  ← Previous

                </button>

                <span className="rounded-xl bg-violet-100 px-5 py-3 font-semibold text-violet-700">

                  Page {page} of {totalPages}

                </span>

                <button
                  type="button"
                  onClick={() => changePage(page + 1)}
                  disabled={page >= totalPages || loading}
                  className="rounded-xl border border-slate-200 bg-white px-5 py-3 font-semibold text-slate-600 disabled:cursor-not-allowed disabled:opacity-40"
                >

                  Next →

                </button>

              </div>

            )}

          </section>

        )}


        {/* Application Confirmation */}

        {pendingJob && (

          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">

            <section
              role="dialog"
              aria-modal="true"
              aria-labelledby="tracking-title"
              className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl"
            >

              <h2
                id="tracking-title"
                className="text-xl font-bold"
              >
                Have you applied for this job?
              </h2>

              <p className="mt-3 text-sm leading-relaxed text-slate-600">

                Confirm only if you have already submitted your application
                for {cleanText(pendingJob.title)}.

                This records the job as Applied in your Application Tracker.
                It does not submit an application to the employer.

              </p>

              <div className="mt-6 flex gap-3">

                <button
                  type="button"
                  onClick={() => setPendingJob(null)}
                  className="flex-1 rounded-xl border border-slate-200 px-4 py-3 font-semibold"
                >

                  Cancel

                </button>

                <button
                  type="button"
                  onClick={() => trackApplication(pendingJob)}
                  className="flex-1 rounded-xl bg-violet-600 px-4 py-3 font-semibold text-white"
                >

                  Yes, Add

                </button>

              </div>

            </section>

          </div>

        )}


        {/* Footer Information */}

        <div className="rounded-2xl border border-violet-100 bg-violet-50 p-6">

          <h3 className="font-bold text-violet-800">

            About Live Job Listings

          </h3>

          <p className="mt-2 text-sm leading-relaxed text-violet-700">

            Job listings are provided by Adzuna. Availability, salary
            information and application requirements may change.
            Always verify the original posting before applying.

          </p>

        </div>

      </div>

    </main>
  );
}

export default LiveJobs;
