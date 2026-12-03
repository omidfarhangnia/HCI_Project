import Link from "next/link";
import AddRoundedIcon from "@mui/icons-material/AddRounded";
import SearchRoundedIcon from "@mui/icons-material/SearchRounded";
import MenuRoundedIcon from "@mui/icons-material/MenuRounded";
import { landingData } from "@/data/landing/data";
import logo from "@/public/image/logo/logo.jpg";
import Image from "next/image";

const { brand, routes, header } = landingData;

export function SearchForm({ className = "" }: { className?: string }) {
  return (
    <form
      action={routes.search}
      method="get"
      role="search"
      className={`flex h-11 items-center gap-2.5 rounded-lg border border-slate-300 bg-slate-50 ps-3.5 text-slate-500 focus-within:border-amber-700 focus-within:outline focus-within:outline-offset-1 focus-within:outline-amber-200 ${className}`}
    >
      <input
        type="search"
        name="q"
        aria-label={header.searchLabel}
        placeholder={header.searchPlaceholder}
        className="h-full w-full min-w-0 border-0 bg-transparent text-sm font-inherit text-slate-800 placeholder:text-slate-500 focus:outline-none"
      />

      <button
        type="submit"
        aria-label={header.searchLabel}
        className="grid h-10.5 w-8 md:w-11 flex-none cursor-pointer place-items-center rounded-[7px] border-0 bg-transparent text-slate-700 transition-colors hover:bg-slate-200 focus-visible:outline focus-visible:outline-offset-[3px] focus-visible:outline-amber-700"
      >
        <SearchRoundedIcon aria-hidden="true" fontSize="small" />
      </button>
    </form>
  );
}

export default function Header() {
  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white">
      <div className="mx-auto flex min-h-19 w-[min(100%-32px,1200px)] sm:w-[min(100%-40px,1200px)] items-center justify-between gap-7 lg:justify-start">
        <Link
          href={routes.home}
          className="inline-flex flex-none items-center gap-1.5 text-slate-900 no-underline focus-visible:outline focus-visible:outline-offset-[3px] focus-visible:outline-amber-700"
          aria-label={`${brand.name}، صفحه اصلی`}
        >
          <span
            className="grid h-10.5 w-10.5 place-items-center rounded-lg bg-slate-50 text-[11px] text-slate-500"
            aria-hidden="true"
          >
            <Image
              src={logo}
              alt="لوگو سامانه دست به دست"
              width={100}
              height={60}
            />
          </span>
          <span className="whitespace-nowrap text-[19px] font-extrabold">
            {brand.name}
          </span>
        </Link>

        <SearchForm className="mx-auto hidden max-w-112.5 flex-1 lg:flex" />

        <nav
          className="hidden flex-none items-center gap-5 lg:flex"
          aria-label="ناوبری اصلی"
        >
          <Link
            href={routes.search}
            className="px-1 py-2 text-sm font-semibold text-slate-700 no-underline transition-colors hover:text-amber-700 focus-visible:outline focus-visible:outline-offset-[3px] focus-visible:outline-amber-700"
          >
            آگهی‌ها
          </Link>
          <Link
            href={routes.login}
            className="px-1 py-2 text-sm font-semibold text-slate-700 no-underline transition-colors hover:text-amber-700 focus-visible:outline focus-visible:outline-offset-[3px] focus-visible:outline-amber-700"
          >
            {header.loginLabel}
          </Link>
          <Link
            href={routes.createListing}
            className="inline-flex min-h-11 items-center justify-center gap-1.75 rounded-lg bg-amber-500 px-4 py-2.25 text-sm font-bold text-slate-900 no-underline transition-colors hover:bg-amber-400 focus-visible:outline focus-visible:outline-offset-[3px] focus-visible:outline-amber-700"
          >
            <AddRoundedIcon aria-hidden="true" fontSize="small" />
            {header.createLabel}
          </Link>
        </nav>

        <details className="relative block lg:hidden [&>summary::-webkit-details-marker]:hidden">
          <summary
            aria-label="باز کردن منوی ناوبری"
            className="grid h-11 w-11 cursor-pointer place-items-center list-none rounded-lg hover:bg-slate-100 focus-visible:outline focus-visible:outline-offset-[3px] focus-visible:outline-amber-700"
          >
            <MenuRoundedIcon aria-hidden="true" />
          </summary>

          <nav
            className="absolute left-0 top-[calc(100%+16px)] flex w-[min(320px,calc(100vw-40px))] flex-col gap-3.5 rounded-lg border border-slate-300 bg-white p-4 shadow-[0_12px_30px_rgba(15,23,42,0.13)]"
            aria-label="ناوبری موبایل"
          >
            <SearchForm />

            <Link
              href={routes.search}
              className="text-sm text-slate-700 no-underline hover:text-amber-700"
            >
              آگهی‌ها
            </Link>
            <Link
              href={routes.login}
              className="text-sm text-slate-700 no-underline hover:text-amber-700"
            >
              {header.loginLabel}
            </Link>
            <Link
              href={routes.saved}
              className="text-sm text-slate-700 no-underline hover:text-amber-700"
            >
              ذخیره‌شده‌ها
            </Link>
            <Link
              href={routes.createListing}
              className="inline-flex min-h-11 items-center justify-center gap-1.75 rounded-lg bg-amber-500 px-4 py-2.25 text-sm font-bold text-slate-900 no-underline transition-colors hover:bg-amber-400"
            >
              <AddRoundedIcon aria-hidden="true" fontSize="small" />
              {header.createLabel}
            </Link>
          </nav>
        </details>
      </div>
    </header>
  );
}
