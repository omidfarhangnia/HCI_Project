"use client";

import { useEffect, useRef, useState } from "react";
import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";
import CheckCircleRoundedIcon from "@mui/icons-material/CheckCircleRounded";
import LocationOnOutlinedIcon from "@mui/icons-material/LocationOnOutlined";
import CategoryOutlinedIcon from "@mui/icons-material/CategoryOutlined";
import ShieldOutlinedIcon from "@mui/icons-material/ShieldOutlined";
import StarRoundedIcon from "@mui/icons-material/StarRounded";
import CircularProgress from "@mui/material/CircularProgress";
import HideImageOutlinedIcon from "@mui/icons-material/HideImageOutlined";
import type { AdFormData, AdImage } from "../types";
import { CATEGORIES, CONDITIONS } from "./AdAttributesStep";

type AdPreviewStepProps = {
  data: AdFormData;
  onBackAction: () => void;
  onSubmitAction: () => Promise<void> | void;
  isSubmitting?: boolean;
};

function formatPrice(val: string) {
  const num = parseInt(val.replace(/\D/g, ""), 10);
  return isNaN(num) ? "۰" : new Intl.NumberFormat("fa-IR").format(num);
}

function PreviewImage({
  image,
  isMain,
  onClick,
}: {
  image: AdImage;
  isMain: boolean;
  onClick: () => void;
}) {
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const url = URL.createObjectURL(image.file);
    const el = imgRef.current;
    if (el) el.src = url;

    return () => {
      el?.removeAttribute("src");
      URL.revokeObjectURL(url);
    };
  }, [image.file]);

  return (
    <button
      type="button"
      onClick={onClick}
      className={`relative aspect-square overflow-hidden rounded-xl border transition ${
        isMain
          ? "border-amber-500 ring-2 ring-amber-500/30"
          : "border-slate-200 opacity-70 hover:opacity-100"
      }`}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        ref={imgRef}
        alt="پیش‌نمایش تصویر کالا"
        className="h-full w-full object-cover"
      />
      {isMain && (
        <span className="absolute bottom-1 right-1 flex items-center gap-0.5 rounded-md bg-amber-400 px-1.5 py-0.5 text-[9px] font-black text-slate-950">
          <StarRoundedIcon style={{ fontSize: 12 }} />
          اصلی
        </span>
      )}
    </button>
  );
}

function MainPreviewImage({ image }: { image?: AdImage }) {
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    if (!image) return;
    const url = URL.createObjectURL(image.file);
    const el = imgRef.current;
    if (el) el.src = url;

    return () => {
      el?.removeAttribute("src");
      URL.revokeObjectURL(url);
    };
  }, [image]);

  if (!image) {
    return (
      <div className="flex aspect-4/3 w-full flex-col items-center justify-center gap-2 rounded-2xl border border-dashed border-slate-300 bg-slate-50 text-slate-400">
        <HideImageOutlinedIcon style={{ fontSize: 44 }} />
        <span className="text-xs font-bold">بدون تصویر</span>
      </div>
    );
  }

  return (
    <div className="relative aspect-4/3 w-full overflow-hidden rounded-2xl bg-slate-100">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        ref={imgRef}
        alt="تصویر اصلی آگهی"
        className="h-full w-full object-cover"
      />
    </div>
  );
}

export default function AdPreviewStep({
  data,
  onBackAction,
  onSubmitAction,
  isSubmitting = false,
}: AdPreviewStepProps) {
  const [selectedImageId, setSelectedImageId] = useState<string>(
    data.mainImageId || data.images[0]?.id || "",
  );
  const [termsAccepted, setTermsAccepted] = useState(false);

  const selectedImage =
    data.images.find((img) => img.id === selectedImageId) ||
    (data.images.length > 0 ? data.images[0] : undefined);
  const categoryObj = CATEGORIES.find((c) => c.id === data.category);
  const conditionObj = CONDITIONS.find((c) => c.id === data.condition);

  const isPublishReady = termsAccepted && !isSubmitting;

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-lg font-black text-slate-900">
          پیش‌نمایش و انتشار نهایی آگهی
        </h2>
        <p className="mt-2 text-sm leading-7 text-slate-500">
          اطلاعات ثبت‌شده را یک‌بار دیگر مرور کن. پس از انتشار، آگهی در دسترس
          خریداران قرار خواهد گرفت.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-6">
          <MainPreviewImage image={selectedImage} />

          {data.images.length > 1 && (
            <div className="grid grid-cols-4 gap-2.5">
              {data.images.map((img) => (
                <PreviewImage
                  key={img.id}
                  image={img}
                  isMain={img.id === selectedImageId}
                  onClick={() => setSelectedImageId(img.id)}
                />
              ))}
            </div>
          )}
        </div>

        <div className="flex flex-col justify-between space-y-6 lg:col-span-6">
          <div className="space-y-5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1 rounded-xl bg-slate-100 px-3 py-1.5 text-xs font-bold text-slate-700">
                <CategoryOutlinedIcon style={{ fontSize: 16 }} />
                {categoryObj?.label || "نامشخص"}
              </span>

              <span className="inline-flex items-center gap-1 rounded-xl bg-slate-100 px-3 py-1.5 text-xs font-bold text-slate-700">
                <LocationOnOutlinedIcon style={{ fontSize: 16 }} />
                {data.city || "نامشخص"}
              </span>

              <span className="inline-flex items-center gap-1 rounded-xl bg-amber-50 px-3 py-1.5 text-xs font-bold text-amber-900">
                وضعیت: {conditionObj?.label || "نامشخص"}
              </span>
            </div>

            <h3 className="text-xl font-black text-slate-900 leading-8">
              {data.title}
            </h3>

            <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4">
              <div className="text-xs font-bold text-slate-500">قیمت فروش</div>
              <div className="mt-1 flex items-baseline gap-1.5">
                <span className="text-2xl font-black text-slate-900">
                  {formatPrice(data.price)}
                </span>
                <span className="text-xs font-bold text-slate-600">تومان</span>
              </div>
            </div>

            <div>
              <h4 className="text-sm font-bold text-slate-800">
                توضیحات فروشنده
              </h4>
              <p className="mt-2 text-sm leading-7 text-slate-600 whitespace-pre-line">
                {data.description}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 rounded-2xl bg-emerald-50/70 p-3.5 text-emerald-900">
            <ShieldOutlinedIcon className="shrink-0 text-emerald-600" />
            <div className="text-xs leading-6">
              خرید امن «دست‌به‌دست» فعال است؛ وجه پرداختی تا تحویل کامل کالا نزد
              ما به امانت می‌ماند.
            </div>
          </div>
        </div>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-4">
        <label className="flex cursor-pointer items-start gap-3 select-none">
          <input
            type="checkbox"
            checked={termsAccepted}
            onChange={(e) => setTermsAccepted(e.target.checked)}
            className="mt-1 h-4 w-4 rounded text-amber-600 focus:ring-amber-500"
          />
          <span className="text-xs leading-6 text-slate-700">
            صحت تمامی اطلاعات بالا و مالکیت کالا را تأیید می‌کنم و{" "}
            <span className="font-bold text-amber-600">
              قوانین و مقررات خرید و فروش
            </span>{" "}
            در بازارچه دست‌به‌دست را می‌پذیرم.
          </span>
        </label>
      </div>

      <div className="flex flex-col gap-3 border-t border-slate-200 pt-6 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="button"
          onClick={onBackAction}
          disabled={isSubmitting}
          className="cursor-pointer inline-flex min-h-12 items-center justify-center gap-2 rounded-2xl border border-slate-300 bg-white px-6 py-3 text-sm font-bold text-slate-700 transition hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-slate-600 disabled:opacity-50"
        >
          <ArrowForwardRoundedIcon fontSize="small" />
          ویرایش مشخصات و قیمت
        </button>

        <button
          type="button"
          onClick={onSubmitAction}
          disabled={!isPublishReady}
          className={`inline-flex min-h-12 items-center justify-center gap-2 rounded-2xl px-8 py-3 text-sm font-extrabold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600 ${
            isPublishReady
              ? "cursor-pointer bg-amber-500 text-slate-950 hover:bg-amber-400 shadow-md shadow-amber-500/20"
              : "cursor-not-allowed bg-slate-200 text-slate-500"
          }`}
        >
          {isSubmitting ? (
            <>
              <CircularProgress size={18} color="inherit" />
              در حال ثبت آگهی...
            </>
          ) : (
            <>
              <CheckCircleRoundedIcon fontSize="small" />
              تأیید و انتشار آگهی
            </>
          )}
        </button>
      </div>
    </div>
  );
}
