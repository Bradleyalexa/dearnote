"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { createPortal } from "react-dom";
import { generateConfig } from "@/lib/publisher/generate-config";
import { generateIndexHtml } from "@/lib/publisher/generate-index-html";
import { TemplateType } from "@/lib/schemas/card-draft";
import { useI18nStore } from "@/lib/i18n/store";

export const TEMPLATE_REGISTRY: {
  id: TemplateType;
  name: string;
  description: string;
  category: "semua" | "minimal" | "romantic" | "playful" | "interaktif" | "hari_raya";
  audience: ("couple" | "friend" | "family" | "general")[];
  accent: string;
  tags: string[];
}[] = [
  {
    id: "classic_editorial",
    name: "Classic Editorial",
    description: "Elegant serif typography, warm cream paper, subtle dust particles.",
    category: "minimal",
    audience: ["general"],
    accent: "linear-gradient(135deg, #F5F0E8, #DDD3C0)",
    tags: ["Farewell", "Thank You", "Family"],
  },
  {
    id: "nocturnal_journal",
    name: "Nocturnal Journal",
    description: "Starry night sky, dark, quiet, and minimalist.",
    category: "minimal",
    audience: ["general"],
    accent: "linear-gradient(135deg, #1A1A2E, #16213E)",
    tags: ["Family", "Farewell", "Memories"],
  },
  {
    id: "apology_letter",
    name: "Apology Letter",
    description: "Wax-sealed envelope, heartfelt handwritten letter — touching.",
    category: "minimal",
    audience: ["general"],
    accent: "linear-gradient(135deg, #E8E0D8, #CFC4B8)",
    tags: ["Apology"],
  },
  {
    id: "scrapbook",
    name: "Vintage Scrapbook",
    description: "Dark brown cover, draggable polaroids, nostalgic feel.",
    category: "romantic",
    audience: ["couple", "friend"],
    accent: "linear-gradient(135deg, #BF8A60, #8C6040)",
    tags: ["Couple", "Friendship"],
  },
  {
    id: "pink_book_folds",
    name: "Pink Book Folds",
    description: "Cute pastel pink binder, 3D page animations, cassette tape.",
    category: "romantic",
    audience: ["couple"],
    accent: "linear-gradient(135deg, #FFCCE0, #FFB3D1)",
    tags: ["Couple", "Birthday"],
  },
  {
    id: "open_when_cards",
    name: "Open When Cards",
    description: "Collection of interactive envelope flip-cards for various moments.",
    category: "interaktif",
    audience: ["couple", "friend"],
    accent: "linear-gradient(135deg, #FAF6F0, #DDD0BC)",
    tags: ["LDR", "Friendship", "Birthday"],
  },
  {
    id: "gift_box_reveal",
    name: "Gift Box Reveal",
    description: "3D gift box, pull ribbon, celebratory confetti!",
    category: "interaktif",
    audience: ["general"],
    accent: "linear-gradient(135deg, #FF9A9E, #FF6B6B)",
    tags: ["Birthday", "Graduation", "Anniversary"],
  },
  {
    id: "playful_gift",
    name: "Playful Cute Gift",
    description: "Cute pastel pink gift box, cheerful balloons & bubbles.",
    category: "playful",
    audience: ["general"],
    accent: "linear-gradient(135deg, #FFE5EC, #F0E6FF)",
    tags: ["Birthday", "Couple"],
  },
  {
    id: "playful_dog",
    name: "Playful Shiba Dog",
    description: "Interactive Shiba Inu! Tap to wake up, feed bones, play ball.",
    category: "playful",
    audience: ["couple", "friend"],
    accent: "linear-gradient(135deg, #FFF9E6, #FFE4CC)",
    tags: ["Couple", "Friendship", "Birthday"],
  },
  {
    id: "playful_pooh",
    name: "Playful Pooh Bear",
    description: "Sleeping Pooh, wake up, eat honey, play with bees — super cute!",
    category: "playful",
    audience: ["couple", "friend"],
    accent: "linear-gradient(135deg, #FFFDE6, #FFCB4C33)",
    tags: ["Couple", "Friendship", "Birthday"],
  },
  {
    id: "playful_cat",
    name: "Playful Cozy Cat",
    description: "Buka kiriman kotak misterius, mainkan laser merah, suapi kue ikan, dan manjakan si manis untuk membaca pesanmu.",
    category: "playful",
    audience: ["couple", "friend"],
    accent: "linear-gradient(135deg, #FFE4E1, #FAF0E6, #FFF9E6)",
    tags: ["Cute", "Cat", "Interactive", "Flagship"],
  },
  {
    id: "birthday_magic",
    name: "Birthday Magic",
    description: "Ultimate flagship birthday template! Pop rising balloons, blow out interactive cake candles, swipe 3D memories, and trigger fireworks!",
    category: "playful",
    audience: ["general"],
    accent: "linear-gradient(135deg, #FF99C8, #FCF6BD, #D0F4DE, #A9DEF9, #E4C1F9)",
    tags: ["Birthday", "Anniversary", "Flagship"],
  },
  {
    id: "blooming_note",
    name: "Blooming Note",
    description: "Heartwarming floral surprise flagship. Tap the wax-sealed envelope to watch procedurally growing vines and blooming wildflowers fill the screen.",
    category: "interaktif",
    audience: ["general"],
    accent: "linear-gradient(135deg, #FFB7B2, #E8C7EA, #B5EAD7)",
    tags: ["Anniversary", "Birthday", "Flagship"],
  },
  {
    id: "graduation_note",
    name: "Graduation Note",
    description: "Premium flagship graduation celebration. Sophisticated navy & gold design, elegant diploma scroll reveal, confetti burst.",
    category: "interaktif",
    audience: ["friend", "family"],
    accent: "linear-gradient(135deg, #1B2B4D, #D4AF37, #4A90E2)",
    tags: ["Graduation", "Achievement", "Flagship"],
  },
  {
    id: "graduation_memory_lane",
    name: "Graduation Memory Lane",
    description: "Elegant single-page graduation memory lane. Cozy cream & gold theme, photo scrapbook grid, and audio card with pink P.S. details.",
    category: "interaktif",
    audience: ["friend", "family"],
    accent: "linear-gradient(135deg, #FDF7E7, #D4AF37, #FDF0F2)",
    tags: ["Graduation", "Scrapbook", "Memory Lane"],
  },
  {
    id: "sweet_cradle",
    name: "Sweet Cradle Surprise",
    description: "Heartwarming newborn baby congratulations flagship template. Interactive cradle rocking, spinning mobile, baby footprint wax seal, and sweet pastel lullaby elements.",
    category: "playful",
    audience: ["family"],
    accent: "linear-gradient(135deg, #FFF0F5, #E0FFFF, #FFFACD)",
    tags: ["Newborn", "Family", "Congratulations", "Flagship"],
  },  
  {
    id: "eternal_love",
    name: "Eternal Love Cinema",
    description: "Most premium couple template — cinematic chapters, canvas particles, typewriter, polaroid gallery & fireworks finale.",
    category: "romantic",
    audience: ["couple"],
    accent: "linear-gradient(135deg, #2c1020, #c8936a)",
    tags: ["Couple", "Anniversary", "Flagship"],
  },
  {
    id: "anniversary_scrapbook",
    name: "Anniversary Scrapbook",
    description: "Premium anniversary template with interactive glowing particles, rose gold accents, typewriter love letter, and a gorgeous collaged vintage scrapbook memories gallery.",
    category: "romantic",
    audience: ["couple"],
    accent: "linear-gradient(135deg, #5A1827, #FEE6EA)",
    tags: ["Couple", "Anniversary", "Scrapbook", "Gallery"],
  },
  {
    id: "tender_welcome",
    name: "Tender Welcome Nursery",
    description: "Elegant minimalist newborn congratulations template for parents. Warm sand-beige linen theme, hand-pressed leaf wax seal, gentle morning sunbeam glow, and olive branch motifs.",
    category: "minimal",
    audience: ["family"],
    accent: "linear-gradient(135deg, #F5EBE6, #E8EFE9, #DDD3C0)",
    tags: ["Newborn", "Parents", "Minimalist", "Warm"],
  },
  {
    id: "christmas_magic",
    name: "Christmas Magic",
    description: "Magical Christmas flagship template! Shake the interactive snow globe, decorate & light up the Christmas tree, read cozy cards on glowing fairy lights, and watch Santa fly across the night sky!",
    category: "hari_raya",
    audience: ["general"],
    accent: "linear-gradient(135deg, #A8201A, #143601, #F0E6D2)",
    tags: ["Christmas", "Holiday", "Interactive", "Flagship"],
  },
  {
    id: "new_year_magic",
    name: "New Year 2027 Magic",
    description: "Midnight navy & champagne gold New Year flagship template! Trigger the 3-2-1 countdown fireworks, release 3 glowing wish lanterns into the starry sky, read golden-foil letters, flip 2026 Polaroid highlights, and tap the sky to launch fireworks!",
    category: "hari_raya",
    audience: ["general", "couple", "friend", "family"],
    accent: "linear-gradient(135deg, #050816, #1A1B41, #F5D076)",
    tags: ["New Year", "2027", "Fireworks", "Interactive", "Flagship"],
  },
  {
    id: "new_year_boarding",
    name: "First-Class Boarding Pass 2027",
    description: "Luxury aviation boarding pass from 2026 to 2027! Deep navy & archival ivory perforated ticket with Flight NY-2027 barcode, interactive terracotta passport stamp, airmail letter, and vintage travel postcards.",
    category: "hari_raya",
    audience: ["general", "couple", "friend", "family"],
    accent: "linear-gradient(135deg, #122640, #FBF7EF, #C84B31)",
    tags: ["New Year", "2027", "Travel", "Boarding Pass", "Interactive"],
  },
  {
    id: "new_year_velvet",
    name: "La Nuit 2027 (Velvet Champagne)",
    description: "Parisian merlot burgundy, pearl cream & rose-gold soirée card! Tap the crystal champagne flutes to toast into 2027 with rising effervescent bubbles, acoustic glass clink, and velvet-matted keepsakes.",
    category: "hari_raya",
    audience: ["general", "couple", "friend", "family"],
    accent: "linear-gradient(135deg, #3D0E18, #701C2E, #E8BCA8)",
    tags: ["New Year", "2027", "Champagne", "Luxury", "Romantic"],
  },
  {
    id: "new_year_mixtape",
    name: "Memory Tape '27 (Analog Film)",
    description: "Nostalgic 2026 → 2027 analog cassette & 35mm film time capsule! Press Play to spin the tape reels, roll the counter to 2027, read folded J-card liner notes, and flip date-stamped 35mm film frames.",
    category: "hari_raya",
    audience: ["general", "couple", "friend", "family"],
    accent: "linear-gradient(135deg, #242E3A, #F6F0E4, #D9822B)",
    tags: ["New Year", "2027", "Retro", "Cassette", "Film", "Indie"],
  },
  {
    id: "new_year_porcelain",
    name: "Cobalt 2027 (Royal Porcelain)",
    description: "Delft royal cobalt blue, porcelain white & brushed silver New Year stationery! Tap the embossed silver 2027 seal to bloom cobalt firework filigree, read double-framed porcelain letterpress, and admire tile-matted photos.",
    category: "hari_raya",
    audience: ["general", "couple", "friend", "family"],
    accent: "linear-gradient(135deg, #163A70, #F8FAFD, #94A4B8)",
    tags: ["New Year", "2027", "Porcelain", "Cobalt", "Luxury", "Editorial"],
  },
  // ── Luxury Seasonal Collection — Ornate / Grand Festive ──
  {
    id: "christmas_atelier",
    name: "Noël Atelier (Christmas Ornate)",
    description: "British heritage luxury stationery in deep pine, oxblood burgundy & gold foil. Fine-line botanical holly engravings, tactile wax-sealed envelope opening, and cotton parchment letter.",
    category: "hari_raya",
    audience: ["general", "couple", "friend", "family"],
    accent: "linear-gradient(135deg, #0E2419, #5C1620, #D4AF6A)",
    tags: ["Christmas", "Ornate", "Luxury", "Editorial"],
  },
  {
    id: "new_year_deco",
    name: "Gatsby Midnight (New Year Ornate)",
    description: "1920s Art Deco grand hotel invitation in obsidian navy & champagne gold foil. Stepped geometric frames, radiating sunburst behind a sculptural 2027 numeral, and parting Deco doors.",
    category: "hari_raya",
    audience: ["general", "couple", "friend", "family"],
    accent: "linear-gradient(135deg, #080C18, #10172B, #E6C987)",
    tags: ["New Year", "Ornate", "Luxury", "Art Deco"],
  },
  {
    id: "imlek_ming",
    name: "Imperial Ming Lattice (Imlek Ornate)",
    description: "Luxury crimson lacquer red packet inspired by Shanghai heritage craft. Fine-line Ming window lattice framing, auspicious xiangyun clouds, sculpted gold-foil 福 clasp, and xuan rice-paper insert.",
    category: "hari_raya",
    audience: ["general", "family", "friend", "couple"],
    accent: "linear-gradient(135deg, #7A1216, #981B1F, #E6C068)",
    tags: ["Imlek", "Lunar New Year", "Ornate", "Luxury"],
  },
  {
    id: "imlek_fire_goat",
    name: "Fire Goat 2027 — Ding Wei (Imlek Shio)",
    description: "2027 Collector's Edition celebrating the Year of the Fire Goat (丁未年). Sculptural gold-foil Fire Goat medallion, rising flame-cloud scrolls, cinnabar lacquer red packet, and xuan ivory letterpress.",
    category: "hari_raya",
    audience: ["general", "family", "friend", "couple"],
    accent: "linear-gradient(135deg, #9E1B16, #4A0707, #DFB864)",
    tags: ["Imlek", "2027", "Shio", "Kambing Api", "Fire Goat", "Luxury"],
  },
  {
    id: "lebaran_andalus",
    name: "Andalusian Eid (Lebaran Ornate)",
    description: "Alhambra architectural stationery in deep jewel emerald, alabaster cream & burnished brass gold. Fine-line Moroccan arch, hanging filigree lantern, 8-point Rub el Hizb medallion, and Amiri calligraphy.",
    category: "hari_raya",
    audience: ["general", "family", "friend", "couple"],
    accent: "linear-gradient(135deg, #0B3529, #124838, #D9B664)",
    tags: ["Lebaran", "Eid", "Ornate", "Luxury"],
  },
  // ── Luxury Seasonal Collection — Minimalist Elegan ──
  {
    id: "christmas_minimal",
    name: "Winter Press (Christmas Minimal)",
    description: "Gallery-grade minimalist Christmas letterpress on heavyweight alabaster cotton paper. Single fine-line pine sprig engraving, Cormorant Garamond italic, and quiet archival stamps.",
    category: "minimal",
    audience: ["general", "couple", "friend", "family"],
    accent: "linear-gradient(135deg, #F7F4EE, #EFEAE0, #1B2D24)",
    tags: ["Christmas", "Minimalist", "Luxury", "Letterpress"],
  },
  {
    id: "new_year_minimal",
    name: "Monolith 2027 (New Year Minimal)",
    description: "Architectural Swiss-gallery New Year stationery on warm ivory paper. Sculptural Bodoni Moda 2027 numeral crossed by a single champagne-gold hairline rule.",
    category: "minimal",
    audience: ["general", "couple", "friend", "family"],
    accent: "linear-gradient(135deg, #FAF8F4, #C6A86B, #141414)",
    tags: ["New Year", "Minimalist", "Luxury", "Editorial"],
  },
  {
    id: "imlek_minimal",
    name: "Vermilion Seal (Imlek Minimal)",
    description: "Serene East-Asian rice-paper minimalism. Abundant xuan cream negative space, a single vermilion cinnabar 春 chop seal, and one delicate ink plum-blossom branch.",
    category: "minimal",
    audience: ["general", "family", "friend", "couple"],
    accent: "linear-gradient(135deg, #F8F3EB, #EFE8DC, #A62626)",
    tags: ["Imlek", "Lunar New Year", "Minimalist", "Luxury"],
  },
  {
    id: "lebaran_minimal",
    name: "Crescent Silk (Lebaran Minimal)",
    description: "Quiet ecru linen Eid stationery with deep olive-emerald ink and a whisper-thin gold-foil crescent & 8-point star emblem. Calm, spacious, and deeply refined.",
    category: "minimal",
    audience: ["general", "family", "friend", "couple"],
    accent: "linear-gradient(135deg, #F6F2EA, #C4A259, #183329)",
    tags: ["Lebaran", "Eid", "Minimalist", "Luxury"],
  },
  {
    id: "ramadhan_blessings",
    name: "Ramadan Blessings",
    description: "Warm and peaceful Ramadan/Eid flagship template. Light the hanging lantern, strike the Bedug drum, unwrap the Ketupat, read scroll letters, and watch lanterns float up!",
    category: "hari_raya",
    audience: ["general"],
    accent: "linear-gradient(135deg, #004B23, #D4AF37, #0D1B2A)",
    tags: ["Ramadhan", "Lebaran", "Eid", "Interactive", "Flagship"],
  },
  {
    id: "mothers_day",
    name: "Mother's Herbarium Book",
    description: "Elegant 3D pressed-flower herbarium journal. Flip open the linen cover, turn pages of handwritten memories, and discover cozy taped Polaroids with falling flower petals.",
    category: "hari_raya",
    audience: ["family"],
    accent: "linear-gradient(135deg, #FFF0F2, #FFB3C1, #FF8EA6)",
    tags: ["Mother's Day", "Family", "Interactive", "Flagship"],
  },
  {
    id: "herbarium_book",
    name: "Classic Herbarium Book",
    description: "Elegant 3D pressed-flower journal. Drag & drop flowers, cycle polaroid photo stack, and slide out a secret pocket letter. Suitable for partners, best friends, or crushes.",
    category: "romantic",
    audience: ["couple", "friend"],
    accent: "linear-gradient(135deg, #FCF7ED, #DFD3BE, #8B5A2B)",
    tags: ["Herbarium", "Interactive", "General", "Flagship"],
  },
  {
    id: "teachers_day",
    name: "Teacher's Chalkboard Notebook",
    description: "Chalkboard-themed tribute book for teachers. Erase the chalkboard cover with the sponge eraser, grade your teacher with interactive stars/stickers on the report card, cycle photos, and open a 3D red apple gift note.",
    category: "hari_raya",
    audience: ["general"],
    accent: "linear-gradient(135deg, #1B2E24, #C5A880, #FAF9F6)",
    tags: ["Teacher's Day", "School", "Interactive", "Flagship"],
  },
  {
    id: "fathers_day",
    name: "Father's Classic Wallet",
    description: "Classic dark-leather wallet journal tribute to Father. Unbuckle the brass snap fastener, click interactive stamps on Dad's badge board, view warm polaroid photos on a workbench desk, and slide out a vintage pocket watch message.",
    category: "hari_raya",
    audience: ["family"],
    accent: "linear-gradient(135deg, #3D2B1F, #5C4033, #0F2A4A)",
    tags: ["Father's Day", "Family", "Interactive", "Flagship"],
  },
  {
    id: "cute_apology",
    name: "Cute Couple Apology",
    description: "Kirim permintaan maaf menggemaskan ke pasanganmu. Lepas plester luka pink di amplop, kumpulkan poin maaf lewat sesajen Boba/Cokelat, dan pecahkan kue keberuntungan.",
    category: "interaktif",
    audience: ["couple"],
    accent: "linear-gradient(135deg, #FFB5C5, #FFE4E1, #FAF0E6)",
    tags: ["Apology", "Couple", "Cute", "Interactive", "Flagship"],
  },
  {
    id: "farewell_keepsake",
    name: "Sincere Farewell",
    description: "Desain bersih, elegan, dan khidmat untuk perpisahan rekan kerja, teman, atau guru. Minim interaksi, berfokus penuh pada ketulusan pesan, foto berbingkai rapi, dan pesan suara hangat.",
    category: "minimal",
    audience: ["friend", "general"],
    accent: "linear-gradient(135deg, #E6E6E6, #D4AF37, #FFFFFF)",
    tags: ["Farewell", "Goodbye", "Minimalist", "Sincere"],
  },
  {
    id: "evasive_confession",
    name: "Evasive Confession",
    description: "Desain retro Windows 95 pink super lucu dengan 4 pilihan mini-game interaktif pembuka. Tombol 'Gak' akan kabur saat didekati, memaksanya menjawab 'Mau'!",
    category: "interaktif",
    audience: ["couple"],
    accent: "linear-gradient(135deg, #FF6B8B, #FF8E9E, #FFCCD5)",
    tags: ["Confession", "Retro", "Interactive", "Flagship"],
  },
  {
    id: "boyfriend_permit",
    name: "Boyfriend's Permission Slip",
    description: "Template lucu dan playful buat cowok yang mau minta izin (mabar, nongkrong, beli barang). Dilengkapi sesi penyuapan (bribery) interaktif, tombol 'Gak' yang kabur, dan Surat Izin Resmi yang bisa dibagikan!",
    category: "interaktif",
    audience: ["couple"],
    accent: "linear-gradient(135deg, #EEF2FF, #BFDBFE, #3B82F6)",
    tags: ["Interactive", "Playful", "Boyfriend", "Permission", "Flagship"],
  },
  {
    id: "date_invitation",
    name: "Date / Kencan 🌹",
    description: "Undang pasanganmu kencan dengan cara paling imut dan romantis! Pilih tanggal bareng, tentuin kegiatannya, tunggu countdown-nya, dan cetak DearNote Date Ticket yang bisa dishare~",
    category: "interaktif",
    audience: ["couple"],
    accent: "linear-gradient(135deg, #fff1f5, #fda4af, #f43f5e)",
    tags: ["Couple", "Date", "Romantic", "Interactive", "Flagship"],
  },
  {
    id: "date_ticket",
    name: "Tiket Kencan Konser 🎫",
    description: "Undang kencan ala tiket konser atau boarding pass! Desain eksklusif lengkap dengan cetakan foto, barcode, dan detail tanggal kencan bergaya nomor kursi kustom.",
    category: "interaktif",
    audience: ["couple"],
    accent: "linear-gradient(135deg, #1e293b, #ef4444, #f8fafc)",
    tags: ["Couple", "Date", "Concert Ticket", "Playful", "Interactive"],
  },
  {
    id: "selfie_detector",
    name: "Detective Beauty Dossier 🔍",
    description: "Template interaktif bertema berkas kasus detektif untuk meminta foto selfie pacar Anda. Dilengkapi amplop berkas rahasia, janji sogokan upeti, serta kamera pengambil PAP kustom!",
    category: "interaktif",
    audience: ["couple"],
    accent: "linear-gradient(135deg, #F5E6CA, #D4B499, #8C6A5C)",
    tags: ["Interactive", "Playful", "Selfie", "Detective", "Flagship"],
  },
  {
    id: "selfie_request",
    name: "Selfie Request Pager 📱",
    description: "Kirim permintaan PAP kustom dengan gaya pager Y2K & mock chat obrolan yang estetis! Dilengkapi runaway button 'Gak Mau', serta fitur jepret foto langsung ke frame polaroid cantik.",
    category: "interaktif",
    audience: ["couple"],
    accent: "linear-gradient(135deg, #FDE2E4, #FFCAD4, #B5E2FA)",
    tags: ["Interactive", "Playful", "Selfie", "Chat", "Y2K"],
  },
];

type FilterType =
  | "semua"
  | "minimal"
  | "romantic"
  | "playful"
  | "interaktif"
  | "hari_raya"
  | "couple"
  | "friend"
  | "family"
  | "general";

const FILTER_LABELS: Record<FilterType, string> = {
  semua: "All",
  hari_raya: "Hari Raya",
  minimal: "Minimal",
  romantic: "Romantic",
  playful: "Playful",
  interaktif: "Interactive",
  couple: "For Couple",
  friend: "For Friend",
  family: "For Family",
  general: "General",
};

export function makeDummyDraft(templateId: TemplateType) {
  return {
    template: templateId,
    fromName: "Me",
    toName: "You",
    secretCode: "",
    letterTitle: "A Message for You",
    letterBody: "Hello! This is a design preview. The actual letter content will appear here after you fill out the form.",
    photos: [],
    voiceNote: undefined,
    bgMusic: undefined,
    finalMessage: "With all my love",
  };
}

const TEMPLATE_TRANSLATIONS: Record<
  "id" | "en",
  Record<string, { name: string; description: string }>
> = {
  id: {
    classic_editorial: {
      name: "Classic Editorial",
      description: "Tipografi serif klasik, kertas krem hangat, serta efek partikel debu halus yang elegan."
    },
    nocturnal_journal: {
      name: "Nocturnal Journal",
      description: "Jurnal bertema langit malam bertabur bintang, gelap, tenang, dan minimalis."
    },
    apology_letter: {
      name: "Apology Letter",
      description: "Amplop dengan segel lilin wax, surat tulisan tangan tulus — menyentuh hati."
    },
    scrapbook: {
      name: "Vintage Scrapbook",
      description: "Sampul cokelat tua klasik, tumpukan foto polaroid yang bisa digeser, nuansa nostalgia."
    },
    pink_book_folds: {
      name: "Pink Book Folds",
      description: "Binder merah muda pastel imut, animasi lipatan kertas 3D, kaset musik klasik."
    },
    open_when_cards: {
      name: "Open When Cards",
      description: "Koleksi amplop lipat interaktif 'Buka Saat...' untuk berbagai momen penting."
    },
    gift_box_reveal: {
      name: "Gift Box Reveal",
      description: "Kotak hadiah 3D interaktif, tarik pita pembuka, ledakan konfeti perayaan!"
    },
    playful_gift: {
      name: "Playful Cute Gift",
      description: "Kotak kado merah muda pastel imut, balon & gelembung ceria."
    },
    playful_dog: {
      name: "Playful Shiba Dog",
      description: "Shiba Inu interaktif! Ketuk untuk membangunkan, beri makan tulang, main bola."
    },
    playful_pooh: {
      name: "Playful Pooh Bear",
      description: "Beruang Pooh sedang tidur, bangunkan dia, makan madu, main lebah — sangat lucu!"
    },
    playful_cat: {
      name: "Playful Cozy Cat",
      description: "Buka kiriman kotak misterius, mainkan laser merah, suapi kue ikan, dan manjakan si manis untuk membaca pesanmu."
    },
    birthday_magic: {
      name: "Birthday Magic",
      description: "Template ulang tahun termewah! Terbangkan balon, tiup lilin kue interaktif, geser foto kenangan 3D, dan nyalakan kembang api!"
    },
    blooming_note: {
      name: "Blooming Note",
      description: "Template kejutan bunga premium. Ketuk amplop bersiggel wax untuk melihat sulur tanaman tumbuh dan bunga liar bermekaran indah di layar."
    },
    graduation_note: {
      name: "Graduation Note",
      description: "Perayaan kelulusan wisuda premium. Desain elegan warna navy & emas, gulungan ijazah interaktif, ledakan konfeti meriah."
    },
    graduation_memory_lane: {
      name: "Graduation Memory Lane",
      description: "Jurnal kenangan wisuda satu halaman. Tema krem & emas hangat, galeri foto scrapbook, dan kartu audio dengan catatan kaki P.S. merah muda."
    },
    sweet_cradle: {
      name: "Sweet Cradle Surprise",
      description: "Ucapan selamat kelahiran bayi premium. Ayunkan ranjang bayi interaktif, putar mainan gantung, segel cap kaki bayi, dan lagu pengantar tidur lembut."
    },
    eternal_love: {
      name: "Eternal Love Cinema",
      description: "Template pasangan paling premium — bab sinematik, partikel mengalir, mesin tik kuno, galeri polaroid & kembang api penutup."
    },
    anniversary_scrapbook: {
      name: "Anniversary Scrapbook",
      description: "Template anniversary premium dengan partikel berkilau, aksen rose gold, surat cinta mesin tik, dan kolase galeri kenangan scrapbook antik."
    },
    tender_welcome: {
      name: "Tender Welcome Nursery",
      description: "Ucapan selamat kelahiran bayi bergaya minimalis hangat. Tema kain linen krem pasir, segel lilin cap daun, pancaran sinar mentari pagi, dan motif zaitun."
    },
    christmas_magic: {
      name: "Christmas Magic",
      description: "Template Natal ajaib! Kocok snowglobe interaktif, hias & nyalakan lampu pohon Natal, baca kartu ucapan di bawah lampu peri, dan lihat Santa terbang!"
    },
    new_year_magic: {
      name: "New Year 2027 Magic",
      description: "Template Tahun Baru 2027 megah bernuansa midnight navy & emas! Hitung mundur 3-2-1 kembang api, terbangkan 3 lampion harapan ke langit berbintang, baca surat foil emas, lihat polaroid kenangan 2026, dan tap langit untuk nyalakan kembang api!"
    },
    new_year_boarding: {
      name: "First-Class Boarding Pass 2027",
      description: "Tiket pesawat first-class dari 2026 menuju 2027! Navy aviasi & kertas tiket krem perforasi dengan barcode Flight NY-2027, stempel paspor interaktif, surat airmail, dan galeri kartu pos perjalanan."
    },
    new_year_velvet: {
      name: "La Nuit 2027 (Velvet Champagne)",
      description: "Kartu soirée mewah bernuansa merah burgundy, mutiara krem & rose-gold! Ketuk gelas sampanye kristal untuk bersulang menyambut 2027 dengan gelembung halus dan denting kristal akustik."
    },
    new_year_mixtape: {
      name: "Memory Tape '27 (Kaset & Film 35mm)",
      description: "Kapsul waktu analog 2026 → 2027 bergaya kaset & film 35mm! Tekan PLAY untuk memutar gulungan kaset, baca surat di liner notes, dan lihat foto bergaya film strip bercap tanggal '26 12 31."
    },
    new_year_porcelain: {
      name: "Cobalt 2027 (Porselen Biru & Perak)",
      description: "Stationery Tahun Baru porselen putih, biru kobalt Delft & perak mewah! Ketuk segel perak 2027 untuk membuka ukiran kembang api kobalt, surat berbingkai ganda, dan galeri bergaya ubin porselen."
    },
    christmas_atelier: {
      name: "Noël Atelier (Natal Mewah)",
      description: "Stationery Natal klasik bergaya British heritage — hijau pinus pekat, burgundy, ukiran garis halus daun holly emas, segel lilin interaktif, dan kertas katun."
    },
    new_year_deco: {
      name: "Gatsby Midnight (Tahun Baru Art Deco)",
      description: "Undangan mewah Art Deco 1920-an bernuansa navy & foil emas sampanye. Pintu Art Deco yang terbuka, sunburst geometris di balik angka 2027, dan surat foil gading."
    },
    imlek_ming: {
      name: "Imperial Ming Lattice (Imlek Mewah)",
      description: "Angpao mewah merah lacquer dengan kisi jendela Ming (Lougong) garis emas halus, awan xiangyun, segel kaligrafi emas 福, dan kertas xuan hangat."
    },
    imlek_fire_goat: {
      name: "Kambing Api 2027 — Ding Wei (Imlek Shio)",
      description: "Edisi kolektor Imlek 2027 Tahun Kambing Api (丁未年). Medali Shio Kambing Api foil emas, ukiran awan api huoyun, angpao merah cinnabar lacquer, dan surat kertas xuan."
    },
    lebaran_andalus: {
      name: "Andalusian Eid (Lebaran Mewah)",
      description: "Kartu Lebaran elegan bernuansa zamrud pekat, krem gading & emas kuningan. Lengkung mihrab halus, lentera filigri, medali bintang 8-sudut Rub el Hizb, dan kaligrafi Amiri."
    },
    christmas_minimal: {
      name: "Winter Press (Natal Minimalis)",
      description: "Kartu Natal letterpress minimalis di atas kertas katun alabaster. Satu ukiran garis halus ranting pinus, tipografi Cormorant Garamond, dan nuansa tenang elegan."
    },
    new_year_minimal: {
      name: "Monolith 2027 (Tahun Baru Minimalis)",
      description: "Desain arsitektural minimalis bergaya galeri Swiss. Angka 2027 sculptural Bodoni Moda di atas kertas gading dengan satu garis tipis emas sampanye."
    },
    imlek_minimal: {
      name: "Vermilion Seal (Imlek Minimalis)",
      description: "Minimalisme kertas xuan hangat dengan ruang kosong lega, satu cap stempel merah vermilion 春, dan sehelai goresan tinta ranting bunga plum."
    },
    lebaran_minimal: {
      name: "Crescent Silk (Lebaran Minimalis)",
      description: "Kartu Lebaran minimalis di atas kain linen ecru lembut, tinta hijau zaitun pekat, dan satu lambang bulan sabit & bintang 8-sudut tipis foil emas."
    },
    ramadhan_blessings: {
      name: "Ramadan Blessings",
      description: "Template Ramadan & Lebaran yang damai. Nyalakan lentera gantung, pukul bedug, buka ketupat interaktif, baca gulungan surat, dan terbangkan lampion!"
    },
    mothers_day: {
      name: "Mother's Herbarium Book",
      description: "Jurnal bunga pres 3D Hari Ibu. Buka sampul linen, balik halaman tulisan tangan kenangan, dan temukan foto polaroid dengan kelopak bunga berguguran."
    },
    herbarium_book: {
      name: "Classic Herbarium Book",
      description: "Jurnal bunga pres klasik 3D. Seret & letakkan bunga kering, putar tumpukan foto polaroid, dan tarik surat rahasia. Cocok untuk pacar, sahabat, atau gebetan."
    },
    teachers_day: {
      name: "Teacher's Chalkboard Notebook",
      description: "Notebook papan tulis untuk Hari Guru. Hapus cover papan tulis dengan penghapus spons, beri nilai bintang interaktif di rapot guru, putar foto, dan buka kado apel merah 3D."
    },
    fathers_day: {
      name: "Father's Classic Wallet",
      description: "Dompet kulit gelap klasik untuk Hari Ayah. Buka kancing kuningan dompet, cap stiker penghargaan Ayah, lihat foto polaroid di meja kerja, dan tarik surat jam saku antik."
    },
    cute_apology: {
      name: "Cute Couple Apology",
      description: "Kirim permintaan maaf menggemaskan ke pasanganmu. Lepas plester luka pink di amplop, kumpulkan poin maaf lewat sesajen Boba/Cokelat, dan pecahkan kue keberuntungan."
    },
    farewell_keepsake: {
      name: "Sincere Farewell",
      description: "Desain bersih, elegan, dan khidmat untuk perpisahan rekan kerja, teman, atau guru. Berfokus penuh pada ketulusan pesan, foto berbingkai rapi, dan rekaman suara hangat."
    },
    evasive_confession: {
      name: "Evasive Confession",
      description: "Desain retro Windows 95 pink super lucu dengan 4 pilihan mini-game interaktif pembuka. Tombol 'Gak' akan kabur saat didekati, memaksanya menjawab 'Mau'!"
    },
    boyfriend_permit: {
      name: "Boyfriend's Permission Slip",
      description: "Template lucu buat cowok yang mau minta izin (mabar, nongkrong, beli barang). Dilengkapi sesi penyuapan (bribery) interaktif, tombol 'Gak' yang kabur, dan Surat Izin Resmi!"
    },
    date_invitation: {
      name: "Date Invitation 🌹",
      description: "Undang pasanganmu kencan dengan cara paling imut! Pilih tanggal kencan bersama, tentukan kegiatannya, tunggu countdown, dan cetak Tiket Kencan resmi!"
    },
    date_ticket: {
      name: "Concert Date Ticket 🎫",
      description: "Undang kencan ala tiket konser atau boarding pass! Lengkap dengan cetakan foto, barcode, dan detail kursi tanggal kencan kustom."
    },
    selfie_detector: {
      name: "Detective Beauty Dossier 🔍",
      description: "Template interaktif bertema berkas kasus detektif untuk meminta foto selfie pacar. Dilengkapi amplop rahasia, upeti sogokan, dan kamera pengambil PAP kustom!"
    },
    selfie_request: {
      name: "Selfie Request Pager 📱",
      description: "Kirim permintaan PAP kustom dengan gaya pager Y2K & mock chat estetis! Lengkap dengan runaway button 'Gak Mau', serta fitur jepret foto langsung ke frame polaroid."
    }
  },
  en: {
    classic_editorial: {
      name: "Classic Editorial",
      description: "Elegant serif typography, warm cream paper, subtle dust particles."
    },
    nocturnal_journal: {
      name: "Nocturnal Journal",
      description: "Starry night sky, dark, quiet, and minimalist."
    },
    apology_letter: {
      name: "Apology Letter",
      description: "Wax-sealed envelope, heartfelt handwritten letter — touching."
    },
    scrapbook: {
      name: "Vintage Scrapbook",
      description: "Dark brown cover, draggable polaroids, nostalgic feel."
    },
    pink_book_folds: {
      name: "Pink Book Folds",
      description: "Cute pastel pink binder, 3D page animations, cassette tape."
    },
    open_when_cards: {
      name: "Open When Cards",
      description: "Collection of interactive envelope flip-cards for various moments."
    },
    gift_box_reveal: {
      name: "Gift Box Reveal",
      description: "3D gift box, pull ribbon, celebratory confetti!"
    },
    playful_gift: {
      name: "Playful Cute Gift",
      description: "Cute pastel pink gift box, cheerful balloons & bubbles."
    },
    playful_dog: {
      name: "Playful Shiba Dog",
      description: "Interactive Shiba Inu! Tap to wake up, feed bones, play ball."
    },
    playful_pooh: {
      name: "Playful Pooh Bear",
      description: "Sleeping Pooh, wake up, eat honey, play with bees — super cute!"
    },
    playful_cat: {
      name: "Playful Cozy Cat",
      description: "Open a mysterious box, play with red laser, feed fish treats, and pamper the kitty to unlock your letter."
    },
    birthday_magic: {
      name: "Birthday Magic",
      description: "Ultimate flagship birthday template! Pop rising balloons, blow out interactive cake candles, swipe 3D memories, and trigger fireworks!"
    },
    blooming_note: {
      name: "Blooming Note",
      description: "Heartwarming floral surprise flagship. Tap the wax-sealed envelope to watch procedurally growing vines and blooming wildflowers fill the screen."
    },
    graduation_note: {
      name: "Graduation Note",
      description: "Premium flagship graduation celebration. Sophisticated navy & gold design, elegant diploma scroll reveal, confetti burst."
    },
    graduation_memory_lane: {
      name: "Graduation Memory Lane",
      description: "Elegant single-page graduation memory lane. Cozy cream & gold theme, photo scrapbook grid, and audio card with pink P.S. details."
    },
    sweet_cradle: {
      name: "Sweet Cradle Surprise",
      description: "Heartwarming newborn baby congratulations flagship template. Interactive cradle rocking, spinning mobile, baby footprint wax seal, and sweet pastel lullaby elements."
    },
    eternal_love: {
      name: "Eternal Love Cinema",
      description: "Most premium couple template — cinematic chapters, canvas particles, typewriter, polaroid gallery & fireworks finale."
    },
    anniversary_scrapbook: {
      name: "Anniversary Scrapbook",
      description: "Premium anniversary template with interactive glowing particles, rose gold accents, typewriter love letter, and a gorgeous collaged vintage scrapbook memories gallery."
    },
    tender_welcome: {
      name: "Tender Welcome Nursery",
      description: "Elegant minimalist newborn congratulations template for parents. Warm sand-beige linen theme, hand-pressed leaf wax seal, gentle morning sunbeam glow, and olive branch motifs."
    },
    christmas_magic: {
      name: "Christmas Magic",
      description: "Magical Christmas flagship template! Shake the interactive snow globe, decorate & light up the Christmas tree, read cozy cards on glowing fairy lights, and watch Santa fly across the night sky!"
    },
    new_year_magic: {
      name: "New Year 2027 Magic",
      description: "Midnight navy & champagne gold New Year flagship template! Trigger the 3-2-1 countdown fireworks, release 3 glowing wish lanterns into the starry sky, read golden-foil letters, flip 2026 Polaroid highlights, and tap the sky to launch fireworks!"
    },
    new_year_boarding: {
      name: "First-Class Boarding Pass 2027",
      description: "Luxury aviation boarding pass from 2026 to 2027! Deep navy & archival ivory perforated ticket with Flight NY-2027 barcode, interactive terracotta passport stamp, airmail letter, and vintage travel postcards."
    },
    new_year_velvet: {
      name: "La Nuit 2027 (Velvet Champagne)",
      description: "Parisian merlot burgundy, pearl cream & rose-gold soirée card! Tap the crystal champagne flutes to toast into 2027 with rising effervescent bubbles, acoustic glass clink, and velvet-matted keepsakes."
    },
    new_year_mixtape: {
      name: "Memory Tape '27 (Analog Film)",
      description: "Nostalgic 2026 → 2027 analog cassette & 35mm film time capsule! Press Play to spin the tape reels, roll the counter to 2027, read folded J-card liner notes, and flip date-stamped 35mm film frames."
    },
    new_year_porcelain: {
      name: "Cobalt 2027 (Royal Porcelain)",
      description: "Delft royal cobalt blue, porcelain white & brushed silver New Year stationery! Tap the embossed silver 2027 seal to bloom cobalt firework filigree, read double-framed porcelain letterpress, and admire tile-matted photos."
    },
    christmas_atelier: {
      name: "Noël Atelier (Christmas Ornate)",
      description: "British heritage luxury stationery in deep pine, oxblood burgundy & gold foil. Fine-line botanical holly engravings, tactile wax-sealed envelope opening, and cotton parchment letter."
    },
    new_year_deco: {
      name: "Gatsby Midnight (New Year Ornate)",
      description: "1920s Art Deco grand hotel invitation in obsidian navy & champagne gold foil. Stepped geometric frames, radiating sunburst behind a sculptural 2027 numeral, and parting Deco doors."
    },
    imlek_ming: {
      name: "Imperial Ming Lattice (Imlek Ornate)",
      description: "Luxury crimson lacquer red packet inspired by Shanghai heritage craft. Fine-line Ming window lattice framing, auspicious xiangyun clouds, sculpted gold-foil 福 clasp, and xuan rice-paper insert."
    },
    imlek_fire_goat: {
      name: "Fire Goat 2027 — Ding Wei (Imlek Shio)",
      description: "2027 Collector's Edition celebrating the Year of the Fire Goat (丁未年). Sculptural gold-foil Fire Goat medallion, rising flame-cloud scrolls, cinnabar lacquer red packet, and xuan ivory letterpress."
    },
    lebaran_andalus: {
      name: "Andalusian Eid (Lebaran Ornate)",
      description: "Alhambra architectural stationery in deep jewel emerald, alabaster cream & burnished brass gold. Fine-line Moroccan arch, hanging filigree lantern, 8-point Rub el Hizb medallion, and Amiri calligraphy."
    },
    christmas_minimal: {
      name: "Winter Press (Christmas Minimal)",
      description: "Gallery-grade minimalist Christmas letterpress on heavyweight alabaster cotton paper. Single fine-line pine sprig engraving, Cormorant Garamond italic, and quiet archival stamps."
    },
    new_year_minimal: {
      name: "Monolith 2027 (New Year Minimal)",
      description: "Architectural Swiss-gallery New Year stationery on warm ivory paper. Sculptural Bodoni Moda 2027 numeral crossed by a single champagne-gold hairline rule."
    },
    imlek_minimal: {
      name: "Vermilion Seal (Imlek Minimal)",
      description: "Serene East-Asian rice-paper minimalism. Abundant xuan cream negative space, a single vermilion cinnabar 春 chop seal, and one delicate ink plum-blossom branch."
    },
    lebaran_minimal: {
      name: "Crescent Silk (Lebaran Minimal)",
      description: "Quiet ecru linen Eid stationery with deep olive-emerald ink and a whisper-thin gold-foil crescent & 8-point star emblem. Calm, spacious, and deeply refined."
    },
    ramadhan_blessings: {
      name: "Ramadan Blessings",
      description: "Warm and peaceful Ramadan/Eid flagship template. Light the hanging lantern, strike the Bedug drum, unwrap the Ketupat, read scroll letters, and watch lanterns float up!"
    },
    mothers_day: {
      name: "Mother's Herbarium Book",
      description: "Elegant 3D pressed-flower herbarium journal. Flip open the linen cover, turn pages of handwritten memories, and discover cozy taped Polaroids with falling flower petals."
    },
    herbarium_book: {
      name: "Classic Herbarium Book",
      description: "Elegant 3D pressed-flower journal. Drag & drop flowers, cycle polaroid photo stack, and slide out a secret pocket letter. Suitable for partners, best friends, or crushes."
    },
    teachers_day: {
      name: "Teacher's Chalkboard Notebook",
      description: "Chalkboard-themed tribute book for teachers. Erase the chalkboard cover with the sponge eraser, grade your teacher with interactive stars/stickers on the report card, cycle photos, and open a 3D red apple gift note."
    },
    fathers_day: {
      name: "Father's Classic Wallet",
      description: "Classic dark-leather wallet journal tribute to Father. Unbuckle the brass snap fastener, click interactive stamps on Dad's badge board, view warm polaroid photos on a workbench desk, and slide out a vintage pocket watch message."
    },
    cute_apology: {
      name: "Cute Couple Apology",
      description: "Send a cute apology. Peel off the pink Band-Aid, collect forgiveness points with boba/chocolate treats, and crack open a fortune cookie."
    },
    farewell_keepsake: {
      name: "Sincere Farewell",
      description: "Clean, elegant, and solemn design for farewells. Fully focuses on sincere letter text, neat photo frames, and a warm voice note."
    },
    evasive_confession: {
      name: "Evasive Confession",
      description: "Super cute retro pink Windows 95 layout with 4 opening mini-games. The 'No' button runs away, forcing them to click 'Yes'!"
    },
    boyfriend_permit: {
      name: "Boyfriend's Permission Slip",
      description: "A cute and playful template for boys/husbands asking for permission (buying stuff, gaming, going out). Features interactive bribery vouchers, a runaway 'No' button, and a shareable Approved Slip!"
    },
    date_invitation: {
      name: "Date Invitation 🌹",
      description: "Invite your partner on a date in the cutest way! Pick a date together, choose activities, watch the countdown, and print a shareable DearNote Date Ticket~"
    },
    date_ticket: {
      name: "Concert Date Ticket 🎫",
      description: "Invite your partner with a retro concert gig theme! Complete with barcode, customized seat/row/section date stubs, and elegant typography."
    },
    selfie_detector: {
      name: "Detective Beauty Dossier 🔍",
      description: "Playful detective-themed dossier to request a selfie from your partner. Features folder dossiers, bribery vouchers, and interactive camera framing!"
    },
    selfie_request: {
      name: "Selfie Request Pager 📱",
      description: "A cute Y2K mock chat / pager interface requesting a selfie. Features a runaway button, interactive photo drop/take, and a cute polaroid frame!"
    }
  }
};

interface TemplatePickerProps {
  value: TemplateType;
  onChange: (id: TemplateType) => void;
  autoOpenFilter?: FilterType | null;
  onAutoOpenClose?: () => void;
}

export default function TemplatePicker({ 
  value, 
  onChange,
  autoOpenFilter,
  onAutoOpenClose
}: TemplatePickerProps) {
  const { lang } = useI18nStore();
  const [isOpen, setIsOpen] = useState(false);
  const [filter, setFilter] = useState<FilterType>("semua");
  const [searchQuery, setSearchQuery] = useState("");
  const [highlighted, setHighlighted] = useState<TemplateType>(value);
  const [previewSrc, setPreviewSrc] = useState<string>("");
  const [previewLoading, setPreviewLoading] = useState(false);
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    if (autoOpenFilter) {
      setFilter(autoOpenFilter);
      setIsOpen(true);
      if (onAutoOpenClose) onAutoOpenClose();
    }
  }, [autoOpenFilter, onAutoOpenClose]);

  const getTmplName = (tmpl: any) => {
    const l = lang === "en" ? "en" : "id";
    return TEMPLATE_TRANSLATIONS[l][tmpl.id]?.name || tmpl.name;
  };

  const getTmplDesc = (tmpl: any) => {
    const l = lang === "en" ? "en" : "id";
    return TEMPLATE_TRANSLATIONS[l][tmpl.id]?.description || tmpl.description;
  };

  const getFilterLabel = (f: FilterType) => {
    const labels: Record<string, Record<FilterType, string>> = {
      en: {
        semua: "All",
        minimal: "Minimal",
        romantic: "Romantic",
        playful: "Playful",
        interaktif: "Interactive",
        hari_raya: "Holiday",
        couple: "For Couple",
        friend: "For Friend",
        family: "For Family",
        general: "General",
      },
      id: {
        semua: "Semua",
        minimal: "Minimal",
        romantic: "Romantis",
        playful: "Ceria",
        interaktif: "Interaktif",
        hari_raya: "Hari Raya",
        couple: "Pasangan",
        friend: "Teman",
        family: "Keluarga",
        general: "Umum",
      }
    };
    return labels[lang === "en" ? "en" : "id"][f];
  };

  useEffect(() => {
    setMounted(true);
  }, []);

  const currentTemplate = TEMPLATE_REGISTRY.find((t) => t.id === value);

  const PRIORITY_ORDER: TemplateType[] = [
    // Previous 3 New Year templates pinned at very top
    "new_year_magic",
    "new_year_deco",
    "new_year_minimal",
    // 4 new New Year 2027 templates right below them
    "new_year_boarding",
    "new_year_velvet",
    "new_year_mixtape",
    "new_year_porcelain",
    // Hari Raya grouped right below New Year
    "imlek_fire_goat",
    "imlek_ming",
    "imlek_minimal",
    "lebaran_andalus",
    "lebaran_minimal",
    "christmas_atelier",
    "christmas_minimal",
    "christmas_magic",
    "ramadhan_blessings",
    "mothers_day",
    "teachers_day",
    "fathers_day",
  ];

  const filtered = TEMPLATE_REGISTRY.filter((t) => {
    const query = searchQuery.toLowerCase().trim();

    // When the user types in the search bar, search across ALL templates regardless of active tab
    if (query !== "") {
      const nameMatch = getTmplName(t).toLowerCase().includes(query);
      const descMatch = getTmplDesc(t).toLowerCase().includes(query);
      const tagMatch = t.tags.some((tag) => tag.toLowerCase().includes(query));
      const idMatch = t.id.toLowerCase().includes(query);
      return nameMatch || descMatch || tagMatch || idMatch;
    }

    // Otherwise apply the active Audience / Category filter
    if (filter !== "semua") {
      const isCategory = ["minimal", "romantic", "playful", "interaktif", "hari_raya"].includes(filter);
      if (isCategory) {
        if (filter === "hari_raya") {
          const seasonalTags = ["christmas", "new year", "imlek", "lunar new year", "lebaran", "eid", "ramadhan", "holiday"];
          return (
            t.category === "hari_raya" ||
            t.tags.some((tag) => seasonalTags.includes(tag.toLowerCase()))
          );
        }
        return t.category === filter;
      }
      return t.audience.includes(filter as "couple" | "friend" | "family" | "general");
    }

    return true;
  })
    .reverse()
    .sort((a, b) => {
      const pa = PRIORITY_ORDER.indexOf(a.id);
      const pb = PRIORITY_ORDER.indexOf(b.id);
      if (pa !== -1 && pb !== -1) return pa - pb;
      if (pa !== -1) return -1;
      if (pb !== -1) return 1;
      return 0;
    });

  const generatePreview = useCallback((templateId: TemplateType) => {
    setPreviewLoading(true);
    const draft = makeDummyDraft(templateId);
    const config = generateConfig("preview_id", draft);
    config.photos = [];
    let html = generateIndexHtml(config);

    const bypassScript = `
      <script>
        window.addEventListener('load', () => {
          const ci = document.getElementById('secret-code-input') || document.getElementById('code-input');
          if (ci && typeof verifyCode === 'function') { ci.value='123'; verifyCode(); }
          setTimeout(() => {
            const el = document.getElementById('envelope'); if (el && typeof openEnvelope === 'function') openEnvelope();
            const mn = document.getElementById('moon'); if (mn && typeof openMoon === 'function') openMoon();
            const rb = document.getElementById('ribbon'); if (rb && typeof openGiftBox === 'function') openGiftBox();
            const sg = document.getElementById('snowglobe'); if (sg && typeof openSnowGlobe === 'function') openSnowGlobe();
            const lt = document.getElementById('lantern'); if (lt && typeof lightLantern === 'function') lightLantern();
            if (typeof triggerWakeup === 'function') triggerWakeup();
            if (typeof bypassOpeningGame === 'function') bypassOpeningGame();
          }, 500);
        });
      </script>
    `;
    html = html.replace("</body>", `${bypassScript}</body>`);
    setPreviewSrc(html);
    setPreviewLoading(false);
  }, []);

  useEffect(() => {
    if (isOpen) {
      setHighlighted(value);
      generatePreview(value);
    }
  }, [isOpen, value, generatePreview]);

  const handleHighlight = (id: TemplateType) => {
    setHighlighted(id);
    generatePreview(id);
  };

  const handleConfirm = () => {
    onChange(highlighted);
    setIsOpen(false);
    setSearchQuery("");
  };

  const handleClose = () => {
    setHighlighted(value);
    setIsOpen(false);
    setSearchQuery("");
  };

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [isOpen]);

  return (
    <>
      {/* Trigger button */}
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className="w-full flex items-center justify-between px-4 py-4 bg-white border-2 border-gray-200 hover:border-gray-300 rounded-xl shadow-sm hover:shadow-md transition-all cursor-pointer group"
      >
        <div className="flex items-center gap-3 flex-1 min-w-0">
          <div
            className="w-12 h-12 rounded-lg flex-shrink-0 shadow-sm"
            style={{ background: currentTemplate?.accent ?? "#e5e7eb" }}
          />
          <div className="text-left min-w-0 flex-1">
            <p className="text-sm font-bold text-gray-900 truncate">
              {currentTemplate ? getTmplName(currentTemplate) : (lang === "en" ? "Select Design" : "Pilih Desain")}
            </p>
            <p className="text-xs text-gray-500 truncate mt-0.5">
              {currentTemplate ? getTmplDesc(currentTemplate).slice(0, 60) : ""}...
            </p>
          </div>
        </div>
        <svg className="w-5 h-5 text-gray-400 group-hover:text-gray-600 transition-colors flex-shrink-0 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
      </button>

      {/* Modal overlay */}
      {mounted && typeof document !== "undefined" && isOpen && createPortal(
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-in fade-in duration-200"
          onClick={handleClose}
        >
          <div
            className="bg-white w-full max-w-6xl rounded-2xl shadow-2xl flex flex-col animate-in zoom-in-95 duration-200 overflow-hidden"
            style={{ maxHeight: "90vh" }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200">
              <div>
                <h2 className="text-xl font-bold text-gray-900 font-serif">
                  {lang === "en" ? "Choose Note Design" : "Pilih Desain Catatan"}
                </h2>
                <p className="text-xs text-gray-500 mt-0.5">
                  {lang === "en" ? "Click a design for a live preview" : "Ketuk desain untuk melihat pratinjau langsung"}
                </p>
              </div>
              <button
                type="button"
                onClick={handleClose}
                className="w-9 h-9 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-colors cursor-pointer"
              >
                <svg className="w-5 h-5 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Filter tabs */}
            <div className="border-b border-gray-100">
              <div className="flex gap-2 px-6 py-3 overflow-x-auto" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
                {(Object.keys(FILTER_LABELS) as FilterType[]).map((f) => (
                  <button
                    key={f}
                    type="button"
                    onClick={() => setFilter(f)}
                    className={`px-4 py-2 rounded-lg text-sm font-semibold whitespace-nowrap transition-all cursor-pointer flex-shrink-0 ${
                      filter === f
                        ? "bg-gray-900 text-white shadow-sm"
                        : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                    }`}
                  >
                    {getFilterLabel(f)}
                  </button>
                ))}
              </div>
            </div>

            {/* Body: list + preview */}
            <div className="flex flex-1 overflow-hidden">

              {/* Left: Template list */}
              <div className="w-full sm:w-80 flex-shrink-0 flex flex-col border-r border-gray-100 p-4 overflow-hidden">
                
                {/* Search Bar */}
                <div className="relative mb-3 flex-shrink-0">
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder={lang === "en" ? "Search templates..." : "Cari template..."}
                    className="w-full pl-9 pr-8 py-2 text-xs border border-gray-200 focus:border-gray-900 focus:ring-1 focus:ring-gray-900 rounded-xl transition-all outline-none"
                  />
                  <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                  </div>
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery("")}
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 p-0.5"
                    >
                      <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    </button>
                  )}
                </div>

                {/* List container */}
                <div className="flex-1 overflow-y-auto space-y-2 pr-1">
                  {filtered.length === 0 ? (
                    <div className="py-12 text-center text-xs text-gray-500 font-medium">
                      {lang === "en" ? "No templates found" : "Template tidak ditemukan"}
                    </div>
                  ) : (
                    filtered.map((tmpl) => {
                      const isSelected = highlighted === tmpl.id;
                      return (
                        <button
                          key={tmpl.id}
                          type="button"
                          onClick={() => handleHighlight(tmpl.id)}
                          className={`w-full text-left px-4 py-3 rounded-xl flex items-center gap-3 transition-all cursor-pointer ${
                            isSelected
                              ? "bg-gray-900 shadow-md"
                              : "hover:bg-gray-50"
                          }`}
                        >
                          <div
                            className="w-12 h-12 rounded-lg flex-shrink-0 shadow-sm"
                            style={{ background: tmpl.accent }}
                          />
                          <div className="flex-1 min-w-0">
                            <p className={`text-sm font-bold truncate ${isSelected ? "text-white" : "text-gray-900"}`}>
                              {getTmplName(tmpl)}
                            </p>
                            <p className={`text-xs line-clamp-2 mt-1 ${isSelected ? "text-gray-300" : "text-gray-500"}`}>
                              {getTmplDesc(tmpl)}
                            </p>
                            {tmpl.tags.length > 0 && (
                              <div className="flex gap-1 mt-2 flex-wrap">
                                {tmpl.tags.slice(0, 2).map((tag) => (
                                  <span
                                    key={tag}
                                    className={`text-[9px] px-2 py-0.5 rounded-full font-medium ${
                                      isSelected ? "bg-gray-700 text-gray-200" : "bg-gray-100 text-gray-600"
                                    }`}
                                  >
                                    {tag}
                                  </span>
                                ))}
                              </div>
                            )}
                          </div>
                          {isSelected && (
                            <svg className="w-5 h-5 text-white flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                            </svg>
                          )}
                        </button>
                      );
                    })
                  )}
                </div>
              </div>

              {/* Right: Live preview */}
              <div className="hidden sm:flex flex-1 flex-col items-center justify-center bg-gray-50 p-8 overflow-hidden">
                {previewLoading ? (
                  <div className="flex flex-col items-center gap-3">
                    <svg className="w-10 h-10 text-gray-400 animate-spin" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    <p className="text-sm text-gray-500">Loading preview...</p>
                  </div>
                ) : (
                  <div className="flex items-center gap-8 w-full h-full max-h-[600px]">
                    {/* Preview viewport */}
                    <div className="flex-1 h-full max-h-[500px] aspect-[9/16] bg-white rounded-2xl overflow-hidden shadow-xl border border-gray-200">
                      <iframe
                        ref={iframeRef}
                        srcDoc={previewSrc}
                        className="w-full h-full border-none"
                        sandbox="allow-scripts allow-same-origin allow-modals"
                        allow="camera; microphone"
                        title="Template Preview"
                      />
                    </div>

                    {/* Info panel */}
                    <div className="w-64 bg-white border border-gray-200 rounded-xl p-5 shadow-sm flex-shrink-0">
                      {(() => {
                        const tmpl = TEMPLATE_REGISTRY.find((t) => t.id === highlighted);
                        return tmpl ? (
                          <>
                            <div className="mb-4">
                              <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
                                {lang === "en" ? "Design Details" : "Detail Desain"}
                              </span>
                              <h3 className="text-lg font-bold text-gray-900 mt-2 font-serif">
                                {getTmplName(tmpl)}
                              </h3>
                            </div>
                            <div className="w-12 h-1 bg-gray-900 rounded-full mb-4" />
                            <p className="text-sm text-gray-600 leading-relaxed mb-4">
                              {getTmplDesc(tmpl)}
                            </p>
                            <div className="flex items-center gap-2 pt-4 border-t border-gray-100">
                              <div className="w-4 h-4 rounded-full shadow-sm" style={{ background: tmpl.accent }} />
                              <span className="text-xs text-gray-500 font-medium">
                                {lang === "en" ? "Color Theme" : "Tema Warna"}
                              </span>
                            </div>
                          </>
                        ) : null;
                      })()}
                    </div>
                  </div>
                )}
              </div>

            </div>

            {/* Footer */}
            <div className="flex items-center justify-between px-6 py-4 border-t border-gray-200 bg-gray-50">
              <p className="text-sm text-gray-600 hidden sm:block">
                {highlighted !== value 
                  ? (lang === "en" ? `Will use: ${getTmplName(TEMPLATE_REGISTRY.find((t) => t.id === highlighted))}` : `Akan menggunakan: ${getTmplName(TEMPLATE_REGISTRY.find((t) => t.id === highlighted))}`) 
                  : (lang === "en" ? "This design is currently selected" : "Desain ini sedang digunakan")}
              </p>
              <div className="flex gap-3 ml-auto w-full sm:w-auto">
                <button
                  type="button"
                  onClick={handleClose}
                  className="flex-1 sm:flex-none px-5 py-2.5 text-sm font-semibold text-gray-700 bg-white hover:bg-gray-100 border border-gray-300 rounded-lg transition-all cursor-pointer"
                >
                  {lang === "en" ? "Cancel" : "Batal"}
                </button>
                <button
                  type="button"
                  onClick={handleConfirm}
                  className="flex-1 sm:flex-none px-6 py-2.5 text-sm font-semibold text-white bg-gray-900 hover:bg-gray-800 rounded-lg transition-all shadow-sm cursor-pointer"
                >
                  {lang === "en" ? "Select This Design" : "Pilih Desain Ini"}
                </button>
              </div>
            </div>
          </div>
        </div>,
        document.body
      )}
    </>
  );
}
