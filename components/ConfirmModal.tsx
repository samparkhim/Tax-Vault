"use client";

import { useState, useEffect } from "react";

type ConfirmModalProps = {
  open: boolean;
  title: string;
  message: string;
  requiredPan?: string;
  confirmText?: string;
  onConfirm: () => void;
  onCancel: () => void;
};

export default function ConfirmModal({
  open,
  title,
  message,
  requiredPan,
  confirmText = "Delete",
  onConfirm,
  onCancel,
}: ConfirmModalProps) {

  const [panInput, setPanInput] =
    useState("");

  useEffect(() => {
    if (open) {
      setPanInput("");
    }
  }, [open]);

  if (!open) return null;

  const canConfirm =
    !requiredPan ||
    panInput === requiredPan;

  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center px-4">

      <div className="bg-white w-full max-w-md rounded-2xl shadow-2xl p-6 animate-in fade-in zoom-in-95 duration-200">

        <h2 className="text-xl font-semibold text-slate-900 mb-2">
          {title}
        </h2>

        <p className="text-slate-600 text-sm mb-4">
          {message}
        </p>

        {requiredPan && (

          <div className="mb-5">

            <p className="text-sm text-slate-700 mb-2">
              Type PAN to confirm:
            </p>

            <input
              autoFocus
              value={panInput}
              onChange={(e) =>
                setPanInput(
                  e.target.value.toUpperCase()
                )
              }
              placeholder={requiredPan}
              className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />

          </div>

        )}

        <div className="flex justify-end gap-3">

          <button
            onClick={onCancel}
            className="px-4 py-2 border border-slate-300 rounded-lg text-sm hover:bg-slate-50 transition"
          >
            Cancel
          </button>

          <button
            disabled={!canConfirm}
            onClick={onConfirm}
            className="px-4 py-2 bg-red-600 hover:bg-red-700 disabled:bg-red-300 disabled:cursor-not-allowed text-white rounded-lg text-sm transition"
          >
            {confirmText}
          </button>

        </div>

      </div>

    </div>
  );
}