import { notFound } from "next/navigation";
import { products } from "@/data/product/data";
import PlaceOutlinedIcon from "@mui/icons-material/PlaceOutlined";
import AccessTimeOutlinedIcon from "@mui/icons-material/AccessTimeOutlined";
import LocalOfferOutlinedIcon from "@mui/icons-material/LocalOfferOutlined";
import GridViewOutlinedIcon from "@mui/icons-material/GridViewOutlined";
import ProductGallery from "@/components/Product/ProductGallery";
import ProductActions from "@/components/Product/ProductActions";
import SellerCard from "@/components/Product/SellerCard";

type ProductPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export function formatPrice(price: number) {
  return new Intl.NumberFormat("fa-IR").format(price);
}

export default async function ProductPage({ params }: ProductPageProps) {
  const resolvedParams = await params;
  const slug = resolvedParams.slug;
  const product = products.find((item) => item.slug === slug);

  if (!product) {
    notFound();
  }

  return (
    <main className="bg-slate-50 md:py-8">
      <section className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-2">
          <div className="order-2 space-y-6 lg:order-1">
            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="mb-4 flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-bold text-amber-700">
                  {product.categoryLabel}
                </span>
                <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-slate-600">
                  {product.condition}
                </span>
              </div>

              <h1 className="text-2xl font-extrabold leading-9 text-slate-900 sm:text-3xl">
                {product.title}
              </h1>

              <p className="mt-4 text-3xl font-black text-slate-900">
                {formatPrice(product.price)}
                <span className="mr-2 text-base font-bold text-slate-500">
                  تومان
                </span>
              </p>

              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                <div className="flex items-center gap-2 rounded-2xl bg-slate-50 px-4 py-3 text-sm text-slate-700">
                  <PlaceOutlinedIcon className="h-5 w-5 text-slate-400" />
                  <span>شهر: {product.city}</span>
                </div>

                <div className="flex items-center gap-2 rounded-2xl bg-slate-50 px-4 py-3 text-sm text-slate-700">
                  <AccessTimeOutlinedIcon className="h-5 w-5 text-slate-400" />
                  <span>زمان ثبت: {product.createdAt}</span>
                </div>

                <div className="flex items-center gap-2 rounded-2xl bg-slate-50 px-4 py-3 text-sm text-slate-700">
                  <LocalOfferOutlinedIcon className="h-5 w-5 text-slate-400" />
                  <span>وضعیت: {product.condition}</span>
                </div>

                <div className="flex items-center gap-2 rounded-2xl bg-slate-50 px-4 py-3 text-sm text-slate-700">
                  <GridViewOutlinedIcon className="h-5 w-5 text-slate-400" />
                  <span>دسته‌بندی: {product.categoryLabel}</span>
                </div>
              </div>
            </div>

            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
              <h2 className="text-lg font-extrabold text-slate-900">
                توضیحات آگهی
              </h2>
              <p className="mt-4 text-sm leading-8 text-slate-600">
                {product.description}
              </p>
            </div>

            <ProductActions
              productId={product.id}
              productTitle={product.title}
              productSlug={product.slug}
              seller={product.seller}
            />

            <SellerCard seller={product.seller} />
          </div>

          <div className="order-1 lg:order-2">
            <ProductGallery images={product.images} title={product.title} />
          </div>
        </div>
      </section>
    </main>
  );
}
