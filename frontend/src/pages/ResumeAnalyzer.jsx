
import { useState, useRef } from "react";

import { Link } from "react-router-dom";

import {
  UploadCloud,
  FileText,
  BrainCircuit,
  BriefcaseBusiness,
  Target,
  Code2,
  LoaderCircle,
  AlertCircle,
  CheckCircle2,
  ArrowLeft,
  ArrowRight,
  X,
  GraduationCap
} from "lucide-react";

import { useAuth } from "../context/AuthContext";
import { useAnalysis } from "../context/AnalysisContext";
import { analyzeResume } from "../services/api";


export default function ResumeAnalyzer() {

  const { user } = useAuth();

  const {
    analysis: result,
    setAnalysis: setResult
  } = useAnalysis();

  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [dragging, setDragging] = useState(false);

  const fileInputRef = useRef(null);


  // Validate selected PDF

  function selectFile(selectedFile) {

    if (!selectedFile || loading) return;

    setError("");

    if (!selectedFile.name.toLowerCase().endsWith(".pdf")) {

      setError("Please upload a valid PDF resume.");

      return;

    }

    if (selectedFile.size === 0) {

      setError("The selected PDF is empty.");

      return;

    }

    if (selectedFile.size > 5 * 1024 * 1024) {

      setError("File size must not exceed 5 MB.");

      return;

    }

    setFile(selectedFile);

  }


  // Handle drag and drop

  function handleDrop(event) {

    event.preventDefault();

    setDragging(false);

    selectFile(event.dataTransfer.files[0]);

  }


  // Remove selected file

  function removeFile() {

    if (loading) return;

    setFile(null);
    setError("");

    if (fileInputRef.current) {

      fileInputRef.current.value = "";

    }

  }


  // Analyze resume using backend API

  async function handleAnalyze() {

    if (!file || loading) return;

    if (!user?.token) {

      setError("Please log in again to analyze your resume.");

      return;

    }

    setLoading(true);
    setError("");

    try {

      const response = await analyzeResume(
        file,
        user.token
      );

      setResult(response.data);

    } catch (err) {

      const status = err.response?.status;

      if (status === 401) {

        setError(
          "Your session has expired. Please log in again."
        );

      } else if (status === 400) {

        setError(
          "Unable to analyze this PDF. Please upload a readable resume."
        );

      } else if (status === 413) {

        setError("Maximum file size is 5 MB.");

      } else if (status === 502 || status === 503) {

        setError(
          "The AI service is currently unavailable."
        );

      } else {

        setError(
          "Resume analysis failed. Please check that the backend and AI servers are running."
        );

      }

    } finally {

      setLoading(false);

    }

  }


  // Analysis summary

  const summaryCards = [

    {
      title: "Skills Detected",
      value: result?.total_skills ?? 0,
      icon: Code2,
      color: "text-violet-600",
      background: "bg-violet-100"
    },

    {
      title: "Career Matches",
      value: result?.total_recommendations ?? 0,
      icon: BriefcaseBusiness,
      color: "text-blue-600",
      background: "bg-blue-100"
    },

    {
      title: "Best Compatibility",
      value: result?.best_match
        ? `${result.best_match.match_percentage}%`
        : "N/A",
      icon: Target,
      color: "text-emerald-600",
      background: "bg-emerald-100"
    },

    {
      title: "Learning Roadmaps",
      value: result?.total_roadmaps ?? 0,
      icon: GraduationCap,
      color: "text-orange-600",
      background: "bg-orange-100"
    }

  ];


  // Related career tools

  const careerTools = [

    {
      title: "Career Matching",
      description:
        "Explore career roles that match your technical skills.",
      icon: BriefcaseBusiness,
      path: "/job-matching",
      button: "Explore Career Matches",
      color: "text-blue-600",
      background: "bg-blue-100"
    },

    {
      title: "Skill Gap Analysis",
      description:
        "Identify missing technical skills for your target career.",
      icon: Target,
      path: "/skill-gap",
      button: "Analyze Skill Gaps",
      color: "text-orange-600",
      background: "bg-orange-100"
    },

    {
      title: "Learning Roadmap",
      description:
        "Follow a personalized plan to develop your technical skills.",
      icon: GraduationCap,
      path: "/learning-roadmap",
      button: "View Learning Roadmap",
      color: "text-emerald-600",
      background: "bg-emerald-100"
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

            <BrainCircuit size={32} />

          </div>

          <div>

            <h1 className="text-3xl font-bold text-slate-900">

              AI Resume Analyzer

            </h1>

            <p className="text-slate-500 mt-1">

              Transform your resume into actionable
              career intelligence.

            </p>

          </div>

        </div>


        {/* Resume upload section */}

        <section className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm mb-8">

          <h2 className="text-xl font-bold text-slate-900 mb-2">

            Upload Your Resume

          </h2>

          <p className="text-sm text-slate-500 mb-6">

            Upload your resume to automatically
            identify your technical skills.

          </p>


          {/* Drag and drop */}

          <div

            onDragOver={(event) => {

              event.preventDefault();

              if (!loading) {

                setDragging(true);

              }

            }}

            onDragLeave={() => setDragging(false)}

            onDrop={handleDrop}

            className={`border-2 border-dashed rounded-2xl p-8 text-center transition-colors ${

              dragging

                ? "border-violet-600 bg-violet-100"

                : "border-violet-300 bg-violet-50"

            }`}

          >

            <UploadCloud
              size={48}
              className="mx-auto text-violet-600 mb-4"
            />

            <h3 className="font-semibold text-lg text-slate-800">

              Drag and drop your resume here

            </h3>

            <p className="text-sm text-slate-500 mt-2 mb-5">

              PDF files only · Maximum 5 MB

            </p>


            <input

              ref={fileInputRef}

              type="file"

              accept=".pdf,application/pdf"

              className="hidden"

              disabled={loading}

              onChange={(event) =>
                selectFile(event.target.files[0])
              }

            />


            <button

              type="button"

              disabled={loading}

              onClick={() =>
                fileInputRef.current?.click()
              }

              className="bg-violet-600 hover:bg-violet-700 text-white font-semibold px-6 py-3 rounded-xl cursor-pointer disabled:opacity-50"

            >

              Choose PDF File

            </button>

          </div>


          {/* Selected resume */}

          {file && (

            <div className="mt-5 border border-slate-200 bg-slate-50 rounded-xl p-4 flex items-center gap-4">

              <div className="bg-red-100 rounded-lg p-3">

                <FileText
                  size={24}
                  className="text-red-600"
                />

              </div>

              <div className="flex-1 min-w-0">

                <p className="font-semibold text-slate-800 break-all">

                  {file.name}

                </p>

                <p className="text-xs text-slate-500">

                  {(file.size / 1024).toFixed(1)} KB

                </p>

              </div>


              <button

                type="button"

                disabled={loading}

                onClick={removeFile}

                aria-label="Remove selected resume"

                className="text-slate-500 hover:text-red-600 disabled:opacity-50"

              >

                <X size={22} />

              </button>

            </div>

          )}


          {/* Error message */}

          {error && (

            <div
              role="alert"
              className="mt-5 flex items-start gap-3 bg-red-50 text-red-700 border border-red-200 rounded-xl p-4"
            >

              <AlertCircle
                size={20}
                className="shrink-0"
              />

              <p className="text-sm">

                {error}

              </p>

            </div>

          )}


          {/* Analyze button */}

          <button

            type="button"

            onClick={handleAnalyze}

            disabled={!file || loading}

            className="mt-6 w-full bg-violet-600 hover:bg-violet-700 disabled:bg-slate-300 disabled:cursor-not-allowed text-white rounded-xl py-4 font-semibold flex items-center justify-center gap-3"

          >

            {loading ? (

              <>

                <LoaderCircle
                  size={22}
                  className="animate-spin"
                />

                Analyzing Your Resume...

              </>

            ) : (

              <>

                <BrainCircuit size={22} />

                Analyze Resume with AI

              </>

            )}

          </button>

        </section>


        {/* Loading state */}

        {loading && (

          <div
            role="status"
            className="bg-white border border-violet-200 rounded-2xl p-10 text-center mb-8"
          >

            <LoaderCircle
              size={48}
              className="text-violet-600 animate-spin mx-auto mb-4"
            />

            <h2 className="text-xl font-bold text-slate-900">

              Generating Your Career Report

            </h2>

            <p className="text-slate-500 text-sm mt-3">

              Extracting technical skills, comparing career
              profiles and generating learning roadmaps.

            </p>

          </div>

        )}


        {/* Analysis results */}

        {result && !loading && (

          <div className="space-y-8">


            {/* Success message */}

            <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4 flex items-center gap-3">

              <CheckCircle2
                size={24}
                className="text-emerald-600 shrink-0"
              />

              <div>

                <p className="font-semibold text-emerald-800">

                  Resume Analysis Completed

                </p>

                <p className="text-sm text-emerald-700">

                  Your career intelligence report is ready.

                </p>

                {result.filename && (

                  <p className="text-xs text-emerald-700 mt-1 break-all">

                    Analyzed file: {result.filename}

                  </p>

                )}

              </div>

            </div>


            {/* Resume summary */}

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">

              {summaryCards.map((item) => {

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


            {/* Resume document information */}

            <section className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">

              <h2 className="text-xl font-bold text-slate-900 mb-5">

                Resume Information

              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

                <div className="bg-slate-50 rounded-xl p-4">

                  <p className="text-sm text-slate-500">

                    Total Words

                  </p>

                  <p className="text-2xl font-bold text-slate-900 mt-2">

                    {result.word_count ?? 0}

                  </p>

                </div>


                <div className="bg-slate-50 rounded-xl p-4">

                  <p className="text-sm text-slate-500">

                    Total Characters

                  </p>

                  <p className="text-2xl font-bold text-slate-900 mt-2">

                    {result.character_count ?? 0}

                  </p>

                </div>

              </div>

            </section>


            {/* Categorized technical skills */}

            <section className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">

              <div className="flex items-center gap-3 mb-5">

                <div className="bg-violet-100 text-violet-600 p-3 rounded-xl">

                  <Code2 size={25} />

                </div>

                <div>

                  <h2 className="text-xl font-bold text-slate-900">

                    Technical Skill Profile

                  </h2>

                  <p className="text-sm text-slate-500">

                    Recognized technical skills grouped by domain.

                  </p>

                </div>

              </div>


              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

                {Object.entries(
                  result.categorized_skills || {}
                ).map(([category, skills]) => (

                  <div

                    key={category}

                    className="bg-slate-50 border border-slate-100 rounded-xl p-4"

                  >

                    <div className="flex items-center justify-between gap-3 mb-3">

                      <h3 className="font-semibold text-slate-800">

                        {category}

                      </h3>

                      <span className="bg-violet-100 text-violet-700 rounded-full px-3 py-1 text-xs font-semibold">

                        {skills.length}

                      </span>

                    </div>


                    <div className="flex flex-wrap gap-2">

                      {skills.map((skill) => (

                        <span

                          key={skill}

                          className="bg-violet-100 text-violet-700 px-3 py-1 rounded-full text-xs font-medium"

                        >

                          {skill}

                        </span>

                      ))}

                    </div>

                  </div>

                ))}

              </div>


              {result.total_skills === 0 && (

                <p className="text-sm text-slate-500">

                  No recognized technical skills were detected.

                </p>

              )}


              {/* Additional skill candidates */}

              {result.additional_skills?.length > 0 && (

                <div className="mt-6">

                  <h3 className="font-semibold text-slate-800 mb-3">

                    Additional Skill Candidates

                  </h3>

                  <div className="flex flex-wrap gap-2">

                    {result.additional_skills.map((skill) => (

                      <span

                        key={skill}

                        className="bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-xs"

                      >

                        {skill}

                      </span>

                    ))}

                  </div>

                  <p className="text-xs text-slate-500 mt-3">

                    These terms have not been validated
                    against our technical skill database.

                  </p>

                </div>

              )}

              <p className="text-xs text-slate-500 mt-5">

                Detected skills represent resume mentions
                and do not establish technical proficiency.

              </p>

            </section>


            {/* Related career tools */}

            <section>

              <h2 className="text-2xl font-bold text-slate-900">

                Take the Next Step

              </h2>

              <p className="text-sm text-slate-500 mt-2 mb-6">

                Use your resume analysis to explore careers,
                identify skill gaps and build your learning plan.

              </p>


              <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">

                {careerTools.map((tool) => {

                  const Icon = tool.icon;

                  return (

                    <article

                      key={tool.title}

                      className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm flex flex-col"

                    >

                      <div className={`${tool.background} ${tool.color} w-12 h-12 rounded-xl flex items-center justify-center mb-4`}>

                        <Icon size={26} />

                      </div>

                      <h3 className="text-lg font-bold text-slate-900">

                        {tool.title}

                      </h3>

                      <p className="text-sm text-slate-500 mt-2 mb-6 flex-1">

                        {tool.description}

                      </p>


                      <Link

                        to={tool.path}

                        className="inline-flex items-center justify-center gap-2 bg-violet-600 hover:bg-violet-700 text-white text-sm font-semibold px-4 py-3 rounded-xl"

                      >

                        {tool.button}

                        <ArrowRight size={17} />

                      </Link>

                    </article>

                  );

                })}

              </div>

            </section>

          </div>

        )}

      </div>

    </main>

  );

}
