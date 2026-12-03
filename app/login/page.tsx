"use client";

import { useState } from "react";
import Link from "next/link";
import VisibilityOutlinedIcon from "@mui/icons-material/VisibilityOutlined";
import VisibilityOffOutlinedIcon from "@mui/icons-material/VisibilityOffOutlined";
import PersonOutlineRoundedIcon from "@mui/icons-material/PersonOutlineRounded";
import LockOutlinedIcon from "@mui/icons-material/LockOutlined";
import ArrowBackRoundedIcon from "@mui/icons-material/ArrowBackRounded";
import { landingData } from "@/data/landing/data";
import logo from "@/public/image/logo/logo.png";
import Image from "next/image";
import { useToast } from "@/components/Toast/Toast";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [usernameTouched, setUsernameTouched] = useState(false);
  const [passwordTouched, setPasswordTouched] = useState(false);

  const router = useRouter();

  const { showToast } = useToast();

  const validateUsername = (val: string) => {
    if (!val) return "نام کاربری نمی‌تواند خالی باشد.";
    if (val.length < 6) return "نام کاربری باید حداقل ۶ کاراکتر باشد.";
    const englishLettersOnlyRegex = /^[A-Za-z]+$/;
    if (!englishLettersOnlyRegex.test(val)) {
      return "نام کاربری فقط باید شامل حروف انگلیسی باشد (بدون اعداد، فاصله، کاراکتر فارسی یا خاص).";
    }
    return "";
  };

  const validatePassword = (val: string) => {
    if (!val) return "رمز عبور نمی‌تواند خالی باشد.";
    if (val.length < 8) return "رمز عبور باید حداقل ۸ کاراکتر باشد.";

    const hasLower = /[a-z]/.test(val);
    const hasUpper = /[A-Z]/.test(val);
    const hasNumber = /\d/.test(val);
    const hasSpecial = /[^A-Za-z0-9]/.test(val);

    if (!hasLower || !hasUpper || !hasNumber || !hasSpecial) {
      return "رمز عبور باید ترکیبی از حروف بزرگ و کوچک انگلیسی، اعداد و حداقل یک کاراکتر خاص باشد.";
    }
    return "";
  };

  const usernameError = validateUsername(username);
  const passwordError = validatePassword(password);

  const usernameIsValid = usernameTouched && !usernameError;
  const passwordIsValid = passwordTouched && !passwordError;

  const isFormValid = usernameError === "" && passwordError === "";

  const handleClickOnSubmit = () => {
    showToast("ورودت به دست‌به‌دست رو تبریک می‌گیم، خوش اومدی", "success");
    router.push("/dashboard");
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col justify-center py-12 px-4 sm:px-6 lg:px-8 font-vazir">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <div className="text-center">
          <Link href={landingData.routes.home} className="inline-block">
            <span className="text-2xl font-black text-slate-900 tracking-tight">
              <Image
                src={logo}
                alt="لوگو سامانه دست به دست"
                width={100}
                height={60}
              />
            </span>
          </Link>
          <h2 className="mt-4 text-xl sm:text-2xl font-extrabold text-slate-900">
            ورود به حساب کاربری
          </h2>
        </div>

        <div className="mt-8 bg-white py-8 px-6 shadow-sm border border-slate-200 rounded-2xl sm:px-10">
          <div className="space-y-6">
            <div>
              <label
                htmlFor="username"
                className="block text-sm font-bold text-slate-900 mb-2"
              >
                نام کاربری
              </label>
              <div className="relative rounded-xl shadow-sm">
                <div className="absolute inset-y-0 right-0 pr-3.5 flex items-center pointer-events-none text-slate-400">
                  <PersonOutlineRoundedIcon fontSize="small" />
                </div>
                <input
                  id="username"
                  name="username"
                  type="text"
                  autoComplete="username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  onBlur={() => setUsernameTouched(true)}
                  placeholder="مثال: Omidfnia"
                  className={`block w-full pr-11 pl-4 py-3 bg-white text-slate-900 text-sm rounded-xl border transition-colors focus:outline-none focus:ring-2 ${
                    usernameTouched && usernameError
                      ? "border-red-500 focus:ring-red-200 focus:border-red-600"
                      : usernameIsValid
                        ? "border-green-500 focus:ring-green-200 focus:border-green-600"
                        : "border-slate-300 focus:ring-amber-200 focus:border-amber-500"
                  }`}
                />
              </div>

              {usernameTouched && usernameError && (
                <p
                  className="mt-2 text-xs font-medium text-red-600 leading-relaxed"
                  role="alert"
                >
                  {usernameError}
                </p>
              )}
              <p className="mt-1.5 text-xs text-slate-500">
                حداقل ۶ کاراکتر، فقط حروف انگلیسی (بدون فاصله، عدد یا کاراکتر
                خاص).
              </p>
            </div>

            <div>
              <label
                htmlFor="password"
                className="block text-sm font-bold text-slate-900 mb-2"
              >
                رمز عبور
              </label>
              <div className="relative rounded-xl shadow-sm">
                <div className="absolute inset-y-0 right-0 pr-3.5 flex items-center pointer-events-none text-slate-400">
                  <LockOutlinedIcon fontSize="small" />
                </div>
                <input
                  id="password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  onBlur={() => setPasswordTouched(true)}
                  placeholder="••••••••"
                  className={`block w-full pr-11 pl-12 py-3 bg-white text-slate-900 text-sm rounded-xl border transition-colors focus:outline-none focus:ring-2 ${
                    passwordTouched && passwordError
                      ? "border-red-500 focus:ring-red-200 focus:border-red-600"
                      : passwordIsValid
                        ? "border-green-500 focus:ring-green-200 focus:border-green-600"
                        : "border-slate-300 focus:ring-amber-200 focus:border-amber-500"
                  }`}
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={
                    showPassword ? "مخفی کردن رمز عبور" : "نمایش رمز عبور"
                  }
                  className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-400 hover:text-slate-600 transition-colors"
                >
                  {showPassword ? (
                    <VisibilityOffOutlinedIcon fontSize="small" />
                  ) : (
                    <VisibilityOutlinedIcon fontSize="small" />
                  )}
                </button>
              </div>

              {passwordTouched && passwordError && (
                <p
                  className="mt-2 text-xs font-medium text-red-600 leading-relaxed"
                  role="alert"
                >
                  {passwordError}
                </p>
              )}
              <p className="mt-1.5 text-xs text-slate-500">
                حداقل ۸ کاراکتر شامل حروف بزرگ و کوچک، عدد و کاراکتر خاص.
              </p>
            </div>

            <div>
              <button
                disabled={!isFormValid}
                onClick={handleClickOnSubmit}
                className={`w-full flex justify-center items-center py-3.5 px-4 rounded-xl text-sm font-bold shadow-sm transition-all ${
                  isFormValid
                    ? "bg-amber-500 hover:bg-amber-600 text-slate-950 cursor-pointer shadow-amber-500/20"
                    : "bg-slate-200 text-slate-400 cursor-not-allowed"
                }`}
              >
                ورود
              </button>
            </div>
          </div>

          <div className="mt-8 border-t border-slate-200 pt-6">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-right">
              <span className="text-sm text-slate-600">حساب کاربری نداری؟</span>
              <Link
                href={landingData.routes.signup}
                className="inline-flex items-center gap-2 text-sm font-bold text-amber-600 hover:text-amber-700 transition-colors group"
              >
                <span>ثبت‌ نام</span>
                <ArrowBackRoundedIcon
                  fontSize="small"
                  className="transition-transform group-hover:-translate-x-1"
                />
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-6 text-center">
          <Link
            href={landingData.routes.home}
            className="text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors"
          >
            ← بازگشت به صفحه اصلی
          </Link>
        </div>
      </div>
    </div>
  );
}
