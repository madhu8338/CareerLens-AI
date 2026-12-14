
import {
  useState,
  useEffect,
  useCallback,
  useRef
} from "react";

import { Link } from "react-router-dom";

import {
  ClipboardList,
  ArrowLeft,
  Plus,
  Search,
  BriefcaseBusiness,
  Send,
  CalendarDays,
  Award,
  CheckCircle2,
  AlertCircle,
  LoaderCircle,
  RefreshCw,
  ListChecks,
  XCircle,
  Undo2
} from "lucide-react";

import { useAuth } from "../context/AuthContext";

import ApplicationForm from "../components/ApplicationForm";

import ApplicationCard from "../components/ApplicationCard";

import ConfirmDialog from "../components/ConfirmDialog";

import {
  getApplications,
  createApplication,
  updateApplication,
  updateApplicationStatus,
  deleteApplication,
  getApplicationStatistics
} from "../services/api";


// Application statuses

const statuses = [

  "ALL",

  "APPLIED",

  "SHORTLISTED",

  "INTERVIEW",

  "OFFERED",

  "REJECTED",

  "WITHDRAWN"

];


// Error message handler

function getErrorMessage(error) {

  const status = error.response?.status;

  if (status === 401) {

    return "Your session has expired. Please log in again.";

  }

  if (status === 404) {

    return "The requested application was not found.";

  }

  if (status === 400) {

    return "Please check your application details.";

  }

  return "Something went wrong. Please try again.";

}


export default function ApplicationTracker() {

  const { user } = useAuth();

  const token = user?.token;


  // Application data

  const [applications, setApplications] =
    useState([]);

  const [statistics, setStatistics] =
    useState(null);


  // Loading states

  const [loading, setLoading] =
    useState(true);

  const [saving, setSaving] =
    useState(false);

  const [busyId, setBusyId] =
    useState(null);


  // Custom delete confirmation

  const [deleteTarget, setDeleteTarget] =
    useState(null);


  // Application form

  const [showForm, setShowForm] =
    useState(false);

  const [editingApplication, setEditingApplication] =
    useState(null);


  // Search and filters

  const [search, setSearch] =
    useState("");

  const [statusFilter, setStatusFilter] =
    useState("ALL");

  const [sortOrder, setSortOrder] =
    useState("newest");


  // Notifications

  const [error, setError] =
    useState("");

  const [success, setSuccess] =
    useState("");


  const formRef = useRef(null);

  const requestId = useRef(0);


  // =====================================
  // LOAD APPLICATIONS AND STATISTICS
  // =====================================

  const loadApplications = useCallback(async () => {

    if (!token) {

      setError("Please log in again.");

      setLoading(false);

      return;

    }


    const currentRequest = ++requestId.current;


    setLoading(true);

    setError("");


    try {

      const [
        applicationsResponse,
        statisticsResponse
      ] = await Promise.all([

        getApplications(token),

        getApplicationStatistics(token)

      ]);


      if (currentRequest !== requestId.current) {

        return;

      }


      setApplications(
        applicationsResponse.data || []
      );


      setStatistics(
        statisticsResponse.data
      );


    } catch (err) {

      if (currentRequest === requestId.current) {

        setError(
          getErrorMessage(err)
        );

      }

    } finally {

      if (currentRequest === requestId.current) {

        setLoading(false);

      }

    }

  }, [token]);


  useEffect(() => {

    loadApplications();

    return () => {

      requestId.current += 1;

    };

  }, [loadApplications]);


  // Scroll to form when opened

  useEffect(() => {

    if (showForm) {

      formRef.current?.scrollIntoView({

        behavior: "smooth",

        block: "start"

      });

    }

  }, [showForm, editingApplication]);


  // =====================================
  // ADD APPLICATION
  // =====================================

  function handleAdd() {

    if (saving || busyId !== null) return;

    setEditingApplication(null);

    setShowForm(true);

    setError("");

    setSuccess("");

  }


  // =====================================
  // EDIT APPLICATION
  // =====================================

  function handleEdit(application) {

    if (saving || busyId !== null) return;

    setEditingApplication(application);

    setShowForm(true);

    setError("");

    setSuccess("");

  }


  // Close application form

  function handleCloseForm() {

    if (saving) return;

    setShowForm(false);

    setEditingApplication(null);

  }


  // =====================================
  // SAVE APPLICATION
  // =====================================

  async function handleSave(payload) {

    if (saving || busyId !== null) return;

    setSaving(true);

    setError("");

    setSuccess("");


    try {

      if (editingApplication) {

        await updateApplication(

          editingApplication.id,

          payload,

          token

        );


        setSuccess(
          "Application updated successfully."
        );

      } else {

        await createApplication(

          payload,

          token

        );


        setSuccess(
          "Application added successfully."
        );

      }


      setShowForm(false);

      setEditingApplication(null);


      await loadApplications();


    } catch (err) {

      setError(
        getErrorMessage(err)
      );

      throw err;

    } finally {

      setSaving(false);

    }

  }


  // =====================================
  // UPDATE APPLICATION STATUS
  // =====================================

  async function handleStatusChange(id, status) {

    if (busyId !== null || saving) return;


    setBusyId(id);

    setError("");

    setSuccess("");


    try {

      await updateApplicationStatus(

        id,

        status,

        token

      );


      // Keep the edit form consistent with
      // the latest application status

      if (editingApplication?.id === id) {

        setShowForm(false);

        setEditingApplication(null);

      }


      setSuccess(
        "Application status updated successfully."
      );


      await loadApplications();


    } catch (err) {

      setError(
        getErrorMessage(err)
      );

    } finally {

      setBusyId(null);

    }

  }


  // =====================================
  // OPEN CUSTOM DELETE DIALOG
  // =====================================

  function handleDelete(id) {

    if (busyId !== null || saving) return;


    const application = applications.find(

      (item) => item.id === id

    );


    if (!application) return;


    setDeleteTarget(application);

  }


  // =====================================
  // CONFIRM APPLICATION DELETION
  // =====================================

  async function confirmDeleteApplication() {

    if (

      !deleteTarget ||

      busyId !== null ||

      saving

    ) return;


    const id = deleteTarget.id;


    setDeleteTarget(null);

    setBusyId(id);

    setError("");

    setSuccess("");


    try {

      await deleteApplication(

        id,

        token

      );


      if (editingApplication?.id === id) {

        setShowForm(false);

        setEditingApplication(null);

      }


      setSuccess(
        "Application deleted successfully."
      );


      await loadApplications();


    } catch (err) {

      setError(
        getErrorMessage(err)
      );

    } finally {

      setBusyId(null);

    }

  }


  // =====================================
  // SEARCH, FILTER AND SORT
  // =====================================

  const filteredApplications = applications

    .filter((application) => {

      const query = search.trim().toLowerCase();


      const matchesSearch = [

        application.companyName,

        application.jobRole,

        application.location,

        application.notes

      ].some((value) =>

        (value || "")
          .toLowerCase()
          .includes(query)

      );


      const matchesStatus =

        statusFilter === "ALL" ||

        application.status === statusFilter;


      return matchesSearch && matchesStatus;

    })


    .sort((a, b) => {

      if (sortOrder === "company") {

        return a.companyName.localeCompare(

          b.companyName

        );

      }


      if (sortOrder === "oldest") {

        return String(a.applicationDate)
          .localeCompare(

            String(b.applicationDate)

          ) || a.id - b.id;

      }


      return String(b.applicationDate)
        .localeCompare(

          String(a.applicationDate)

        ) || b.id - a.id;

    });


  // =====================================
  // STATISTICS CARDS
  // =====================================

  const statisticCards = [

    {
      title: "Total Applications",
      value: statistics?.totalApplications,
      icon: BriefcaseBusiness,
      color: "text-violet-600",
      background: "bg-violet-100"
    },

    {
      title: "Applied",
      value: statistics?.applied,
      icon: Send,
      color: "text-blue-600",
      background: "bg-blue-100"
    },

    {
      title: "Shortlisted",
      value: statistics?.shortlisted,
      icon: ListChecks,
      color: "text-indigo-600",
      background: "bg-indigo-100"
    },

    {
      title: "Interviews",
      value: statistics?.interviews,
      icon: CalendarDays,
      color: "text-orange-600",
      background: "bg-orange-100"
    },

    {
      title: "Offers Received",
      value: statistics?.offered,
      icon: Award,
      color: "text-emerald-600",
      background: "bg-emerald-100"
    },

    {
      title: "Rejected",
      value: statistics?.rejected,
      icon: XCircle,
      color: "text-red-600",
      background: "bg-red-100"
    },

    {
      title: "Withdrawn",
      value: statistics?.withdrawn,
      icon: Undo2,
      color: "text-slate-600",
      background: "bg-slate-100"
    }

  ];


  const actionBusy =
    saving || busyId !== null;


  return (

    <main className="min-h-screen bg-slate-50">


      {/* Custom Delete Confirmation Dialog */}

      <ConfirmDialog

        open={deleteTarget !== null}

        title="Delete job application?"

        message={`Are you sure you want to delete your ${
          deleteTarget?.jobRole || "job"
        } application at ${
          deleteTarget?.companyName || "this company"
        }?`}

        warning="This application and its associated notes will be permanently deleted. This action cannot be undone."

        confirmText="Delete Application"

        cancelText="Keep Application"

        variant="danger"

        onConfirm={confirmDeleteApplication}

        onCancel={() => setDeleteTarget(null)}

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

        <div className="flex flex-wrap items-center justify-between gap-5 mb-8">

          <div className="flex items-center gap-4">

            <div className="bg-violet-600 text-white rounded-2xl p-4">

              <ClipboardList size={32} />

            </div>


            <div>

              <h1 className="text-3xl font-bold text-slate-900">

                Job Application Tracker

              </h1>


              <p className="text-slate-500 mt-1">

                Manage and monitor your career opportunities.

              </p>

            </div>

          </div>


          <button

            type="button"

            onClick={handleAdd}

            disabled={actionBusy || loading}

            className="inline-flex items-center gap-2 bg-violet-600 hover:bg-violet-700 text-white font-semibold px-5 py-3 rounded-xl cursor-pointer disabled:opacity-50"

          >

            <Plus size={21} />

            Add Application

          </button>

        </div>


        {/* Application statistics */}

        <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4 mb-8">

          {statisticCards.map((item) => {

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


        {/* Success notification */}

        {success && (

          <div

            role="status"

            className="flex items-center gap-3 bg-emerald-50 border border-emerald-200 text-emerald-700 rounded-xl p-4 mb-6"

          >

            <CheckCircle2

              size={22}

              className="shrink-0"

            />


            <p className="text-sm font-medium">

              {success}

            </p>

          </div>

        )}


        {/* Error notification */}

        {error && (

          <div

            role="alert"

            className="flex items-center gap-3 bg-red-50 border border-red-200 text-red-700 rounded-xl p-4 mb-6"

          >

            <AlertCircle

              size={22}

              className="shrink-0"

            />


            <p className="text-sm">

              {error}

            </p>

          </div>

        )}


        {/* Add or edit application form */}

        {showForm && (

          <div

            ref={formRef}

            className="scroll-mt-24"

          >

            <ApplicationForm

              key={editingApplication?.id ?? "new"}

              application={editingApplication}

              onSubmit={handleSave}

              onClose={handleCloseForm}

              saving={actionBusy}

            />

          </div>

        )}


        {/* Search and filters */}

        <section className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm mb-8">

          <h2 className="text-lg font-bold text-slate-900 mb-4">

            Search and Filter Applications

          </h2>


          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">


            {/* Search input */}

            <div className="relative">

              <Search

                size={19}

                className="absolute left-3 top-3.5 text-slate-400"

              />


              <input

                type="text"

                aria-label="Search applications"

                value={search}

                onChange={(event) =>

                  setSearch(event.target.value)

                }

                placeholder="Search company, role or location..."

                className="w-full border border-slate-200 rounded-xl pl-10 pr-4 py-3 outline-none focus:border-violet-500"

              />

            </div>


            {/* Status filter */}

            <select

              aria-label="Filter by application status"

              value={statusFilter}

              onChange={(event) =>

                setStatusFilter(event.target.value)

              }

              className="w-full border border-slate-200 rounded-xl px-4 py-3 bg-white outline-none focus:border-violet-500"

            >

              {statuses.map((status) => (

                <option

                  key={status}

                  value={status}

                >

                  {status === "ALL"

                    ? "All Statuses"

                    : status.charAt(0) +

                      status.slice(1).toLowerCase()}

                </option>

              ))}

            </select>


            {/* Sorting */}

            <select

              aria-label="Sort applications"

              value={sortOrder}

              onChange={(event) =>

                setSortOrder(event.target.value)

              }

              className="w-full border border-slate-200 rounded-xl px-4 py-3 bg-white outline-none focus:border-violet-500"

            >

              <option value="newest">

                Newest First

              </option>


              <option value="oldest">

                Oldest First

              </option>


              <option value="company">

                Company Name (A-Z)

              </option>

            </select>

          </div>

        </section>


        {/* Application list heading */}

        <div className="flex flex-wrap items-center justify-between gap-3 mb-5">

          <div>

            <h2 className="text-2xl font-bold text-slate-900">

              My Applications

            </h2>


            <p className="text-sm text-slate-500 mt-1">

              Showing {filteredApplications.length} of{" "}

              {applications.length} applications

            </p>

          </div>


          <button

            type="button"

            onClick={loadApplications}

            disabled={loading || actionBusy}

            className="inline-flex items-center gap-2 border border-slate-200 bg-white text-slate-600 hover:text-violet-600 rounded-xl px-4 py-3 disabled:opacity-50 cursor-pointer"

          >

            <RefreshCw

              size={18}

              className={loading ? "animate-spin" : ""}

            />

            Refresh

          </button>

        </div>


        {/* Loading state */}

        {loading ? (

          <div

            role="status"

            className="bg-white border border-slate-200 rounded-2xl p-12 text-center"

          >

            <LoaderCircle

              size={45}

              className="mx-auto animate-spin text-violet-600 mb-4"

            />


            <h3 className="font-semibold text-slate-800">

              Loading Your Applications...

            </h3>

          </div>

        ) : filteredApplications.length > 0 ? (


          /* Application cards */

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

            {filteredApplications.map((application) => (

              <ApplicationCard

                key={application.id}

                application={application}

                onEdit={handleEdit}

                onDelete={handleDelete}

                onStatusChange={handleStatusChange}

                busy={actionBusy}

              />

            ))}

          </div>

        ) : (


          /* Empty state */

          <div className="bg-white border border-slate-200 rounded-2xl p-12 text-center shadow-sm">

            <ClipboardList

              size={55}

              className="mx-auto text-violet-400 mb-5"

            />


            <h2 className="text-xl font-bold text-slate-900">

              {error

                ? "Unable to Load Applications"

                : applications.length === 0

                ? "No Applications Yet"

                : "No Matching Applications"}

            </h2>


            <p className="text-slate-500 mt-3 mb-6">

              {error

                ? "Refresh the page data to try again."

                : applications.length === 0

                ? "Start tracking your career journey by adding your first job application."

                : "Try changing your search term or status filter."}

            </p>


            {error ? (

              <button

                type="button"

                onClick={loadApplications}

                disabled={actionBusy}

                className="bg-violet-600 hover:bg-violet-700 text-white font-semibold px-6 py-3 rounded-xl disabled:opacity-50 cursor-pointer"

              >

                Try Again

              </button>

            ) : applications.length === 0 ? (

              <button

                type="button"

                onClick={handleAdd}

                disabled={actionBusy}

                className="inline-flex items-center gap-2 bg-violet-600 hover:bg-violet-700 text-white font-semibold px-6 py-3 rounded-xl disabled:opacity-50 cursor-pointer"

              >

                <Plus size={20} />

                Add First Application

              </button>

            ) : (

              <button

                type="button"

                onClick={() => {

                  setSearch("");

                  setStatusFilter("ALL");

                  setSortOrder("newest");

                }}

                className="bg-violet-600 hover:bg-violet-700 text-white font-semibold px-6 py-3 rounded-xl cursor-pointer"

              >

                Reset Filters

              </button>

            )}

          </div>

        )}


        {/* Information notice */}

        <p className="text-xs text-slate-500 mt-8">

          Your applications are stored in your CareerLens AI
          account. Application statuses are managed manually
          and are not automatically synchronized with employers.

        </p>

      </div>

    </main>

  );

}
