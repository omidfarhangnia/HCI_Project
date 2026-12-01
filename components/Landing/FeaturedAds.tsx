"use client";

import { useState, useRef } from "react";
import Link from "next/link";
import BookmarkBorderRoundedIcon from "@mui/icons-material/BookmarkBorderRounded";
import BookmarkRoundedIcon from "@mui/icons-material/BookmarkRounded";
import LocationOnOutlinedIcon from "@mui/icons-material/LocationOnOutlined";
import AccessTimeOutlinedIcon from "@mui/icons-material/AccessTimeOutlined";
import ChevronRightRoundedIcon from "@mui/icons-material/ChevronRightRounded";
import ChevronLeftRoundedIcon from "@mui/icons-material/ChevronLeftRounded";
import { landingData } from "@/data/landing/data";
import Image from "next/image";

const { featuredSection } = landingData;

export default function FeaturedAds() {
  const [savedAds, setSavedAds] = useState<Record<string, boolean>>(() => {
    const initial: Record<string, boolean> = {};
    featuredSection.items.forEach((item) => {
      initial[item.id] = item.isSaved;
    });
    return initial;
  });

  const sliderRef = useRef<HTMLDivElement>(null);

  const toggleSave = (id: string, e: React.MouseEvent) => {
    e.preventDefault();
    setSavedAds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const scroll = (direction: "left" | "right") => {
    if (sliderRef.current) {
      const { scrollLeft, clientWidth } = sliderRef.current;
      const scrollAmount = clientWidth * 0.75;
      sliderRef.current.scrollTo({
        left:
          direction === "left"
            ? scrollLeft - scrollAmount
            : scrollLeft + scrollAmount,
        behavior: "smooth",
      });
    }
  };

  return (
    <section
      className="py-16 bg-white border-b border-slate-200"
      aria-labelledby="featured-heading"
    >
      <div className="mx-auto w-[min(100%-32px,1200px)] sm:w-[min(100%-40px,1200px)]">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4">
          <div>
            <h2
              id="featured-heading"
              className="text-2xl sm:text-3xl font-extrabold text-slate-900"
            >
              {featuredSection.title}
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              {featuredSection.subtitle}
            </p>
          </div>

          <div className="flex items-center gap-2 self-end sm:self-auto">
            <button
              onClick={() => scroll("right")}
              aria-label="آگهی‌های قبلی"
              className="w-11 h-11 rounded-full border border-slate-300 bg-white flex items-center justify-center text-slate-700 hover:bg-slate-100 hover:border-slate-400 transition-colors focus-visible:outline focus-visible:outline-amber-600"
            >
              <ChevronRightRoundedIcon />
            </button>
            <button
              onClick={() => scroll("left")}
              aria-label="آگهی‌های بعدی"
              className="w-11 h-11 rounded-full border border-slate-300 bg-white flex items-center justify-center text-slate-700 hover:bg-slate-100 hover:border-slate-400 transition-colors focus-visible:outline focus-visible:outline-amber-600"
            >
              <ChevronLeftRoundedIcon />
            </button>
          </div>
        </div>

        <div
          ref={sliderRef}
          className="flex gap-5 overflow-x-auto pb-4 snap-x snap-mandatory scrollbar-none focus-visible:outline focus-visible:outline-amber-600 rounded-xl"
          tabIndex={0}
          role="region"
          aria-label="فهرست آگهی‌های برگزیده"
        >
          {featuredSection.items.map((ad) => {
            const isBookmarked = savedAds[ad.id];
            return (
              <Link
                key={ad.id}
                href={`/products/${ad.id}`}
                className="group shrink-0 w-70 sm:w-75 bg-white rounded-2xl border border-slate-200 overflow-hidden snap-start transition-all duration-300 hover:shadow-lg hover:border-amber-400 flex flex-col focus-visible:outline focus-visible:outline-amber-600 focus-visible:outline-offset-2"
              >
                <div className="relative w-full h-48 bg-slate-100 overflow-hidden">
                  <Image
                    src={ad.image}
                    alt={ad.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <button
                    onClick={(e) => toggleSave(ad.id, e)}
                    aria-label={
                      isBookmarked ? "حذف از نشان‌شده‌ها" : "ذخیره آگهی"
                    }
                    className="absolute top-3 left-3 w-10 h-10 rounded-full bg-white/90 backdrop-blur-sm shadow-md flex items-center justify-center text-slate-700 hover:bg-white transition-all hover:scale-105"
                  >
                    {isBookmarked ? (
                      <BookmarkRoundedIcon className="text-amber-500 text-xl" />
                    ) : (
                      <BookmarkBorderRoundedIcon className="text-slate-600 text-xl" />
                    )}
                  </button>
                </div>

                <div className="p-4 flex flex-col grow justify-between">
                  <div>
                    <h3 className="text-sm font-bold text-slate-900 line-clamp-2 group-hover:text-amber-600 transition-colors leading-relaxed">
                      {ad.title}
                    </h3>

                    <div className="mt-3 text-base font-extrabold text-slate-900">
                      {ad.price}
                    </div>
                  </div>

                  <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                    <span className="inline-flex items-center gap-1">
                      <LocationOnOutlinedIcon
                        sx={{ fontSize: 14 }}
                        className="text-slate-400"
                      />
                      {ad.location}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <AccessTimeOutlinedIcon
                        sx={{ fontSize: 14 }}
                        className="text-slate-400"
                      />
                      {ad.timeAgo}
                    </span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
