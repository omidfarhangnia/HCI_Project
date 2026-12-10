"use client";

import Link from "next/link";
import Image from "next/image";
import SearchRoundedIcon from "@mui/icons-material/SearchRounded";
import PostAddRoundedIcon from "@mui/icons-material/PostAddRounded";
import ChatRoundedIcon from "@mui/icons-material/ChatRounded";
import BookmarkRoundedIcon from "@mui/icons-material/BookmarkRounded";
import ArrowBackRoundedIcon from "@mui/icons-material/ArrowBackRounded";
import LogoutRoundedIcon from "@mui/icons-material/LogoutRounded";
import logo from "@/public/image/logo/logo.png";
import { SearchForm } from "@/components/Landing/Header";

const dashboardNavigationCards = [
  {
    id: "search",
    title: "جستجو و فیلتر پیشرفته",
    description: "جستجوی دقیق محصولات، فیلتر بر اساس پارامتر ها.",
    href: "/search",
    icon: SearchRoundedIcon,
    bgColor: "bg-blue-50 text-blue-700",
    borderColor: "hover:border-blue-300",
    accentColor: "text-blue-600",
  },
  {
    id: "wishlist",
    title: "آگهی‌ها و جستجوهای ذخیره‌شده",
    description:
      "مدیریت نشان‌ شده‌ ها، علاقه‌ مندی‌ ها و جستجوهای ذخیره‌ شده برای دسترسی سریع.",
    href: "/dashboard/wishlist",
    icon: BookmarkRoundedIcon,
    bgColor: "bg-purple-50 text-purple-700",
    borderColor: "hover:border-purple-300",
    accentColor: "text-purple-600",
  },
  {
    id: "post-ad",
    title: "ثبت آگهی جدید",
    description: "فرم چند مرحله‌ای ساده و سریع برای انتشار آگهی کالای شما.",
    href: "/dashboard/post-ad",
    icon: PostAddRoundedIcon,
    bgColor: "bg-emerald-50 text-emerald-700",
    borderColor: "hover:border-emerald-300",
    accentColor: "text-emerald-600",
  },
  {
    id: "chat",
    title: "چت و مذاکره درون‌برنامه‌ای",
    description:
      "صندوق پیام‌ ها، گفتگو با خریداران و فروشندگان و توافق روی قیمت نهایی.",
    href: "/dashboard/chat",
    icon: ChatRoundedIcon,
    bgColor: "bg-rose-50 text-rose-700",
    borderColor: "hover:border-rose-300",
    accentColor: "text-rose-600",
  },
];

export default function DashboardPage() {
  return (
    <main
      dir="rtl"
      className="min-h-screen bg-slate-50 font-vazir text-slate-900 pb-16"
    >
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6">
          <Link
            href="/dashboard"
            className="flex items-center gap-3 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-500"
          >
            <Image src={logo} alt="لوگوی دست‌به‌دست" width={90} height={50} />
            <span className="p-1 text-md font-bold text-slate-900">
              پنل کاربری
            </span>
          </Link>

          <SearchForm className="mx-auto hidden max-w-112.5 flex-1 lg:flex" />

          <div className="flex items-center gap-2 md:gap-4">
            <span className="hidden text-sm font-bold text-slate-700 md:inline">
              خوش آمدید، کاربر عزیز
            </span>

            <Link
              href="/search"
              aria-label="جستجو در آگهی‌ها"
              className="flex items-center p-2 justify-center rounded-xl border border-slate-200 bg-white text-slate-700 transition-colors hover:bg-slate-100 hover:text-amber-600 lg:hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-500"
            >
              <SearchRoundedIcon fontSize="small" aria-hidden="true" />
            </Link>

            <Link
              href="/login"
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white p-2 md:px-3.5 md:py-2 text-xs font-bold text-slate-700 transition-colors hover:bg-slate-100 hover:text-red-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-500"
            >
              <LogoutRoundedIcon fontSize="small" aria-hidden="true" />
              <span className="hidden md:inline">خروج از حساب</span>
            </Link>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-4 pt-8 sm:px-6">
        <div className="rounded-3xl border border-slate-200 bg-linear-to-l from-amber-500/10 via-amber-500/5 to-white p-6 sm:p-8 shadow-sm">
          <h1 className="text-xl font-extrabold text-slate-900 sm:text-2xl">
            میانبرهای دسترسی سریع
          </h1>
          <p className="mt-2 text-sm leading-7 text-slate-600 sm:text-base">
            برای جستجوی آگهی‌ها، مدیریت گفتگوها و انتشار آگهی جدید از بخش‌ های
            زیر استفاده کنید.
          </p>
        </div>

        <section className="mt-6 md:mt-8">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            {dashboardNavigationCards.map((card) => {
              const IconComponent = card.icon;

              return (
                <Link
                  key={card.id}
                  href={card.href}
                  className={`group relative flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-md ${card.borderColor} focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-500`}
                >
                  <div>
                    <div className="flex items-center justify-start gap-4">
                      <div
                        className={`flex size-12 items-center justify-center rounded-xl ${card.bgColor}`}
                      >
                        <IconComponent aria-hidden="true" />
                      </div>

                      <h3 className="text-base font-extrabold text-slate-900 group-hover:text-amber-600 transition-colors">
                        {card.title}
                      </h3>
                    </div>

                    <p className="mt-2 text-xs leading-6 text-slate-600">
                      {card.description}
                    </p>

                    <div
                      className={`flex mt-3 mr-auto items-center md:justify-end gap-1 md:opacity-0 text-xs font-bold transition-opacity group-hover:opacity-100 ${card.accentColor}`}
                    >
                      مشاهده صفحه
                      <ArrowBackRoundedIcon
                        fontSize="small"
                        aria-hidden="true"
                      />
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>
      </div>
    </main>
  );
}
