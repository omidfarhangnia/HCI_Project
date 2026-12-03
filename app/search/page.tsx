"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import SearchRoundedIcon from "@mui/icons-material/SearchRounded";
import FilterListRoundedIcon from "@mui/icons-material/FilterListRounded";
import CloseRoundedIcon from "@mui/icons-material/CloseRounded";
import Inventory2RoundedIcon from "@mui/icons-material/Inventory2Rounded";
import PhotoIcon from "@mui/icons-material/Photo";
import LocationOnRoundedIcon from "@mui/icons-material/LocationOnRounded";
import DevicesRounded from "@mui/icons-material/DevicesRounded";
import KitchenRounded from "@mui/icons-material/KitchenRounded";
import DirectionsCarRounded from "@mui/icons-material/DirectionsCarRounded";
import CheckroomRounded from "@mui/icons-material/CheckroomRounded";
import MenuBookRounded from "@mui/icons-material/MenuBookRounded";
import HandymanRounded from "@mui/icons-material/HandymanRounded";
import { MockProducts } from "@/data/search/data";

const CATEGORIES = [
  { id: "all", title: "همه دسته‌ها", icon: Inventory2RoundedIcon },
  { id: "digital", title: "کالای دیجیتال", icon: DevicesRounded },
  { id: "home", title: "خانه و آشپزخانه", icon: KitchenRounded },
  { id: "vehicles", title: "وسایل نقلیه", icon: DirectionsCarRounded },
  { id: "fashion", title: "مد و پوشاک", icon: CheckroomRounded },
  { id: "books", title: "کتاب و سرگرمی", icon: MenuBookRounded },
  { id: "tools", title: "ابزار و تجهیزات", icon: HandymanRounded },
];

export default function AdvancedSearchPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [selectedCondition, setSelectedCondition] = useState("all");
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);

  const filteredProducts = useMemo(() => {
    const min = minPrice === "" ? null : Number(minPrice);
    const max = maxPrice === "" ? null : Number(maxPrice);

    const isInvalidPriceRange = min !== null && max !== null && max <= min;

    return MockProducts.filter((product) => {
      const matchesQuery =
        product.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.city.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesCategory =
        selectedCategory === "all" || product.category === selectedCategory;

      const matchesPrice = isInvalidPriceRange
        ? min === null || product.price >= min
        : (min === null || product.price >= min) &&
          (max === null || product.price <= max);

      const matchesCondition =
        selectedCondition === "all" || product.condition === selectedCondition;

      return (
        matchesQuery && matchesCategory && matchesPrice && matchesCondition
      );
    });
  }, [searchQuery, selectedCategory, minPrice, maxPrice, selectedCondition]);

  const formatPrice = (value: string | number): string => {
    const digits = String(value).replace(/\D/g, "");
    return digits ? Number(digits).toLocaleString("en-US") : "";
  };

  const handlePriceChange =
    (setter: (value: string) => void) =>
    (e: React.ChangeEvent<HTMLInputElement>) => {
      setter(e.target.value.replace(/\D/g, ""));
    };

  const handleResetFilters = () => {
    setSearchQuery("");
    setSelectedCategory("all");
    setMinPrice("");
    setMaxPrice("");
    setSelectedCondition("all");
  };

  const hasStartedSearching =
    searchQuery.trim() !== "" ||
    selectedCategory !== "all" ||
    minPrice !== "" ||
    maxPrice !== "" ||
    selectedCondition !== "all";

  return (
    <main
      dir="rtl"
      className="min-h-screen bg-slate-50 font-vazir text-slate-950 pb-16"
    >
      <div className="flex items-center justify-between rounded-2xl border border-slate-200 bg-white p-3 shadow-xs lg:hidden mt-4 mx-4">
        <button
          onClick={() => setIsMobileFilterOpen(true)}
          className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-amber-500 px-4 py-2 text-xs font-bold text-white shadow-xs transition-colors hover:bg-amber-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-500"
        >
          <FilterListRoundedIcon fontSize="small" />
          <span>فیلترهای پیشرفته</span>
        </button>

        {hasStartedSearching && (
          <span className="text-xs font-bold text-slate-700">
            <span className="text-amber-600 font-extrabold">
              {filteredProducts.length}
            </span>{" "}
            آگهی
          </span>
        )}
      </div>

      <div className="mx-auto max-w-7xl px-4 pt-6 sm:px-6">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-4">
          <aside className="hidden lg:block lg:col-span-1 space-y-6">
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sticky top-20">
              <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                <h2 className="flex items-center gap-2 text-sm font-extrabold text-slate-900">
                  <FilterListRoundedIcon
                    fontSize="small"
                    className="text-amber-500"
                  />
                  فیلترهای جستجو
                </h2>
                <button
                  onClick={handleResetFilters}
                  className="text-xs cursor-pointer font-bold text-rose-600 hover:underline"
                >
                  حذف فیلترها
                </button>
              </div>

              <div className="mt-5 space-y-2">
                <label
                  htmlFor="search-input"
                  className="text-xs font-bold text-slate-700"
                >
                  جستجو در عنوان
                </label>
                <div className="relative">
                  <input
                    id="search-input"
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="مثلا: جاروبرقی..."
                    className="w-full rounded-xl border border-slate-300 bg-slate-50 py-2.5 pr-9 pl-3 text-xs font-medium text-slate-900 placeholder-slate-400 focus:border-amber-500 focus:bg-white focus:outline-none"
                  />
                  <SearchRoundedIcon
                    fontSize="small"
                    className="absolute right-3 top-3 text-slate-400"
                  />
                </div>
              </div>

              <div className="mt-6 space-y-3 border-t border-slate-100 pt-5">
                <span className="text-xs font-bold text-slate-700">
                  محدوده قیمت (تومان)
                </span>
                <div className="space-y-2">
                  <input
                    type="text"
                    inputMode="numeric"
                    value={formatPrice(minPrice)}
                    onChange={handlePriceChange(setMinPrice)}
                    placeholder="حداقل قیمت"
                    className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 text-xs font-medium text-slate-900 placeholder-slate-400 focus:border-amber-500 focus:bg-white focus:outline-none"
                  />

                  <input
                    type="text"
                    inputMode="numeric"
                    value={formatPrice(maxPrice)}
                    onChange={handlePriceChange(setMaxPrice)}
                    placeholder="حداکثر قیمت"
                    className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 text-xs font-medium text-slate-900 placeholder-slate-400 focus:border-amber-500 focus:bg-white focus:outline-none"
                  />
                </div>
              </div>

              <div className="mt-6 space-y-2 border-t border-slate-100 pt-5">
                <label className="text-xs font-bold text-slate-700">
                  وضعیت کالا
                </label>

                <div className="relative">
                  <select
                    value={selectedCondition}
                    onChange={(e) => setSelectedCondition(e.target.value)}
                    className="w-full appearance-none rounded-xl border border-slate-300 bg-slate-50 py-2.5 pr-3 pl-9 text-xs font-medium text-slate-900 focus:border-amber-500 focus:bg-white focus:outline-none transition-colors"
                  >
                    <option value="all">همه وضعیت‌ها</option>
                    <option value="نو">نو</option>
                    <option value="در حد نو">در حد نو</option>
                    <option value="کارکرده">کارکرده</option>
                  </select>

                  <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3 text-slate-500">
                    <svg
                      className="h-4 w-4"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M19 9l-7 7-7-7"
                      />
                    </svg>
                  </div>
                </div>
              </div>

              <div className="mt-6 space-y-2 border-t border-slate-100 pt-5">
                <span className="text-xs font-bold text-slate-700">
                  دسته‌بندی‌ها
                </span>
                <div className="space-y-1 mt-2">
                  {CATEGORIES.map((cat) => {
                    const CatIcon = cat.icon;
                    const isSelected = selectedCategory === cat.id;
                    return (
                      <button
                        key={cat.id}
                        onClick={() => setSelectedCategory(cat.id)}
                        className={`w-full flex items-center gap-2.5 rounded-xl px-3 py-2 text-xs font-bold transition-colors ${
                          isSelected
                            ? "bg-amber-500 text-white"
                            : "text-slate-700 hover:bg-slate-100"
                        }`}
                      >
                        <CatIcon fontSize="small" />
                        <span>{cat.title}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </aside>

          <div className="lg:col-span-3 space-y-4">
            {hasStartedSearching && (
              <div className="flex items-center justify-between rounded-2xl border border-slate-200 bg-white px-5 py-4 shadow-xs">
                <span className="text-xs font-bold text-slate-700">
                  نتایج جستجو:{" "}
                  <span className="text-amber-600 font-extrabold">
                    {filteredProducts.length}
                  </span>{" "}
                  آگهی یافت شد
                </span>

                {(searchQuery ||
                  selectedCategory !== "all" ||
                  minPrice ||
                  maxPrice ||
                  selectedCondition !== "all") && (
                  <button
                    onClick={handleResetFilters}
                    className="inline-flex cursor-pointer items-center gap-1 text-xs font-bold text-rose-600 hover:underline"
                  >
                    <CloseRoundedIcon fontSize="small" />
                    پاکسازی فیلترها
                  </button>
                )}
              </div>
            )}

            {filteredProducts.length > 0 ? (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {filteredProducts.map((product) => (
                  <Link
                    href={`/product/${product.slug}`}
                    key={product.id}
                    className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-4 shadow-xs transition-all hover:-translate-y-1 hover:shadow-md"
                  >
                    <div>
                      <div className="relative flex h-44 w-full items-center justify-center rounded-xl bg-slate-100 text-slate-400 group-hover:bg-amber-50 group-hover:text-amber-600 transition-colors">
                        <PhotoIcon sx={{ fontSize: 48 }} />
                        <span className="absolute top-3 right-3 rounded-lg bg-white/90 px-2.5 py-1 text-[10px] font-bold text-slate-700 shadow-xs backdrop-blur-xs">
                          {product.categoryLabel}
                        </span>
                        <span className="absolute bottom-3 left-3 rounded-lg bg-slate-900/80 px-2.5 py-1 text-[10px] font-bold text-white backdrop-blur-xs">
                          {product.condition}
                        </span>
                      </div>

                      <div className="mt-4">
                        <h3 className="text-sm font-extrabold text-slate-900 line-clamp-1 group-hover:text-amber-600 transition-colors">
                          {product.title}
                        </h3>

                        <div className="mt-2 flex items-center justify-between text-xs text-slate-500">
                          <span className="flex items-center gap-1">
                            <LocationOnRoundedIcon
                              fontSize="small"
                              className="text-slate-400"
                            />
                            {product.city}
                          </span>
                          <span>{product.createdAt}</span>
                        </div>
                      </div>
                    </div>

                    <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-3">
                      <span className="text-sm font-extrabold text-slate-900">
                        {product.price.toLocaleString("fa-IR")}{" "}
                        <span className="text-[10px] text-slate-500">
                          تومان
                        </span>
                      </span>

                      <span className="text-xs font-bold text-amber-600 group-hover:translate-x-1 transition-transform">
                        جزئیات &larr;
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center rounded-3xl border border-slate-200 bg-white p-12 text-center shadow-xs">
                <div className="flex size-16 items-center justify-center rounded-2xl bg-amber-50 text-amber-600">
                  <SearchRoundedIcon sx={{ fontSize: 32 }} />
                </div>
                <h3 className="mt-4 text-base font-extrabold text-slate-900">
                  هیچ آگهی با این مشخصات یافت نشد!
                </h3>
                <p className="mt-2 text-xs leading-6 text-slate-500 max-w-sm">
                  پیشنهاد می‌کنیم عبارت جستجو را تغییر دهید یا فیلترهای قیمت و
                  دسته‌بندی را بازتر کنید.
                </p>
                <button
                  onClick={handleResetFilters}
                  className="mt-6 rounded-xl bg-amber-500 px-5 py-2.5 text-xs font-bold text-white transition-colors hover:bg-amber-600"
                >
                  حذف همه فیلترها و نمایش همه آگهی‌ها
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {isMobileFilterOpen && (
        <div className="fixed inset-0 z-50 flex bg-slate-950/60 backdrop-blur-xs lg:hidden">
          <div className="ml-auto flex h-full w-full max-w-xs flex-col bg-white p-6 shadow-xl overflow-y-auto">
            <div className="flex flex-col pb-4 border-b border-slate-100">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <h2 className="text-sm font-extrabold text-slate-900">
                    فیلترها
                  </h2>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-bold text-emerald-700">
                    <span className="size-1.5 rounded-full bg-emerald-500 animate-pulse" />
                    اعمال آنی
                  </span>
                </div>

                <button
                  onClick={() => setIsMobileFilterOpen(false)}
                  className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700 transition-colors"
                  aria-label="بستن فیلترها"
                >
                  <CloseRoundedIcon fontSize="small" />
                </button>
              </div>
              <div className="bg-amber-50/60 p-2 border-b border-amber-100/50">
                <p className="text-[11px] text-amber-800 font-medium">
                  هر تغییری که ایجاد کنی، خودکار روی لیست آگهی‌ها اعمال می‌شه.
                </p>
              </div>
            </div>

            <div className="space-y-5">
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700">
                  جستجو در عنوان
                </label>
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="عبارت مورد نظر..."
                  className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 text-xs font-medium text-slate-900 focus:outline-none focus:border-amber-500"
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-700">
                  محدوده قیمت (تومان)
                </label>
                <input
                  type="number"
                  value={minPrice}
                  onChange={(e) => setMinPrice(e.target.value)}
                  placeholder="حداقل قیمت"
                  className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 text-xs font-medium text-slate-900 focus:outline-none"
                />
                <input
                  type="number"
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(e.target.value)}
                  placeholder="حداکثر قیمت"
                  className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 text-xs font-medium text-slate-900 focus:outline-none"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700">
                  وضعیت کالا
                </label>
                <select
                  value={selectedCondition}
                  onChange={(e) => setSelectedCondition(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 text-xs font-medium text-slate-900 focus:outline-none"
                >
                  <option value="all">همه وضعیت‌ها</option>
                  <option value="نو">نو</option>
                  <option value="در حد نو">در حد نو</option>
                  <option value="کارکرده">کارکرده</option>
                  <option value="نیاز به تعمیر">نیاز به تعمیر</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-700">
                  دسته‌بندی
                </label>
                <div className="space-y-1">
                  {CATEGORIES.map((cat) => (
                    <button
                      key={cat.id}
                      onClick={() => setSelectedCategory(cat.id)}
                      className={`w-full text-right px-3 py-2 rounded-xl text-xs font-bold ${
                        selectedCategory === cat.id
                          ? "bg-amber-500 text-white"
                          : "text-slate-700 bg-slate-50 hover:bg-slate-100"
                      }`}
                    >
                      {cat.title}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
