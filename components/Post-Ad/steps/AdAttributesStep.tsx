"use client";

import { useRef, useState, useId } from "react";
import type { FormEvent, ChangeEvent } from "react";
import ArrowBackRoundedIcon from "@mui/icons-material/ArrowBackRounded";
import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";
import ErrorOutlineRoundedIcon from "@mui/icons-material/ErrorOutlineRounded";
import DevicesRoundedIcon from "@mui/icons-material/DevicesRounded";
import ChairRoundedIcon from "@mui/icons-material/ChairRounded";
import CheckroomRoundedIcon from "@mui/icons-material/CheckroomRounded";
import SportsSoccerRoundedIcon from "@mui/icons-material/SportsSoccerRounded";
import DirectionsCarFilledRoundedIcon from "@mui/icons-material/DirectionsCarFilledRounded";
import MoreHorizRoundedIcon from "@mui/icons-material/MoreHorizRounded";
import type { AdCondition, AdFormData } from "../types";

export const CATEGORIES = [
  { id: "digital", label: "کالای دیجیتال", icon: DevicesRoundedIcon },
  { id: "home", label: "لوازم خانه و آشپزخانه", icon: ChairRoundedIcon },
  { id: "fashion", label: "مد و پوشاک", icon: CheckroomRoundedIcon },
  { id: "sports", label: "ورزش و سفر", icon: SportsSoccerRoundedIcon },
  {
    id: "vehicles",
    label: "وسایل نقلیه",
    icon: DirectionsCarFilledRoundedIcon,
  },
  { id: "others", label: "سایر دسته‌ها", icon: MoreHorizRoundedIcon },
];

export const CITIES = [
  "تهران",
  "مشهد",
  "اصفهان",
  "شیراز",
  "تبریز",
  "کرج",
  "اهواز",
  "قم",
  "رشت",
  "کرمانشاه",
];

export const CONDITIONS: { id: AdCondition; label: string; desc: string }[] = [
  {
    id: "new",
    label: "نو (آکبند)",
    desc: "بسته‌بندی باز نشده و اصلاً استفاده نشده است.",
  },
  {
    id: "like-new",
    label: "در حد نو",
    desc: "بسیار کم استفاده شده، کاملاً سالم و بدون خط و خش جدی.",
  },
  {
    id: "used",
    label: "کارکرده",
    desc: "استفاده شده، دارای علائم طبیعی کارکرد ولی کاملاً سالم در عملکرد.",
  },
  {
    id: "needs-repair",
    label: "نیازمند تعمیر",
    desc: "دارای نقص فنی یا ظاهری که نیاز به سرویس یا تعمیر دارد.",
  },
];

function normalizeDigits(val: string): string {
  if (!val) return "";
  return val
    .replace(/[۰-۹]/g, (d) => String(d.charCodeAt(0) - 1776))
    .replace(/[٠-٩]/g, (d) => String(d.charCodeAt(0) - 1632))
    .replace(/\D/g, "");
}

function formatPriceNumber(val: string) {
  const cleanDigits = normalizeDigits(val);
  if (!cleanDigits) return "";
  const num = parseInt(cleanDigits, 10);
  return isNaN(num) ? "" : new Intl.NumberFormat("fa-IR").format(num);
}

type Step2Props = {
  data: AdFormData;
  onChangeAction: (values: Partial<AdFormData>) => void;
  onNextAction: () => void;
  onBackAction: () => void;
};

export default function AdAttributesStep({
  data,
  onChangeAction,
  onNextAction,
  onBackAction,
}: Step2Props) {
  const [touched, setTouched] = useState({
    category: false,
    city: false,
    condition: false,
    price: false,
  });

  const priceRef = useRef<HTMLInputElement>(null);
  const cityHelpId = useId();

  const cleanPriceStr = normalizeDigits(data.price || "");
  const rawPrice = cleanPriceStr ? parseInt(cleanPriceStr, 10) : 0;

  const errors = {
    category: !data.category ? "لطفاً دسته‌بندی کالا را انتخاب کنید." : "",
    city: !data.city ? "لطفاً شهر محل آگهی را انتخاب کنید." : "",
    condition: !data.condition ? "وضعیت فیزیکی کالا را مشخص کنید." : "",
    price: !cleanPriceStr
      ? "قیمت کالا را وارد کنید."
      : isNaN(rawPrice) || rawPrice <= 0
        ? "مبلغ وارد شده معتبر نیست."
        : rawPrice < 1000
          ? "حداقل مبلغ آگهی ۱٬۰۰۰ تومان است."
          : "",
  };

  const isFormValid = Object.values(errors).every((error) => error === "");

  const isCityValid = touched.city && !errors.city;
  const isPriceValid = touched.price && !errors.price;

  function handlePriceChange(e: ChangeEvent<HTMLInputElement>) {
    const rawDigits = normalizeDigits(e.target.value);
    onChangeAction({ price: rawDigits });
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setTouched({ category: true, city: true, condition: true, price: true });

    if (!isFormValid) {
      if (errors.price) priceRef.current?.focus();
      return;
    }

    onNextAction();
  }

  return (
    <form noValidate onSubmit={handleSubmit} className="space-y-8">
      <div>
        <h2 className="text-lg font-black text-slate-900">
          مشخصات و قیمت‌گذاری کالا
        </h2>
        <p className="mt-2 text-sm leading-7 text-slate-500">
          انتخاب درست دسته‌بندی و وضعیت، شانس دیده‌شدن و فروش سریع‌تر کالای شما
          را بالا می‌برد.
        </p>
      </div>

      <div>
        <div className="mb-3 flex items-center justify-between">
          <label className="text-sm font-bold text-slate-800">
            دسته‌بندی کالا <span className="text-red-500">*</span>
          </label>
          {touched.category && errors.category && (
            <span className="flex items-center gap-1 text-xs text-red-600">
              <ErrorOutlineRoundedIcon style={{ fontSize: 16 }} />
              {errors.category}
            </span>
          )}
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {CATEGORIES.map((cat) => {
            const Icon = cat.icon;
            const isSelected = data.category === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => {
                  onChangeAction({ category: cat.id });
                  setTouched((prev) => ({ ...prev, category: true }));
                }}
                className={`flex flex-col items-center justify-center gap-2.5 rounded-2xl border p-4 text-center transition-all ${
                  isSelected
                    ? "border-amber-500 bg-amber-50/80 text-amber-950 font-black shadow-sm ring-2 ring-amber-500/20"
                    : "border-slate-200 bg-slate-50/50 text-slate-700 hover:border-slate-300 hover:bg-slate-100"
                }`}
              >
                <div
                  className={`flex h-11 w-11 items-center justify-center rounded-xl transition ${
                    isSelected
                      ? "bg-amber-400 text-slate-950"
                      : "bg-white text-slate-600 shadow-xs"
                  }`}
                >
                  <Icon fontSize="small" />
                </div>
                <span className="text-xs sm:text-sm">{cat.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div>
        <div className="mb-3 flex items-center justify-between">
          <label className="text-sm font-bold text-slate-800">
            وضعیت کالا <span className="text-red-500">*</span>
          </label>
          {touched.condition && errors.condition && (
            <span className="flex items-center gap-1 text-xs text-red-600">
              <ErrorOutlineRoundedIcon style={{ fontSize: 16 }} />
              {errors.condition}
            </span>
          )}
        </div>

        <div className="select-none grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          {CONDITIONS.map((cond) => {
            const isSelected = data.condition === cond.id;
            return (
              <label
                key={cond.id}
                onClick={() => {
                  onChangeAction({ condition: cond.id });
                  setTouched((prev) => ({ ...prev, condition: true }));
                }}
                className={`flex cursor-pointer items-start gap-3 rounded-2xl border p-3.5 transition-all ${
                  isSelected
                    ? "border-amber-500 bg-amber-50/60 ring-2 ring-amber-500/20"
                    : "border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50"
                }`}
              >
                <input
                  type="radio"
                  name="condition"
                  value={cond.id}
                  checked={isSelected}
                  onChange={() => {}}
                  className="mt-1 h-4 w-4 text-amber-600 focus:ring-amber-500"
                />
                <div className="space-y-0.5">
                  <div className="text-sm font-extrabold text-slate-900">
                    {cond.label}
                  </div>
                  <div className="text-xs leading-5 text-slate-500">
                    {cond.desc}
                  </div>
                </div>
              </label>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <div>
          <label
            htmlFor="ad-city"
            className="mb-2 block text-sm font-bold text-slate-800"
          >
            شهر محل آگهی <span className="text-red-500">*</span>
          </label>
          <div className="relative">
            <select
              id="ad-city"
              value={data.city}
              onChange={(e) => {
                onChangeAction({ city: e.target.value });
                setTouched((prev) => ({ ...prev, city: true }));
              }}
              onBlur={() => setTouched((prev) => ({ ...prev, city: true }))}
              aria-describedby={cityHelpId}
              className={`w-full appearance-none rounded-2xl border bg-slate-50 px-4 py-3.5 text-sm font-medium text-slate-800 outline-none transition focus:bg-white focus:ring-2 ${
                touched.city && errors.city
                  ? "border-red-400 focus:border-red-500 focus:ring-red-100"
                  : isCityValid
                    ? "border-emerald-500 focus:ring-emerald-100"
                    : "border-slate-300 focus:border-amber-500 focus:ring-amber-100"
              }`}
            >
              <option value="">انتخاب شهر...</option>
              {CITIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>
          <p id={cityHelpId} className="mt-2 text-xs text-slate-500">
            شهر بر اساس پروفایل کاربری شما تنظیم شده و در صورت نیاز قابل تغییر
            است.
          </p>
        </div>

        <div>
          <div className="mb-2 flex items-center justify-between">
            <label
              htmlFor="ad-price"
              className="text-sm font-bold text-slate-800"
            >
              قیمت فروش (تومان) <span className="text-red-500">*</span>
            </label>
            {rawPrice > 0 && (
              <span className="text-xs font-bold text-amber-700">
                {formatPriceNumber(data.price)} تومان
              </span>
            )}
          </div>
          <input
            ref={priceRef}
            id="ad-price"
            type="text"
            dir="ltr"
            inputMode="numeric"
            placeholder="مثلاً: ۱۲٬۵۰۰٬۰۰۰"
            value={formatPriceNumber(data.price)}
            onChange={handlePriceChange}
            onBlur={() => setTouched((prev) => ({ ...prev, price: true }))}
            className={`w-full text-right rounded-2xl border bg-slate-50 px-4 py-3.5 text-sm font-bold text-slate-900 outline-none transition placeholder:font-normal placeholder:text-slate-400 focus:bg-white focus:ring-2 ${
              touched.price && errors.price
                ? "border-red-400 focus:border-red-500 focus:ring-red-100"
                : isPriceValid
                  ? "border-emerald-500 focus:ring-emerald-100"
                  : "border-slate-300 focus:border-amber-500 focus:ring-amber-100"
            }`}
          />
          {touched.price && errors.price ? (
            <p className="mt-2 flex items-center gap-1.5 text-xs text-red-600">
              <ErrorOutlineRoundedIcon style={{ fontSize: 16 }} />
              {errors.price}
            </p>
          ) : (
            <p className="mt-2 text-xs text-slate-500">
              مبلغ را به تومان وارد کنید (حداقل ۱٬۰۰۰ تومان).
            </p>
          )}
        </div>
      </div>

      <div className="flex flex-col gap-3 border-t border-slate-200 pt-6 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="button"
          onClick={onBackAction}
          className="cursor-pointer inline-flex min-h-12 items-center justify-center gap-2 rounded-2xl border border-slate-300 bg-white px-6 py-3 text-sm font-bold text-slate-700 transition hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-slate-600"
        >
          <ArrowForwardRoundedIcon fontSize="small" />
          مرحله قبل (اطلاعات و عکس‌ها)
        </button>

        <button
          type="submit"
          disabled={!isFormValid}
          className={`inline-flex min-h-12 items-center justify-center gap-2 rounded-2xl px-7 py-3 text-sm font-extrabold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600 ${
            isFormValid
              ? "cursor-pointer bg-amber-500 text-slate-950 hover:bg-amber-400"
              : "cursor-not-allowed bg-slate-200 text-slate-500"
          }`}
        >
          مرحله بعد (پیش‌نمایش و تأیید)
          <ArrowBackRoundedIcon fontSize="small" />
        </button>
      </div>
    </form>
  );
}
