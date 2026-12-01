import Link from "next/link";
import DevicesRoundedIcon from "@mui/icons-material/DevicesRounded";
import KitchenRoundedIcon from "@mui/icons-material/KitchenRounded";
import DirectionsCarRoundedIcon from "@mui/icons-material/DirectionsCarRounded";
import CheckroomRoundedIcon from "@mui/icons-material/CheckroomRounded";
import MenuBookRoundedIcon from "@mui/icons-material/MenuBookRounded";
import HandymanRoundedIcon from "@mui/icons-material/HandymanRounded";
import ArrowBackIosNewRoundedIcon from "@mui/icons-material/ArrowBackIosNewRounded";
import { landingData } from "@/data/landing/data";

const { categoriesSection, routes } = landingData;

const iconMap: Record<string, React.ReactNode> = {
  DevicesRounded: <DevicesRoundedIcon className="text-amber-500 text-3xl" />,
  KitchenRounded: <KitchenRoundedIcon className="text-amber-500 text-3xl" />,
  DirectionsCarRounded: (
    <DirectionsCarRoundedIcon className="text-amber-500 text-3xl" />
  ),
  CheckroomRounded: (
    <CheckroomRoundedIcon className="text-amber-500 text-3xl" />
  ),
  MenuBookRounded: <MenuBookRoundedIcon className="text-amber-500 text-3xl" />,
  HandymanRounded: <HandymanRoundedIcon className="text-amber-500 text-3xl" />,
};

export default function Categories() {
  return (
    <section
      className="bg-slate-50 py-14 border-b border-slate-200"
      aria-labelledby="categories-heading"
    >
      <div className="mx-auto w-[min(100%-32px,1200px)] sm:w-[min(100%-40px,1200px)]">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-3">
          <div>
            <h2
              id="categories-heading"
              className="text-2xl sm:text-3xl font-extrabold text-slate-900"
            >
              {categoriesSection.title}
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              {categoriesSection.subtitle}
            </p>
          </div>

          <Link
            href={routes.search}
            className="inline-flex items-center gap-1.5 text-sm font-bold text-amber-600 hover:text-amber-700 transition-colors self-start sm:self-auto"
          >
            همه دسته‌ها
            <ArrowBackIosNewRoundedIcon sx={{ fontSize: 13 }} />
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {categoriesSection.items.map((cat) => (
            <Link
              key={cat.id}
              href={`${routes.search}?category=${cat.slug}`}
              className="group flex flex-col items-center justify-center p-5 bg-white rounded-xl border border-slate-200 text-center transition-all duration-200 hover:-translate-y-1 hover:border-amber-400 hover:shadow-md focus-visible:outline focus-visible:outline-amber-600 focus-visible:outline-offset-2"
            >
              <div className="w-14 h-14 rounded-full bg-amber-50 flex items-center justify-center mb-3 group-hover:bg-amber-100 transition-colors">
                {iconMap[cat.iconName]}
              </div>

              <span className="text-sm font-bold text-slate-800 group-hover:text-amber-700 transition-colors">
                {cat.title}
              </span>

              <span className="mt-1 text-xs text-slate-500">{cat.count}</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
