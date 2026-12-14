
import { useEffect, useRef, useId } from "react";

import {
  RefreshCw,
  AlertTriangle,
  Trash2,
  X
} from "lucide-react";


export default function ConfirmDialog({

  open,
  title,
  message,
  confirmText = "Confirm",
  cancelText = "Cancel",
  warning = "This action cannot be undone.",
  variant = "primary",
  onConfirm,
  onCancel

}) {

  const dialogRef = useRef(null);

  const titleId = useId();

  const messageId = useId();

  const isDanger = variant === "danger";


  useEffect(() => {

    const dialog = dialogRef.current;

    if (!dialog) return;

    if (open && !dialog.open) {

      dialog.showModal();

    } else if (!open && dialog.open) {

      dialog.close();

    }

  }, [open]);


  return (

    <dialog

      ref={dialogRef}

      aria-labelledby={titleId}

      aria-describedby={messageId}

      onCancel={(event) => {

        event.preventDefault();

        onCancel();

      }}

      className="fixed inset-0 m-auto w-[calc(100%-32px)] max-w-md rounded-2xl border border-slate-200 bg-white p-0 shadow-2xl backdrop:bg-slate-900/60 backdrop:backdrop-blur-sm"

    >

      <div className="relative p-7">

        <button

          type="button"

          onClick={onCancel}

          aria-label="Close confirmation dialog"

          className="absolute right-4 top-4 text-slate-400 hover:text-slate-700 cursor-pointer"

        >

          <X size={22} />

        </button>


        <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-5 ${

          isDanger

            ? "bg-red-100 text-red-600"

            : "bg-violet-100 text-violet-600"

        }`}>

          {isDanger

            ? <Trash2 size={28} />

            : <RefreshCw size={28} />

          }

        </div>


        <h2

          id={titleId}

          className="text-2xl font-bold text-slate-900 mb-3"

        >

          {title}

        </h2>


        <p

          id={messageId}

          className="text-sm text-slate-500 leading-relaxed mb-5"

        >

          {message}

        </p>


        {warning && (

          <div className="flex items-start gap-3 bg-amber-50 border border-amber-200 rounded-xl p-4 mb-6">

            <AlertTriangle

              size={20}

              className="text-amber-600 shrink-0"

            />

            <p className="text-sm text-amber-800">

              {warning}

            </p>

          </div>

        )}


        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">

          <button

            type="button"

            autoFocus

            onClick={onCancel}

            className="border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 font-semibold rounded-xl px-4 py-3 cursor-pointer"

          >

            {cancelText}

          </button>


          <button

            type="button"

            onClick={onConfirm}

            className={`text-white font-semibold rounded-xl px-4 py-3 cursor-pointer transition-colors ${

              isDanger

                ? "bg-red-600 hover:bg-red-700"

                : "bg-violet-600 hover:bg-violet-700"

            }`}

          >

            {confirmText}

          </button>

        </div>

      </div>

    </dialog>

  );

}
