export const landingData = {
  brand: {
    name: "دست‌به‌دست",
    description: "جایی برای خرید و فروش وسایلی که هنوز به کار می‌آیند.",
  },
  routes: {
    home: "/",
    search: "/search",
    login: "/login",
    createListing: "/listings/new",
    saved: "/saved",
  },
  header: {
    searchPlaceholder: "دنبال چی می‌گردی بیا پیداش کنیم",
    searchLabel: "جستجوی آگهی‌ها",
    createLabel: "ثبت آگهی",
    loginLabel: "ورود",
  },
  hero: {
    eyebrow: "خرید و فروش کالای دست‌دوم",
    title: "وسایل خوب، دوباره به کار میان.",
    description:
      "کالای موردنیازت رو بین آگهی‌ها پیدا کن یا وسیله‌ای رو که دیگران استفاده نمی‌کنن، به دست نفر بعدی برسون.",
    searchLabel: "دیدن آگهی‌ها",
    loginLabel: "ورود به حساب",
    image:
      "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=1800&q=85",
    imageAlt: "مبل سبز در فضای خانه؛ نمونه‌ای از وسایل قابل خرید و فروش",
  },
  footer: {
    heading: "دست‌به‌دست",
    description:
      "برای پیدا کردن وسایل کاربردی و دادن فرصتی دوباره به وسایلی که دیگر نیازشان نداری.",
    linksHeading: "دسترسی سریع",
    links: [
      { label: "صفحه اصلی", href: "/" },
      { label: "جستجوی آگهی‌ها", href: "/search" },
      { label: "ثبت آگهی", href: "/listings/new" },
      { label: "ذخیره‌شده‌ها", href: "/saved" },
    ],
    note: "پیش از انجام معامله، کالا را با دقت بررسی کنید و دربارهٔ شرایط، مبلغ و نحوهٔ تحویل به توافق روشن برسید. مسئولیت انجام معامله بر عهدهٔ طرفین است و این سامانه مسئولیتی در قبال آن نمی‌پذیرد.",
  },
  categoriesSection: {
    title: "دسته‌بندی‌های محبوب",
    subtitle: "وسیله مورد نظرت رو از بین دسته‌های پرطرفدار سریع‌تر پیدا کن",
    items: [
      {
        id: "digital",
        title: "کالای دیجیتال",
        count: "۱,۲۴۰ آگهی",
        slug: "digital",
        // می‌تونی آیکون یا تصویر دلخواهت رو اینجا تنظیم کنی
        iconName: "DevicesRounded",
      },
      {
        id: "home",
        title: "خانه و آشپزخانه",
        count: "۸۵۰ آگهی",
        slug: "home-kitchen",
        iconName: "KitchenRounded",
      },
      {
        id: "vehicles",
        title: "وسایل نقلیه",
        count: "۴۳۰ آگهی",
        slug: "vehicles",
        iconName: "DirectionsCarRounded",
      },
      {
        id: "fashion",
        title: "مد و پوشاک",
        count: "۶۲۰ آگهی",
        slug: "fashion",
        iconName: "CheckroomRounded",
      },
      {
        id: "books",
        title: "کتاب و سرگرمی",
        count: "۳۱۰ آگهی",
        slug: "books-hobby",
        iconName: "MenuBookRounded",
      },
      {
        id: "tools",
        title: "ابزار و تجهیزات",
        count: "۱۹۰ آگهی",
        slug: "tools",
        iconName: "HandymanRounded",
      },
    ],
  },
};
