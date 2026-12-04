"use client";

import { useState } from "react";
import FavoriteBorderRoundedIcon from "@mui/icons-material/FavoriteBorderRounded";
import FavoriteRoundedIcon from "@mui/icons-material/FavoriteRounded";
import ChatBubbleOutlineRoundedIcon from "@mui/icons-material/ChatBubbleOutlineRounded";
import CheckCircleRoundedIcon from "@mui/icons-material/CheckCircleRounded";
import Link from "next/link";

type Seller = {
  id: number;
  name: string;
  avatar: string;
  joinDate: string;
  responseTime: string;
  isVerified: boolean;
  activeAdsCount: number;
  lastSeen: string;
};

type ProductActionsProps = {
  productId: number;
  productTitle: string;
  productSlug: string;
  seller: Seller;
};

export default function ProductActions({
  productId,
  productTitle,
  productSlug,
  seller,
}: ProductActionsProps) {
  const [isSaved, setIsSaved] = useState(false);
  const [showSavedPulse, setShowSavedPulse] = useState(false);

  const handleToggleSave = () => {
    const nextValue = !isSaved;
    setIsSaved(nextValue);

    if (nextValue) {
      setShowSavedPulse(true);
      setTimeout(() => {
        setShowSavedPulse(false);
      }, 700);
    }
  };

  const chatLink = `/chat?sellerId=${seller.id}&productId=${productId}&slug=${productSlug}`;

  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
      <h2 className="text-lg font-extrabold text-slate-900">اقدامات سریع</h2>

      <div className="mt-4 flex flex-col gap-3 sm:flex-row">
        <Link
          href={chatLink}
          className="inline-flex items-center justify-center gap-2 rounded-2xl bg-amber-500 px-5 py-3 text-sm font-bold text-slate-950 transition hover:bg-amber-400"
        >
          <ChatBubbleOutlineRoundedIcon fontSize="small" />
          گفتگو با فروشنده
        </Link>

        <button
          type="button"
          onClick={handleToggleSave}
          aria-pressed={isSaved}
          className={`relative inline-flex items-center justify-center gap-2 rounded-2xl border px-5 py-3 text-sm font-bold transition ${
            isSaved
              ? "border-rose-200 bg-rose-50 text-rose-600 hover:bg-rose-100"
              : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
          }`}
        >
          <span
            className={`absolute inset-0 rounded-2xl ${
              showSavedPulse ? "animate-ping bg-rose-200/60" : ""
            }`}
          />
          <span className="relative z-10 inline-flex items-center gap-2">
            {isSaved ? (
              <>
                <FavoriteRoundedIcon fontSize="small" />
                ذخیره شده
              </>
            ) : (
              <>
                <FavoriteBorderRoundedIcon fontSize="small" />
                ذخیره در علاقه‌مندی‌ها
              </>
            )}
          </span>
        </button>
      </div>

      <div className="mt-4 min-h-6">
        {isSaved ? (
          <p className="inline-flex items-center gap-2 text-sm font-medium text-emerald-600">
            <CheckCircleRoundedIcon fontSize="small" />
            این آگهی به علاقه‌مندی‌های شما اضافه شده است.
          </p>
        ) : (
          <p className="text-sm text-slate-500">
            اگر هنوز برای خرید مطمئن نیستی، می‌توانی آگهی را ذخیره کنی.
          </p>
        )}
      </div>

      <div className="mt-5 rounded-2xl border border-slate-100 bg-slate-50 p-4">
        <p className="text-xs font-bold text-slate-500">آماده‌سازی شروع گفتگو</p>
        <p className="mt-2 text-sm leading-7 text-slate-600">
          با انتخاب گزینه «گفتگو با فروشنده»، کاربر وارد صفحه چت می‌شود و اطلاعات
          مربوط به این آگهی و فروشنده به‌صورت اولیه برای شروع مذاکره در دسترس قرار می‌گیرد.
        </p>
        <div className="mt-3 rounded-xl bg-white px-3 py-2 text-xs text-slate-500">
          <span className="font-bold text-slate-700">پیش‌فرض چت:</span>{" "}
          گفتگو درباره «{productTitle}» با فروشنده «{seller.name}»
        </div>
      </div>
    </div>
  );
}
