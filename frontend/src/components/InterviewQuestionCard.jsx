
import { useState } from "react";

import {
  Eye,
  EyeOff,
  CheckCircle2,
  Circle,
  BookOpen,
  Lightbulb,
  Sparkles,
  Code2,
  MessageSquare,
  RotateCcw
} from "lucide-react";


const difficultyStyles = {

  Easy: "bg-emerald-100 text-emerald-700",

  Medium: "bg-orange-100 text-orange-700",

  Hard: "bg-red-100 text-red-700"

};


export default function InterviewQuestionCard({

  question,
  index,
  practiced = false,
  onTogglePractice,
  personalAnswer = "",
  onAnswerChange

}) {

  const [showAnswer, setShowAnswer] =
    useState(false);

  const [showPractice, setShowPractice] =
    useState(false);


  const isHR =
    question.category?.toLowerCase() === "hr";


  return (

    <article

      className={`bg-white rounded-2xl border p-6 shadow-sm transition-all ${

        practiced

          ? "border-emerald-300"

          : "border-slate-200"

      }`}

    >

      {/* Question metadata */}

      <div className="flex flex-wrap items-center justify-between gap-3 mb-5">

        <div className="flex items-center gap-3">

          <div className="bg-violet-100 text-violet-600 w-12 h-12 rounded-xl flex items-center justify-center shrink-0">

            {isHR

              ? <MessageSquare size={24} />

              : <Code2 size={24} />

            }

          </div>


          <div>

            <p className="text-xs font-semibold text-slate-400">

              QUESTION {String(index + 1).padStart(2, "0")}

            </p>

            <p className="font-bold text-slate-800">

              {question.topic}

            </p>

          </div>

        </div>


        <div className="flex flex-wrap items-center gap-2">

          <span className="bg-slate-100 text-slate-600 rounded-full px-3 py-1 text-xs font-medium">

            {isHR ? "HR" : "Technical"}

          </span>


          <span className={`rounded-full px-3 py-1 text-xs font-semibold ${

            difficultyStyles[question.difficulty] ||

            "bg-slate-100 text-slate-600"

          }`}>

            {question.difficulty}

          </span>


          {practiced && (

            <span className="inline-flex items-center gap-1 bg-emerald-100 text-emerald-700 rounded-full px-3 py-1 text-xs font-semibold">

              <CheckCircle2 size={14} />

              Practiced

            </span>

          )}

        </div>

      </div>


      {/* Interview question */}

      <h2 className="text-xl font-bold text-slate-900 leading-relaxed mb-4">

        {question.question}

      </h2>


      <p className="text-sm text-slate-500 mb-4">

        Category: {question.category}

      </p>


      {/* Recommendation reason */}

      {question.recommendation_reason && (

        <div className="flex items-start gap-3 bg-violet-50 border border-violet-100 rounded-xl p-4 mb-5">

          <Sparkles

            size={19}

            className="text-violet-600 shrink-0"

          />

          <div>

            <p className="text-xs font-bold text-violet-700 mb-1">

              WHY THIS QUESTION?

            </p>

            <p className="text-sm text-violet-700">

              {question.recommendation_reason}

            </p>

          </div>

        </div>

      )}


      {/* Personal practice area */}

      <button

        type="button"

        onClick={() =>
          setShowPractice(!showPractice)
        }

        aria-expanded={showPractice}

        className="inline-flex items-center gap-2 text-sm font-semibold text-slate-700 hover:text-violet-600 mb-4 cursor-pointer"

      >

        <BookOpen size={18} />

        {showPractice

          ? "Hide Practice Area"

          : "Practice Your Own Answer"}

      </button>


      {showPractice && (

        <div className="mb-5">

          <label

            htmlFor={`answer-${question.id}`}

            className="block text-sm font-semibold text-slate-700 mb-2"

          >

            Write your answer before checking
            the sample answer.

          </label>


          <textarea

            id={`answer-${question.id}`}

            value={personalAnswer}

            onChange={(event) =>

              onAnswerChange(
                question.id,
                event.target.value
              )

            }

            rows={5}

            maxLength={5000}

            placeholder="Type your interview answer here..."

            className="w-full border border-slate-200 rounded-xl p-4 outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-100 resize-y"

          />


          <div className="flex items-center justify-between mt-2">

            <p className="text-xs text-slate-400">

              {personalAnswer.length}/5000 characters

            </p>


            <button

              type="button"

              onClick={() =>
                onAnswerChange(question.id, "")
              }

              className="inline-flex items-center gap-1 text-xs text-slate-500 hover:text-red-600 cursor-pointer"

            >

              <RotateCcw size={14} />

              Clear Answer

            </button>

          </div>

        </div>

      )}


      {/* Show or hide sample answer */}

      <button

        type="button"

        onClick={() =>
          setShowAnswer(!showAnswer)
        }

        aria-expanded={showAnswer}

        className="w-full inline-flex items-center justify-center gap-2 border border-violet-200 bg-violet-50 text-violet-700 hover:bg-violet-100 font-semibold rounded-xl px-5 py-3 cursor-pointer"

      >

        {showAnswer

          ? <EyeOff size={20} />

          : <Eye size={20} />

        }

        {showAnswer

          ? "Hide Sample Answer"

          : "Show Sample Answer"}

      </button>


      {showAnswer && (

        <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 mt-4">

          <div className="flex items-center gap-2 mb-3">

            <Lightbulb

              size={21}

              className="text-orange-500"

            />

            <h3 className="font-bold text-slate-800">

              Sample Answer

            </h3>

          </div>


          <p className="text-slate-700 leading-relaxed whitespace-pre-wrap">

            {question.answer}

          </p>


          <div className="border-t border-slate-200 mt-4 pt-3">

            <p className="text-xs text-slate-500">

              Understand the concept and explain it
              using your own words during interviews.

            </p>

          </div>

        </div>

      )}


      {/* Practice completion */}

      <div className="border-t border-slate-200 mt-5 pt-5">

        <button

          type="button"

          aria-pressed={practiced}

          onClick={() =>
            onTogglePractice(question.id)
          }

          className={`w-full inline-flex items-center justify-center gap-2 font-semibold rounded-xl px-5 py-3 cursor-pointer ${

            practiced

              ? "bg-emerald-50 border border-emerald-200 text-emerald-700 hover:bg-emerald-100"

              : "bg-violet-600 text-white hover:bg-violet-700"

          }`}

        >

          {practiced

            ? <CheckCircle2 size={21} />

            : <Circle size={21} />

          }

          {practiced

            ? "Practiced — Mark as Incomplete"

            : "Mark as Practiced"}

        </button>

      </div>

    </article>

  );

}
