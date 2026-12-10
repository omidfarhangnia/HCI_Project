"use client";

import { useEffect, useState } from "react";
import Drawer from "@mui/material/Drawer";
import Inventory2OutlinedIcon from "@mui/icons-material/Inventory2Outlined";
import FavoriteRoundedIcon from "@mui/icons-material/FavoriteRounded";
import FavoriteBorderRoundedIcon from "@mui/icons-material/FavoriteBorderRounded";
import ChevronLeftRoundedIcon from "@mui/icons-material/ChevronLeftRounded";
import CloseRoundedIcon from "@mui/icons-material/CloseRounded";
import FiberManualRecordRoundedIcon from "@mui/icons-material/FiberManualRecordRounded";
import StorefrontRoundedIcon from "@mui/icons-material/StorefrontRounded";
import CheckCircleRoundedIcon from "@mui/icons-material/CheckCircleRounded";
import DoNotDisturbOnRoundedIcon from "@mui/icons-material/DoNotDisturbOnRounded";
import CalendarMonthRoundedIcon from "@mui/icons-material/CalendarMonthRounded";
import LocationOnOutlinedIcon from "@mui/icons-material/LocationOnOutlined";
import SellOutlinedIcon from "@mui/icons-material/SellOutlined";
import TouchAppOutlinedIcon from "@mui/icons-material/TouchAppOutlined";
import { setFavorite, setListingStatus, useListings } from "./listings";
import type { Listing, ListingStatus } from "./listings";
import { useToast } from "../Toast/Toast";

const statusMeta = {
  active: {
    label: "فعال",
    color: "bg-emerald-50 text-emerald-800 border-emerald-200",
    dot: "text-emerald-500",
    icon: StorefrontRoundedIcon,
    description: "در جستجوها قابل مشاهده است",
  },
  closed: {
    label: "بسته‌شده",
    color: "bg-slate-100 text-slate-700 border-slate-200",
    dot: "text-slate-400",
    icon: DoNotDisturbOnRoundedIcon,
    description: "از دید خریداران پنهان شده است",
  },
  sold: {
    label: "فروخته‌شده",
    color: "bg-amber-100 text-amber-950 border-amber-200",
    dot: "text-amber-500",
    icon: CheckCircleRoundedIcon,
    description: "معامله با موفقیت نهایی شده",
  },
} satisfies Record<
  ListingStatus,
  {
    label: string;
    color: string;
    dot: string;
    icon: React.ElementType;
    description: string;
  }
>;

const statuses = ["active", "closed", "sold"] as const;
const number = new Intl.NumberFormat("fa-IR");
const relative = new Intl.RelativeTimeFormat("fa-IR");
const date = new Intl.DateTimeFormat("fa-IR-u-ca-persian", {
  dateStyle: "long",
  timeStyle: "short",
  timeZone: "Asia/Tehran",
});

function publishedAgo(publishedAt: number, now: number) {
  const minutes = Math.max(0, Math.floor((now - publishedAt) / 60_000));
  if (minutes < 1) return "همین حالا";
  if (minutes < 60) return relative.format(-minutes, "minute");
  if (minutes < 1_440)
    return relative.format(-Math.floor(minutes / 60), "hour");
  return relative.format(-Math.floor(minutes / 1_440), "day");
}

function StatusBadge({ status }: { status: ListingStatus }) {
  const meta = statusMeta[status];

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-bold ${meta.color}`}
    >
      <FiberManualRecordRoundedIcon
        aria-hidden="true"
        className={meta.dot}
        sx={{ fontSize: 8 }}
      />
      {meta.label}
    </span>
  );
}

function ListingDetailContent({
  listing,
  isOwned,
  onChangeStatus,
  onClose,
}: {
  listing: Listing;
  isOwned: boolean;
  onChangeStatus?: (status: ListingStatus) => void;
  onClose?: () => void;
}) {
  const meta = statusMeta[listing.status];
  const StatusIcon = meta.icon;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4">
        <StatusBadge status={listing.status} />
        {onClose && (
          <button
            type="button"
            aria-label="بستن جزئیات"
            onClick={onClose}
            className="grid size-10 place-items-center rounded-xl bg-slate-100 text-slate-700 hover:bg-slate-200 transition"
          >
            <CloseRoundedIcon fontSize="small" aria-hidden="true" />
          </button>
        )}
      </div>

      <div className="space-y-3">
        <h2 className="text-xl font-black text-slate-900 leading-snug">
          {listing.title}
        </h2>
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-xl bg-amber-50 border border-amber-200 px-3 py-1.5 text-base font-black text-amber-950">
            <SellOutlinedIcon sx={{ fontSize: 18 }} />
            {number.format(listing.price)} تومان
          </span>
          <span className="inline-flex items-center gap-1 rounded-xl bg-slate-100 px-3 py-1.5 text-xs font-bold text-slate-700">
            <LocationOnOutlinedIcon sx={{ fontSize: 16 }} />
            {listing.city}
          </span>
        </div>
      </div>

      {listing.description && (
        <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4">
          <span className="block text-xs font-bold text-slate-600 mb-1.5">
            توضیحات آگهی
          </span>
          <p className="whitespace-pre-line text-sm leading-7 text-slate-800">
            {listing.description}
          </p>
        </div>
      )}

      <div className="grid grid-cols-1 gap-3 rounded-2xl border border-slate-200 bg-white p-4">
        <div className="flex items-center gap-3">
          <div className="grid size-10 shrink-0 place-items-center rounded-xl bg-amber-50 text-amber-700">
            <CalendarMonthRoundedIcon fontSize="small" />
          </div>
          <div>
            <span className="block text-xs text-slate-600 font-medium">
              تاریخ و زمان انتشار
            </span>
            <span className="block text-xs font-bold text-slate-900 mt-0.5">
              {date.format(listing.publishedAt)}
            </span>
          </div>
        </div>

        {listing.statusChangedAt !== undefined && (
          <div className="flex items-center gap-3 border-t border-slate-100 pt-3">
            <div className="grid size-10 shrink-0 place-items-center rounded-xl bg-slate-100 text-slate-700">
              <StatusIcon fontSize="small" />
            </div>
            <div>
              <span className="block text-xs text-slate-600 font-medium">
                آخرین تغییر وضعیت
              </span>
              <span className="block text-xs font-bold text-slate-900 mt-0.5">
                {date.format(listing.statusChangedAt)}
              </span>
            </div>
          </div>
        )}
      </div>

      <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 text-xs text-slate-700 space-y-1">
        <span className="font-bold text-slate-900 block">وضعیت فعلی:</span>
        <p>{meta.description}</p>
      </div>

      {isOwned && onChangeStatus && (
        <div className="space-y-2 border-t border-slate-200 pt-4">
          <span className="block text-xs font-bold text-slate-700">
            تغییر وضعیت آگهی
          </span>
          <div className="flex flex-col gap-2">
            {listing.status === "active" && (
              <button
                type="button"
                onClick={() => {
                  onChangeStatus("closed");
                  if (onClose) {
                    onClose();
                  }
                }}
                className="cursor-pointer w-full rounded-xl border border-slate-300 bg-white py-2.5 text-center text-sm font-bold text-slate-700 transition hover:bg-slate-50 hover:border-slate-400 active:scale-[0.99]"
              >
                بستن موقت آگهی
              </button>
            )}
            {listing.status !== "active" && (
              <button
                type="button"
                onClick={() => {
                  onChangeStatus("active");
                  if (onClose) {
                    onClose();
                  }
                }}
                className="cursor-pointer w-full rounded-xl border border-emerald-500 bg-white py-2.5 text-center text-sm font-bold text-emerald-700 transition hover:bg-emerald-50 active:scale-[0.99]"
              >
                فعال‌کردن دوباره
              </button>
            )}
            {listing.status !== "sold" && (
              <button
                type="button"
                onClick={() => {
                  onChangeStatus("sold");
                  if (onClose) {
                    onClose();
                  }
                }}
                className="cursor-pointer w-full rounded-xl bg-amber-500 py-2.5 text-center text-sm font-extrabold text-slate-950 transition hover:bg-amber-600 active:scale-[0.99]"
              >
                ثبت به‌عنوان فروخته‌شده
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default function MyAdsDashboard() {
  const data = useListings();
  const [view, setView] = useState<"owned" | "favorites">("owned");
  const [filter, setFilter] = useState<ListingStatus | null>(null);
  const [sort, setSort] = useState<"newest" | "oldest">("newest");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [drawerOpenMobile, setDrawerOpenMobile] = useState(false);
  const [now, setNow] = useState(Date.now);
  const { showToast } = useToast();

  useEffect(() => {
    const timer = window.setInterval(() => setNow(Date.now()), 30_000);
    return () => window.clearInterval(timer);
  }, []);

  const owned = data?.owned ?? [];
  const favorites = data?.favorites ?? [];

  const baseListings = view === "owned" ? owned : favorites;
  const filteredListings = baseListings
    .filter(
      (item) => view !== "owned" || filter === null || item.status === filter,
    )
    .sort((first, second) =>
      sort === "newest"
        ? second.publishedAt - first.publishedAt
        : first.publishedAt - second.publishedAt,
    );

  useEffect(() => {
    if (filteredListings.length > 0) {
      if (!filteredListings.some((item) => item.id === selectedId)) {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setSelectedId(filteredListings[0].id);
      }
    } else {
      setSelectedId(null);
    }
  }, [view, filter, filteredListings, selectedId]);

  const selectedListing = baseListings.find((item) => item.id === selectedId);

  const totalValue = owned
    .filter((item) => item.status === "active")
    .reduce((sum, item) => sum + item.price, 0);

  function removeFavorite(listing: Listing) {
    setFavorite(listing, false);
    showToast("کالا از علاقه‌مندی‌ها حذف شد.", "success");
  }

  function changeStatus(listing: Listing, status: ListingStatus) {
    setListingStatus(listing.id, status);
    showToast(
      `وضعیت آگهی به «${statusMeta[status].label}» تغییر کرد.`,
      "success",
    );
  }

  function handleSelectListing(listing: Listing) {
    setSelectedId(listing.id);
    if (window.innerWidth < 1024) {
      setDrawerOpenMobile(true);
    }
  }

  return (
    <section
      dir="rtl"
      className="mx-auto w-[min(100%-32px,1200px)] space-y-6 px-4 py-6 sm:px-6 sm:py-8 lg:px-8"
    >
      <header className="relative overflow-hidden rounded-3xl bg-slate-900 p-6 text-white sm:p-8 lg:p-10 shadow-lg">
        <div className="relative z-10 flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div className="space-y-2">
            <h1 className="text-2xl font-black sm:text-3xl lg:text-4xl tracking-tight">
              آگهی‌ها و علاقه‌مندی‌ها
            </h1>
            <p className="text-xs text-slate-300 sm:text-sm max-w-xl leading-relaxed">
              مدیریت آگهی‌های ثبت‌شده، کنترل وضعیت فروش و پیگیری کالاهای
              ذخیره‌شده
            </p>
          </div>
        </div>

        <div className="relative z-10 mt-6 grid grid-cols-2 gap-3 border-t border-slate-800 pt-6 sm:grid-cols-4 lg:gap-4">
          <div className="rounded-2xl bg-slate-800/60 p-3 sm:p-4 backdrop-blur-sm border border-slate-700/50">
            <span className="block text-xs text-slate-400 font-medium">
              کل آگهی‌های من
            </span>
            <span className="mt-1 block text-lg sm:text-2xl font-black text-white">
              {number.format(owned.length)}
            </span>
          </div>
          <div className="rounded-2xl bg-slate-800/60 p-3 sm:p-4 backdrop-blur-sm border border-slate-700/50">
            <span className="block text-xs text-emerald-400 font-medium">
              آگهی‌های فعال
            </span>
            <span className="mt-1 block text-lg sm:text-2xl font-black text-emerald-400">
              {number.format(owned.filter((i) => i.status === "active").length)}
            </span>
          </div>
          <div className="rounded-2xl bg-slate-800/60 p-3 sm:p-4 backdrop-blur-sm border border-slate-700/50">
            <span className="block text-xs text-rose-300 font-medium">
              علاقه‌مندی‌ها
            </span>
            <span className="mt-1 block text-lg sm:text-2xl font-black text-rose-300">
              {number.format(favorites.length)}
            </span>
          </div>
          <div className="rounded-2xl bg-slate-800/60 p-3 sm:p-4 backdrop-blur-sm border border-slate-700/50">
            <span className="block text-xs text-amber-300 font-medium">
              ارزش آگهی های فعال
            </span>
            <span className="mt-1 block text-xs sm:text-lg font-black text-amber-300 truncate">
              {number.format(totalValue)}{" "}
              <span className="text-xs font-normal">تومان</span>
            </span>
          </div>
        </div>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-20 -top-20 size-72 rounded-full bg-amber-500/10 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-20 -bottom-20 size-72 rounded-full bg-slate-700/30 blur-3xl"
        />
      </header>

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div
          role="group"
          aria-label="بخش نمایش"
          className="inline-flex rounded-2xl bg-slate-100 p-1.5 shadow-inner"
        >
          {(
            [
              ["owned", "آگهی‌های من", owned.length],
              ["favorites", "علاقه‌مندی‌ها", favorites.length],
            ] as const
          ).map(([key, label, count]) => (
            <button
              key={key}
              type="button"
              aria-pressed={view === key}
              onClick={() => {
                setView(key);
                setFilter(null);
              }}
              className={`min-h-11 rounded-xl px-5 text-sm font-bold transition flex items-center gap-2 ${
                view === key
                  ? "bg-white text-slate-950 shadow-sm"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              <span>{label}</span>
              {data && (
                <span
                  className={`rounded-full px-2 py-0.5 text-xs ${
                    view === key
                      ? "bg-slate-900 text-white"
                      : "bg-slate-200 text-slate-700"
                  }`}
                >
                  {number.format(count)}
                </span>
              )}
            </button>
          ))}
        </div>

        <div className="flex flex-1 items-center gap-3 sm:max-w-md sm:justify-end">
          <select
            aria-label="ترتیب بر اساس زمان انتشار"
            value={sort}
            onChange={(event) =>
              setSort(event.target.value === "oldest" ? "oldest" : "newest")
            }
            className="min-h-11 rounded-2xl border border-slate-200 bg-white px-3 text-xs font-bold text-slate-700 focus:border-amber-500 focus:outline-none"
          >
            <option value="newest">جدیدترین</option>
            <option value="oldest">قدیمی‌ترین</option>
          </select>
        </div>
      </div>

      {data && view === "owned" && (
        <div
          role="group"
          aria-label="فیلتر وضعیت آگهی"
          className="grid grid-cols-3 gap-3 sm:gap-4"
        >
          {statuses.map((status) => {
            const count = owned.filter((item) => item.status === status).length;
            const meta = statusMeta[status];
            const Icon = meta.icon;
            const isSelected = filter === status;

            return (
              <button
                key={status}
                type="button"
                aria-pressed={isSelected}
                onClick={() =>
                  setFilter((current) => (current === status ? null : status))
                }
                className={`flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 rounded-2xl border p-4 text-start transition duration-150 ${
                  isSelected
                    ? "border-amber-600 bg-amber-50/70 shadow-sm ring-2 ring-amber-500"
                    : "border-slate-200 bg-white hover:border-slate-300 hover:shadow-sm"
                }`}
              >
                <div className="flex flex-col md:flex-row items-center gap-3">
                  <div
                    className={`grid size-11 shrink-0 place-items-center rounded-xl ${
                      isSelected
                        ? "bg-amber-500 text-slate-950"
                        : "bg-slate-100 text-slate-700"
                    }`}
                  >
                    <Icon fontSize="small" />
                  </div>
                  <div className="text-center">
                    <span className="block text-xs font-semibold text-slate-600">
                      {meta.label}
                    </span>
                    <span className="block text-lg sm:text-2xl font-black text-slate-900 mt-0.5">
                      {number.format(count)}
                    </span>
                  </div>
                </div>
                {isSelected && (
                  <span className="hidden sm:inline-block text-xs font-bold text-amber-900 bg-amber-100 px-2.5 py-1 rounded-full">
                    انتخاب‌شده
                  </span>
                )}
              </button>
            );
          })}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 lg:gap-6 items-start">
        <section
          aria-label={
            view === "owned" ? "فهرست آگهی‌های من" : "فهرست علاقه‌مندی‌ها"
          }
          className="lg:col-span-7 rounded-3xl border border-slate-200 bg-white p-4 sm:p-6 shadow-sm"
        >
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
            <div className="flex items-center gap-2">
              <h2 className="text-sm font-black text-slate-900 sm:text-base">
                {view === "owned" ? "آگهی‌های ثبت‌شده" : "کالاهای نشان‌شده"}
              </h2>
              <span className="text-xs text-slate-600">
                ({number.format(filteredListings.length)} مورد)
              </span>
            </div>
            {view === "owned" && filter && (
              <button
                type="button"
                onClick={() => setFilter(null)}
                className="text-xs font-bold text-amber-900 underline underline-offset-4"
              >
                نمایش همه وضعیت‌ها
              </button>
            )}
          </div>

          {!data ? (
            <p
              role="status"
              className="py-12 text-center text-sm text-slate-600"
            >
              در حال خواندن اطلاعات…
            </p>
          ) : filteredListings.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50/50 p-12 text-center text-slate-600">
              <div className="mx-auto grid size-14 place-items-center rounded-2xl bg-slate-100 text-slate-400 mb-3">
                {view === "favorites" ? (
                  <FavoriteBorderRoundedIcon fontSize="medium" />
                ) : (
                  <Inventory2OutlinedIcon fontSize="medium" />
                )}
              </div>
              <p className="text-sm font-bold text-slate-800">
                {view === "favorites"
                  ? "هنوز هیچ کالایی را ذخیره نکرده‌ای."
                  : filter
                    ? "آگهی‌ای با این وضعیت یافت نشد."
                    : "هنوز آگهی‌ای ثبت نکرده‌ای."}
              </p>
              <p className="text-xs text-slate-600 mt-1">
                {view === "favorites"
                  ? "با زدن دکمه قلب روی کارت‌ها، کالاها را برای مقایسه بعدی نگه دار."
                  : "اولین آگهی خود را رایگان منتشر کن و کالایت را به فروش برسان."}
              </p>
            </div>
          ) : (
            <ul className="space-y-2.5">
              {filteredListings.map((listing) => {
                const isSelected = selectedListing?.id === listing.id;

                return (
                  <li
                    key={listing.id}
                    className={`group flex items-center gap-1 rounded-2xl border p-1 transition sm:gap-2 ${
                      isSelected
                        ? "border-amber-500 bg-amber-50/50 shadow-sm"
                        : "border-slate-200 bg-slate-50/70 hover:bg-white hover:border-slate-300 hover:shadow-sm"
                    }`}
                  >
                    <button
                      type="button"
                      aria-haspopup="dialog"
                      onClick={() => handleSelectListing(listing)}
                      className="flex min-w-0 flex-1 items-center justify-between gap-3 rounded-xl p-3 text-start sm:p-4"
                    >
                      <span className="min-w-0">
                        <span className="block truncate text-sm font-bold text-slate-900 group-hover:text-amber-950">
                          {listing.title}
                        </span>
                        <span className="mt-1.5 flex flex-wrap items-center gap-2 text-xs text-slate-600">
                          <span className="font-semibold text-slate-900">
                            {number.format(listing.price)} تومان
                          </span>
                          <span>•</span>
                          <span>{listing.city}</span>
                        </span>
                      </span>

                      <span className="shrink-0 text-end">
                        <StatusBadge status={listing.status} />
                        <time
                          dateTime={new Date(listing.publishedAt).toISOString()}
                          className="mt-1.5 block text-xs text-slate-600 font-medium"
                        >
                          {publishedAgo(listing.publishedAt, now)}
                        </time>
                      </span>

                      <ChevronLeftRoundedIcon
                        aria-hidden="true"
                        className={`text-slate-400 transition group-hover:-translate-x-0.5 ${
                          isSelected ? "text-amber-600" : ""
                        }`}
                        fontSize="small"
                      />
                    </button>

                    {view === "favorites" && (
                      <button
                        type="button"
                        aria-label={`حذف ${listing.title} از علاقه‌مندی‌ها`}
                        onClick={() => removeFavorite(listing)}
                        className="grid size-11 shrink-0 place-items-center rounded-xl text-rose-700 hover:bg-rose-50 transition"
                      >
                        <FavoriteRoundedIcon
                          fontSize="small"
                          aria-hidden="true"
                        />
                      </button>
                    )}
                  </li>
                );
              })}
            </ul>
          )}
        </section>

        <aside className="hidden lg:block lg:col-span-5 sticky top-6">
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            {selectedListing ? (
              <ListingDetailContent
                listing={selectedListing}
                isOwned={view === "owned"}
                onChangeStatus={(status) =>
                  changeStatus(selectedListing, status)
                }
              />
            ) : (
              <div className="rounded-2xl border border-dashed border-slate-200 bg-slate-50/50 p-12 text-center text-slate-600">
                <TouchAppOutlinedIcon
                  className="mx-auto text-slate-400 mb-2"
                  sx={{ fontSize: 36 }}
                />
                <p className="text-sm font-bold text-slate-800">
                  آگهی مورد نظر را انتخاب کنید
                </p>
                <p className="text-xs text-slate-600 mt-1">
                  جزئیات کامل و عملیات تغییر وضعیت در این پنل نمایش داده می‌شود.
                </p>
              </div>
            )}
          </div>
        </aside>
      </div>

      <Drawer
        anchor="left"
        open={drawerOpenMobile && Boolean(selectedListing)}
        onClose={() => setDrawerOpenMobile(false)}
        className="lg:hidden"
        slotProps={{
          paper: {
            dir: "rtl",
            role: "dialog",
            "aria-modal": true,
            "aria-labelledby": "listing-drawer-title",
            sx: { width: "min(100vw, 420px)", p: 3 },
          },
        }}
      >
        {selectedListing && (
          <ListingDetailContent
            listing={selectedListing}
            isOwned={view === "owned"}
            onClose={() => setDrawerOpenMobile(false)}
            onChangeStatus={(status) => changeStatus(selectedListing, status)}
          />
        )}
      </Drawer>
    </section>
  );
}
