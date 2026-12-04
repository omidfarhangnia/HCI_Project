"use client";

import { useState } from "react";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import PhotoCameraIcon from "@mui/icons-material/PhotoCamera";

type ProductGalleryProps = {
  images: string[];
  title: string;
};

export default function ProductGallery({ images, title }: ProductGalleryProps) {
  const [currentIndex, setCurrentIndex] = useState(0);

  const safeImages = images && images.length > 0 ? images : [""];

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % safeImages.length);
  };

  const handlePrev = () => {
    setCurrentIndex(
      (prev) => (prev - 1 + safeImages.length) % safeImages.length,
    );
  };

  return (
    <div className="space-y-4">
      <div className="relative group flex aspect-4/3 items-center justify-center overflow-hidden rounded-3xl border border-slate-200 bg-linear-to-br from-slate-100 to-slate-200 shadow-sm">
        <div className="flex flex-col items-center justify-center text-slate-400 gap-2">
          <PhotoCameraIcon className="w-12 h-12 text-slate-300 animate-pulse" />
          <span className="text-sm font-semibold text-slate-500">
            {title} - تصویر {currentIndex + 1}
          </span>
        </div>

        <div className="absolute top-4 right-4 rounded-full bg-slate-900/60 backdrop-blur-md px-3 py-1 text-xs font-bold text-white">
          {currentIndex + 1} / {safeImages.length}
        </div>

        {safeImages.length > 1 && (
          <>
            <button
              onClick={handlePrev}
              aria-label="تصویر قبلی"
              className="absolute right-3 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full bg-white/80 text-slate-800 shadow-md backdrop-blur-sm transition hover:bg-white hover:scale-105"
            >
              <ChevronRightIcon className="w-6 h-6" />
            </button>

            <button
              onClick={handleNext}
              aria-label="تصویر بعدی"
              className="absolute left-3 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full bg-white/80 text-slate-800 shadow-md backdrop-blur-sm transition hover:bg-white hover:scale-105"
            >
              <ChevronLeftIcon className="w-6 h-6" />
            </button>
          </>
        )}
      </div>

      <div className="grid grid-cols-6 gap-3 sm:grid-cols-4">
        {safeImages.map((_, index) => {
          const isSelected = currentIndex === index;
          return (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={`relative cursor-pointer flex aspect-square items-center justify-center rounded-2xl border bg-white text-xs font-bold transition-all duration-200 overflow-hidden shadow-xs ${
                isSelected
                  ? "border-amber-500 ring-2 ring-amber-400/50 shadow-md scale-[1.02]"
                  : "border-slate-200 text-slate-400 hover:border-slate-300 hover:bg-slate-50"
              }`}
            >
              <div className="flex flex-col items-center gap-1">
                <span
                  className={`text-xs ${isSelected ? "text-amber-600 font-extrabold" : "text-slate-500"}`}
                >
                  عکس {index + 1}
                </span>
              </div>
              {isSelected && (
                <div className="absolute inset-x-0 bottom-0 h-1 bg-amber-500" />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
