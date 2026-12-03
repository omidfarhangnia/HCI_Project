"use client";

import { useState, useEffect, type FormEvent } from "react";
import VpnKeyRoundedIcon from "@mui/icons-material/VpnKeyRounded";
import ArrowBackRoundedIcon from "@mui/icons-material/ArrowBackRounded";
import EditRoundedIcon from "@mui/icons-material/EditRounded";
import { SignupFormData } from "../page";
import type { Dispatch, SetStateAction } from "react";
import { useToast } from "@/components/Toast/Toast";

type OtpVerificationProps = {
  updateFieldAction: (field: keyof SignupFormData, value: string) => void;
  formData: SignupFormData;
  setCurrentStepAction: Dispatch<SetStateAction<number>>;
};

function normalizeDigits(value: string) {
  return value
    .replace(/[۰-۹]/g, (digit) =>
      String(digit.charCodeAt(0) - "۰".charCodeAt(0)),
    )
    .replace(/[٠-٩]/g, (digit) =>
      String(digit.charCodeAt(0) - "٠".charCodeAt(0)),
    );
}

export default function OtpVerification({
  updateFieldAction,
  formData,
  setCurrentStepAction,
}: OtpVerificationProps) {
  const [otpTouched, setOtpTouched] = useState(false);
  const [countdown, setCountdown] = useState(60);

  const { showToast } = useToast();

  const isResendActive = countdown <= 0;

  useEffect(() => {
    if (countdown <= 0) return;

    const timer = setInterval(() => {
      setCountdown((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [countdown]);

  const otpError = !formData.otp
    ? "کد تأیید نمی‌تواند خالی باشد."
    : formData.otp.length < 5
      ? "کد تأیید باید حداقل 5 رقم باشد."
      : "";

  const isOtpValid = !otpError;

  function handleOtpSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setOtpTouched(true);

    if (!isOtpValid) return;

    setCurrentStepAction(3);
  }

  function editPhoneNumber() {
    updateFieldAction("otp", "");
    setOtpTouched(false);
    setCurrentStepAction(1);
  }

  function handleResendCode() {
    if (!isResendActive) return;
    setCountdown(60);
    showToast("کد تایید مجددا ارسال شد.", "success");
  }

  return (
    <>
      <div className="flex items-center justify-between">
        <h2
          tabIndex={-1}
          className="text-lg font-extrabold text-slate-900 outline-none"
        >
          تأیید شماره همراه
        </h2>

        <button
          type="button"
          onClick={editPhoneNumber}
          className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-bold text-amber-700 hover:text-amber-800"
        >
          <EditRoundedIcon fontSize="small" />
          ویرایش شماره
        </button>
      </div>

      <p className="mt-2 text-sm leading-7 text-slate-600">
        کد تأیید ۵ رقمی به شماره{" "}
        <span dir="ltr" className="font-bold text-slate-900">
          {formData.phone || "09123456789"}
        </span>{" "}
        ارسال شد.
      </p>

      <form noValidate onSubmit={handleOtpSubmit} className="mt-7 space-y-6">
        <div>
          <label
            htmlFor="signup-otp"
            className="mb-2 block text-sm font-bold text-slate-900"
          >
            کد تأیید پیامک‌ شده{" "}
            <span className="text-red-600" aria-hidden="true">
              *
            </span>
            <span className="sr-only">، اجباری</span>
          </label>

          <div className="relative">
            <span
              className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-slate-400"
              aria-hidden="true"
            >
              <VpnKeyRoundedIcon fontSize="small" />
            </span>

            <input
              id="signup-otp"
              name="otp"
              type="text"
              dir="ltr"
              inputMode="numeric"
              autoComplete="off"
              maxLength={5}
              value={formData.otp}
              onChange={(event) =>
                updateFieldAction("otp", normalizeDigits(event.target.value))
              }
              onBlur={() => setOtpTouched(true)}
              placeholder="12345"
              aria-required="true"
              aria-invalid={otpTouched && !!otpError}
              aria-describedby={
                otpTouched && otpError ? "otp-help otp-error" : "otp-help"
              }
              className={`block w-full rounded-xl border bg-white py-3 pl-4 pr-11 text-center tracking-widest text-slate-900 outline-none transition-colors focus:ring-2 ${
                otpTouched && otpError
                  ? "border-red-500 focus:border-red-600 focus:ring-red-200"
                  : otpTouched && !otpError
                    ? "border-emerald-600 focus:border-emerald-600 focus:ring-emerald-100"
                    : "border-slate-300 focus:border-amber-500 focus:ring-amber-200"
              }`}
            />
          </div>

          {otpTouched && otpError && (
            <p
              id="otp-error"
              role="alert"
              className="mt-2 text-xs font-medium leading-6 text-red-700"
            >
              {otpError}
            </p>
          )}

          <div className="mt-3 flex items-center justify-end text-xs text-slate-600">
            <div>
              {isResendActive ? (
                <button
                  type="button"
                  onClick={handleResendCode}
                  className="font-bold text-amber-700 hover:text-amber-800"
                >
                  ارسال مجدد کد
                </button>
              ) : (
                <span>
                  ارسال مجدد تا{" "}
                  <span className="font-bold text-slate-900">
                    {countdown} ثانیه
                  </span>{" "}
                  دیگر
                </span>
              )}
            </div>
          </div>
        </div>

        <div className="flex gap-3">
          <button
            type="button"
            onClick={() => setCurrentStepAction(1)}
            className="w-1/3 rounded-xl border border-slate-300 px-4 py-3.5 text-sm font-bold text-slate-800 transition-colors hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600"
          >
            بازگشت
          </button>

          <button
            type="submit"
            disabled={!isOtpValid}
            className={`flex flex-1 items-center justify-center gap-2 rounded-xl px-4 py-3.5 text-sm font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600 ${
              isOtpValid
                ? "bg-amber-500 text-slate-950 hover:bg-amber-600"
                : "cursor-not-allowed bg-slate-200 text-slate-500"
            }`}
          >
            ادامه به مرحلهٔ بعد
            <ArrowBackRoundedIcon fontSize="small" />
          </button>
        </div>
      </form>
    </>
  );
}
