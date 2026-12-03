"use client";

import { useState, type FormEvent } from "react";
import BadgeRoundedIcon from "@mui/icons-material/BadgeRounded";
import EmailRoundedIcon from "@mui/icons-material/EmailRounded";
import PersonRoundedIcon from "@mui/icons-material/PersonRounded";
import ArrowBackRoundedIcon from "@mui/icons-material/ArrowBackRounded";
import { SignupFormData } from "../page";
import type { Dispatch, SetStateAction } from "react";

type PersonalDataProps = {
  updateFieldAction: (field: keyof SignupFormData, value: string) => void;
  normalizeDigitsAction: (value: string) => string;
  formData: SignupFormData;
  setCurrentStepAction: Dispatch<SetStateAction<number>>;
};

function validatePersianName(value: string, fieldLabel: string) {
  const trimmedValue = value.trim();

  if (!trimmedValue) {
    return `${fieldLabel} نمی‌تواند خالی باشد.`;
  }

  if (!/^[\u0600-\u06FF\uFB8A\u067E\u0686\u06AF\u200C ]+$/.test(trimmedValue)) {
    return `${fieldLabel} را فقط با حروف فارسی وارد کنید.`;
  }

  const letterCount = trimmedValue.replace(/[\s\u200C]/g, "").length;

  if (letterCount < 2) {
    return `${fieldLabel} باید حداقل ۲ حرف داشته باشد.`;
  }

  return "";
}

function validateNationalId(value: string) {
  if (!value) return "کد ملی نمی‌تواند خالی باشد.";
  if (!/^\d{10}$/.test(value)) return "کد ملی باید دقیقاً ۱۰ رقم باشد.";

  return "";
}

function validateEmail(value: string) {
  if (!value) return "";
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(value)) return "فرمت ایمیل نامعتبر است.";
  return "";
}

export default function PersonalData({
  updateFieldAction,
  normalizeDigitsAction,
  formData,
  setCurrentStepAction,
}: PersonalDataProps) {
  const [firstNameTouched, setFirstNameTouched] = useState(false);
  const [lastNameTouched, setLastNameTouched] = useState(false);
  const [nationalIdTouched, setNationalIdTouched] = useState(false);
  const [emailTouched, setEmailTouched] = useState(false);

  const firstNameError = validatePersianName(formData.firstName, "نام");
  const lastNameError = validatePersianName(formData.lastName, "نام خانوادگی");
  const nationalIdError = validateNationalId(formData.nationalId);
  const emailError = validateEmail(formData.email);

  const isStepThreeValid =
    !firstNameError && !lastNameError && !nationalIdError && !emailError;

  function handlePersonalSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFirstNameTouched(true);
    setLastNameTouched(true);
    setNationalIdTouched(true);
    setEmailTouched(true);

    if (!isStepThreeValid) return;

    setCurrentStepAction(4);
  }

  return (
    <>
      <h2
        tabIndex={-1}
        className="text-lg font-extrabold text-slate-900 outline-none"
      >
        اطلاعات شخصی
      </h2>

      <p className="mt-2 text-sm leading-7 text-slate-600">
        لطفاً نام و نام خانوادگی و کدملی خود را وارد کنید.
      </p>

      <form
        noValidate
        onSubmit={handlePersonalSubmit}
        className="mt-7 space-y-6"
        autoComplete="off"
      >
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="signup-firstname"
              className="mb-2 block text-sm font-bold text-slate-900"
            >
              نام{" "}
              <span className="text-red-600" aria-hidden="true">
                *
              </span>
            </label>
            <div className="relative">
              <span
                className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-slate-400"
                aria-hidden="true"
              >
                <PersonRoundedIcon fontSize="small" />
              </span>
              <input
                id="signup-firstname"
                name="firstName"
                type="text"
                autoComplete="off"
                value={formData.firstName}
                onChange={(event) =>
                  updateFieldAction("firstName", event.target.value)
                }
                onBlur={() => setFirstNameTouched(true)}
                placeholder="علی"
                aria-required="true"
                aria-invalid={firstNameTouched && !!firstNameError}
                className={`block w-full rounded-xl border bg-white py-3 pr-11 pl-4 text-sm text-slate-900 outline-none transition-colors focus:ring-2 ${
                  firstNameTouched && firstNameError
                    ? "border-red-500 focus:border-red-600 focus:ring-red-200"
                    : firstNameTouched && !firstNameError
                      ? "border-emerald-600 focus:border-emerald-600 focus:ring-emerald-100"
                      : "border-slate-300 focus:border-amber-500 focus:ring-amber-200"
                }`}
              />
            </div>
            {firstNameTouched && firstNameError && (
              <p role="alert" className="mt-2 text-xs font-medium text-red-700">
                {firstNameError}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="signup-lastname"
              className="mb-2 block text-sm font-bold text-slate-900"
            >
              نام خانوادگی{" "}
              <span className="text-red-600" aria-hidden="true">
                *
              </span>
            </label>
            <div className="relative">
              <span
                className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-slate-400"
                aria-hidden="true"
              >
                <PersonRoundedIcon fontSize="small" />
              </span>
              <input
                id="signup-lastname"
                name="lastName"
                type="text"
                value={formData.lastName}
                autoComplete="off"
                onChange={(event) =>
                  updateFieldAction("lastName", event.target.value)
                }
                onBlur={() => setLastNameTouched(true)}
                placeholder="رضایی"
                aria-required="true"
                aria-invalid={lastNameTouched && !!lastNameError}
                className={`block w-full rounded-xl border bg-white py-3 pr-11 pl-4 text-sm text-slate-900 outline-none transition-colors focus:ring-2 ${
                  lastNameTouched && lastNameError
                    ? "border-red-500 focus:border-red-600 focus:ring-red-200"
                    : lastNameTouched && !lastNameError
                      ? "border-emerald-600 focus:border-emerald-600 focus:ring-emerald-100"
                      : "border-slate-300 focus:border-amber-500 focus:ring-amber-200"
                }`}
              />
            </div>
            {lastNameTouched && lastNameError && (
              <p role="alert" className="mt-2 text-xs font-medium text-red-700">
                {lastNameError}
              </p>
            )}
          </div>
        </div>

        <div>
          <label
            htmlFor="signup-nationalid"
            className="mb-2 block text-sm font-bold text-slate-900"
          >
            کد ملی{" "}
            <span className="text-red-600" aria-hidden="true">
              *
            </span>
          </label>
          <div className="relative">
            <span
              className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-slate-400"
              aria-hidden="true"
            >
              <BadgeRoundedIcon fontSize="small" />
            </span>
            <input
              id="signup-nationalid"
              name="nationalId"
              type="text"
              dir="ltr"
              autoComplete="off"
              inputMode="numeric"
              maxLength={10}
              value={formData.nationalId}
              onChange={(event) =>
                updateFieldAction(
                  "nationalId",
                  normalizeDigitsAction(event.target.value),
                )
              }
              onBlur={() => setNationalIdTouched(true)}
              placeholder="0012345678"
              aria-required="true"
              aria-invalid={nationalIdTouched && !!nationalIdError}
              className={`block w-full rounded-xl border bg-white py-3 pl-4 pr-11 text-left text-sm text-slate-900 outline-none transition-colors focus:ring-2 ${
                nationalIdTouched && nationalIdError
                  ? "border-red-500 focus:border-red-600 focus:ring-red-200"
                  : nationalIdTouched && !nationalIdError
                    ? "border-emerald-600 focus:border-emerald-600 focus:ring-emerald-100"
                    : "border-slate-300 focus:border-amber-500 focus:ring-amber-200"
              }`}
            />
          </div>
          {nationalIdTouched && nationalIdError && (
            <p role="alert" className="mt-2 text-xs font-medium text-red-700">
              {nationalIdError}
            </p>
          )}
          <p className="mt-2 text-xs text-slate-600">
            کد ملی ۱۰ رقمی بدون خط فاصله.
          </p>
        </div>

        <div>
          <label
            htmlFor="signup-email"
            className="mb-2 block text-sm font-bold text-slate-900"
          >
            ایمیل <span className="text-slate-400 font-normal">(اختیاری)</span>
          </label>
          <div className="relative">
            <span
              className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-slate-400"
              aria-hidden="true"
            >
              <EmailRoundedIcon fontSize="small" />
            </span>
            <input
              id="signup-email"
              name="email"
              type="email"
              autoComplete="off"
              dir="ltr"
              value={formData.email}
              onChange={(event) =>
                updateFieldAction("email", event.target.value)
              }
              onBlur={() => setEmailTouched(true)}
              placeholder="example@email.com"
              aria-invalid={emailTouched && !!emailError}
              className={`block w-full rounded-xl border bg-white py-3 pl-4 pr-11 text-left text-sm text-slate-900 outline-none transition-colors focus:ring-2 ${
                emailTouched && emailError
                  ? "border-red-500 focus:border-red-600 focus:ring-red-200"
                  : emailTouched && !emailError && formData.email
                    ? "border-emerald-600 focus:border-emerald-600 focus:ring-emerald-100"
                    : "border-slate-300 focus:border-amber-500 focus:ring-amber-200"
              }`}
            />
          </div>
          {emailTouched && emailError && (
            <p role="alert" className="mt-2 text-xs font-medium text-red-700">
              {emailError}
            </p>
          )}
        </div>

        <div className="flex gap-3">
          <button
            type="button"
            onClick={() => setCurrentStepAction(2)}
            className="w-1/3 cursor-pointer rounded-xl border border-slate-300 px-4 py-3.5 text-sm font-bold text-slate-800 transition-colors hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600"
          >
            بازگشت
          </button>

          <button
            type="submit"
            disabled={!isStepThreeValid}
            className={`flex flex-1 items-center justify-center gap-2 rounded-xl px-4 py-3.5 text-sm font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600 ${
              isStepThreeValid
                ? "cursor-pointer bg-amber-500 text-slate-950 hover:bg-amber-600"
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
