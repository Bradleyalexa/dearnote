"use client";

import { useEffect, useState, useCallback } from "react";
import {
  Compass,
  Sparkles,
  ArrowRight,
  ArrowLeft,
  X,
  CheckCircle2,
  Palette,
  UserRound,
  Lock,
  PenLine,
  ImagePlus,
  Smartphone,
} from "lucide-react";

export type RecipientFilter = "couple" | "friend" | "family" | "general";

interface OnboardingGuideProps {
  lang: "id" | "en";
  isOpen: boolean;
  initialMode?: "welcome" | "tour";
  onClose: () => void;
  onSelectRecipientFilter: (filter: RecipientFilter) => void;
}

interface TourStep {
  targetId: string;
  icon: React.ReactNode;
  badge: { id: string; en: string };
  title: { id: string; en: string };
  description: { id: string; en: string };
  tip: { id: string; en: string };
}

const TOUR_STEPS: TourStep[] = [
  {
    targetId: "tour-template",
    icon: <Palette className="w-5 h-5 text-rose-600" />,
    badge: { id: "Pilih Tema", en: "Choose Theme" },
    title: {
      id: "1. Pilih Template Favoritmu",
      en: "1. Pick Your Favorite Template",
    },
    description: {
      id: "Klik kartu template untuk melihat 30+ desain interaktif — mulai dari surat klasik, game imut, sampai tema spesial seperti Natal & Ulang Tahun.",
      en: "Click the template picker to browse 30+ interactive designs — from classic letters and cute mini-games to special themes like Christmas & Birthdays.",
    },
    tip: {
      id: "Tips: Kamu bisa ganti-ganti template kapan saja sebelum terbit.",
      en: "Tip: You can switch templates anytime before publishing.",
    },
  },
  {
    targetId: "tour-names",
    icon: <UserRound className="w-5 h-5 text-blue-600" />,
    badge: { id: "Identitas", en: "Sender & Recipient" },
    title: {
      id: "2. Isi Nama Pengirim & Penerima",
      en: "2. Enter Sender & Recipient Names",
    },
    description: {
      id: "Masukkan nama panggilanmu dan nama orang spesial yang akan menerima catatan ini. Nama ini akan muncul otomatis di halaman pembuka kartu.",
      en: "Enter your name and the recipient's name. These will automatically appear on the opening screen of your card.",
    },
    tip: {
      id: "Tips: Pakai nama panggilan akrab biar terasa makin personal!",
      en: "Tip: Use a warm nickname to make it feel extra personal!",
    },
  },
  {
    targetId: "tour-passcode",
    icon: <Lock className="w-5 h-5 text-amber-600" />,
    badge: { id: "Opsional", en: "Optional" },
    title: {
      id: "3. Kunci Pakai Kode Rahasia",
      en: "3. Add a Secret Passcode",
    },
    description: {
      id: "Ingin pesanmu lebih privat? Isi kode rahasia singkat (misal: tanggal jadian) supaya hanya penerima yang bisa membuka kartunya.",
      en: "Want extra privacy? Add a short passcode (like a special date) so only the recipient can unlock the card.",
    },
    tip: {
      id: "Tips: Kosongkan saja kalau ingin kartu langsung bisa dibuka tanpa sandi.",
      en: "Tip: Leave it blank if you want the card to open immediately.",
    },
  },
  {
    targetId: "tour-letter",
    icon: <PenLine className="w-5 h-5 text-emerald-600" />,
    badge: { id: "Isi Pesan", en: "Your Message" },
    title: {
      id: "4. Tulis Judul & Cerita Kamu",
      en: "4. Write Your Title & Story",
    },
    description: {
      id: "Tulis ucapan atau curahan hatimu dengan leluasa. Tenang, draft tulisanmu otomatis tersimpan di browser jadi nggak akan hilang.",
      en: "Write your message freely. Don't worry — your draft auto-saves in your browser so you won't lose progress.",
    },
    tip: {
      id: "Tips: Beberapa template punya kolom tambahan khusus (seperti voucher/agenda).",
      en: "Tip: Some templates include extra interactive fields (like vouchers or date plans).",
    },
  },
  {
    targetId: "tour-media",
    icon: <ImagePlus className="w-5 h-5 text-purple-600" />,
    badge: { id: "Media & Audio", en: "Photos & Audio" },
    title: {
      id: "5. Sematkan Foto, Voice Note & Musik",
      en: "5. Add Photos, Voice Note & Music",
    },
    description: {
      id: "Unggah foto kenangan, rekam pesan suara langsung dari HP/laptop, dan pilih musik latar supaya suasana kartunya makin hidup.",
      en: "Upload memory photos, record a warm voice note directly, and pick background music to bring your card to life.",
    },
    tip: {
      id: "Tips: Semua media bersifat opsional — pakai seperlunya saja.",
      en: "Tip: All media uploads are optional — add whichever you like.",
    },
  },
  {
    targetId: "live-preview",
    icon: <Smartphone className="w-5 h-5 text-gray-900" />,
    badge: { id: "Langkah Terakhir", en: "Final Step" },
    title: {
      id: "6. Cek Live Preview & Terbitkan!",
      en: "6. Check Live Preview & Publish!",
    },
    description: {
      id: "Semua perubahan langsung tampil di layar HP ini secara real-time. Jika sudah pas, klik tombol Terbitkan untuk mendapatkan link unik & QR Code bentuk hati.",
      en: "Every edit updates live inside this phone preview. Once it looks perfect, hit Publish to get your unique link & heart-shaped QR Code.",
    },
    tip: {
      id: "Tips: Kamu bisa coba klik & mainkan langsung pratinjau kartunya di sini!",
      en: "Tip: You can tap and interact directly with the card preview right here!",
    },
  },
];

interface HighlightRect {
  top: number;
  left: number;
  width: number;
  height: number;
}

export default function OnboardingGuide({
  lang,
  isOpen,
  initialMode = "welcome",
  onClose,
  onSelectRecipientFilter,
}: OnboardingGuideProps) {
  const [mode, setMode] = useState<"welcome" | "tour">(initialMode);
  const [stepIndex, setStepIndex] = useState(0);
  const [rect, setRect] = useState<HighlightRect | null>(null);

  // Sync mode when reopened
  useEffect(() => {
    if (isOpen) {
      setMode(initialMode);
      setStepIndex(0);
    }
  }, [isOpen, initialMode]);

  const currentStep = TOUR_STEPS[stepIndex];

  const updateSpotlight = useCallback(() => {
    if (!isOpen || mode !== "tour" || !currentStep) {
      setRect(null);
      return;
    }
    const el = document.getElementById(currentStep.targetId);
    if (!el) {
      setRect(null);
      return;
    }
    const r = el.getBoundingClientRect();
    const pad = 10;
    setRect({
      top: Math.max(8, r.top - pad),
      left: Math.max(8, r.left - pad),
      width: Math.min(window.innerWidth - 16, r.width + pad * 2),
      height: Math.min(window.innerHeight - 16, r.height + pad * 2),
    });
  }, [isOpen, mode, currentStep]);

  // Scroll target into view when step changes
  useEffect(() => {
    if (!isOpen || mode !== "tour" || !currentStep) return;
    const el = document.getElementById(currentStep.targetId);
    if (el) {
      const isMobile = window.innerWidth < 640;
      el.scrollIntoView({
        behavior: "smooth",
        block: isMobile ? "start" : "center",
      });
    }
    const t1 = setTimeout(updateSpotlight, 120);
    const t2 = setTimeout(updateSpotlight, 420);

    window.addEventListener("scroll", updateSpotlight, true);
    window.addEventListener("resize", updateSpotlight);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      window.removeEventListener("scroll", updateSpotlight, true);
      window.removeEventListener("resize", updateSpotlight);
    };
  }, [isOpen, mode, stepIndex, currentStep, updateSpotlight]);

  // Keyboard shortcuts (Escape to close, arrows during tour)
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      } else if (mode === "tour" && e.key === "ArrowRight") {
        if (stepIndex < TOUR_STEPS.length - 1) {
          setStepIndex((prev) => prev + 1);
        } else {
          onClose();
        }
      } else if (mode === "tour" && e.key === "ArrowLeft") {
        if (stepIndex > 0) {
          setStepIndex((prev) => prev - 1);
        }
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, mode, stepIndex, onClose]);

  if (!isOpen) return null;

  const isId = lang === "id";

  // ── MODE 1: WELCOME CHOICE MODAL (Need Onboard vs Self Explore) ──
  if (mode === "welcome") {
    return (
      <div className="fixed inset-0 z-[70] flex items-center justify-center p-3 sm:p-4 bg-gray-900/60 backdrop-blur-sm animate-in fade-in duration-200">
        <div className="bg-white max-w-sm sm:max-w-lg w-full max-h-[90dvh] overflow-y-auto rounded-2xl sm:rounded-3xl p-4 sm:p-7 shadow-2xl border border-gray-100 relative animate-in zoom-in-95 duration-200">
          {/* Close (X) */}
          <button
            type="button"
            onClick={onClose}
            aria-label={isId ? "Tutup panduan" : "Close guide"}
            className="absolute top-3 right-3 sm:top-4 sm:right-4 p-1.5 sm:p-2 rounded-full text-gray-400 hover:text-gray-700 hover:bg-gray-100 transition-colors cursor-pointer"
          >
            <X className="w-4 h-4 sm:w-5 sm:h-5" />
          </button>

          {/* Header */}
          <div className="text-center mb-4 sm:mb-6">
            <div className="mx-auto w-11 h-11 sm:w-14 sm:h-14 rounded-xl sm:rounded-2xl bg-amber-50 border border-amber-200/70 flex items-center justify-center mb-2.5 sm:mb-3.5 shadow-2xs">
              <Sparkles className="w-5 h-5 sm:w-7 sm:h-7 text-amber-600" />
            </div>
            <h3 className="font-serif text-xl sm:text-3xl font-bold text-gray-900 mb-1 sm:mb-2">
              {isId ? "Selamat Datang di DearNote" : "Welcome to DearNote"}
            </h3>
            <p className="text-xs sm:text-sm text-gray-600 leading-relaxed max-w-xs sm:max-w-sm mx-auto">
              {isId
                ? "Mau dipandu langkah demi langkah, atau langsung eksplorasi sendiri?"
                : "Want a quick step-by-step walkthrough, or explore on your own?"}
            </p>
          </div>

          {/* Primary 2-Way Choice: Need Onboard vs Self Explore */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3.5 mb-4 sm:mb-6">
            {/* Option A: Need Onboard */}
            <button
              type="button"
              onClick={() => {
                setStepIndex(0);
                setMode("tour");
              }}
              className="group text-left p-3.5 sm:p-5 rounded-xl sm:rounded-2xl border-2 border-gray-900 bg-gray-900 text-white hover:bg-gray-800 transition-all shadow-md hover:shadow-lg cursor-pointer flex flex-row sm:flex-col items-center sm:items-stretch justify-between gap-3"
            >
              <div className="flex items-center justify-between sm:w-full flex-shrink-0">
                <span className="inline-flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-white/15 text-amber-300">
                  <Compass className="w-4 h-4 sm:w-5 sm:h-5" />
                </span>
                <span className="hidden sm:inline-block text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-white/15 text-amber-200">
                  {isId ? "Direkomendasikan" : "Recommended"}
                </span>
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-bold text-sm sm:text-base mb-0.5 sm:mb-1 flex items-center gap-1.5">
                  {isId ? "Pandu Saya" : "Guide Me"}
                  <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 transition-transform group-hover:translate-x-1" />
                </p>
                <p className="text-[11px] sm:text-xs text-gray-300 leading-snug sm:leading-relaxed">
                  {isId
                    ? "Tur singkat 6 langkah — pilih tema, isi pesan, media, & preview."
                    : "Quick 6-step tour — themes, messages, media & preview."}
                </p>
              </div>
            </button>

            {/* Option B: Skip / Self Explore */}
            <button
              type="button"
              onClick={onClose}
              className="group text-left p-3.5 sm:p-5 rounded-xl sm:rounded-2xl border-2 border-gray-200 bg-white hover:border-gray-400 hover:bg-gray-50/70 text-gray-900 transition-all cursor-pointer flex flex-row sm:flex-col items-center sm:items-stretch justify-between gap-3"
            >
              <div className="flex items-center justify-between sm:w-full flex-shrink-0">
                <span className="inline-flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-gray-100 text-gray-700 group-hover:bg-gray-200 transition-colors">
                  <CheckCircle2 className="w-4 h-4 sm:w-5 sm:h-5" />
                </span>
                <span className="hidden sm:inline-block text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-gray-100 text-gray-500">
                  {isId ? "Lewati" : "Skip"}
                </span>
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-bold text-sm sm:text-base mb-0.5 sm:mb-1">
                  {isId ? "Jelajahi Sendiri" : "Self Explore"}
                </p>
                <p className="text-[11px] sm:text-xs text-gray-500 leading-snug sm:leading-relaxed">
                  {isId
                    ? "Langsung buat sendiri. Panduan tetap bisa dibuka kapan saja."
                    : "Jump right in freely. Reopen this guide anytime."}
                </p>
              </div>
            </button>
          </div>

          {/* Quick Recipient Filter Shortcuts */}
          <div className="pt-3 sm:pt-4 border-t border-gray-100">
            <p className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-wider text-gray-400 text-center mb-2 sm:mb-3">
              {isId
                ? "Atau langsung filter template untuk:"
                : "Or filter templates by recipient:"}
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 sm:gap-2">
              {(
                [
                  { id: "couple", emoji: "💖", labelId: "Pasangan", labelEn: "Couple" },
                  { id: "friend", emoji: "👯", labelId: "Sahabat", labelEn: "Friend" },
                  { id: "family", emoji: "🏠", labelId: "Keluarga", labelEn: "Family" },
                  { id: "general", emoji: "✨", labelId: "Umum", labelEn: "General" },
                ] as const
              ).map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    onSelectRecipientFilter(item.id);
                    onClose();
                  }}
                  className="flex items-center justify-center gap-1 px-2.5 py-1.5 sm:px-3 sm:py-2 rounded-lg sm:rounded-xl border border-gray-200 hover:border-gray-900 hover:bg-gray-50 text-[11px] sm:text-xs font-semibold text-gray-700 transition-all cursor-pointer"
                >
                  <span>{item.emoji}</span>
                  <span>{isId ? item.labelId : item.labelEn}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ── MODE 2: INTERACTIVE STEP-BY-STEP SPOTLIGHT TOUR ──
  const progressPct = ((stepIndex + 1) / TOUR_STEPS.length) * 100;
  const isLastStep = stepIndex === TOUR_STEPS.length - 1;

  return (
    <div className="fixed inset-0 z-[70] pointer-events-none">
      {/* Darkened Backdrop with Spotlight Cutout */}
      {rect ? (
        <div
          className="fixed inset-0 pointer-events-auto transition-all duration-300"
          onClick={onClose}
          style={{
            background: "rgba(15, 23, 42, 0.52)",
            clipPath: `polygon(
              0% 0%, 0% 100%, 100% 100%, 100% 0%, 0% 0%,
              ${rect.left}px ${rect.top}px,
              ${rect.left + rect.width}px ${rect.top}px,
              ${rect.left + rect.width}px ${rect.top + rect.height}px,
              ${rect.left}px ${rect.top + rect.height}px,
              ${rect.left}px ${rect.top}px
            )`,
          }}
        />
      ) : (
        <div
          className="fixed inset-0 bg-gray-900/50 backdrop-blur-[1px] pointer-events-auto"
          onClick={onClose}
        />
      )}

      {/* Glowing Highlight Ring around active target */}
      {rect && (
        <div
          className="fixed rounded-2xl border-2 border-amber-400 ring-4 ring-amber-300/30 pointer-events-none transition-all duration-300"
          style={{
            top: rect.top,
            left: rect.left,
            width: rect.width,
            height: rect.height,
          }}
        />
      )}

      {/* Floating Tour Card (Compact bottom-docked on mobile, bottom-center floating on desktop) */}
      <div className="fixed inset-x-0 bottom-2.5 sm:bottom-6 px-3 sm:px-4 flex justify-center pointer-events-none z-[75]">
        <div className="pointer-events-auto bg-white w-full max-w-sm sm:max-w-md rounded-2xl shadow-2xl border border-gray-200 overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-200">
          {/* Progress Bar */}
          <div className="h-1 sm:h-1.5 w-full bg-gray-100">
            <div
              className="h-full bg-gray-900 transition-all duration-300"
              style={{ width: `${progressPct}%` }}
            />
          </div>

          <div className="p-3.5 sm:p-5">
            {/* Top Row: Step Counter + Skip */}
            <div className="flex items-center justify-between gap-2 mb-2 sm:mb-3">
              <div className="flex items-center gap-2">
                <span className="inline-flex items-center justify-center w-7 h-7 sm:w-8 sm:h-8 rounded-lg sm:rounded-xl bg-gray-100">
                  {currentStep.icon}
                </span>
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-gray-400 block leading-tight">
                    {isId
                      ? `Langkah ${stepIndex + 1} / ${TOUR_STEPS.length}`
                      : `Step ${stepIndex + 1} / ${TOUR_STEPS.length}`}
                  </span>
                  <span className="text-[11px] sm:text-xs font-semibold text-gray-700">
                    {isId ? currentStep.badge.id : currentStep.badge.en}
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={onClose}
                className="text-[11px] sm:text-xs font-semibold text-gray-400 hover:text-gray-800 px-2 py-1 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer"
              >
                {isId ? "Lewati" : "Skip"}
              </button>
            </div>

            {/* Content */}
            <h4 className="font-serif text-base sm:text-xl font-bold text-gray-900 mb-1">
              {isId ? currentStep.title.id : currentStep.title.en}
            </h4>
            <p className="text-xs sm:text-sm text-gray-600 leading-snug sm:leading-relaxed mb-2.5 sm:mb-3">
              {isId ? currentStep.description.id : currentStep.description.en}
            </p>

            {/* Pro Tip */}
            <div className="bg-amber-50/80 border border-amber-200/70 rounded-lg sm:rounded-xl px-2.5 py-1.5 sm:px-3.5 sm:py-2 text-[11px] sm:text-xs text-amber-900 font-medium mb-3 sm:mb-4 leading-snug">
              {isId ? currentStep.tip.id : currentStep.tip.en}
            </div>

            {/* Navigation Footer */}
            <div className="flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => setStepIndex((prev) => Math.max(0, prev - 1))}
                disabled={stepIndex === 0}
                className="inline-flex items-center gap-1 px-2.5 sm:px-3.5 py-1.5 sm:py-2 rounded-lg sm:rounded-xl border border-gray-200 text-[11px] sm:text-xs font-semibold text-gray-700 hover:bg-gray-50 disabled:opacity-35 disabled:cursor-not-allowed transition-all cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                {isId ? "Kembali" : "Back"}
              </button>

              {/* Step dots */}
              <div className="flex items-center gap-1">
                {TOUR_STEPS.map((_, idx) => (
                  <button
                    key={idx}
                    type="button"
                    aria-label={`Step ${idx + 1}`}
                    onClick={() => setStepIndex(idx)}
                    className={`h-1.5 sm:h-2 rounded-full transition-all cursor-pointer ${
                      idx === stepIndex
                        ? "w-4 sm:w-5 bg-gray-900"
                        : idx < stepIndex
                        ? "w-1.5 sm:w-2 bg-gray-400"
                        : "w-1.5 sm:w-2 bg-gray-200"
                    }`}
                  />
                ))}
              </div>

              <button
                type="button"
                onClick={() => {
                  if (isLastStep) {
                    onClose();
                  } else {
                    setStepIndex((prev) => prev + 1);
                  }
                }}
                className="inline-flex items-center gap-1 px-3 sm:px-4 py-1.5 sm:py-2 rounded-lg sm:rounded-xl bg-gray-900 hover:bg-gray-800 text-white text-[11px] sm:text-xs font-bold shadow-sm transition-all cursor-pointer"
              >
                {isLastStep ? (
                  <>
                    {isId ? "Mulai!" : "Start!"}
                    <CheckCircle2 className="w-3.5 h-3.5" />
                  </>
                ) : (
                  <>
                    {isId ? "Lanjut" : "Next"}
                    <ArrowRight className="w-3.5 h-3.5" />
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
