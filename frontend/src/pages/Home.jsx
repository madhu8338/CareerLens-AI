
import { Link } from "react-router-dom";

const statistics = [
  { value: "100", label: "Career Roles" },
  { value: "1,165", label: "Technical Skills" },
  { value: "500", label: "Interview Questions" },
  { value: "200", label: "Learning Profiles" },
];

const features = [
  {
    icon: "📄",
    title: "AI Resume Analyzer",
    description:
      "Analyze your resume and discover your technical skills and strengths.",
    color: "bg-violet-100",
  },
  {
    icon: "💼",
    title: "Intelligent Job Matching",
    description:
      "Discover career roles that align with your skills and technical knowledge.",
    color: "bg-blue-100",
  },
  {
    icon: "🎯",
    title: "Skill Gap Analysis",
    description:
      "Identify missing skills and understand what you need to improve.",
    color: "bg-orange-100",
  },
  {
    icon: "🎓",
    title: "Learning Roadmap",
    description:
      "Build a personalized learning plan to achieve your career goals.",
    color: "bg-green-100",
  },
  {
    icon: "📋",
    title: "Application Tracker",
    description:
      "Organize your job applications and monitor your recruitment progress.",
    color: "bg-pink-100",
  },
  {
    icon: "💬",
    title: "Interview Preparation",
    description:
      "Practice with 500 interview questions across 45 different topics.",
    color: "bg-indigo-100",
  },
];

const steps = [
  {
    number: "01",
    icon: "📤",
    title: "Upload Your Resume",
    description:
      "Upload your PDF resume and discover your existing skills.",
  },
  {
    number: "02",
    icon: "🧠",
    title: "Discover Your Career",
    description:
      "Explore career recommendations and identify your skill gaps.",
  },
  {
    number: "03",
    icon: "🚀",
    title: "Build Your Future",
    description:
      "Learn new skills, prepare for interviews and track your applications.",
  },
];

const careers = [
  { name: "Full Stack Developer", score: 92 },
  { name: "Frontend Developer", score: 85 },
  { name: "Software Developer", score: 78 },
];

function Home() {
  return (
    <main className="min-h-screen bg-white text-slate-900">

      {/* Hero Section */}

      <section className="bg-gradient-to-br from-violet-50 via-white to-indigo-50">

        <div className="mx-auto max-w-7xl px-6 py-20 lg:px-10 lg:py-28">

          <div className="grid items-center gap-12 lg:grid-cols-2">

            <div>

              <div className="mb-6 inline-flex rounded-full border border-violet-200 bg-white px-4 py-2 text-sm font-semibold text-violet-700">

                ✨ Your AI-Powered Career Companion

              </div>

              <h1 className="text-5xl font-extrabold leading-tight tracking-tight sm:text-6xl">

                Your Skills.

                <span className="block">
                  Your Potential.
                </span>

                <span className="block text-violet-600">
                  Your Future.
                </span>

              </h1>

              <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-600">

                Transform your career journey with intelligent resume analysis,
                personalized career matching, skill gap insights and structured
                learning roadmaps.

              </p>

              <div className="mt-8 flex flex-wrap gap-4">

                <Link
                  to="/register"
                  className="inline-flex rounded-xl bg-violet-600 px-7 py-4 font-semibold text-white shadow-lg transition hover:bg-violet-700"
                >
                  Start Your Career Journey →
                </Link>

                <a
                  href="#career-features"
                  className="inline-flex rounded-xl border border-slate-200 bg-white px-7 py-4 font-semibold text-slate-700 transition hover:border-violet-500"
                >
                  Explore Features
                </a>

              </div>

              <div className="mt-8 flex flex-wrap gap-5 text-sm text-slate-600">

                <span>✅ Personalized Insights</span>

                <span>✅ Structured Learning</span>

                <span>✅ Career Planning</span>

              </div>

            </div>

            {/* Career Dashboard Preview */}

            <div className="rounded-3xl border border-violet-100 bg-white p-6 shadow-2xl sm:p-8">

              <div className="flex items-center gap-4 border-b border-slate-100 pb-5">

                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-violet-600 text-2xl">

                  🧠

                </div>

                <div>

                  <h3 className="text-lg font-bold">
                    Career Intelligence
                  </h3>

                  <p className="text-sm text-slate-500">
                    Sample Analysis Dashboard
                  </p>

                </div>

              </div>

              <div className="mt-6 flex items-center justify-between gap-4 rounded-2xl bg-gradient-to-r from-violet-600 to-indigo-600 p-6 text-white">

                <div>

                  <p className="text-sm text-violet-100">
                    Example Career Match
                  </p>

                  <h3 className="mt-2 text-xl font-bold">
                    Full Stack Developer
                  </h3>

                  <p className="mt-2 text-sm text-violet-100">
                    Strong skill compatibility
                  </p>

                </div>

                <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full border-4 border-white/40 text-2xl font-bold">

                  92%

                </div>

              </div>

              <div className="mt-5 grid grid-cols-2 gap-4">

                <div className="rounded-xl bg-violet-50 p-5">

                  <p className="text-3xl font-bold text-violet-600">
                    24
                  </p>

                  <p className="mt-1 text-sm text-slate-600">
                    Skills Detected
                  </p>

                </div>

                <div className="rounded-xl bg-orange-50 p-5">

                  <p className="text-3xl font-bold text-orange-600">
                    5
                  </p>

                  <p className="mt-1 text-sm text-slate-600">
                    Skills to Improve
                  </p>

                </div>

              </div>

              <div className="mt-6 space-y-5">

                <h3 className="font-bold">
                  Career Compatibility
                </h3>

                {careers.map((career) => (

                  <div key={career.name}>

                    <div className="mb-2 flex justify-between gap-3 text-sm">

                      <span className="text-slate-600">
                        {career.name}
                      </span>

                      <span className="font-bold text-violet-600">
                        {career.score}%
                      </span>

                    </div>

                    <div className="h-2.5 overflow-hidden rounded-full bg-violet-100">

                      <div
                        className="h-full rounded-full bg-gradient-to-r from-violet-500 to-indigo-500"
                        style={{ width: career.score + "%" }}
                      />

                    </div>

                  </div>

                ))}

              </div>

              <p className="mt-6 text-center text-xs text-slate-400">

                Illustrative preview. Actual results depend on your resume.

              </p>

            </div>

          </div>

        </div>

      </section>

      {/* Statistics Section */}

      <section className="border-y border-slate-100 bg-white">

        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 px-6 py-14 lg:grid-cols-4">

          {statistics.map((stat) => (

            <div key={stat.label} className="text-center">

              <h2 className="text-4xl font-extrabold text-violet-600">

                {stat.value}

              </h2>

              <p className="mt-2 font-medium text-slate-600">

                {stat.label}

              </p>

            </div>

          ))}

        </div>

      </section>

      {/* Features Section */}

      <section
        id="career-features"
        className="scroll-mt-24 bg-slate-50 py-24"
      >

        <div className="mx-auto max-w-7xl px-6">

          <div className="mx-auto mb-14 max-w-3xl text-center">

            <p className="text-sm font-bold uppercase tracking-widest text-violet-600">

              Powerful Career Tools

            </p>

            <h2 className="mt-4 text-4xl font-extrabold sm:text-5xl">

              Everything You Need to

              <span className="text-violet-600"> Succeed</span>

            </h2>

            <p className="mt-5 text-lg text-slate-600">

              Six integrated tools designed to support your complete career journey.

            </p>

          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">

            {features.map((feature) => (

              <div
                key={feature.title}
                className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl"
              >

                <div
                  className={
                    "mb-6 flex h-14 w-14 items-center justify-center rounded-2xl text-3xl " +
                    feature.color
                  }
                >

                  {feature.icon}

                </div>

                <h3 className="mb-3 text-xl font-bold">

                  {feature.title}

                </h3>

                <p className="leading-relaxed text-slate-600">

                  {feature.description}

                </p>

                <Link
                  to="/dashboard"
                  className="mt-6 inline-block font-semibold text-violet-600"
                >

                  Explore Tool →

                </Link>

              </div>

            ))}

          </div>

        </div>

      </section>

      {/* How It Works */}

      <section className="bg-white py-24">

        <div className="mx-auto max-w-7xl px-6">

          <div className="mb-14 text-center">

            <p className="text-sm font-bold uppercase tracking-widest text-violet-600">

              Simple and Intelligent

            </p>

            <h2 className="mt-4 text-4xl font-extrabold">

              How CareerLens AI Works

            </h2>

            <p className="mt-4 text-lg text-slate-600">

              Three simple steps toward your professional goals.

            </p>

          </div>

          <div className="grid gap-8 md:grid-cols-3">

            {steps.map((step) => (

              <div
                key={step.number}
                className="relative rounded-2xl border border-violet-100 bg-violet-50 p-8 text-center"
              >

                <span className="absolute right-5 top-4 text-4xl font-extrabold text-violet-200">

                  {step.number}

                </span>

                <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-violet-600 text-3xl">

                  {step.icon}

                </div>

                <h3 className="text-xl font-bold">

                  {step.title}

                </h3>

                <p className="mt-4 leading-relaxed text-slate-600">

                  {step.description}

                </p>

              </div>

            ))}

          </div>

        </div>

      </section>

      {/* Benefits Section */}

      <section className="bg-slate-50 py-20">

        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 lg:grid-cols-2">

          <div>

            <p className="text-sm font-bold uppercase tracking-widest text-violet-600">

              Designed for Your Growth

            </p>

            <h2 className="mt-4 text-4xl font-extrabold leading-tight">

              Make Informed Career Decisions with Confidence

            </h2>

            <p className="mt-5 text-lg leading-relaxed text-slate-600">

              Whether you are a student, fresher or working professional,
              CareerLens AI brings your career development tools together
              in one intelligent platform.

            </p>

          </div>

          <div className="space-y-4">

            {[
              {
                title: "Intelligent Recommendations",
                description:
                  "Discover career roles based on skill coverage and similarity analysis.",
              },
              {
                title: "Personalized Career Planning",
                description:
                  "Focus on learning skills relevant to your chosen career.",
              },
              {
                title: "Complete Career Management",
                description:
                  "Manage applications, prepare for interviews and develop your skills.",
              },
            ].map((benefit) => (

              <div
                key={benefit.title}
                className="flex gap-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
              >

                <span className="text-2xl">✅</span>

                <div>

                  <h3 className="font-bold">
                    {benefit.title}
                  </h3>

                  <p className="mt-2 text-sm leading-relaxed text-slate-600">

                    {benefit.description}

                  </p>

                </div>

              </div>

            ))}

          </div>

        </div>

      </section>

      {/* Call to Action */}

      <section className="bg-white px-6 py-20">

        <div className="mx-auto max-w-7xl rounded-3xl bg-gradient-to-br from-violet-700 to-indigo-700 px-8 py-16 text-center text-white">

          <div className="mb-5 text-5xl">🚀</div>

          <h2 className="text-4xl font-extrabold">

            Ready to Build Your Future?

          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-lg text-violet-100">

            Take the next step toward your professional goals with
            intelligent career insights and personalized preparation.

          </p>

          <Link
            to="/register"
            className="mt-8 inline-flex rounded-xl bg-white px-8 py-4 font-bold text-violet-700 shadow-lg transition hover:bg-violet-50"
          >

            Get Started →

          </Link>

        </div>

      </section>

      {/* Footer */}

      <footer className="bg-slate-950 text-slate-300">

        <div className="mx-auto max-w-7xl px-6 py-14">

          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">

            <div>

              <h2 className="text-2xl font-bold text-white">

                CareerLens AI

              </h2>

              <p className="mt-4 text-sm leading-relaxed text-slate-400">

                AI-powered career intelligence and personalized career
                development platform.

              </p>

            </div>

            <div>

              <h3 className="mb-5 font-bold text-white">
                Platform
              </h3>

              <div className="space-y-3 text-sm">

                <Link to="/resume-analyzer" className="block hover:text-white">
                  Resume Analyzer
                </Link>

                <Link to="/job-matching" className="block hover:text-white">
                  Job Matching
                </Link>

                <Link to="/skill-gap" className="block hover:text-white">
                  Skill Gap Analysis
                </Link>

                <Link to="/learning-roadmap" className="block hover:text-white">
                  Learning Roadmap
                </Link>

              </div>

            </div>

            <div>

              <h3 className="mb-5 font-bold text-white">
                Career Tools
              </h3>

              <div className="space-y-3 text-sm">

                <Link to="/application-tracker" className="block hover:text-white">
                  Application Tracker
                </Link>

                <Link to="/interview-preparation" className="block hover:text-white">
                  Interview Preparation
                </Link>

                <a href="#career-features" className="block hover:text-white">
                  Explore Features
                </a>

              </div>

            </div>

            <div>

              <h3 className="mb-5 font-bold text-white">
                Quick Links
              </h3>

              <div className="space-y-3 text-sm">

                <Link to="/" className="block hover:text-white">
                  Home
                </Link>

                <Link to="/login" className="block hover:text-white">
                  Login
                </Link>

                <Link to="/register" className="block hover:text-white">
                  Create Account
                </Link>

                <Link to="/dashboard" className="block hover:text-white">
                  Dashboard
                </Link>

              </div>

            </div>

          </div>

          <div className="mt-12 flex flex-wrap justify-between gap-4 border-t border-slate-800 pt-6 text-sm text-slate-400">

            <p>
              © {new Date().getFullYear()} CareerLens AI. All rights reserved.
            </p>

            <p>
              Built for the next generation of professionals.
            </p>

          </div>

        </div>

      </footer>

    </main>
  );
}

export default Home;
