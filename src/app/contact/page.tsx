"use client";

import React, { useState } from "react";
import {
  CheckCircle2,
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import SectionReveal from "@/components/SectionReveal";

interface FormState {
  name: string;
  phone: string;
  email: string;
  projectType: string;
  message: string;
}

interface FormErrors {
  name?: string;
  phone?: string;
  email?: string;
  projectType?: string;
  message?: string;
}

export default function ContactPage() {
  const { t } = useLanguage();
  const [form, setForm] = useState<FormState>({
    name: "",
    phone: "",
    email: "",
    projectType: "",
    message: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const whatsappUrl = `https://wa.me/971500000192?text=${encodeURIComponent(
    t.contactPage.whatsappCard.prefill
  )}`;

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      nextErrors.name = t.contactPage.form.errors.name;
    }
    if (!form.phone.trim() || form.phone.replace(/\D/g, "").length < 7) {
      nextErrors.phone = t.contactPage.form.errors.phone;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = t.contactPage.form.errors.email;
    }
    if (!form.projectType) {
      nextErrors.projectType = t.contactPage.form.errors.projectType;
    }
    if (!form.message.trim() || form.message.trim().length < 15) {
      nextErrors.message = t.contactPage.form.errors.message;
    }
    return nextErrors;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
    }, 650);
  };

  const resetForm = () => {
    setForm({ name: "", phone: "", email: "", projectType: "", message: "" });
    setErrors({});
    setSubmitted(false);
  };

  return (
    <div className="bg-[#F7F3EC] pt-28">
      <section className="mx-auto max-w-7xl px-6 pb-28 pt-10 sm:px-10 lg:px-12">
        <SectionReveal className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[#A88452]">
            {t.contactPage.eyebrow}
          </p>
          <h1 className="font-editorial mt-4 text-4xl leading-[1.1] font-light text-[#1A1917] sm:text-6xl">
            {t.contactPage.title}
          </h1>
          <p className="mt-5 text-base leading-relaxed text-[#5C554D] sm:text-lg">
            {t.contactPage.subtitle}
          </p>
          <p className="mt-4 inline-block rounded-xl border border-[#A88452]/30 bg-[#EAE1D3]/60 px-4 py-2 text-xs text-[#5A4332]">
            {t.contactPage.demoDisclaimer}
          </p>
        </SectionReveal>

        <div className="mt-14 grid gap-10 lg:grid-cols-12">
          {/* Consultation Form */}
          <SectionReveal className="lg:col-span-7">
            <div className="rounded-3xl border border-[#5A4332]/12 bg-[#FBF9F5] p-8 shadow-sm sm:p-10">
              <h2 className="font-editorial text-3xl font-light text-[#1A1917]">
                {t.contactPage.form.title}
              </h2>

              {submitted ? (
                <div className="mt-8 rounded-2xl border border-[#5A4332]/15 bg-[#EAE1D3]/50 p-8 text-center">
                  <CheckCircle2 className="mx-auto h-12 w-12 text-[#5A4332]" />
                  <h3 className="font-editorial mt-4 text-2xl font-medium text-[#1A1917]">
                    {t.contactPage.form.successTitle}
                  </h3>
                  <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-[#5C554D]">
                    {t.contactPage.form.successMessage}
                  </p>
                  <button
                    type="button"
                    onClick={resetForm}
                    className="mt-6 rounded-full bg-[#1A1917] px-6 py-3 text-xs font-medium text-[#F7F3EC] transition hover:bg-[#5A4332]"
                  >
                    {t.contactPage.form.sendAnother}
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="mt-8 space-y-5">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="mb-1.5 block text-xs font-medium text-[#5A4332]"
                      >
                        {t.contactPage.form.name} *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={form.name}
                        onChange={(e) =>
                          setForm({ ...form, name: e.target.value })
                        }
                        placeholder={t.contactPage.form.namePlaceholder}
                        className="w-full rounded-xl border border-[#5A4332]/20 bg-[#F7F3EC] px-4 py-3 text-sm text-[#1A1917] placeholder:text-[#9A9084] focus:border-[#5A4332] focus:outline-none"
                      />
                      {errors.name && (
                        <p className="mt-1 text-xs text-red-700">{errors.name}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-phone"
                        className="mb-1.5 block text-xs font-medium text-[#5A4332]"
                      >
                        {t.contactPage.form.phone} *
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        dir="ltr"
                        value={form.phone}
                        onChange={(e) =>
                          setForm({ ...form, phone: e.target.value })
                        }
                        placeholder={t.contactPage.form.phonePlaceholder}
                        className="w-full rounded-xl border border-[#5A4332]/20 bg-[#F7F3EC] px-4 py-3 text-sm text-[#1A1917] placeholder:text-[#9A9084] focus:border-[#5A4332] focus:outline-none rtl:text-right"
                      />
                      {errors.phone && (
                        <p className="mt-1 text-xs text-red-700">
                          {errors.phone}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="mb-1.5 block text-xs font-medium text-[#5A4332]"
                      >
                        {t.contactPage.form.email} *
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={form.email}
                        onChange={(e) =>
                          setForm({ ...form, email: e.target.value })
                        }
                        placeholder={t.contactPage.form.emailPlaceholder}
                        className="w-full rounded-xl border border-[#5A4332]/20 bg-[#F7F3EC] px-4 py-3 text-sm text-[#1A1917] placeholder:text-[#9A9084] focus:border-[#5A4332] focus:outline-none"
                      />
                      {errors.email && (
                        <p className="mt-1 text-xs text-red-700">
                          {errors.email}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-type"
                        className="mb-1.5 block text-xs font-medium text-[#5A4332]"
                      >
                        {t.contactPage.form.projectType} *
                      </label>
                      <select
                        id="contact-type"
                        value={form.projectType}
                        onChange={(e) =>
                          setForm({ ...form, projectType: e.target.value })
                        }
                        className="w-full rounded-xl border border-[#5A4332]/20 bg-[#F7F3EC] px-4 py-3 text-sm text-[#1A1917] focus:border-[#5A4332] focus:outline-none"
                      >
                        <option value="">
                          {t.contactPage.form.projectTypePlaceholder}
                        </option>
                        {t.contactPage.form.projectTypes.map((type) => (
                          <option key={type} value={type}>
                            {type}
                          </option>
                        ))}
                      </select>
                      {errors.projectType && (
                        <p className="mt-1 text-xs text-red-700">
                          {errors.projectType}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="mb-1.5 block text-xs font-medium text-[#5A4332]"
                    >
                      {t.contactPage.form.message} *
                    </label>
                    <textarea
                      id="contact-message"
                      rows={5}
                      value={form.message}
                      onChange={(e) =>
                        setForm({ ...form, message: e.target.value })
                      }
                      placeholder={t.contactPage.form.messagePlaceholder}
                      className="w-full rounded-xl border border-[#5A4332]/20 bg-[#F7F3EC] px-4 py-3 text-sm text-[#1A1917] placeholder:text-[#9A9084] focus:border-[#5A4332] focus:outline-none"
                    />
                    {errors.message && (
                      <p className="mt-1 text-xs text-red-700">
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-[#1A1917] px-8 py-4 text-sm font-medium text-[#F7F3EC] transition hover:bg-[#5A4332] disabled:opacity-60"
                  >
                    <Send className="h-4 w-4 rtl:-scale-x-100" />
                    <span>
                      {submitting
                        ? t.contactPage.form.submitting
                        : t.contactPage.form.submit}
                    </span>
                  </button>
                </form>
              )}
            </div>
          </SectionReveal>

          {/* WhatsApp + Studio Contact Details */}
          <SectionReveal delay={0.1} className="space-y-6 lg:col-span-5">
            {/* WhatsApp Direct Card */}
            <div className="rounded-3xl bg-[#1A1917] p-8 text-[#F7F3EC] shadow-xl">
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#C6A87D]">
                {t.contactPage.whatsappCard.eyebrow}
              </p>
              <h3 className="font-editorial mt-3 text-3xl font-light">
                {t.contactPage.whatsappCard.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#D5C5AE]/85">
                {t.contactPage.whatsappCard.desc}
              </p>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-7 inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-[#25D366] px-6 py-3.5 text-sm font-semibold text-[#111] transition hover:bg-[#20bd5a]"
              >
                <MessageCircle className="h-5 w-5" />
                <span>{t.contactPage.whatsappCard.button}</span>
              </a>
            </div>

            {/* Demo Studio Details */}
            <div className="rounded-3xl border border-[#5A4332]/12 bg-[#EAE1D3]/60 p-8">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#5A4332]">
                {t.contactPage.details.eyebrow}
              </p>
              <ul className="mt-6 space-y-5 text-sm text-[#2C2A27]">
                <li className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#A88452]" />
                  <div>
                    <p>{t.contactPage.details.dubai}</p>
                    <p className="mt-1 text-[#6C655D]">
                      {t.contactPage.details.riyadh}
                    </p>
                  </div>
                </li>
                <li className="flex items-center gap-3">
                  <Phone className="h-4 w-4 shrink-0 text-[#A88452]" />
                  <span dir="ltr">{t.contactPage.details.phone}</span>
                </li>
                <li className="flex items-center gap-3">
                  <Mail className="h-4 w-4 shrink-0 text-[#A88452]" />
                  <span>{t.contactPage.details.email}</span>
                </li>
                <li className="flex items-center gap-3">
                  <Clock className="h-4 w-4 shrink-0 text-[#A88452]" />
                  <span>{t.contactPage.details.hours}</span>
                </li>
              </ul>
            </div>
          </SectionReveal>
        </div>
      </section>
    </div>
  );
}
