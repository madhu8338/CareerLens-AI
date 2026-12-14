
import { useState } from "react";

import {
  X,
  Building2,
  BriefcaseBusiness,
  MapPin,
  CalendarDays,
  Link2,
  FileText,
  Save,
  LoaderCircle,
  AlertCircle
} from "lucide-react";


const statuses = [
  "APPLIED",
  "SHORTLISTED",
  "INTERVIEW",
  "OFFERED",
  "REJECTED",
  "WITHDRAWN"
];


function getToday() {

  const date = new Date();

  const year = date.getFullYear();

  const month = String(
    date.getMonth() + 1
  ).padStart(2, "0");

  const day = String(
    date.getDate()
  ).padStart(2, "0");

  return `${year}-${month}-${day}`;

}


export default function ApplicationForm({

  application = null,
  onSubmit,
  onClose,
  saving = false

}) {

  const [form, setForm] = useState({

    companyName: application?.companyName ?? "",
    jobRole: application?.jobRole ?? "",
    location: application?.location ?? "",
    applicationDate:
      application?.applicationDate ?? getToday(),
    status: application?.status ?? "APPLIED",
    jobLink: application?.jobLink ?? "",
    notes: application?.notes ?? ""

  });


  const [error, setError] = useState("");


  const isEditing = Boolean(application);


  const inputClass =
    "w-full border border-slate-200 rounded-xl px-4 py-3 outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-100 disabled:bg-slate-100";


  // Handle input changes

  function handleChange(event) {

    const { name, value } = event.target;

    setForm((previous) => ({

      ...previous,

      [name]: value

    }));

    setError("");

  }


  // Validate and submit application

  async function handleSubmit(event) {

    event.preventDefault();

    if (saving) return;

    setError("");


    if (!form.companyName.trim()) {

      setError("Please enter the company name.");

      return;

    }


    if (!form.jobRole.trim()) {

      setError("Please enter the job role.");

      return;

    }


    if (!form.applicationDate) {

      setError("Please select the application date.");

      return;

    }


    if (form.applicationDate > getToday()) {

      setError(
        "Application date cannot be in the future."
      );

      return;

    }


    if (form.jobLink.trim()) {

      try {

        const url = new URL(form.jobLink.trim());

        if (
          !["http:", "https:"].includes(url.protocol) ||
          url.username ||
          url.password
        ) {

          throw new Error("Invalid URL");

        }

      } catch {

        setError(
          "Please enter a valid HTTP or HTTPS job link."
        );

        return;

      }

    }


    const payload = {

      companyName: form.companyName.trim(),

      jobRole: form.jobRole.trim(),

      location: form.location.trim(),

      applicationDate: form.applicationDate,

      status: form.status,

      jobLink: form.jobLink.trim(),

      notes: form.notes.trim()

    };


    try {

      await onSubmit(payload);

    } catch (err) {

      if (err.response?.status === 401) {

        setError(
          "Your session has expired. Please log in again."
        );

      } else if (err.response?.status === 400) {

        setError(
          "Please check the application details and try again."
        );

      } else {

        setError(
          "Unable to save the application. Please try again."
        );

      }

    }

  }


  return (

    <section className="bg-white border border-violet-200 rounded-2xl shadow-sm mb-8">


      {/* Form header */}

      <div className="flex items-center justify-between gap-4 border-b border-slate-200 p-6">

        <div className="flex items-center gap-3">

          <div className="bg-violet-100 text-violet-600 rounded-xl p-3">

            <BriefcaseBusiness size={25} />

          </div>

          <div>

            <h2 className="text-xl font-bold text-slate-900">

              {isEditing
                ? "Edit Job Application"
                : "Add New Application"}

            </h2>

            <p className="text-sm text-slate-500 mt-1">

              {isEditing
                ? "Update your application details."
                : "Keep track of your next career opportunity."}

            </p>

          </div>

        </div>


        <button

          type="button"

          onClick={onClose}

          disabled={saving}

          aria-label="Close application form"

          className="text-slate-500 hover:text-red-600 disabled:opacity-50 cursor-pointer"

        >

          <X size={24} />

        </button>

      </div>


      {/* Application form */}

      <form

        onSubmit={handleSubmit}

        className="p-6"

      >

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">


          {/* Company name */}

          <div>

            <label

              htmlFor="companyName"

              className="flex items-center gap-2 font-semibold text-slate-700 mb-2"

            >

              <Building2 size={18} />

              Company Name *

            </label>


            <input

              id="companyName"

              type="text"

              name="companyName"

              value={form.companyName}

              onChange={handleChange}

              placeholder="e.g. Infosys"

              maxLength={150}

              disabled={saving}

              required

              className={inputClass}

            />

          </div>


          {/* Job role */}

          <div>

            <label

              htmlFor="jobRole"

              className="flex items-center gap-2 font-semibold text-slate-700 mb-2"

            >

              <BriefcaseBusiness size={18} />

              Job Role *

            </label>


            <input

              id="jobRole"

              type="text"

              name="jobRole"

              value={form.jobRole}

              onChange={handleChange}

              placeholder="e.g. Software Engineer"

              maxLength={150}

              disabled={saving}

              required

              className={inputClass}

            />

          </div>


          {/* Location */}

          <div>

            <label

              htmlFor="location"

              className="flex items-center gap-2 font-semibold text-slate-700 mb-2"

            >

              <MapPin size={18} />

              Location

            </label>


            <input

              id="location"

              type="text"

              name="location"

              value={form.location}

              onChange={handleChange}

              placeholder="e.g. Hyderabad or Remote"

              maxLength={150}

              disabled={saving}

              className={inputClass}

            />

          </div>


          {/* Application date */}

          <div>

            <label

              htmlFor="applicationDate"

              className="flex items-center gap-2 font-semibold text-slate-700 mb-2"

            >

              <CalendarDays size={18} />

              Application Date *

            </label>


            <input

              id="applicationDate"

              type="date"

              name="applicationDate"

              value={form.applicationDate}

              onChange={handleChange}

              max={getToday()}

              disabled={saving}

              required

              className={inputClass}

            />

          </div>


          {/* Application status */}

          <div>

            <label

              htmlFor="status"

              className="block font-semibold text-slate-700 mb-2"

            >

              Application Status *

            </label>


            <select

              id="status"

              name="status"

              value={form.status}

              onChange={handleChange}

              disabled={saving}

              required

              className={`${inputClass} bg-white`}

            >

              {statuses.map((status) => (

                <option

                  key={status}

                  value={status}

                >

                  {status.charAt(0) +
                    status.slice(1).toLowerCase()}

                </option>

              ))}

            </select>

          </div>


          {/* Job link */}

          <div>

            <label

              htmlFor="jobLink"

              className="flex items-center gap-2 font-semibold text-slate-700 mb-2"

            >

              <Link2 size={18} />

              Job Posting Link

            </label>


            <input

              id="jobLink"

              type="url"

              name="jobLink"

              value={form.jobLink}

              onChange={handleChange}

              placeholder="https://company.com/careers"

              maxLength={1000}

              disabled={saving}

              className={inputClass}

            />

          </div>


          {/* Additional notes */}

          <div className="md:col-span-2">

            <label

              htmlFor="notes"

              className="flex items-center gap-2 font-semibold text-slate-700 mb-2"

            >

              <FileText size={18} />

              Additional Notes

            </label>


            <textarea

              id="notes"

              name="notes"

              value={form.notes}

              onChange={handleChange}

              rows={4}

              maxLength={2000}

              disabled={saving}

              placeholder="Recruiter details, interview preparation, follow-up reminders..."

              className={`${inputClass} resize-y`}

            />


            <p className="text-xs text-slate-400 text-right mt-1">

              {form.notes.length}/2000 characters

            </p>

          </div>

        </div>


        {/* Validation error */}

        {error && (

          <div

            role="alert"

            className="mt-5 bg-red-50 border border-red-200 text-red-700 rounded-xl p-4 flex items-start gap-3"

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


        {/* Form actions */}

        <div className="flex flex-wrap justify-end gap-3 mt-6 pt-5 border-t border-slate-200">


          <button

            type="button"

            onClick={onClose}

            disabled={saving}

            className="border border-slate-300 text-slate-600 hover:bg-slate-50 font-semibold rounded-xl px-6 py-3 disabled:opacity-50 cursor-pointer"

          >

            Cancel

          </button>


          <button

            type="submit"

            disabled={saving}

            className="inline-flex items-center justify-center gap-2 bg-violet-600 hover:bg-violet-700 text-white font-semibold rounded-xl px-6 py-3 disabled:opacity-50 cursor-pointer"

          >

            {saving ? (

              <>

                <LoaderCircle

                  size={20}

                  className="animate-spin"

                />

                Saving Application...

              </>

            ) : (

              <>

                <Save size={20} />

                {isEditing
                  ? "Update Application"
                  : "Save Application"}

              </>

            )}

          </button>

        </div>

      </form>

    </section>

  );

}
