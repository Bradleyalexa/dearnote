import { z } from "zod";

// Available templates in the application
export const TEMPLATES = [
  "classic_editorial",
  "polaroid_scrapbook",
  "scrapbook",
  "pink_book_folds",
  "apology_letter",
  "open_when_cards",
  "nocturnal_journal",
  "gift_box_reveal",
  "playful_gift",
  "playful_dog",
  "playful_pooh",
  "eternal_love",
  "birthday_magic",
  "blooming_note",
  "graduation_note",
  "graduation_memory_lane",
  "sweet_cradle",
  "tender_welcome",
  "christmas_magic",
  "new_year_magic",
  "new_year_boarding",
  "new_year_velvet",
  "new_year_mixtape",
  "new_year_porcelain",
  "christmas_atelier",
  "new_year_deco",
  "imlek_ming",
  "imlek_fire_goat",
  "lebaran_andalus",
  "christmas_minimal",
  "new_year_minimal",
  "imlek_minimal",
  "lebaran_minimal",
  "ramadhan_blessings",
  "mothers_day",
  "herbarium_book",
  "teachers_day",
  "fathers_day",
  "cute_apology",
  "farewell_keepsake",
  "evasive_confession",
  "playful_cat",
  "anniversary_scrapbook",
  "boyfriend_permit",
  "date_invitation",
  "date_ticket",
  "selfie_detector",
  "selfie_request",
] as const;

export const TemplateSchema = z.enum(TEMPLATES);
export type TemplateType = z.infer<typeof TemplateSchema>;

// Photo item schema for drafts (uses R2 storage keys)
export const DraftPhotoSchema = z.object({
  key: z.string().min(1, { message: "Berkas foto tidak valid" }),
  src: z.string().min(1, { message: "Tautan foto tidak valid" }),
  caption: z.string().max(120, { message: "Teks foto maksimal 120 karakter" }).optional(),
});

// Voice note schema for drafts (uses R2 storage key)
export const DraftVoiceNoteSchema = z.object({
  key: z.string().min(1, { message: "Pesan suara tidak valid" }),
  src: z.string().min(1, { message: "Tautan pesan suara tidak valid" }),
  durationSeconds: z.number().max(60, { message: "Durasi pesan suara maksimal 60 detik" }).optional(),
});

// Background music schema for drafts (preset choices)
export const DraftBgMusicSchema = z.object({
  key: z.string().min(1, { message: "Musik latar tidak valid" }),
  src: z.string().min(1, { message: "Tautan musik latar tidak valid" }),
  durationSeconds: z.number().optional(),
});

// Flower item schema for pressed-flower arrangement state
export const FlowerItemSchema = z.object({
  idx: z.number(),
  x: z.number(),
  y: z.number(),
  rotation: z.number(),
  scale: z.number(),
});

// Digital Gift / Amplop Digital schemas (completely optional)
export const DigitalGiftModeSchema = z.enum(["envelope_link", "voucher", "receive_qr"]);
export type DigitalGiftMode = z.infer<typeof DigitalGiftModeSchema>;

export const DraftDigitalGiftSchema = z.object({
  enabled: z.boolean().optional(),
  mode: DigitalGiftModeSchema,
  title: z.string().max(60, { message: "Judul amplop maksimal 60 karakter" }).optional(),
  message: z.string().max(180, { message: "Pesan amplop maksimal 180 karakter" }).optional(),
  // Mode 1: Link Amplop (DANA Kaget, GoPay Hadiah, ShopeePay, etc.)
  claimUrl: z.string().max(500, { message: "Tautan amplop maksimal 500 karakter" }).optional(),
  providerName: z.string().max(40, { message: "Nama penyedia maksimal 40 karakter" }).optional(),
  // Mode 2: Kode Voucher / e-Gift
  voucherBrand: z.string().max(50, { message: "Nama brand maksimal 50 karakter" }).optional(),
  voucherCode: z.string().max(80, { message: "Kode voucher maksimal 80 karakter" }).optional(),
  voucherUrl: z.string().max(500, { message: "Tautan redeem maksimal 500 karakter" }).optional(),
  // Mode 3: QR Terima Angpao / Rekening
  qrKey: z.string().optional(),
  qrSrc: z.string().optional(),
  bankName: z.string().max(40, { message: "Nama bank/e-wallet maksimal 40 karakter" }).optional(),
  accountNumber: z.string().max(40, { message: "Nomor rekening maksimal 40 karakter" }).optional(),
  accountHolder: z.string().max(60, { message: "Nama pemilik rekening maksimal 60 karakter" }).optional(),
});

export type DraftDigitalGift = z.infer<typeof DraftDigitalGiftSchema>;

export const PublishedDigitalGiftSchema = DraftDigitalGiftSchema.omit({ qrKey: true });
export type PublishedDigitalGift = z.infer<typeof PublishedDigitalGiftSchema>;

export function normalizeGiftUrl(url?: string): string | null {
  if (!url) return null;
  const trimmed = url.trim();
  if (!trimmed) return null;
  if (/^javascript:/i.test(trimmed) || /^data:/i.test(trimmed)) return null;
  if (/^https?:\/\/.+/i.test(trimmed)) return trimmed;
  if (/^[a-z0-9-]+(\.[a-z0-9-]+)+(\/.*)?$/i.test(trimmed)) {
    return `https://${trimmed}`;
  }
  return null;
}

export function hasActiveDigitalGift(
  gift?: DraftDigitalGift | PublishedDigitalGift | null
): boolean {
  if (!gift || gift.enabled === false) return false;
  if (gift.mode === "envelope_link") {
    return Boolean(normalizeGiftUrl(gift.claimUrl) || (gift.qrSrc || "").trim());
  }
  if (gift.mode === "voucher") {
    return Boolean((gift.voucherCode || "").trim());
  }
  if (gift.mode === "receive_qr") {
    return Boolean((gift.qrSrc || "").trim() || (gift.accountNumber || "").trim());
  }
  return false;
}

// Schema for card drafts created by the user (pre-payment)
export const CardDraftSchema = z.object({
  template: TemplateSchema,
  fromName: z.string().min(1, { message: "Nama pengirim wajib diisi" }).max(40, { message: "Nama pengirim maksimal 40 karakter" }),
  toName: z.string().min(1, { message: "Nama penerima wajib diisi" }).max(40, { message: "Nama penerima maksimal 40 karakter" }),
  secretCode: z.string().max(12, { message: "Kode akses maksimal 12 karakter" }).optional(), // Cosmetic code (optional)
  letterTitle: z.string().max(80, { message: "Judul catatan maksimal 80 karakter" }).optional(),
  letterBody: z.string().min(1, { message: "Isi catatan wajib diisi" }).max(5000, { message: "Isi catatan maksimal 5000 karakter" }),
  photos: z.array(DraftPhotoSchema).max(5, { message: "Maksimal hanya boleh 5 foto" }),
  voiceNote: DraftVoiceNoteSchema.optional(),
  bgMusic: DraftBgMusicSchema.optional(),
  finalMessage: z.string().max(300, { message: "Pesan penutup maksimal 300 karakter" }).optional(),
  favoriteMoments: z.array(z.string()).optional(),
  themeColor: z.string().max(30).optional(),
  flowers: z.array(FlowerItemSchema).optional(),
  openingGame: z.string().optional(),
  digitalGift: DraftDigitalGiftSchema.optional(),
  lang: z.string().optional(),
});

export type CardDraft = z.infer<typeof CardDraftSchema>;

// Photo item schema for published cards (uses relative paths within the card folder)
export const PublishedPhotoSchema = z.object({
  src: z.string().min(1),
  caption: z.string().max(120).optional(),
});

// Voice note schema for published cards (uses relative paths within the card folder)
export const PublishedVoiceNoteSchema = z.object({
  src: z.string().min(1),
  durationSeconds: z.number().max(60).optional(),
});

// Background music schema for published cards (uses relative paths within the card folder)
export const PublishedBgMusicSchema = z.object({
  src: z.string().min(1),
  durationSeconds: z.number().optional(),
});

// Schema for the config.json stored inside the published card folder on R2
export const PublishedConfigSchema = z.object({
  cardId: z.string().min(1),
  template: TemplateSchema,
  fromName: z.string().min(1).max(40),
  toName: z.string().min(1).max(40),
  secretCode: z.string().max(12).optional(),
  letterTitle: z.string().max(80).optional(),
  letterBody: z.string().min(1).max(5000),
  photos: z.array(PublishedPhotoSchema).max(5),
  voiceNote: PublishedVoiceNoteSchema.optional(),
  bgMusic: PublishedBgMusicSchema.optional(),
  finalMessage: z.string().max(300).optional(),
  favoriteMoments: z.array(z.string()).optional(),
  themeColor: z.string().max(30).optional(),
  flowers: z.array(FlowerItemSchema).optional(),
  openingGame: z.string().optional(),
  digitalGift: PublishedDigitalGiftSchema.optional(),
  lang: z.string().optional(),
  publishedAt: z.string().datetime(),
  expiresAt: z.string().datetime(),
});

export type PublishedConfig = z.infer<typeof PublishedConfigSchema>;
