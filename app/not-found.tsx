"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

const clues = [
  "شاید فقط یک حرف رو تو آدرس اشتباه وارد کردی، یه بار دیگه آدرس رو چک کن.",
  "ممکنه این صفحه کلاً جابه‌جا شده باشه، یه بار دیگه از صفحه اصلی مسیرت رو شروع کن.",
  "اگه از یه لینک قدیمی داری استفاده می‌کنی، احتمالاً لینکت دیگه معتبر نیست.",
  "شاید آدرس صفحه ناقص کپی شده، مطمئن شو چیزی از آخرش جا نیفتاده.",
  "شاید این صفحه حذف شده یا دیگه در دسترس نیست.",
  "اگه آدرس رو دستی نوشتی، شاید یه اسلش یا خط تیره از قلم افتاده.",
];

export default function NotFound() {
  const [clueIndex, setClueIndex] = useState(-1);
  const router = useRouter();

  const showNextClue = () => {
    setClueIndex((current) => (current + 1) % clues.length);
  };

  const goBack = () => {
    if (window.history.length > 1) {
      window.history.back();
    } else {
      router.push("/");
    }
  };

  return (
    <main
      dir="rtl"
      className="relative flex min-h-screen items-center justify-center overflow-hidden bg-slate-50 px-4 py-10 font-vazir text-slate-900 sm:px-6"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-28 -top-28 size-80 rounded-full bg-amber-200/40 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 -left-24 size-96 rounded-full bg-sky-100/70 blur-3xl"
      />

      <section className="relative mx-auto grid w-full max-w-5xl overflow-hidden rounded-4xl border border-slate-200 bg-white shadow-[0_30px_100px_-45px_rgba(15,23,42,0.35)] lg:min-h-142.5 lg:grid-cols-2">
        <div className="relative z-10 flex flex-col justify-center px-6 py-10 sm:px-10 sm:py-14 lg:px-14">
          <p className="mb-3 text-sm font-extrabold text-amber-600">
            ای وای! انگار یه جا اشتباه پیچیدیم.
          </p>

          <h1 className="max-w-md text-3xl font-black leading-[1.7] tracking-tight text-slate-950 sm:text-4xl">
            صفحه‌ای که دنبالش بودی، بار و بندیلشو بسته رفته!
          </h1>

          <p className="mt-4 max-w-md text-sm leading-8 text-slate-600">
            صفحه‌ای که دنبالش هستی اینجا نیست؛ شاید آدرسش تغییر کرده یا لینک
            اشتباهی به دستت رسیده. نگران نباش، راه برگشت همین‌جاست.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-amber-500 px-5 text-sm font-extrabold text-slate-950 shadow-[0_8px_20px_-8px_rgba(245,158,11,0.75)] transition-transform duration-200 hover:-translate-y-0.5 hover:bg-amber-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600"
            >
              <svg
                aria-hidden="true"
                width="19"
                height="19"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V10Z" />
                <path d="M9 21v-7h6v7" />
              </svg>
              رفتن به صفحهٔ اصلی
            </Link>

            <button
              type="button"
              onClick={goBack}
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-5 text-sm font-bold text-slate-700 transition-colors hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600"
            >
              بازگشت به صفحهٔ قبل
              <span aria-hidden="true">←</span>
            </button>
          </div>

          <div className="mt-10 max-w-md rounded-2xl border border-dashed border-amber-200 bg-amber-50/60 p-4">
            <div className="flex items-center justify-between gap-3">
              <span className="text-xs font-extrabold text-slate-800">
                یک سرنخ برای پیدا کردن مسیر
              </span>

              <button
                type="button"
                onClick={showNextClue}
                className="shrink-0 cursor-pointer rounded-lg bg-white px-3 py-2 text-xs font-bold text-amber-700 shadow-sm ring-1 ring-amber-200 transition-transform hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600"
              >
                یه سرنخ بده ✨
              </button>
            </div>

            <p
              aria-live="polite"
              className="mt-3 min-h-12 text-xs leading-6 text-slate-600"
            >
              {clueIndex === -1
                ? "با کلیک روی دکمه، یکی از علت‌های رایج پیدا نشدن صفحه را ببین."
                : clues[clueIndex]}
            </p>
          </div>
        </div>

        <div className="scene relative flex min-h-72.5 items-center justify-center overflow-hidden border-t border-slate-100 bg-[#fffaf0] p-6 sm:min-h-95 lg:min-h-full lg:border-r lg:border-t-0">
          <div
            aria-hidden="true"
            className="absolute inset-0 opacity-50"
            style={{
              backgroundImage: "radial-gradient(#e8d9b6 1px, transparent 1px)",
              backgroundSize: "24px 24px",
            }}
          />

          <div
            aria-hidden="true"
            className="absolute flex flex-col top-10 right-10 rounded-2xl border border-amber-200 bg-white px-3 py-2 text-xs font-black text-amber-700 shadow-md scene-float"
          >
            <span>مسیر تموم شد ❌</span>
            <span>ماجراجویی تازه شروع شد ✅</span>
          </div>

          <div
            aria-hidden="true"
            className="absolute bottom-10 left-8 rounded-2xl border border-slate-200 bg-white px-3 py-2 text-xs font-bold text-slate-600 shadow-md scene-float-delayed"
          >
            ✨ خونه همیشه منتظر برگشتنته ✨
          </div>

          <svg
            aria-hidden="true"
            className="absolute inset-0 h-full w-full text-amber-300"
            viewBox="0 0 500 500"
            fill="none"
            preserveAspectRatio="xMidYMid slice"
          >
            <path
              className="scene-path"
              d="M24 360C120 290 86 190 192 191c95 1 94 131 190 104 56-15 54-80 107-94"
              stroke="currentColor"
              strokeWidth="3"
              strokeLinecap="round"
              strokeDasharray="7 12"
            />
          </svg>

          <div className="relative z-10">
            <div
              dir="ltr"
              aria-hidden="true"
              className="flex select-none items-center justify-center text-[clamp(5rem,18vw,10rem)] font-black leading-none -tracking-widest text-slate-900 drop-shadow-[0_12px_0_rgba(245,158,11,0.18)]"
            >
              <span>4</span>

              <span className="relative">
                0
                <span className="absolute inset-0 flex items-center justify-center pb-2 text-[clamp(1.6rem,6vw,3rem)] tracking-normal">
                  🧭
                </span>
              </span>

              <span>4</span>
            </div>
          </div>

          <div
            aria-hidden="true"
            className="absolute bottom-16 right-10 size-3 rotate-45 rounded-sm bg-amber-400 scene-float"
          />
          <div
            aria-hidden="true"
            className="absolute left-16 top-16 size-2 rounded-full bg-slate-800 scene-float-delayed"
          />
        </div>
      </section>

      <style jsx>{`
        .scene-float {
          animation: float 4s ease-in-out infinite;
        }

        .scene-float-delayed {
          animation: float 4.6s ease-in-out -1.4s infinite;
        }

        .scene-path {
          animation: move-path 25s linear infinite;
        }

        @keyframes float {
          0%,
          100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-9px);
          }
        }

        @keyframes move-path {
          to {
            stroke-dashoffset: -300;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .scene-float,
          .scene-float-delayed,
          .scene-path {
            animation: none;
          }
        }
      `}</style>
    </main>
  );
}
