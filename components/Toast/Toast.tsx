"use client";

import React, { createContext, useContext, useState, useCallback } from "react";
import CheckCircleOutlineRoundedIcon from "@mui/icons-material/CheckCircleOutlineRounded";
import ErrorOutlineRoundedIcon from "@mui/icons-material/ErrorOutlineRounded";
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";
import WarningAmberRoundedIcon from "@mui/icons-material/WarningAmberRounded";
import CloseRoundedIcon from "@mui/icons-material/CloseRounded";

type ToastType = "success" | "error" | "info" | "warning";

interface Toast {
  id: string;
  message: string;
  type: ToastType;
}

interface ToastContextType {
  showToast: (message: string, type?: ToastType) => void;
}

const ToastContext = createContext<ToastContextType | undefined>(undefined);

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([]);

  const removeToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const showToast = useCallback(
    (message: string, type: ToastType = "info") => {
      const id = Math.random().toString(36).substring(2, 9);
      setToasts((prev) => [...prev, { id, message, type }]);

      setTimeout(() => {
        removeToast(id);
      }, 4000);
    },
    [removeToast],
  );

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}

      <div
        className="fixed top-5 left-0 md:left-5 z-50 flex flex-col gap-3 pointer-events-none max-w-sm w-full px-4 sm:px-0"
        aria-live="polite"
      >
        {toasts.map((toast) => {
          const typeStyles = {
            success: "bg-emerald-50 border-emerald-200 text-emerald-900",
            error: "bg-rose-50 border-rose-200 text-rose-900",
            warning: "bg-amber-50 border-amber-200 text-amber-900",
            info: "bg-slate-900 border-slate-800 text-white",
          }[toast.type];

          const icon = {
            success: (
              <CheckCircleOutlineRoundedIcon className="text-emerald-600 text-xl" />
            ),
            error: (
              <ErrorOutlineRoundedIcon className="text-rose-600 text-xl" />
            ),
            warning: (
              <WarningAmberRoundedIcon className="text-amber-600 text-xl" />
            ),
            info: <InfoOutlinedIcon className="text-amber-400 text-xl" />,
          }[toast.type];

          return (
            <div
              key={toast.id}
              role="alert"
              className={`pointer-events-auto flex items-center justify-between gap-3 p-4 rounded-xl border shadow-lg transition-all animate-in fade-in slide-in-from-bottom-3 duration-200 ${typeStyles}`}
            >
              <div className="flex items-center gap-3">
                <span className="shrink-0">{icon}</span>
                <p className="text-sm font-medium leading-relaxed font-vazir">
                  {toast.message}
                </p>
              </div>

              <button
                type="button"
                onClick={() => removeToast(toast.id)}
                className="shrink-0 text-slate-400 hover:text-slate-600 transition-colors p-1"
                aria-label="بستن اعلان"
              >
                <CloseRoundedIcon fontSize="small" />
              </button>
            </div>
          );
        })}
      </div>
    </ToastContext.Provider>
  );
}

export const useToast = () => {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error("useToast باید حتما داخل ToastProvider استفاده شود.");
  }
  return context;
};
