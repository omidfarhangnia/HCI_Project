"use client";

import { useState, useMemo, useRef, useEffect } from "react";
import Link from "next/link";
import SendRoundedIcon from "@mui/icons-material/SendRounded";
import VerifiedRoundedIcon from "@mui/icons-material/VerifiedRounded";
import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";
import ForumOutlinedIcon from "@mui/icons-material/ForumOutlined";
import { initialConversations, quickSuggestions } from "@/data/chat/data";

function formatPrice(price: number) {
  return new Intl.NumberFormat("fa-IR").format(price);
}

type ChatBoxProps = {
  initialSellerId?: number;
  initialProductId?: number;
  slug?: string;
};

export default function ChatBox({
  initialSellerId,
  initialProductId,
  slug,
}: ChatBoxProps) {
  const [conversations, setConversations] = useState(initialConversations);

  const matchedId = useMemo(() => {
    if (initialProductId && initialSellerId) {
      const found = conversations.find(
        (c) =>
          c.productId === initialProductId && c.seller.id === initialSellerId,
      );

      if (found) return found.id;
    }

    return conversations[0]?.id || "";
  }, [initialProductId, initialSellerId, conversations]);

  const [activeConvId, setActiveConvId] = useState<string>(matchedId);
  const [inputText, setInputText] = useState("");
  const [mobileView, setMobileView] = useState<"list" | "chat">("chat");

  const chatScrollContainerRef = useRef<HTMLDivElement>(null);

  const currentChat = conversations.find((c) => c.id === activeConvId);

  useEffect(() => {
    const container = chatScrollContainerRef.current;
    if (container) {
      container.scrollTo({
        top: container.scrollHeight,
        behavior: "smooth",
      });
    }
  }, [currentChat?.messages?.length, activeConvId]);

  const handleSelectConversation = (convId: string) => {
    setActiveConvId(convId);
    setMobileView("chat");
  };

  const handleSendMessage = (textToSend?: string) => {
    const text = (textToSend || inputText).trim();

    if (!text || !currentChat) return;

    const currentTime = new Intl.DateTimeFormat("fa-IR", {
      hour: "2-digit",
      minute: "2-digit",
    }).format(new Date());

    const newMessage = {
      // eslint-disable-next-line react-hooks/purity
      id: `msg-${Math.random().toString(36).substring(2, 9)}`,
      sender: "buyer",
      text,
      time: currentTime,
      type: "text" as const,
    };

    setConversations((prev) =>
      prev.map((conv) =>
        conv.id === currentChat.id
          ? { ...conv, messages: [...conv.messages, newMessage] }
          : conv,
      ),
    );

    if (!textToSend) {
      setInputText("");
    }
  };

  return (
    <div className="mx-auto w-full max-w-7xl px-2 py-2 sm:px-6 lg:px-8">
      <div className="grid h-[84vh] min-h-0 grid-cols-1 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm md:grid-cols-12">
        <div
          className={`h-full min-h-0 flex-col border-l border-slate-200 bg-slate-50/70 p-4 md:col-span-4 md:flex ${
            mobileView === "list" ? "flex" : "hidden"
          }`}
        >
          <div className="mb-4 flex shrink-0 items-center justify-between">
            <h2 className="text-lg font-black text-slate-900">صندوق پیام‌ها</h2>

            <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-bold text-amber-800">
              {conversations.length} گفتگو
            </span>
          </div>

          <div className="min-h-0 flex-1 space-y-2 overflow-y-auto p-1">
            {conversations.map((conv) => {
              const isSelected = conv.id === activeConvId;
              const lastMsg = conv.messages[conv.messages.length - 1];

              return (
                <button
                  key={conv.id}
                  onClick={() => handleSelectConversation(conv.id)}
                  className={`w-full cursor-pointer rounded-2xl p-3.5 text-right transition ${
                    isSelected
                      ? "bg-white shadow-xs ring-2 ring-amber-400"
                      : "border border-slate-100 bg-white/50 text-slate-700 hover:bg-slate-100"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-bold text-slate-900">
                      {conv.seller.name}
                    </span>

                    <span className="text-[11px] text-slate-400">
                      {lastMsg ? lastMsg.time : ""}
                    </span>
                  </div>

                  <p className="mt-1 line-clamp-1 text-xs font-medium text-amber-700">
                    {conv.productTitle}
                  </p>

                  <p className="mt-1 line-clamp-1 text-xs text-slate-500">
                    {lastMsg?.text || "پیامی وجود ندارد"}
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        {currentChat ? (
          <div
            className={`h-full min-h-0 min-w-0 flex-col md:col-span-8 ${
              mobileView === "chat" ? "flex" : "hidden md:flex"
            }`}
          >
            <div className="flex shrink-0 items-center justify-between border-b border-slate-200 bg-white px-3 py-3 sm:px-5">
              <div className="flex min-w-0 items-center gap-2 sm:gap-3">
                <button
                  type="button"
                  onClick={() => setMobileView("list")}
                  className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-xl bg-slate-100 text-slate-600 transition hover:bg-slate-200 md:hidden"
                  title="بازگشت به لیست پیام‌ها"
                  aria-label="بازگشت به لیست پیام‌ها"
                >
                  <ArrowForwardRoundedIcon fontSize="small" />
                </button>

                <Link
                  href={`/product/${currentChat.productSlug || slug || "iphone-13-pro-max-256gb-1"}`}
                  className="hidden h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-slate-600 transition hover:bg-slate-200 md:flex"
                  title="بازگشت به آگهی"
                >
                  <ArrowForwardRoundedIcon fontSize="small" />
                </Link>

                <div className="min-w-0">
                  <div className="flex items-center gap-1.5">
                    <h3 className="truncate text-sm font-black text-slate-900">
                      {currentChat.seller.name}
                    </h3>

                    {currentChat.seller.isVerified && (
                      <VerifiedRoundedIcon
                        className="shrink-0 text-emerald-500"
                        style={{ fontSize: 16 }}
                      />
                    )}
                  </div>

                  <span className="hidden text-[11px] text-slate-400 sm:text-xs md:inline">
                    {currentChat.seller.lastSeen}
                  </span>
                </div>
              </div>

              <Link
                href={`/product/${currentChat.productSlug || slug || "iphone-13-pro-max-256gb-1"}`}
                className="ml-2 shrink-0"
              >
                <div className="flex items-center gap-2 rounded-2xl border border-slate-200/70 bg-slate-50 px-2.5 py-1.5 sm:gap-3 sm:px-3.5">
                  <div className="text-right">
                    <p className="line-clamp-1 max-w-28 text-[11px] font-bold text-slate-800 sm:max-w-35 sm:text-xs">
                      {currentChat.productTitle}
                    </p>

                    <p className="text-[11px] font-black text-amber-600 sm:text-xs">
                      {formatPrice(currentChat.productPrice)} تومان
                    </p>
                  </div>
                </div>
              </Link>
            </div>

            <div
              ref={chatScrollContainerRef}
              className="min-h-0 flex-1 space-y-4 overflow-y-auto overscroll-contain bg-slate-50/40 p-4 sm:p-6"
            >
              {currentChat.messages.map((msg) => {
                const isBuyer = msg.sender === "buyer";

                return (
                  <div
                    key={msg.id}
                    className={`flex ${
                      isBuyer ? "justify-start" : "justify-end"
                    }`}
                  >
                    <div
                      className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-6 shadow-2xs sm:max-w-md ${
                        isBuyer
                          ? "rounded-br-xs bg-amber-500 font-medium text-slate-950"
                          : "rounded-bl-xs border border-slate-200 bg-white text-slate-800"
                      }`}
                    >
                      <p className="whitespace-pre-wrap wrap-break-word">
                        {msg.text}
                      </p>

                      <div
                        className={`mt-1.5 flex justify-end text-[10px] ${
                          isBuyer ? "text-slate-900/70" : "text-slate-400"
                        }`}
                      >
                        {msg.time}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="flex shrink-0 gap-2 overflow-x-auto border-t border-slate-100 bg-white px-3 py-2 text-xs no-scrollbar">
              <span className="shrink-0 self-center text-[11px] font-bold text-slate-400">
                ارسال سریع:
              </span>

              {quickSuggestions.map((item, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSendMessage(item)}
                  className="shrink-0 cursor-pointer rounded-full bg-slate-100 px-3 py-1.5 font-medium text-slate-700 transition hover:bg-amber-100 hover:text-amber-900"
                >
                  {item}
                </button>
              ))}
            </div>

            <div className="shrink-0 border-t border-slate-200 bg-white p-3 sm:p-4">
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && !e.shiftKey) {
                      e.preventDefault();
                      handleSendMessage();
                    }
                  }}
                  placeholder="پیام خود را بنویسید..."
                  className="min-w-0 flex-1 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-amber-500 focus:bg-white"
                />

                <button
                  type="button"
                  onClick={() => handleSendMessage()}
                  disabled={!inputText.trim()}
                  className="flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-2xl bg-amber-500 text-slate-950 transition hover:bg-amber-400 disabled:cursor-not-allowed disabled:opacity-40"
                  aria-label="ارسال پیام"
                >
                  <SendRoundedIcon fontSize="small" className="rotate-180" />
                </button>
              </div>
            </div>
          </div>
        ) : (
          <div
            className={`h-full min-h-0 items-center justify-center text-slate-400 md:col-span-8 ${
              mobileView === "chat" ? "flex" : "hidden md:flex"
            }`}
          >
            <div className="p-6 text-center">
              <ForumOutlinedIcon className="mb-2 h-12 w-12 text-slate-300" />

              <p className="text-sm font-bold">گفتگویی انتخاب نشده است.</p>

              <button
                onClick={() => setMobileView("list")}
                className="mt-3 text-xs font-extrabold text-amber-600 underline md:hidden"
              >
                مشاهده لیست گفتگوها
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
