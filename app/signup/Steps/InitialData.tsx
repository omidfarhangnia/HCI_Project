"use client";

import { useState, type FormEvent } from "react";

import PersonOutlineRoundedIcon from "@mui/icons-material/PersonOutlineRounded";
import PhoneIphoneRoundedIcon from "@mui/icons-material/PhoneIphoneRounded";
import ArrowBackRoundedIcon from "@mui/icons-material/ArrowBackRounded";
import { SignupFormData } from "../page";
import type { Dispatch, SetStateAction } from "react";

function validateUsername(value: string) {
  if (!value) return "نام کاربری نمی‌تواند خالی باشد.";

  if (!/^[A-Za-z]+$/.test(value)) {
    return "نام کاربری فقط باید شامل حروف انگلیسی باشد؛ بدون عدد، فاصله یا کاراکتر خاص.";
  }

  if (value.length < 6) return "نام کاربری باید حداقل ۶ کاراکتر باشد.";

  return "";
}

function validatePhone(value: string) {
  if (!value) return "شماره همراه نمی‌تواند خالی باشد.";

  if (!/^09\d{9}$/.test(value)) {
    return "شماره همراه باید ۱۱ رقم باشد و با ۰۹ شروع شود.";
  }

  return "";
}

type InitialDataProps = {
  updateFieldAction: (field: keyof SignupFormData, value: string) => void;
  normalizeDigitsAction: (value: string) => string;
  formData: SignupFormData;
  setCurrentStepAction: Dispatch<SetStateAction<number>>;
};

export default function InitialData({
  updateFieldAction,
  normalizeDigitsAction,
  formData,
  setCurrentStepAction,
}: InitialDataProps) {
  const [usernameTouched, setUsernameTouched] = useState(false);
  const [phoneTouched, setPhoneTouched] = useState(false);

  const usernameError = validateUsername(formData.username);
  const phoneError = validatePhone(formData.phone);
  const isStepOneValid = !usernameError && !phoneError;

  function handleStepOneSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setUsernameTouched(true);
    setPhoneTouched(true);

    if (!isStepOneValid) return;

    setCurrentStepAction(2);
  }

  return (
    <>
      <h2
        tabIndex={-1}
        className="text-lg font-extrabold text-slate-900 outline-none"
      >
        اطلاعات اولیه
      </h2>

      <p className="mt-2 text-sm leading-7 text-slate-600">
        اول نام کاربری و شماره همراهت رو وارد کن.
      </p>

      <form
        noValidate
        onSubmit={handleStepOneSubmit}
        className="mt-7 space-y-6"
        autoComplete="off"
      >
        <div>
          <label
            htmlFor="signup-username"
            className="mb-2 block text-sm font-bold text-slate-900"
          >
            نام کاربری{" "}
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
              <PersonOutlineRoundedIcon fontSize="small" />
            </span>

            <input
              id="signup-username"
              name="username"
              type="text"
              dir="ltr"
              autoComplete="off"
              autoCapitalize="none"
              spellCheck={false}
              value={formData.username}
              onChange={(event) =>
                updateFieldAction("username", event.target.value)
              }
              onBlur={() => setUsernameTouched(true)}
              placeholder="Omidfnia"
              aria-required="true"
              aria-invalid={usernameTouched && !!usernameError}
              aria-describedby={
                usernameTouched && usernameError
                  ? "username-help username-error"
                  : "username-help"
              }
              className={`block w-full rounded-xl border bg-white py-3 pl-4 pr-11 text-left text-sm text-slate-900 outline-none transition-colors focus:ring-2 ${
                usernameTouched && usernameError
                  ? "border-red-500 focus:border-red-600 focus:ring-red-200"
                  : usernameTouched && !usernameError
                    ? "border-emerald-600 focus:border-emerald-600 focus:ring-emerald-100"
                    : "border-slate-300 focus:border-amber-500 focus:ring-amber-200"
              }`}
            />
          </div>

          {usernameTouched && usernameError && (
            <p
              id="username-error"
              role="alert"
              className="mt-2 text-xs font-medium leading-6 text-red-700"
            >
              {usernameError}
            </p>
          )}

          <p
            id="username-help"
            className="mt-2 text-xs leading-6 text-slate-600"
          >
            حداقل ۶ کاراکتر و فقط حروف انگلیسی؛ مثل صفحهٔ ورود.
          </p>
        </div>

        <div>
          <label
            htmlFor="signup-phone"
            className="mb-2 block text-sm font-bold text-slate-900"
          >
            شماره همراه{" "}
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
              <PhoneIphoneRoundedIcon fontSize="small" />
            </span>

            <input
              id="signup-phone"
              name="phone"
              type="tel"
              dir="ltr"
              inputMode="numeric"
              autoComplete="off"
              maxLength={11}
              value={formData.phone}
              onChange={(event) =>
                updateFieldAction(
                  "phone",
                  normalizeDigitsAction(event.target.value),
                )
              }
              onBlur={() => setPhoneTouched(true)}
              placeholder="09123456789"
              aria-required="true"
              aria-invalid={phoneTouched && !!phoneError}
              aria-describedby={
                phoneTouched && phoneError
                  ? "phone-help phone-error"
                  : "phone-help"
              }
              className={`block w-full rounded-xl border bg-white py-3 pl-4 pr-11 text-left text-sm text-slate-900 outline-none transition-colors focus:ring-2 ${
                phoneTouched && phoneError
                  ? "border-red-500 focus:border-red-600 focus:ring-red-200"
                  : phoneTouched && !phoneError
                    ? "border-emerald-600 focus:border-emerald-600 focus:ring-emerald-100"
                    : "border-slate-300 focus:border-amber-500 focus:ring-amber-200"
              }`}
            />
          </div>

          {phoneTouched && phoneError && (
            <p
              id="phone-error"
              role="alert"
              className="mt-2 text-xs font-medium leading-6 text-red-700"
            >
              {phoneError}
            </p>
          )}

          <p id="phone-help" className="mt-2 text-xs leading-6 text-slate-600">
            شمارهٔ ۱۱ رقمی که با ۰۹ شروع می‌شود. ارقام فارسی هم پذیرفته می‌شوند.
          </p>
        </div>

        <button
          type="submit"
          disabled={!isStepOneValid}
          className={`flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3.5 text-sm font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600 ${
            isStepOneValid
              ? "bg-amber-500 text-slate-950 hover:bg-amber-600"
              : "cursor-not-allowed bg-slate-200 text-slate-500"
          }`}
        >
          ادامه به مرحلهٔ بعد
          <ArrowBackRoundedIcon fontSize="small" />
        </button>
      </form>
    </>
  );
}
