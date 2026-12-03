"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";

import CheckRoundedIcon from "@mui/icons-material/CheckRounded";

import logo from "@/public/image/logo/logo.png";
import { landingData } from "@/data/landing/data";
// steps
import InitialData from "./Steps/InitialData";
import OtpVerification from "./Steps/OtpVerification";
import PersonalData from "./Steps/PersonalData";
import PasswordData from "./Steps/PasswordData";

const signupData = {
  steps: [
    { id: 1, title: "اطلاعات اولیه" },
    { id: 2, title: "تأیید شماره" },
    { id: 3, title: "اطلاعات شخصی" },
    { id: 4, title: "رمز عبور" },
  ],
};

export type SignupFormData = {
  username: string;
  phone: string;
  otp: string;
  firstName: string;
  lastName: string;
  age: string;
  nationalId: string;
  email: string;
  password: string;
  confirmPassword: string;
};

const initialFormData: SignupFormData = {
  username: "",
  phone: "",
  otp: "",
  firstName: "",
  lastName: "",
  age: "",
  nationalId: "",
  email: "",
  password: "",
  confirmPassword: "",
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

export default function SignupPage() {
  const [formData, setFormData] = useState<SignupFormData>(initialFormData);
  const [currentStep, setCurrentStep] = useState(1);

  function updateField(field: keyof SignupFormData, value: string) {
    setFormData((previous) => ({
      ...previous,
      [field]: value,
    }));
  }

  return (
    <main
      dir="rtl"
      className="flex min-h-screen flex-col justify-center bg-slate-50 px-4 py-12 font-vazir sm:px-6"
    >
      <div className="mx-auto w-full max-w-xl">
        <header className="text-center">
          <Link
            href={landingData.routes.home}
            className="inline-flex rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-500"
          >
            <Image src={logo} alt="لوگوی دست‌به‌دست" width={100} height={60} />
          </Link>

          <h1 className="mt-2 text-2xl font-extrabold text-slate-900">
            ساخت حساب کاربری
          </h1>
        </header>

        <div className="mt-4 rounded-2xl border border-slate-200 bg-white px-5 py-8 shadow-sm sm:px-8">
          <nav aria-label="مراحل ثبت‌ نام">
            <ol className="grid grid-cols-4 gap-2">
              {signupData.steps.map((step) => {
                const isCurrent = currentStep === step.id;
                const isCompleted = currentStep > step.id;

                return (
                  <li
                    key={step.id}
                    aria-current={isCurrent ? "step" : undefined}
                    className="min-w-0 text-center"
                  >
                    <span
                      className={`mx-auto flex size-9 items-center justify-center rounded-full border-2 text-sm font-bold ${
                        isCurrent
                          ? "border-amber-500 bg-amber-500 text-slate-950"
                          : isCompleted
                            ? "border-emerald-600 bg-emerald-600 text-white"
                            : "border-slate-300 bg-white text-slate-500"
                      }`}
                      aria-hidden="true"
                    >
                      {isCompleted ? (
                        <CheckRoundedIcon fontSize="small" />
                      ) : (
                        step.id
                      )}
                    </span>

                    <span
                      className={`mt-2 block text-[11px] leading-5 sm:text-xs ${
                        isCurrent
                          ? "font-bold text-slate-900"
                          : "text-slate-600"
                      }`}
                    >
                      {step.title}
                    </span>

                    <span className="sr-only">
                      {isCurrent
                        ? "، مرحلهٔ فعلی"
                        : isCompleted
                          ? "، تکمیل‌شده"
                          : "، انجام‌نشده"}
                    </span>
                  </li>
                );
              })}
            </ol>
          </nav>

          <div className="mt-8 border-t border-slate-200 pt-7">
            {currentStep === 1 && (
              <InitialData
                updateFieldAction={updateField}
                normalizeDigitsAction={normalizeDigits}
                formData={formData}
                setCurrentStepAction={setCurrentStep}
              />
            )}

            {currentStep === 2 && (
              <OtpVerification
                updateFieldAction={updateField}
                formData={formData}
                setCurrentStepAction={setCurrentStep}
              />
            )}

            {currentStep === 3 && (
              <PersonalData
                updateFieldAction={updateField}
                normalizeDigitsAction={normalizeDigits}
                formData={formData}
                setCurrentStepAction={setCurrentStep}
              />
            )}

            {currentStep === 4 && (
              <PasswordData
                updateFieldAction={updateField}
                formData={formData}
                setCurrentStepAction={setCurrentStep}
              />
            )}
          </div>
        </div>

        <div className="mt-6 text-center text-sm text-slate-600">
          قبلاً حساب ساخته‌ای؟{" "}
          <Link
            href="/login"
            className="font-bold text-amber-700 hover:text-amber-800"
          >
            وارد شو
          </Link>
        </div>
      </div>
    </main>
  );
}
