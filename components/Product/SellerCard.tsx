import VerifiedRoundedIcon from "@mui/icons-material/VerifiedRounded";
import AccessTimeRoundedIcon from "@mui/icons-material/AccessTimeRounded";
import StorefrontRoundedIcon from "@mui/icons-material/StorefrontRounded";
import PersonOutlineRoundedIcon from "@mui/icons-material/PersonOutlineRounded";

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

type SellerCardProps = {
  seller: Seller;
};

export default function SellerCard({ seller }: SellerCardProps) {
  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
      <h2 className="text-lg font-extrabold text-slate-900">اطلاعات فروشنده</h2>

      <div className="mt-5 flex items-start gap-4">
        <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-slate-100 text-slate-500">
          <PersonOutlineRoundedIcon />
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="text-base font-extrabold text-slate-900">
              {seller.name}
            </h3>

            {seller.isVerified && (
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-bold text-emerald-700">
                <VerifiedRoundedIcon style={{ fontSize: 16 }} />
                فروشنده تأییدشده
              </span>
            )}
          </div>

          <p className="mt-2 text-sm text-slate-500">{seller.joinDate}</p>
          <p className="mt-1 text-sm text-slate-500">{seller.lastSeen}</p>
        </div>
      </div>

      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        <div className="rounded-2xl bg-slate-50 px-4 py-3">
          <div className="flex items-center gap-2 text-sm text-slate-700">
            <AccessTimeRoundedIcon
              style={{ fontSize: 18 }}
              className="text-slate-400"
            />
            <span className="font-medium">زمان پاسخ‌گویی</span>
          </div>
          <p className="mt-2 text-sm font-bold text-slate-900">
            {seller.responseTime}
          </p>
        </div>

        <div className="rounded-2xl bg-slate-50 px-4 py-3">
          <div className="flex items-center gap-2 text-sm text-slate-700">
            <StorefrontRoundedIcon
              style={{ fontSize: 18 }}
              className="text-slate-400"
            />
            <span className="font-medium">آگهی‌های فعال</span>
          </div>
          <p className="mt-2 text-sm font-bold text-slate-900">
            {seller.activeAdsCount} آگهی
          </p>
        </div>
      </div>
    </div>
  );
}
