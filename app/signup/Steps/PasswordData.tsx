"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import LockRoundedIcon from "@mui/icons-material/LockRounded";
import VisibilityRoundedIcon from "@mui/icons-material/VisibilityRounded";
import VisibilityOffRoundedIcon from "@mui/icons-material/VisibilityOffRounded";
import CheckCircleRoundedIcon from "@mui/icons-material/CheckCircleRounded";
import { SignupFormData } from "../page";
import type { Dispatch, SetStateAction } from "react";
import { useToast } from "@/components/Toast/Toast";
import { useConfetti } from "@/components/Confetti/Confetti";

type PasswordDataProps = {
  updateFieldAction: (field: keyof SignupFormData, value: string) => void;
  formData: SignupFormData;
  setCurrentStepAction: Dispatch<SetStateAction<number>>;
};

function validatePassword(password: string): string {
  if (!password) {
    return "رمز عبور نمی‌تواند خالی باشد.";
  }

  const persianArabicRegex =
    /[\u0600-\u06FF\uFB8A\u067E\u0686\u06AF\u200C\u200D]/;
  if (persianArabicRegex.test(password)) {
    return "رمز عبور نباید شامل حروف یا اعداد فارسی باشد (تنها حروف انگلیسی مجاز است).";
  }

  if (password.length < 8) {
    return "رمز عبور باید حداقل ۸ کاراکتر باشد.";
  }

  if (!/[a-z]/.test(password)) {
    return "رمز عبور باید حداقل شامل یک حرف کوچک انگلیسی (a-z) باشد.";
  }

  if (!/[A-Z]/.test(password)) {
    return "رمز عبور باید حداقل شامل یک حرف بزرگ انگلیسی (A-Z) باشد.";
  }

  if (!/\d/.test(password)) {
    return "رمز عبور باید حداقل شامل یک عدد انگلیسی (0-9) باشد.";
  }

  if (!/[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?~`]/.test(password)) {
    return "رمز عبور باید حداقل شامل یک کاراکتر خاص (مانند @، #، *، $ و ...) باشد.";
  }

  return "";
}

export default function PasswordData({
  updateFieldAction,
  formData,
  setCurrentStepAction,
}: PasswordDataProps) {
  const [passwordTouched, setPasswordTouched] = useState(false);
  const [confirmPasswordTouched, setConfirmPasswordTouched] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const router = useRouter();
  const { showToast } = useToast();
  const { fireConfetti } = useConfetti();

  const passwordError = validatePassword(formData.password || "");

  const confirmPasswordError = !formData.confirmPassword
    ? "تکرار رمز عبور نمی‌تواند خالی باشد."
    : formData.confirmPassword !== formData.password
      ? "تکرار رمز عبور با رمز عبور مطابقت ندارد."
      : "";

  const isStepFourValid = !passwordError && !confirmPasswordError;

  async function handleFinalSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPasswordTouched(true);
    setConfirmPasswordTouched(true);

    if (!isStepFourValid) return;

    setIsSubmitting(true);

    try {
      await new Promise((resolve) => setTimeout(resolve, 800));
      showToast("حساب کاربری شما با موفقیت ساخته شد!", "success");
      fireConfetti();
      router.push("/dashboard");
    } catch {
      showToast("خطایی در ثبت‌ نام رخ داد. لطفاً دوباره تلاش کنید.", "error");
      setIsSubmitting(false);
    }
  }

  return (
    <>
      <h2
        tabIndex={-1}
        className="text-lg font-extrabold text-slate-900 outline-none"
      >
        تعیین رمز عبور
      </h2>

      <p className="mt-2 text-sm leading-7 text-slate-600">
        برای امنیت حساب کاربری خود، یک رمز عبور قوی انتخاب کنید.
      </p>

      <form
        noValidate
        onSubmit={handleFinalSubmit}
        autoComplete="off"
        className="mt-7 space-y-6"
      >
        <div>
          <label
            htmlFor="signup-password"
            className="mb-2 block text-sm font-bold text-slate-900"
          >
            رمز عبور{" "}
            <span className="text-red-600" aria-hidden="true">
              *
            </span>
          </label>
          <div className="relative">
            <span
              className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-slate-400"
              aria-hidden="true"
            >
              <LockRoundedIcon fontSize="small" />
            </span>
            <input
              id="signup-password"
              name="password"
              type={showPassword ? "text" : "password"}
              dir="ltr"
              autoComplete="off"
              value={formData.password}
              onChange={(event) =>
                updateFieldAction("password", event.target.value)
              }
              onBlur={() => setPasswordTouched(true)}
              placeholder="••••••••"
              aria-required="true"
              aria-invalid={passwordTouched && !!passwordError}
              className={`block w-full rounded-xl border bg-white py-3 pr-11 pl-12 text-left text-sm text-slate-900 outline-none transition-colors focus:ring-2 ${
                passwordTouched && passwordError
                  ? "border-red-500 focus:border-red-600 focus:ring-red-200"
                  : passwordTouched && !passwordError
                    ? "border-emerald-600 focus:border-emerald-600 focus:ring-emerald-100"
                    : "border-slate-300 focus:border-amber-500 focus:ring-amber-200"
              }`}
            />
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              aria-label={
                showPassword ? "مخفی کردن رمز عبور" : "نمایش رمز عبور"
              }
              className="absolute inset-y-0 left-3 flex items-center text-slate-400 hover:text-slate-600 focus:outline-none"
            >
              {showPassword ? (
                <VisibilityOffRoundedIcon fontSize="small" />
              ) : (
                <VisibilityRoundedIcon fontSize="small" />
              )}
            </button>
          </div>
          {passwordTouched && passwordError && (
            <p role="alert" className="mt-2 text-xs font-medium text-red-700">
              {passwordError}
            </p>
          )}
          <p className="mt-2 text-xs text-slate-600">
            حداقل ۸ کاراکتر شامل حروف بزرگ و کوچک انگلیسی، اعداد و کاراکترهای
            خاص (مانند @، #، *).
          </p>
        </div>

        <div>
          <label
            htmlFor="signup-confirmpassword"
            className="mb-2 block text-sm font-bold text-slate-900"
          >
            تکرار رمز عبور{" "}
            <span className="text-red-600" aria-hidden="true">
              *
            </span>
          </label>
          <div className="relative">
            <span
              className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-slate-400"
              aria-hidden="true"
            >
              <LockRoundedIcon fontSize="small" />
            </span>
            <input
              id="signup-confirmpassword"
              name="confirmPassword"
              type={showConfirmPassword ? "text" : "password"}
              dir="ltr"
              autoComplete="off"
              value={formData.confirmPassword}
              onChange={(event) =>
                updateFieldAction("confirmPassword", event.target.value)
              }
              onBlur={() => setConfirmPasswordTouched(true)}
              placeholder="••••••••"
              aria-required="true"
              aria-invalid={confirmPasswordTouched && !!confirmPasswordError}
              className={`block w-full rounded-xl border bg-white py-3 pr-11 pl-12 text-left text-sm text-slate-900 outline-none transition-colors focus:ring-2 ${
                confirmPasswordTouched && confirmPasswordError
                  ? "border-red-500 focus:border-red-600 focus:ring-red-200"
                  : confirmPasswordTouched && !confirmPasswordError
                    ? "border-emerald-600 focus:border-emerald-600 focus:ring-emerald-100"
                    : "border-slate-300 focus:border-amber-500 focus:ring-amber-200"
              }`}
            />
            <button
              type="button"
              onClick={() => setShowConfirmPassword((prev) => !prev)}
              aria-label={
                showConfirmPassword
                  ? "مخفی کردن تکرار رمز عبور"
                  : "نمایش تکرار رمز عبور"
              }
              className="absolute inset-y-0 left-3 flex items-center text-slate-400 hover:text-slate-600 focus:outline-none"
            >
              {showConfirmPassword ? (
                <VisibilityOffRoundedIcon fontSize="small" />
              ) : (
                <VisibilityRoundedIcon fontSize="small" />
              )}
            </button>
          </div>
          {confirmPasswordTouched && confirmPasswordError && (
            <p role="alert" className="mt-2 text-xs font-medium text-red-700">
              {confirmPasswordError}
            </p>
          )}
        </div>

        <div className="flex gap-3">
          <button
            type="button"
            onClick={() => setCurrentStepAction(3)}
            disabled={isSubmitting}
            className="w-1/3 cursor-pointer rounded-xl border border-slate-300 px-4 py-3.5 text-sm font-bold text-slate-800 transition-colors hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600"
          >
            بازگشت
          </button>

          <button
            type="submit"
            disabled={!isStepFourValid || isSubmitting}
            className={`flex flex-1 items-center justify-center gap-2 rounded-xl px-4 py-3.5 text-sm font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600 ${
              isStepFourValid && !isSubmitting
                ? "cursor-pointer bg-amber-500 text-slate-950 hover:bg-amber-600"
                : "cursor-not-allowed bg-slate-200 text-slate-500"
            }`}
          >
            {isSubmitting ? (
              <span>در حال ثبت‌ نام...</span>
            ) : (
              <>
                <CheckCircleRoundedIcon fontSize="small" />
                تکمیل ثبت‌ نام و ورود
              </>
            )}
          </button>
        </div>
      </form>
    </>
  );
}
