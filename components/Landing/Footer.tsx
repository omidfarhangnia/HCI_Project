import Link from "next/link";
import { landingData } from "@/data/landing/data";
import Image from "next/image";
import logo from "@/public/image/logo/logo.jpg";

const { brand, footer, routes } = landingData;

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-slate-50 text-slate-700">
      <div className="mx-auto grid w-[min(100%-32px,1200px)] grid-cols-1 gap-7 py-10 sm:w-[min(100%-40px,1200px)] md:grid-cols-2 md:gap-12 md:py-14 lg:grid-cols-[1.5fr_1fr_1fr]">
        <div>
          <div className="flex items-center justify-start gap-1">
            <Image
              src={logo}
              alt="لوگو سامانه دست به دست"
              width={60}
              height={30}
            />
            <Link
              href={routes.home}
              className="text-xl font-extrabold text-slate-900 no-underline"
            >
              {footer.heading}
            </Link>
          </div>
          <p className="mt-3 max-w-90 text-sm leading-[1.9]">
            {footer.description}
          </p>
        </div>

        <nav
          aria-label={footer.linksHeading}
          className="flex flex-col items-start gap-2.75"
        >
          <h2 className="mb-1.5 text-[15px] text-slate-900">
            {footer.linksHeading}
          </h2>
          {footer.links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm text-slate-700 no-underline hover:text-amber-700 focus-visible:outline focus-visible:outline-offset-[3px] focus-visible:outline-amber-700"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div>
          <h2 className="mb-1.5 text-[15px] text-slate-900">یادآوری معامله</h2>
          <p className="mt-3 max-w-90 text-sm leading-[1.9]">{footer.note}</p>
        </div>
      </div>

      <div className="mx-auto w-[min(100%-32px,1200px)] text-center border-t border-slate-200 py-4 text-[13px] text-slate-500 sm:w-[min(100%-40px,1200px)]">
        <span>
          © {new Date().getFullYear()} - 1315 کپی هر قسمت از سامانه «
          {brand.name}» تنها با کسب مجوز مکتوب امکان پذیر است.
        </span>
      </div>
    </footer>
  );
}
