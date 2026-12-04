import ChatBox from "@/components/Chat/ChatBox";

type ChatPageProps = {
  searchParams: Promise<{
    sellerId?: string;
    productId?: string;
    slug?: string;
  }>;
};

export default async function ChatPage({ searchParams }: ChatPageProps) {
  const resolvedParams = await searchParams;

  const sellerId = resolvedParams.sellerId
    ? Number(resolvedParams.sellerId)
    : undefined;
  const productId = resolvedParams.productId
    ? Number(resolvedParams.productId)
    : undefined;

  return (
    <main className="min-h-[calc(100vh-140px)] bg-slate-100/60 py-4 sm:py-6">
      <ChatBox
        initialSellerId={sellerId}
        initialProductId={productId}
        slug={resolvedParams.slug}
      />
    </main>
  );
}
