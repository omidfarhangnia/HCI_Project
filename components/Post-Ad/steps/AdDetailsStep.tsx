"use client";

import { useEffect, useRef, useState } from "react";
import type { ChangeEvent, DragEvent, FormEvent } from "react";
import AddPhotoAlternateOutlinedIcon from "@mui/icons-material/AddPhotoAlternateOutlined";
import DeleteOutlineRoundedIcon from "@mui/icons-material/DeleteOutlineRounded";
import StarRoundedIcon from "@mui/icons-material/StarRounded";
import ArrowBackRoundedIcon from "@mui/icons-material/ArrowBackRounded";
import CheckCircleOutlineRoundedIcon from "@mui/icons-material/CheckCircleOutlineRounded";
import ErrorOutlineRoundedIcon from "@mui/icons-material/ErrorOutlineRounded";
import type { AdFormData, AdImage } from "../types";

const MAX_IMAGES = 4;
const MAX_FILE_SIZE = 5 * 1024 * 1024;
const ALLOWED_TYPES = ["image/jpeg", "image/png", "image/webp"];
const numberFormatter = new Intl.NumberFormat("fa-IR");

type FieldName = "title" | "description" | "images";
type FieldErrors = Record<FieldName, string>;

type AdDetailsStepProps = {
  data: AdFormData;
  onChangeAction: (values: Partial<AdFormData>) => void;
  onNextAction: () => void;
};

function validateDetails(data: AdFormData): FieldErrors {
  const title = data.title.trim();
  const description = data.description.trim();

  return {
    title: !title
      ? "عنوان آگهی را وارد کن."
      : title.length < 10
        ? "عنوان باید حداقل ۱۰ کاراکتر داشته باشد."
        : title.length > 80
          ? "عنوان نباید بیشتر از ۸۰ کاراکتر باشد."
          : "",
    description: !description
      ? "توضیحات آگهی را وارد کن."
      : description.length < 30
        ? "برای معرفی بهتر کالا، حداقل ۳۰ کاراکتر توضیح بنویس."
        : description.length > 2000
          ? "توضیحات نباید بیشتر از ۲۰۰۰ کاراکتر باشد."
          : "",
    images:
      data.images.length > MAX_IMAGES
        ? "حداکثر چهار تصویر می‌توانی اضافه کنی."
        : data.images.length > 0 &&
            !data.images.some((image) => image.id === data.mainImageId)
          ? "یکی از تصاویر را به‌عنوان عکس اصلی انتخاب کن."
          : "",
  };
}

function LocalImagePreview({
  image,
  index,
}: {
  image: AdImage;
  index: number;
}) {
  const imageRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const url = URL.createObjectURL(image.file);
    const element = imageRef.current;

    if (element) element.src = url;

    return () => {
      element?.removeAttribute("src");
      URL.revokeObjectURL(url);
    };
  }, [image.file]);

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      ref={imageRef}
      alt={`تصویر ${numberFormatter.format(index + 1)} کالا: ${image.file.name}`}
      className="h-full w-full object-cover"
    />
  );
}

function FieldFeedback({
  id,
  error,
  success,
  hint,
}: {
  id: string;
  error: string;
  success: boolean;
  hint: string;
}) {
  return (
    <p
      id={id}
      aria-live="polite"
      aria-atomic="true"
      className={`mt-2 flex items-start gap-1.5 text-xs leading-6 ${
        error ? "text-red-700" : success ? "text-emerald-700" : "text-slate-500"
      }`}
    >
      {error ? (
        <ErrorOutlineRoundedIcon
          aria-hidden="true"
          className="mt-1 shrink-0"
          style={{ fontSize: 16 }}
        />
      ) : success ? (
        <CheckCircleOutlineRoundedIcon
          aria-hidden="true"
          className="mt-1 shrink-0"
          style={{ fontSize: 16 }}
        />
      ) : null}
      <span>{error || (success ? "اطلاعات این بخش کامل است." : hint)}</span>
    </p>
  );
}

export default function AdDetailsStep({
  data,
  onChangeAction,
  onNextAction,
}: AdDetailsStepProps) {
  const [touched, setTouched] = useState<Record<FieldName, boolean>>({
    title: false,
    description: false,
    images: false,
  });
  const [uploadErrors, setUploadErrors] = useState<string[]>([]);
  const [isDragging, setIsDragging] = useState(false);
  const dragDepth = useRef(0);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const uploadButtonRef = useRef<HTMLButtonElement>(null);
  const titleRef = useRef<HTMLInputElement>(null);
  const descriptionRef = useRef<HTMLTextAreaElement>(null);

  const errors = validateDetails(data);
  const isFormValid = Object.values(errors).every((error) => error === "");

  const visibleError = (field: FieldName) =>
    touched[field] ? errors[field] : "";

  function markTouched(field: FieldName) {
    setTouched((previous) => ({ ...previous, [field]: true }));
  }

  function addImages(files: File[]) {
    if (files.length === 0) return;

    markTouched("images");
    const issues: string[] = [];
    const accepted: AdImage[] = [];
    const availableSlots = MAX_IMAGES - data.images.length;

    for (const file of files) {
      if (!ALLOWED_TYPES.includes(file.type)) {
        issues.push(`«${file.name}»: فقط JPG، PNG و WebP پذیرفته می‌شوند.`);
        continue;
      }

      if (file.size === 0) {
        issues.push(`«${file.name}»: فایل خالی است؛ تصویر دیگری انتخاب کن.`);
        continue;
      }

      if (file.size > MAX_FILE_SIZE) {
        issues.push(`«${file.name}»: حجم تصویر باید حداکثر ۵ مگابایت باشد.`);
        continue;
      }

      const isDuplicate = [...data.images, ...accepted].some(
        ({ file: existing }) =>
          existing.name === file.name &&
          existing.size === file.size &&
          existing.lastModified === file.lastModified,
      );

      if (isDuplicate) {
        issues.push(`«${file.name}»: این تصویر قبلاً اضافه شده است.`);
        continue;
      }

      if (accepted.length >= availableSlots) {
        issues.push(`«${file.name}»: ظرفیت چهار تصویر تکمیل شده است.`);
        continue;
      }

      accepted.push({ id: crypto.randomUUID(), file });
    }

    if (accepted.length > 0) {
      onChangeAction({
        images: [...data.images, ...accepted],
        mainImageId: data.mainImageId ?? accepted[0].id,
      });
    }

    setUploadErrors(issues);
  }

  function handleFileChange(event: ChangeEvent<HTMLInputElement>) {
    addImages(Array.from(event.target.files ?? []));
    event.target.value = "";
  }

  function removeImage(id: string) {
    const remainingImages = data.images.filter((image) => image.id !== id);

    onChangeAction({
      images: remainingImages,
      mainImageId:
        data.mainImageId === id
          ? (remainingImages[0]?.id ?? null)
          : data.mainImageId,
    });

    markTouched("images");
    setUploadErrors([]);
    uploadButtonRef.current?.focus();
  }

  function handleDrop(event: DragEvent<HTMLDivElement>) {
    event.preventDefault();
    dragDepth.current = 0;
    setIsDragging(false);
    addImages(Array.from(event.dataTransfer.files));
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setTouched({ title: true, description: true, images: true });

    if (errors.title) {
      titleRef.current?.focus();
      return;
    }

    if (errors.description) {
      descriptionRef.current?.focus();
      return;
    }

    if (errors.images) {
      uploadButtonRef.current?.focus();
      return;
    }

    onChangeAction({
      title: data.title.trim(),
      description: data.description.trim(),
    });
    onNextAction();
  }

  function fieldClass(field: "title" | "description") {
    return `w-full rounded-2xl border bg-slate-50 px-4 py-3 text-sm leading-7 text-slate-900 outline-none transition placeholder:text-slate-400 focus:bg-white focus:ring-2 ${
      visibleError(field)
        ? "border-red-400 focus:border-red-500 focus:ring-red-100"
        : touched[field] && !errors[field]
          ? "border-emerald-500 focus:border-emerald-600 focus:ring-emerald-100"
          : "border-slate-300 focus:border-amber-500 focus:ring-amber-100"
    }`;
  }

  return (
    <form noValidate onSubmit={handleSubmit} className="space-y-7">
      <div>
        <h2 className="text-lg font-black text-slate-900">
          کالایت را معرفی کن
        </h2>
        <p className="mt-2 text-sm leading-7 text-slate-500">
          عنوان واضح و توضیح دقیق به خریدار کمک می‌کنند بهتر تصمیم بگیرد.
        </p>
      </div>

      <div>
        <div className="mb-2 flex items-center justify-between gap-3">
          <label
            htmlFor="ad-title"
            className="text-sm font-bold text-slate-800"
          >
            عنوان آگهی{" "}
            <span className="text-red-600" aria-hidden="true">
              *
            </span>
          </label>
          <span className="text-xs text-slate-500">
            {numberFormatter.format(data.title.length)} / ۸۰
          </span>
        </div>
        <input
          ref={titleRef}
          id="ad-title"
          name="title"
          type="text"
          required
          minLength={10}
          maxLength={80}
          value={data.title}
          onChange={(event) => onChangeAction({ title: event.target.value })}
          onBlur={() => markTouched("title")}
          aria-invalid={Boolean(visibleError("title"))}
          aria-describedby="ad-title-feedback"
          placeholder="مثلاً: آیفون ۱۳ پرو مکس ۲۵۶ گیگابایت، در حد نو"
          className={fieldClass("title")}
        />
        <FieldFeedback
          id="ad-title-feedback"
          error={visibleError("title")}
          success={touched.title && !errors.title}
          hint="بین ۱۰ تا ۸۰ کاراکتر؛ نام کالا، مدل و ویژگی مهم آن را بنویس."
        />
      </div>

      <div>
        <div className="mb-2 flex items-center justify-between gap-3">
          <label
            htmlFor="ad-description"
            className="text-sm font-bold text-slate-800"
          >
            توضیحات آگهی{" "}
            <span className="text-red-600" aria-hidden="true">
              *
            </span>
          </label>
          <span className="text-xs text-slate-500">
            {numberFormatter.format(data.description.length)} / ۲٬۰۰۰
          </span>
        </div>
        <textarea
          ref={descriptionRef}
          id="ad-description"
          name="description"
          required
          minLength={30}
          maxLength={2000}
          rows={6}
          value={data.description}
          onChange={(event) =>
            onChangeAction({ description: event.target.value })
          }
          onBlur={() => markTouched("description")}
          aria-invalid={Boolean(visibleError("description"))}
          aria-describedby="ad-description-feedback"
          placeholder="درباره مدت استفاده، سلامت کالا، لوازم همراه و ایرادهای احتمالی توضیح بده..."
          className={`${fieldClass("description")} resize-y`}
        />
        <FieldFeedback
          id="ad-description-feedback"
          error={visibleError("description")}
          success={touched.description && !errors.description}
          hint="بین ۳۰ تا ۲۰۰۰ کاراکتر؛ جزئیات کاربردی و وضعیت واقعی کالا را بنویس."
        />
      </div>

      <fieldset className="min-w-0">
        <legend className="text-sm font-bold text-slate-800">
          تصاویر کالا{" "}
          <span className="text-xs font-normal text-slate-400">(اختیاری)</span>
        </legend>
        <p
          id="ad-images-help"
          className="mt-2 text-xs leading-6 text-slate-500"
        >
          افزودن تصویر اختیاری است اما شانس فروش را افزایش می‌دهد؛ حداکثر ۴
          تصویر (JPG، PNG یا WebP).
        </p>

        <input
          ref={fileInputRef}
          type="file"
          accept="image/jpeg,image/png,image/webp"
          multiple
          tabIndex={-1}
          aria-label="انتخاب تصاویر کالا"
          className="hidden"
          onChange={handleFileChange}
        />

        <div
          onDragEnter={(event) => {
            event.preventDefault();
            dragDepth.current += 1;
            setIsDragging(true);
          }}
          onDragOver={(event) => {
            event.preventDefault();
            event.dataTransfer.dropEffect = "copy";
          }}
          onDragLeave={(event) => {
            event.preventDefault();
            dragDepth.current = Math.max(0, dragDepth.current - 1);
            if (dragDepth.current === 0) setIsDragging(false);
          }}
          onDrop={handleDrop}
          className={`mt-3 rounded-2xl border-2 border-dashed p-5 text-center transition sm:p-7 ${
            isDragging
              ? "border-amber-500 bg-amber-50"
              : visibleError("images")
                ? "border-red-300 bg-red-50/40"
                : "border-slate-300 bg-slate-50/70"
          }`}
        >
          <AddPhotoAlternateOutlinedIcon
            aria-hidden="true"
            className="text-slate-400"
            style={{ fontSize: 36 }}
          />
          <p className="mt-2 text-sm font-bold text-slate-800">
            {isDragging
              ? "تصاویر را اینجا رها کن"
              : "عکس‌های کالایت را اضافه کن"}
          </p>
          <p className="mt-1 text-xs leading-6 text-slate-500">
            تصاویر را اینجا بکش و رها کن یا از دکمه زیر استفاده کن.
          </p>
          <button
            ref={uploadButtonRef}
            type="button"
            onClick={() => fileInputRef.current?.click()}
            aria-describedby="ad-images-help ad-images-feedback ad-upload-errors"
            className="mt-4 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-bold text-slate-800 transition hover:border-amber-500 hover:bg-amber-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600"
          >
            انتخاب تصاویر
          </button>
          <p className="mt-3 text-xs text-slate-500" role="status">
            {numberFormatter.format(data.images.length)} از ۴ تصویر اضافه شده
          </p>
        </div>

        <div id="ad-upload-errors" aria-live="polite" aria-atomic="true">
          {uploadErrors.length > 0 && (
            <ul className="mt-3 list-inside list-disc space-y-1 rounded-xl bg-red-50 p-3 text-xs leading-6 text-red-700">
              {uploadErrors.map((error, index) => (
                <li key={`${index}-${error}`} className="wrap-break-word">
                  {error}
                </li>
              ))}
            </ul>
          )}
        </div>

        {data.images.length > 0 && (
          <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {data.images.map((image, index) => {
              const isMain = image.id === data.mainImageId;

              return (
                <div
                  key={image.id}
                  className={`min-w-0 overflow-hidden rounded-2xl border bg-white ${
                    isMain
                      ? "border-amber-500 ring-1 ring-amber-500"
                      : "border-slate-200"
                  }`}
                >
                  <div className="relative aspect-square bg-slate-100">
                    <LocalImagePreview image={image} index={index} />
                    {isMain && (
                      <span className="absolute right-2 top-2 flex items-center gap-1 rounded-lg bg-amber-400 px-2 py-1 text-[10px] font-extrabold text-slate-950">
                        <StarRoundedIcon style={{ fontSize: 14 }} />
                        عکس اصلی
                      </span>
                    )}
                    <button
                      type="button"
                      onClick={() => removeImage(image.id)}
                      aria-label={`حذف تصویر ${numberFormatter.format(index + 1)}`}
                      className="absolute bottom-2 left-2 flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-red-700 shadow-sm transition hover:bg-red-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600"
                    >
                      <DeleteOutlineRoundedIcon fontSize="small" />
                    </button>
                  </div>
                  <button
                    type="button"
                    onClick={() => onChangeAction({ mainImageId: image.id })}
                    aria-pressed={isMain}
                    aria-label={`انتخاب تصویر ${numberFormatter.format(index + 1)} به عنوان عکس اصلی`}
                    className={`min-h-11 w-full px-2 py-2 text-xs font-bold transition focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-amber-600 ${
                      isMain
                        ? "bg-amber-50 text-amber-900"
                        : "text-slate-600 hover:bg-slate-50"
                    }`}
                  >
                    {isMain
                      ? "عکس اصلی انتخاب شده"
                      : "انتخاب به‌عنوان عکس اصلی"}
                  </button>
                </div>
              );
            })}
          </div>
        )}

        <FieldFeedback
          id="ad-images-feedback"
          error={visibleError("images")}
          success={touched.images && !errors.images}
          hint="عکس اصلی در کارت آگهی نمایش داده می‌شود."
        />
        {data.images.length > 0 && (
          <p className="mt-1 text-xs leading-6 text-slate-500">
            عکس اصلی در کارت آگهی نمایش داده می‌شود؛ با حذف آن، اولین تصویر
            باقی‌مانده جایگزین می‌شود.
          </p>
        )}
      </fieldset>

      <div className="flex flex-col gap-4 border-t border-slate-200 pt-5 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs leading-6 text-slate-500">
          مرحله بعد: انتخاب دسته‌بندی، شهر و وضعیت کالا
        </p>
        <button
          type="submit"
          disabled={!isFormValid}
          className={`inline-flex min-h-12 items-center justify-center gap-2 rounded-2xl px-6 py-3 text-sm font-extrabold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600 ${
            isFormValid
              ? "cursor-pointer bg-amber-500 text-slate-950 hover:bg-amber-400"
              : "cursor-not-allowed bg-slate-200 text-slate-500"
          }`}
        >
          مرحله بعد
          <ArrowBackRoundedIcon fontSize="small" />
        </button>
      </div>
    </form>
  );
}
