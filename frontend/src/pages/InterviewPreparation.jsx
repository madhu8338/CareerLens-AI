
import { useState, useEffect } from "react";

import { Link } from "react-router-dom";

import {
  BrainCircuit,
  ArrowLeft,
  BookOpen,
  BriefcaseBusiness,
  Layers,
  Target,
  Sparkles,
  CheckCircle2,
  LoaderCircle,
  AlertCircle,
  RotateCcw,
  GraduationCap,
  Search,
  Play,
  Trophy
} from "lucide-react";

import { useAuth } from "../context/AuthContext";

import { useAnalysis } from "../context/AnalysisContext";

import InterviewQuestionCard from "../components/InterviewQuestionCard";

import ConfirmDialog from "../components/ConfirmDialog";

import {
  getInterviewStatistics,
  generateInterview
} from "../services/api";


export default function InterviewPreparation() {

  const { user } = useAuth();

  const { analysis } = useAnalysis();

  const token = user?.token;


  // Database statistics

  const [statistics, setStatistics] = useState(null);

  const [loadingStats, setLoadingStats] = useState(true);


  // Interview preferences

  const [career, setCareer] = useState(
    analysis?.best_match?.job_title || ""
  );

  const [topic, setTopic] = useState("All");

  const [difficulty, setDifficulty] = useState("All");

  const [questionType, setQuestionType] = useState("All");

  const [limit, setLimit] = useState(10);

  const [personalize, setPersonalize] = useState(
    Boolean(analysis)
  );


  // Practice session

  const [session, setSession] = useState(null);

  const [questions, setQuestions] = useState([]);

  const [practiced, setPracticed] = useState([]);

  const [personalAnswers, setPersonalAnswers] =
    useState({});

  const [generating, setGenerating] = useState(false);

  const [sessionId, setSessionId] = useState(0);


  // Custom confirmation dialog

  const [confirmation, setConfirmation] = useState(null);


  // Search and filters

  const [search, setSearch] = useState("");

  const [practiceFilter, setPracticeFilter] =
    useState("All");


  // Error handling

  const [error, setError] = useState("");

  const [statsError, setStatsError] = useState("");

  const [reloadKey, setReloadKey] = useState(0);


  // Load interview database statistics

  useEffect(() => {

    let active = true;

    async function loadStatistics() {

      setLoadingStats(true);

      setStatsError("");

      try {

        const response =
          await getInterviewStatistics(token);

        if (active) {

          setStatistics(response.data);

        }

      } catch (err) {

        if (active) {

          setStatsError(

            err.response?.status === 401

              ? "Your session has expired. Please log in again."

              : "Unable to load the interview question bank."

          );

        }

      } finally {

        if (active) {

          setLoadingStats(false);

        }

      }

    }

    if (token) {

      loadStatistics();

    } else {

      setLoadingStats(false);

      setStatsError("Please log in again.");

    }

    return () => {

      active = false;

    };

  }, [token, reloadKey]);


  // Available career profiles

  const availableCareers = [

    ...new Set([

      ...(statistics?.available_careers || []),

      ...(analysis?.job_recommendations || [])

        .map((job) => job.job_title)

        .filter(Boolean)

    ])

  ].sort();


  const availableTopics =
    statistics?.available_topics || [];


  // Find selected career from resume analysis

  const selectedCareer =
    analysis?.job_recommendations?.find(

      (job) => job.job_title === career

    );


  // Resume skills

  const resumeSkills = Array.isArray(analysis?.skills)

    ? analysis.skills.filter(

        (skill) => typeof skill === "string"

      )

    : [];


  const missingSkills = Array.isArray(
    selectedCareer?.missing_skills
  )

    ? selectedCareer.missing_skills

    : [];


  // Generate button handler

  function handleGenerate(event) {

    event.preventDefault();

    if (generating || !token) return;

    if (questions.length > 0) {

      setConfirmation("new-session");

      return;

    }

    generateNewSession();

  }


  // Generate a new interview session

  async function generateNewSession() {

    if (generating || !token) return;

    setConfirmation(null);

    setGenerating(true);

    setError("");

    try {

      const payload = {

        career: career || null,

        skills: personalize
          ? resumeSkills
          : [],

        missing_skills: personalize
          ? missingSkills
          : [],

        topic,

        difficulty,

        question_type: questionType,

        limit: Number(limit)

      };


      const response =
        await generateInterview(payload, token);

      const result = response.data;


      setSession(result);

      setQuestions(result.questions || []);

      setPracticed([]);

      setPersonalAnswers({});

      setSessionId((previous) => previous + 1);

      setSearch("");

      setPracticeFilter("All");

    } catch (err) {

      if (err.response?.status === 401) {

        setError(
          "Your session has expired. Please log in again."
        );

      } else if (

        err.response?.status === 400 ||

        err.response?.status === 422

      ) {

        setError(
          "Please check your interview preferences."
        );

      } else {

        setError(
          "Unable to generate interview questions. Please check whether the AI service is running."
        );

      }

    } finally {

      setGenerating(false);

    }

  }


  // Save personal answers in parent state

  function handleAnswerChange(questionId, answer) {

    setPersonalAnswers((previous) => ({

      ...previous,

      [questionId]: answer

    }));

  }


  // Toggle question completion

  function togglePractice(questionId) {

    setPracticed((previous) =>

      previous.includes(questionId)

        ? previous.filter(
            (id) => id !== questionId
          )

        : [...previous, questionId]

    );

  }


  // Open reset confirmation dialog

  function resetPractice() {

    if (questions.length === 0 || generating) return;

    setConfirmation("reset-progress");

  }


  // Reset answers and progress after confirmation

  function confirmResetProgress() {

    setConfirmation(null);

    setPracticed([]);

    setPersonalAnswers({});

    setSessionId((previous) => previous + 1);

    setSearch("");

    setPracticeFilter("All");

  }


  // Handle custom confirmation action

  function handleConfirmAction() {

    if (confirmation === "new-session") {

      generateNewSession();

    } else if (confirmation === "reset-progress") {

      confirmResetProgress();

    }

  }


  // Calculate practice progress

  const completedCount = practiced.length;

  const remainingCount =
    questions.length - completedCount;

  const progress = questions.length > 0

    ? Math.round(

        (completedCount / questions.length) * 100

      )

    : 0;


  // Search and filter questions

  const filteredQuestions = questions.filter(

    (question) => {

      const query = search.trim().toLowerCase();

      const matchesSearch = [

        question.topic,

        question.category,

        question.question

      ].some((value) =>

        (value || "").toLowerCase().includes(query)

      );


      const isPracticed = practiced.includes(
        question.id
      );


      const matchesPractice =

        practiceFilter === "All" ||

        (practiceFilter === "Practiced" &&
          isPracticed) ||

        (practiceFilter === "Remaining" &&
          !isPracticed);


      return matchesSearch && matchesPractice;

    }

  );


  // Question bank statistics

  const bankCards = [

    {
      title: "Question Bank",
      value: statistics?.total_questions,
      icon: BookOpen,
      color: "text-violet-600",
      background: "bg-violet-100"
    },

    {
      title: "Interview Topics",
      value: statistics?.total_topics,
      icon: Layers,
      color: "text-blue-600",
      background: "bg-blue-100"
    },

    {
      title: "Career Profiles",
      value: statistics?.total_supported_careers,
      icon: BriefcaseBusiness,
      color: "text-emerald-600",
      background: "bg-emerald-100"
    },

    {
      title: "Categories",
      value: statistics?.total_categories,
      icon: Target,
      color: "text-orange-600",
      background: "bg-orange-100"
    }

  ];


  const inputClass =
    "w-full border border-slate-200 rounded-xl px-4 py-3 bg-white outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-100";


  return (

    <main className="min-h-screen bg-slate-50">


      {/* Custom confirmation dialog */}

      <ConfirmDialog

        open={confirmation !== null}

        title={

          confirmation === "new-session"

            ? "Start a new practice session?"

            : "Reset practice progress?"

        }

        message={

          confirmation === "new-session"

            ? "Your current practice answers and completion progress will be reset."

            : "Your written answers and completed question progress will be cleared. You can practice the same questions again."

        }

        confirmText={

          confirmation === "new-session"

            ? "Start New Session"

            : "Reset Progress"

        }

        cancelText="Continue Practice"

        warning="This action cannot be undone."

        onConfirm={handleConfirmAction}

        onCancel={() => setConfirmation(null)}

      />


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

            <BrainCircuit size={35} />

          </div>


          <div>

            <h1 className="text-3xl font-bold text-slate-900">

              Interview Preparation

            </h1>

            <p className="text-slate-500 mt-2">

              Practice smarter. Build confidence.
              Prepare for your next career opportunity.

            </p>

          </div>

        </div>


        {/* Database statistics */}

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">

          {bankCards.map((item) => {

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

                  {item.value ?? "—"}

                </p>


                <p className="text-sm text-slate-500 mt-2">

                  {item.title}

                </p>

              </div>

            );

          })}

        </div>


        {/* Statistics error */}

        {statsError && (

          <div role="alert" className="bg-red-50 border border-red-200 rounded-xl p-4 mb-6 text-red-700">

            <p>{statsError}</p>

            <button

              type="button"

              onClick={() =>
                setReloadKey((previous) => previous + 1)
              }

              className="mt-3 font-semibold underline"

            >

              Retry

            </button>

          </div>

        )}


        {/* Resume personalization */}

        {analysis ? (

          <section className="bg-violet-50 border border-violet-200 rounded-2xl p-6 mb-8">

            <div className="flex items-start gap-4">

              <Sparkles

                size={30}

                className="text-violet-600 shrink-0"

              />


              <div className="flex-1">

                <h2 className="text-lg font-bold text-violet-900">

                  Personalized Interview Preparation

                </h2>


                <p className="text-sm text-violet-700 mt-2">

                  CareerLens AI can prioritize questions
                  based on your resume skills and
                  identified skill gaps.

                </p>


                <div className="flex flex-wrap gap-3 mt-4">

                  <span className="bg-white rounded-lg px-4 py-2 text-sm font-semibold text-violet-700">

                    {resumeSkills.length} Resume Skills

                  </span>


                  <span className="bg-white rounded-lg px-4 py-2 text-sm font-semibold text-violet-700">

                    {missingSkills.length} Selected Career Skill Gaps

                  </span>

                </div>


                <label className="flex items-center gap-3 mt-4 text-sm font-semibold text-violet-800">

                  <input

                    type="checkbox"

                    checked={personalize}

                    onChange={(event) =>
                      setPersonalize(event.target.checked)
                    }

                    disabled={generating}

                    className="accent-violet-600 w-5 h-5"

                  />

                  Use my resume skills and skill gaps

                </label>

              </div>

            </div>

          </section>

        ) : (

          <section className="bg-white border border-violet-200 rounded-2xl p-6 mb-8">

            <div className="flex flex-wrap items-center justify-between gap-4">

              <div>

                <h2 className="font-bold text-slate-900">

                  Unlock Personalized Preparation

                </h2>


                <p className="text-sm text-slate-500 mt-2">

                  Analyze your resume to receive skill-based
                  interview recommendations, or continue
                  with general practice below.

                </p>

              </div>


              <Link

                to="/resume-analyzer"

                className="bg-violet-600 text-white rounded-xl px-5 py-3 font-semibold"

              >

                Analyze Resume

              </Link>

            </div>

          </section>

        )}


        {/* Interview preferences */}

        <section className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm mb-8">

          <div className="flex items-center gap-3 mb-6">

            <GraduationCap

              size={28}

              className="text-violet-600"

            />


            <div>

              <h2 className="text-xl font-bold text-slate-900">

                Customize Your Practice Session

              </h2>


              <p className="text-sm text-slate-500 mt-1">

                Choose your career, topic and difficulty.

              </p>

            </div>

          </div>


          <form onSubmit={handleGenerate}>

            <fieldset

              disabled={generating || loadingStats}

              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"

            >


              {/* Career */}

              <div>

                <label htmlFor="career" className="block font-semibold text-slate-700 mb-2">

                  Target Career

                </label>


                <select

                  id="career"

                  value={career}

                  onChange={(event) =>
                    setCareer(event.target.value)
                  }

                  className={inputClass}

                >

                  <option value="">

                    General Preparation

                  </option>

                  {availableCareers.map((role) => (

                    <option key={role} value={role}>

                      {role}

                    </option>

                  ))}

                </select>

              </div>


              {/* Topic */}

              <div>

                <label htmlFor="topic" className="block font-semibold text-slate-700 mb-2">

                  Interview Topic

                </label>


                <select

                  id="topic"

                  value={topic}

                  onChange={(event) =>
                    setTopic(event.target.value)
                  }

                  className={inputClass}

                >

                  <option value="All">

                    All Topics

                  </option>

                  {availableTopics.map((item) => (

                    <option key={item} value={item}>

                      {item}

                    </option>

                  ))}

                </select>

              </div>


              {/* Difficulty */}

              <div>

                <label htmlFor="difficulty" className="block font-semibold text-slate-700 mb-2">

                  Difficulty Level

                </label>


                <select

                  id="difficulty"

                  value={difficulty}

                  onChange={(event) =>
                    setDifficulty(event.target.value)
                  }

                  className={inputClass}

                >

                  <option value="All">All Levels</option>

                  <option value="Easy">Easy</option>

                  <option value="Medium">Medium</option>

                  <option value="Hard">Hard</option>

                </select>

              </div>


              {/* Question type */}

              <div>

                <label htmlFor="questionType" className="block font-semibold text-slate-700 mb-2">

                  Question Type

                </label>


                <select

                  id="questionType"

                  value={questionType}

                  onChange={(event) =>
                    setQuestionType(event.target.value)
                  }

                  className={inputClass}

                >

                  <option value="All">All Types</option>

                  <option value="Technical">Technical</option>

                  <option value="HR">HR / Behavioral</option>

                </select>

              </div>


              {/* Question count */}

              <div>

                <label htmlFor="limit" className="block font-semibold text-slate-700 mb-2">

                  Number of Questions

                </label>


                <select

                  id="limit"

                  value={limit}

                  onChange={(event) =>
                    setLimit(Number(event.target.value))
                  }

                  className={inputClass}

                >

                  {[5, 10, 15, 20, 25, 30, 50].map(
                    (count) => (

                      <option key={count} value={count}>

                        {count} Questions

                      </option>

                    )
                  )}

                </select>

              </div>

            </fieldset>


            <div className="flex justify-end mt-6 pt-5 border-t border-slate-200">

              <button

                type="submit"

                disabled={
                  generating ||
                  loadingStats ||
                  !token
                }

                className="inline-flex items-center justify-center gap-2 bg-violet-600 hover:bg-violet-700 text-white font-semibold rounded-xl px-6 py-3 disabled:opacity-50 cursor-pointer"

              >

                {generating ? (

                  <>

                    <LoaderCircle

                      size={20}

                      className="animate-spin"

                    />

                    Generating Questions...

                  </>

                ) : (

                  <>

                    <Play size={20} />

                    Generate Interview Questions

                  </>

                )}

              </button>

            </div>

          </form>

        </section>


        {/* Error message */}

        {error && (

          <div role="alert" className="flex items-start gap-3 bg-red-50 border border-red-200 text-red-700 rounded-xl p-4 mb-6">

            <AlertCircle

              size={22}

              className="shrink-0"

            />

            <p>{error}</p>

          </div>

        )}


        {/* Practice session */}

        {session && (

          <section>

            <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm mb-8">

              <div className="flex flex-wrap items-center justify-between gap-4 mb-6">

                <div>

                  <h2 className="text-xl font-bold text-slate-900">

                    Your Practice Session

                  </h2>


                  <p className="text-sm text-slate-500 mt-2">

                    {session.career} · {session.total_questions}
                    {" "}Questions

                  </p>

                </div>


                <button

                  type="button"

                  onClick={resetPractice}

                  disabled={
                    generating ||
                    questions.length === 0
                  }

                  className="inline-flex items-center gap-2 border border-slate-200 rounded-xl px-4 py-3 text-slate-600 hover:bg-slate-50 disabled:opacity-50"

                >

                  <RotateCcw size={18} />

                  Reset Progress

                </button>

              </div>


              {/* Session statistics */}

              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">

                {[

                  {
                    label: "Total Questions",
                    value: questions.length
                  },

                  {
                    label: "Personalized",
                    value: session.personalized_questions
                  },

                  {
                    label: "Practiced",
                    value: completedCount
                  },

                  {
                    label: "Remaining",
                    value: remainingCount
                  }

                ].map((item) => (

                  <div

                    key={item.label}

                    className="bg-slate-50 rounded-xl p-4"

                  >

                    <p className="text-2xl font-bold text-violet-700">

                      {item.value}

                    </p>

                    <p className="text-sm text-slate-600 mt-2">

                      {item.label}

                    </p>

                  </div>

                ))}

              </div>


              {/* Progress bar */}

              <div className="flex items-center justify-between mb-3">

                <p className="font-semibold text-slate-700">

                  Practice Completion

                </p>

                <p className="font-bold text-violet-600">

                  {progress}%

                </p>

              </div>


              <div

                role="progressbar"

                aria-label="Practice completion"

                aria-valuenow={progress}

                aria-valuemin={0}

                aria-valuemax={100}

                className="w-full h-3 bg-slate-100 rounded-full overflow-hidden"

              >

                <div

                  className="h-full bg-violet-600 rounded-full transition-all"

                  style={{ width: `${progress}%` }}

                />

              </div>


              {/* Completion message */}

              {questions.length > 0 &&
                progress === 100 && (

                <div role="status" className="flex items-center gap-3 bg-emerald-50 border border-emerald-200 rounded-xl p-5 mt-5">

                  <Trophy

                    size={30}

                    className="text-emerald-600"

                  />


                  <div>

                    <h3 className="font-bold text-emerald-800">

                      Congratulations!

                    </h3>


                    <p className="text-sm text-emerald-700 mt-1">

                      You have completed all questions
                      in this practice session.

                    </p>

                  </div>

                </div>

              )}


              {questions.length < session.requested_questions && (

                <p className="text-sm text-slate-500 mt-4">

                  Only {session.available_questions} questions
                  match your selected filters. Adjust the
                  preferences to explore more questions.

                </p>

              )}

            </div>


            {/* Search and filter */}

            <div className="bg-white border border-slate-200 rounded-2xl p-5 mb-6">

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

                <div className="relative">

                  <Search

                    size={19}

                    className="absolute left-3 top-3.5 text-slate-400"

                  />


                  <input

                    aria-label="Search interview questions"

                    value={search}

                    onChange={(event) =>
                      setSearch(event.target.value)
                    }

                    placeholder="Search questions or topics..."

                    className="w-full border border-slate-200 rounded-xl pl-10 pr-4 py-3 outline-none focus:border-violet-500"

                  />

                </div>


                <select

                  aria-label="Filter practice progress"

                  value={practiceFilter}

                  onChange={(event) =>
                    setPracticeFilter(event.target.value)
                  }

                  className={inputClass}

                >

                  <option value="All">All Questions</option>

                  <option value="Practiced">Practiced</option>

                  <option value="Remaining">Remaining</option>

                </select>

              </div>

            </div>


            {/* Question list heading */}

            <div className="flex flex-wrap items-center justify-between gap-3 mb-5">

              <h2 className="text-2xl font-bold text-slate-900">

                Interview Questions

              </h2>


              <p className="text-sm text-slate-500">

                Showing {filteredQuestions.length} of
                {" "}{questions.length} questions

              </p>

            </div>


            {/* Question cards */}

            {filteredQuestions.length > 0 ? (

              <div className="space-y-6">

                {filteredQuestions.map((question) => (

                  <InterviewQuestionCard

                    key={`${sessionId}-${question.id}`}

                    question={question}

                    index={questions.findIndex(
                      (item) => item.id === question.id
                    )}

                    practiced={practiced.includes(
                      question.id
                    )}

                    onTogglePractice={togglePractice}

                    personalAnswer={
                      personalAnswers[question.id] || ""
                    }

                    onAnswerChange={handleAnswerChange}

                  />

                ))}

              </div>

            ) : (

              <div className="bg-white border border-slate-200 rounded-2xl p-12 text-center">

                <BookOpen

                  size={50}

                  className="mx-auto text-violet-400 mb-5"

                />


                <h3 className="text-xl font-bold text-slate-900">

                  No Matching Questions

                </h3>


                <p className="text-slate-500 mt-3">

                  Try changing your interview preferences
                  or question search filters.

                </p>


                <button

                  type="button"

                  onClick={() => {

                    setSearch("");

                    setPracticeFilter("All");

                  }}

                  className="mt-5 border border-violet-200 rounded-xl px-5 py-3 font-semibold text-violet-700"

                >

                  Clear Search Filters

                </button>

              </div>

            )}

          </section>

        )}


        {/* Initial empty state */}

        {!session && !generating && (

          <section className="bg-white border border-slate-200 rounded-2xl p-12 text-center shadow-sm">

            <BrainCircuit

              size={65}

              className="mx-auto text-violet-400 mb-5"

            />


            <h2 className="text-2xl font-bold text-slate-900">

              Ready to Ace Your Interview?

            </h2>


            <p className="text-slate-500 max-w-lg mx-auto mt-3">

              Customize your practice session above
              and generate interview questions tailored
              to your career goals.

            </p>


            <div className="flex flex-wrap justify-center gap-4 mt-6 text-sm text-slate-600">

              {[

                "Technical Questions",

                "HR Questions",

                "Sample Answers",

                "Progress Tracking"

              ].map((item) => (

                <span

                  key={item}

                  className="inline-flex items-center gap-2"

                >

                  <CheckCircle2

                    size={18}

                    className="text-emerald-600"

                  />

                  {item}

                </span>

              ))}

            </div>

          </section>

        )}


        {/* Information notice */}

        <p className="text-xs text-slate-500 mt-8">

          Interview questions are curated practice material.
          Recommendations use career and skill-based scoring.
          Practice completion is self-assessed, not an AI
          evaluation. Written answers and progress are retained
          during the current page session but are not
          permanently stored.

        </p>

      </div>

    </main>

  );

}
