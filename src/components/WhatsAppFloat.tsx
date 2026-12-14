"use client";

import React from "react";
import { MessageCircle } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export default function WhatsAppFloat() {
  const { t } = useLanguage();

  const whatsappUrl = `https://wa.me/971500000192?text=${encodeURIComponent(
    t.contactPage.whatsappCard.prefill
  )}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t.contactPage.whatsappCard.button}
      className="group fixed bottom-6 end-6 z-40 inline-flex items-center gap-2.5 rounded-full border border-[#F7F3EC]/20 bg-[#1A1917] px-4 py-3 text-xs font-medium text-[#F7F3EC] shadow-xl transition-all duration-300 hover:bg-[#5A4332]"
    >
      <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#25D366] text-white">
        <MessageCircle className="h-4 w-4" />
      </span>
      <span className="hidden sm:inline">{t.contactPage.whatsappCard.button}</span>
    </a>
  );
}
