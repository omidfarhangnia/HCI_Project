export const landingData = {
  brand: {
    name: "دست‌به‌دست",
    description: "جایی برای خرید و فروش وسایلی که هنوز به کار می‌آیند.",
  },
  routes: {
    home: "/",
    search: "/search",
    login: "/login",
    signup: "/signup",
    createListing: "/dashboard/post-ad",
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
  featuredSection: {
    title: "آگهی‌های برگزیده و منتخب",
    subtitle: "جدیدترین و پربازدیدترین کالاهای تاییدشده در دست‌به‌دست",
    items: [
      {
        id: "ad-1",
        title: "گوشی هوشمند سامسونگ Galaxy S23 Ultra در حد نو",
        price: "۴۸,۵۰۰,۰۰۰ تومان",
        location: "تهران، شهرک غرب",
        timeAgo: "۲ ساعت پیش",
        image: "/image/landing/slider1_image.webp",
        categorySlug: "digital",
        isSaved: false,
      },
      {
        id: "ad-2",
        title: "دوچرخه کوهستان مدل ۲۰۲۳ کاملاً سالم",
        price: "۱۲,۲۰۰,۰۰۰ تومان",
        location: "کرج، گوهردشت",
        timeAgo: "۵ ساعت پیش",
        image: "/image/landing/slider2_image.webp",
        categorySlug: "vehicles",
        isSaved: true,
      },
      {
        id: "ad-3",
        title: "صندلی اداری ارگونومیک مدیریت",
        price: "۴,۵۰۰,۰۰۰ تومان",
        location: "اصفهان، چهارباغ",
        timeAgo: "دیروز",
        image: "/image/landing/slider3_image.webp",
        categorySlug: "home",
        isSaved: false,
      },
      {
        id: "ad-4",
        title: "مجموعه کتاب‌های کنکور ارشد کامپیوتر",
        price: "۱,۸۰۰,۰۰۰ تومان",
        location: "تهران، انقلاب",
        timeAgo: "۱ روز پیش",
        image: "/image/landing/slider4_image.webp",
        categorySlug: "books",
        isSaved: false,
      },
    ],
  },
  howItWorksSection: {
    title: "دست‌به‌دست چطور کار می‌کند؟",
    subtitle:
      "در سه گام ساده، کالای دلخواهت را بخر یا وسایل اضافی‌ات را به پول تبدیل کن",
    steps: [
      {
        id: "step-1",
        number: "۰۱",
        title: "آگهی را پیدا کن یا بساز",
        description:
          "از بین هزاران آگهی متنوع جستجو کن، یا وسیله‌ات را با چند کلیک و عکس، به شکل رایگان ثبت کن.",
        iconName: "SearchOutlined",
      },
      {
        id: "step-2",
        number: "۰۲",
        title: "گفتگو و توافق در چت",
        description:
          "از طریق چت امن سامانه با خریدار یا فروشنده گفتگو کن و سر قیمت به توافق برس.",
        iconName: "ChatBubbleOutlineRounded",
      },
      {
        id: "step-3",
        number: "۰۳",
        title: "معامله امن دست‌به‌دست",
        description:
          "کالا را از نزدیک بررسی کن، معامله را نهایی کن و با خیال راحت تحویل بگیر.",
        iconName: "HandshakeOutlined",
      },
    ],
  },
  faqSection: {
    title: "سؤالی برات باقی مونده؟",
    subtitle:
      "پاسخ چند سؤال پرتکرار رو اینجا آوردیم تا با خیال راحت‌تر از دست‌به‌دست استفاده کنی.",
    items: [
      {
        id: "faq-register-cost",
        question: "ثبت آگهی در دست‌به‌دست هزینه داره؟",
        answer:
          "نه، ثبت آگهی معمولی در دست‌به‌دست رایگانه. اطلاعات کالا و چند تصویر واضح رو وارد می‌کنی و بعد از بررسی نهایی، آگهی‌ات منتشر می‌شه.",
      },
      {
        id: "faq-safe-purchase",
        question: "چطور معامله امن‌تری داشته باشم؟",
        answer:
          "پیش از پرداخت، کالا رو از نزدیک ببین و بررسی کن. بهتره گفتگوها داخل چت دست‌به‌دست انجام بشه و تا وقتی از هویت طرف مقابل و وضعیت کالا مطمئن نشدی، بیعانه پرداخت نکنی.",
      },
      {
        id: "faq-save-ad",
        question: "چطور یک آگهی رو برای بعد ذخیره کنم؟",
        answer:
          "روی نشانه ذخیره در کارت یا صفحه جزئیات آگهی بزن. آگهی به بخش ذخیره‌شده‌ها اضافه می‌شه و هر زمان بخوای می‌تونی دوباره پیداش کنی.",
      },
      {
        id: "faq-save-search",
        question: "می‌تونم جستجوهای موردعلاقه‌ام رو هم ذخیره کنم؟",
        answer:
          "بله. بعد از انتخاب عبارت جستجو، دسته‌بندی و فیلترها می‌تونی همون جستجو رو ذخیره کنی تا بعداً بدون تنظیم دوباره فیلترها به نتیجه‌ها برگردی.",
      },
      {
        id: "faq-contact-seller",
        question: "برای گفتگو با فروشنده باید چیکار کنم؟",
        answer:
          "از صفحه جزئیات آگهی، گزینه «گفتگو با فروشنده» رو انتخاب کن. پیام‌ها و پیشنهادهای قیمت داخل صندوق گفتگوی دست‌به‌دست نگهداری می‌شن تا روند توافق شفاف‌تر باشه.",
      },
    ],
  },
};
