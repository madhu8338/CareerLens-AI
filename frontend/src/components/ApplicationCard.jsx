
import {
  Building2,
  BriefcaseBusiness,
  MapPin,
  CalendarDays,
  ExternalLink,
  Pencil,
  Trash2,
  FileText,
  LoaderCircle
} from "lucide-react";


const statuses = [
  "APPLIED",
  "SHORTLISTED",
  "INTERVIEW",
  "OFFERED",
  "REJECTED",
  "WITHDRAWN"
];


const statusColors = {

  APPLIED: "bg-blue-100 text-blue-700",

  SHORTLISTED: "bg-violet-100 text-violet-700",

  INTERVIEW: "bg-orange-100 text-orange-700",

  OFFERED: "bg-emerald-100 text-emerald-700",

  REJECTED: "bg-red-100 text-red-700",

  WITHDRAWN: "bg-slate-100 text-slate-600"

};


// Format application date

function formatDate(value) {

  if (!value) return "Not specified";

  const date = new Date(`${value}T00:00:00`);

  if (Number.isNaN(date.getTime())) {
    return value;
  }

  return date.toLocaleDateString("en-IN", {

    day: "numeric",
    month: "short",
    year: "numeric"

  });

}


// Format status label

function formatStatus(status) {

  if (!status) return "Unknown";

  return status.charAt(0) +
    status.slice(1).toLowerCase();

}


// Validate external job link

function getSafeLink(value) {

  if (!value) return null;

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


export default function ApplicationCard({

  application,
  onEdit,
  onDelete,
  onStatusChange,
  busy = false

}) {

  const safeLink = getSafeLink(
    application.jobLink
  );


  return (

    <article className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow flex flex-col">


      {/* Company and application status */}

      <div className="flex items-start justify-between gap-3 mb-5">

        <div className="flex items-center gap-3 min-w-0">

          <div className="bg-violet-100 text-violet-600 w-14 h-14 rounded-xl flex items-center justify-center shrink-0">

            <Building2 size={28} />

          </div>

          <div className="min-w-0">

            <h2 className="text-xl font-bold text-slate-900 break-words">

              {application.companyName}

            </h2>

            <p className="text-sm text-slate-500 mt-1">

              Job Application

            </p>

          </div>

        </div>


        <span className={`px-3 py-1 rounded-full text-xs font-semibold shrink-0 ${

          statusColors[application.status] ||
          "bg-slate-100 text-slate-600"

        }`}>

          {formatStatus(application.status)}

        </span>

      </div>


      {/* Application information */}

      <div className="space-y-4 mb-5">


        <div className="flex items-start gap-3">

          <BriefcaseBusiness
            size={19}
            className="text-violet-600 shrink-0"
          />

          <div>

            <p className="text-xs text-slate-500">

              Job Role

            </p>

            <p className="font-semibold text-slate-800 break-words">

              {application.jobRole}

            </p>

          </div>

        </div>


        <div className="flex items-start gap-3">

          <MapPin
            size={19}
            className="text-violet-600 shrink-0"
          />

          <div>

            <p className="text-xs text-slate-500">

              Location

            </p>

            <p className="text-sm font-medium text-slate-800">

              {application.location ||
                "Not specified"}

            </p>

          </div>

        </div>


        <div className="flex items-start gap-3">

          <CalendarDays
            size={19}
            className="text-violet-600 shrink-0"
          />

          <div>

            <p className="text-xs text-slate-500">

              Application Date

            </p>

            <p className="text-sm font-medium text-slate-800">

              {formatDate(
                application.applicationDate
              )}

            </p>

          </div>

        </div>

      </div>


      {/* Application notes */}

      {application.notes && (

        <div className="bg-slate-50 border border-slate-100 rounded-xl p-4 mb-5">

          <div className="flex items-center gap-2 mb-2">

            <FileText
              size={17}
              className="text-slate-500"
            />

            <h3 className="text-sm font-semibold text-slate-700">

              Application Notes

            </h3>

          </div>

          <p className="text-sm text-slate-600 whitespace-pre-wrap break-words">

            {application.notes}

          </p>

        </div>

      )}


      {/* External job posting link */}

      {safeLink && (

        <a

          href={safeLink}

          target="_blank"

          rel="noopener noreferrer"

          className="inline-flex items-center gap-2 text-sm font-semibold text-violet-600 hover:text-violet-800 mb-5"

        >

          <ExternalLink size={17} />

          View Job Posting

        </a>

      )}


      {/* Update application status */}

      <div className="mt-auto border-t border-slate-200 pt-5">

        <label

          htmlFor={`status-${application.id}`}

          className="block text-sm font-semibold text-slate-700 mb-2"

        >

          Update Application Status

        </label>


        <select

          id={`status-${application.id}`}

          value={application.status}

          disabled={busy}

          onChange={(event) =>

            onStatusChange(
              application.id,
              event.target.value
            )

          }

          className="w-full border border-slate-200 rounded-xl px-4 py-3 bg-white outline-none focus:border-violet-500 disabled:opacity-50"

        >

          {statuses.map((status) => (

            <option

              key={status}

              value={status}

            >

              {formatStatus(status)}

            </option>

          ))}

        </select>


        {busy && (

          <div className="flex items-center gap-2 text-sm text-violet-600 mt-3">

            <LoaderCircle
              size={17}
              className="animate-spin"
            />

            Processing application...

          </div>

        )}

      </div>


      {/* Edit and delete buttons */}

      <div className="grid grid-cols-2 gap-3 mt-5">


        <button

          type="button"

          disabled={busy}

          onClick={() => onEdit(application)}

          className="inline-flex items-center justify-center gap-2 border border-violet-200 bg-violet-50 text-violet-700 hover:bg-violet-100 font-semibold rounded-xl px-4 py-3 disabled:opacity-50 cursor-pointer"

        >

          <Pencil size={17} />

          Edit

        </button>


        <button

          type="button"

          disabled={busy}

          onClick={() =>

            onDelete(application.id)

          }

          className="inline-flex items-center justify-center gap-2 border border-red-200 bg-red-50 text-red-600 hover:bg-red-100 font-semibold rounded-xl px-4 py-3 disabled:opacity-50 cursor-pointer"

        >

          <Trash2 size={17} />

          Delete

        </button>

      </div>

    </article>

  );

}
