"use client";

import { useRef, useState } from "react";
import CheckRoundedIcon from "@mui/icons-material/CheckRounded";
import AdDetailsStep from "./steps/AdDetailsStep";
import type { AdFormData } from "./types";
import AdAttributesStep from "./steps/AdAttributesStep";
import AdPreviewStep from "./steps/AdPreviewStep";
import { useToast } from "../Toast/Toast";
import { useRouter } from "next/navigation";
import { useConfetti } from "../Confetti/Confetti";
import { addOwnedListing } from "@/components/My-Ads/listings";

const steps = [
  { title: "اطلاعات آگهی", description: "عنوان، توضیحات و تصاویر" },
  { title: "مشخصات کالا", description: "دسته‌بندی، شهر و وضعیت" },
  { title: "بررسی و ثبت", description: "پیش‌نمایش و تأیید نهایی" },
];

type PostAdWizardProps = {
  userCity?: string;
};

export default function PostAdWizard({ userCity = "" }: PostAdWizardProps) {
  const [currentStep, setCurrentStep] = useState(1);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const { showToast } = useToast();
  const { fireConfetti } = useConfetti();
  const router = useRouter();

  const [formData, setFormData] = useState<AdFormData>(() => ({
    title: "",
    description: "",
    images: [],
    mainImageId: null,
    category: "",
    city: userCity,
    condition: "",
    price: "",
  }));
  const [isSubmitting, setIsSubmitting] = useState(false);

  function updateForm(values: Partial<AdFormData>) {
    setFormData((previous) => ({ ...previous, ...values }));
  }

  function goToStep(step: number) {
    setCurrentStep(step);
    headingRef.current?.focus();
  }

  async function handleSubmit() {
    setIsSubmitting(true);
    await new Promise((res) => setTimeout(res, 1200));
    setIsSubmitting(false);

    fireConfetti();
    showToast("کالات با موفقیت ثبت شد", "success");
    addOwnedListing({
      id: crypto.randomUUID(),
      title: formData.title,
      description: formData.description,
      city: formData.city,
      price: Number(formData.price),
      publishedAt: Date.now(),
      status: "active",
    });

    setTimeout(() => {
      router.push("/dashboard/my-ads");
    }, 1800);
  }

  return (
    <section
      dir="rtl"
      className="mx-auto w-full max-w-4xl px-4 py-6 sm:px-6 sm:py-8"
    >
      <div className="mb-7">
        <h1
          ref={headingRef}
          tabIndex={-1}
          className="text-2xl font-black text-slate-900 outline-none sm:text-3xl"
        >
          ثبت آگهی جدید
        </h1>
        <p className="mt-2 text-sm leading-7 text-slate-500">
          اطلاعات کالایت را در سه مرحله وارد کن و قبل از ثبت، آن را ببین.
        </p>
      </div>

      <nav aria-label="مراحل ثبت آگهی" className="mb-6">
        <ol className="grid grid-cols-3 gap-2 sm:gap-4">
          {steps.map((step, index) => {
            const stepNumber = index + 1;
            const isCurrent = currentStep === stepNumber;
            const isCompleted = currentStep > stepNumber;

            return (
              <li
                key={step.title}
                aria-current={isCurrent ? "step" : undefined}
                className={`rounded-2xl border p-3 sm:p-4 ${
                  isCurrent
                    ? "border-amber-400 bg-amber-50"
                    : isCompleted
                      ? "border-emerald-200 bg-emerald-50/60"
                      : "border-slate-200 bg-white"
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`mb-3 flex h-8 w-8 items-center justify-center rounded-xl text-sm font-black ${
                    isCurrent
                      ? "bg-amber-400 text-slate-950"
                      : isCompleted
                        ? "bg-emerald-600 text-white"
                        : "bg-slate-100 text-slate-500"
                  }`}
                >
                  {isCompleted ? (
                    <CheckRoundedIcon fontSize="small" />
                  ) : (
                    new Intl.NumberFormat("fa-IR").format(stepNumber)
                  )}
                </span>
                <p className="text-xs font-extrabold text-slate-900 sm:text-sm">
                  <span className="sr-only">مرحله {stepNumber}: </span>
                  {step.title}
                  {isCompleted && <span className="sr-only">، تکمیل شده</span>}
                </p>
                <p className="mt-1 hidden text-xs leading-5 text-slate-500 sm:block">
                  {step.description}
                </p>
              </li>
            );
          })}
        </ol>
      </nav>

      <div className="rounded-3xl border border-slate-200 bg-white p-4 shadow-sm sm:p-7">
        {currentStep === 1 && (
          <AdDetailsStep
            data={formData}
            onChangeAction={updateForm}
            onNextAction={() => goToStep(2)}
          />
        )}

        {currentStep === 2 && (
          <AdAttributesStep
            data={formData}
            onChangeAction={updateForm}
            onNextAction={() => goToStep(3)}
            onBackAction={() => goToStep(1)}
          />
        )}

        {currentStep === 3 && (
          <AdPreviewStep
            data={formData}
            onBackAction={() => setCurrentStep(2)}
            onSubmitAction={handleSubmit}
            isSubmitting={isSubmitting}
          />
        )}
      </div>
    </section>
  );
}
