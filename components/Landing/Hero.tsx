import Link from "next/link";
import ArrowBackRoundedIcon from "@mui/icons-material/ArrowBackRounded";
import LoginRoundedIcon from "@mui/icons-material/LoginRounded";
import { landingData } from "@/data/landing/data";
import Image from "next/image";
import heroSectionImage from "@/public/image/landing/hero_section.jpg";

const { hero, routes } = landingData;

export default function Hero() {
  return (
    <section
      className="relative isolate flex min-h-122.5 items-center overflow-hidden bg-slate-800 text-white sm:min-h-[min(68vh,600px)]"
      aria-labelledby="hero-title"
    >
      <Image
        src={heroSectionImage}
        alt="عکس یک خانه و وسایل آن"
        width={650}
        height={400}
        className="absolute inset-0 -z-20 h-full w-full object-cover object-center"
      />
      <div
        className="absolute inset-0 -z-10 bg-[rgba(15,23,42,0.55)] sm:bg-[linear-gradient(270deg,rgba(15,23,42,0.94)_0%,rgba(15,23,42,0.79)_42%,rgba(15,23,42,0.12)_100%)]"
        aria-hidden="true"
      />

      <div className="mx-auto w-[min(100%-32px,1200px)] py-15 sm:w-[min(100%-40px,1200px)] sm:py-21.5">
        <p className="mb-3.5 text-sm font-bold text-amber-400">
          {hero.eyebrow}
        </p>
        <h1
          id="hero-title"
          className="m-0 max-w-162.5 text-[34px] font-extrabold leading-[1.35] sm:text-[clamp(32px,4rem,56px)]"
        >
          {hero.title}
        </h1>
        <p className="mt-5.5 max-w-142.5 text-sm leading-[1.9] text-slate-200 sm:text-base">
          {hero.description}
        </p>

        <div className="mt-7.5 flex flex-wrap gap-3">
          <Link
            href={routes.search}
            className="inline-flex min-h-11 items-center justify-center gap-1.75 rounded-lg bg-amber-500 px-4 py-2.25 text-sm font-bold text-slate-900 no-underline hover:bg-amber-400 focus-visible:outline focus-visible:outline-offset-[3px] focus-visible:outline-amber-700 max-sm:flex-[1_1_100%]"
          >
            {hero.searchLabel}
            <ArrowBackRoundedIcon aria-hidden="true" fontSize="small" />
          </Link>

          <Link
            href={routes.login}
            className="inline-flex min-h-11 items-center justify-center gap-1.75 rounded-lg border border-slate-300 bg-slate-900/55 px-4 py-2.25 text-sm font-bold text-white no-underline hover:bg-slate-900/85 focus-visible:outline focus-visible:outline-offset-[3px] focus-visible:outline-amber-700 max-sm:flex-[1_1_100%]"
          >
            <LoginRoundedIcon aria-hidden="true" fontSize="small" />
            {hero.loginLabel}
          </Link>
        </div>
      </div>
    </section>
  );
}
