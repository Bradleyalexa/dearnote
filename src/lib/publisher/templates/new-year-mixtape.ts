import { PublishedConfig } from "../../schemas/card-draft";

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function safeJson(value: unknown): string {
  return JSON.stringify(value)
    .replace(/</g, "\\u003c")
    .replace(/>/g, "\\u003e")
    .replace(/&/g, "\\u0026")
    .replace(/\u2028/g, "\\u2028")
    .replace(/\u2029/g, "\\u2029");
}

function truncateLabel(text: string, maxLen: number): string {
  const clean = text.trim();
  if (clean.length <= maxLen) return clean;
  return clean.slice(0, maxLen - 1).trimEnd() + "...";
}

function formatBodyHtml(text: string): string {
  const escaped = escapeHtml(text || "");
  const paragraphs = escaped
    .split(/\n{2,}/)
    .map((p) => p.trim())
    .filter(Boolean);
  if (paragraphs.length === 0) return "<p></p>";
  return paragraphs
    .map((p, idx) => {
      const withBreaks = p.replace(/\n/g, "<br/>");
      return idx === 0
        ? `<p class="drop-cap">${withBreaks}</p>`
        : `<p>${withBreaks}</p>`;
    })
    .join("\n");
}

function renderCassetteSvg(toLabel: string, fromLabel: string, isEn: boolean): string {
  const safeTo = escapeHtml(truncateLabel(toLabel, 24));
  const safeFrom = escapeHtml(truncateLabel(fromLabel, 24));
  const toPrefix = isEn ? "FOR" : "UNTUK";
  const fromPrefix = isEn ? "BY" : "DARI";

  return `<svg class="cassette-svg" viewBox="0 0 360 228" role="img" aria-label="Memory Tape 27 Cassette">
    <defs>
      <linearGradient id="shellGrad" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="#2D3744"/>
        <stop offset="55%" stop-color="#1E2630"/>
        <stop offset="100%" stop-color="#151B22"/>
      </linearGradient>
      <linearGradient id="windowGrad" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="#0E1318"/>
        <stop offset="50%" stop-color="#171E26"/>
        <stop offset="100%" stop-color="#0D1116"/>
      </linearGradient>
      <linearGradient id="chromeBar" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stop-color="#B9681B"/>
        <stop offset="48%" stop-color="#E79B48"/>
        <stop offset="100%" stop-color="#C97422"/>
      </linearGradient>
      <linearGradient id="trapezoidGrad" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="#242E3A"/>
        <stop offset="100%" stop-color="#141A21"/>
      </linearGradient>
      <clipPath id="tapeWindowClip">
        <rect x="74" y="96" width="212" height="58" rx="9"/>
      </clipPath>
    </defs>

    <!-- Outer cassette body -->
    <rect x="4" y="4" width="352" height="220" rx="14" fill="url(#shellGrad)" stroke="#3D4B5C" stroke-width="1.4"/>
    <rect x="10" y="10" width="340" height="208" rx="10" fill="none" stroke="rgba(246,240,228,0.08)" stroke-width="1"/>

    <!-- Subtle top grip grooves -->
    <line x1="52" y1="10" x2="308" y2="10" stroke="rgba(246,240,228,0.14)" stroke-width="1"/>
    <line x1="52" y1="13" x2="308" y2="13" stroke="rgba(0,0,0,0.4)" stroke-width="1"/>

    <!-- Corner Phillips screws -->
    <g fill="#2A3440" stroke="#536375" stroke-width="0.9">
      <circle cx="19" cy="19" r="5"/>
      <circle cx="341" cy="19" r="5"/>
      <circle cx="19" cy="209" r="5"/>
      <circle cx="341" cy="209" r="5"/>
      <circle cx="180" cy="206" r="4.2"/>
    </g>
    <g stroke="#0F141A" stroke-width="1.1" stroke-linecap="round">
      <line x1="16.5" y1="19" x2="21.5" y2="19"/><line x1="19" y1="16.5" x2="19" y2="21.5"/>
      <line x1="338.5" y1="19" x2="343.5" y2="19"/><line x1="341" y1="16.5" x2="341" y2="21.5"/>
      <line x1="16.5" y1="209" x2="21.5" y2="209"/><line x1="19" y1="206.5" x2="19" y2="211.5"/>
      <line x1="338.5" y1="209" x2="343.5" y2="209"/><line x1="341" y1="206.5" x2="341" y2="211.5"/>
      <line x1="178" y1="206" x2="182" y2="206"/><line x1="180" y1="204" x2="180" y2="208"/>
    </g>

    <!-- Archival cream paper sticker -->
    <rect x="28" y="22" width="304" height="142" rx="7" fill="#F6F0E4"/>
    <!-- Vintage racing stripes -->
    <rect x="28" y="22" width="304" height="15" rx="7" fill="#D9822B"/>
    <rect x="28" y="30" width="304" height="7" fill="#D9822B"/>
    <rect x="28" y="37" width="304" height="5" fill="#6C8272"/>
    <rect x="28" y="42" width="304" height="2" fill="#1F242B" opacity="0.14"/>

    <!-- Top stripe typography -->
    <text x="40" y="33" font-family="'DM Mono', monospace" font-size="8.2" font-weight="500" fill="#1F242B" letter-spacing="1.4">SIDE A &#183; 2026 &#8594; 2027</text>
    <text x="320" y="33" text-anchor="end" font-family="'DM Mono', monospace" font-size="7.8" font-weight="500" fill="#1F242B" letter-spacing="1">C-90 &#183; CHROME</text>

    <!-- Sticker handwritten-style metadata area -->
    <line x1="40" y1="64" x2="320" y2="64" stroke="#1F242B" stroke-opacity="0.16" stroke-width="0.8"/>
    <line x1="40" y1="84" x2="320" y2="84" stroke="#1F242B" stroke-opacity="0.16" stroke-width="0.8"/>

    <!-- Side A badge box -->
    <rect x="40" y="50" width="22" height="22" rx="3" fill="#1F242B"/>
    <text x="51" y="65" text-anchor="middle" font-family="'Space Grotesk', sans-serif" font-size="13" font-weight="700" fill="#F6F0E4">A</text>

    <!-- Recipient & Sender on sticker -->
    <text x="72" y="60.5" font-family="'DM Mono', monospace" font-size="7.2" fill="#6C8272" letter-spacing="1.1">${toPrefix}</text>
    <text x="114" y="61" font-family="'Cormorant Garamond', Georgia, serif" font-size="14.5" font-weight="600" font-style="italic" fill="#1F242B">${safeTo}</text>

    <text x="72" y="80.5" font-family="'DM Mono', monospace" font-size="7.2" fill="#6C8272" letter-spacing="1.1">${fromPrefix}</text>
    <text x="114" y="80.5" font-family="'Space Grotesk', sans-serif" font-size="10.5" font-weight="600" fill="#1F242B">${safeFrom}</text>

    <text x="320" y="80.5" text-anchor="end" font-family="'DM Mono', monospace" font-size="7.5" fill="#E86A2C" letter-spacing="0.8">'26 12 31</text>

    <!-- Recessed tape window housing -->
    <rect x="70" y="92" width="220" height="66" rx="11" fill="#141A21" stroke="#364352" stroke-width="1"/>
    <rect x="74" y="96" width="212" height="58" rx="9" fill="url(#windowGrad)"/>

    <!-- Magnetic tape packs & spinning spoked reels inside window -->
    <g clip-path="url(#tapeWindowClip)">
      <!-- Tape ribbon bridge -->
      <rect x="116" y="108" width="128" height="34" fill="#1F1A17" opacity="0.62"/>
      <!-- Left tape pack (fuller) -->
      <circle cx="116" cy="125" r="39" fill="#211A16" stroke="#382C25" stroke-width="1"/>
      <circle cx="116" cy="125" r="33" fill="none" stroke="rgba(217,130,43,0.12)" stroke-width="0.8"/>
      <!-- Right tape pack (starting) -->
      <circle cx="244" cy="125" r="30" fill="#211A16" stroke="#382C25" stroke-width="1"/>
      <circle cx="244" cy="125" r="25" fill="none" stroke="rgba(217,130,43,0.12)" stroke-width="0.8"/>

      <!-- Center viewing bridge & gauge -->
      <rect x="148" y="103" width="64" height="44" rx="4" fill="#11161C" stroke="rgba(246,240,228,0.14)" stroke-width="0.8"/>
      <line x1="156" y1="125" x2="204" y2="125" stroke="rgba(246,240,228,0.22)" stroke-width="0.8"/>
      <line x1="164" y1="121" x2="164" y2="129" stroke="rgba(246,240,228,0.35)" stroke-width="0.8"/>
      <line x1="180" y1="119" x2="180" y2="131" stroke="#E86A2C" stroke-width="1.1"/>
      <line x1="196" y1="121" x2="196" y2="129" stroke="rgba(246,240,228,0.35)" stroke-width="0.8"/>
      <text x="180" y="114" text-anchor="middle" font-family="'DM Mono', monospace" font-size="6.4" fill="rgba(246,240,228,0.52)" letter-spacing="0.8">MEMORY '27</text>
      <text x="180" y="140" text-anchor="middle" font-family="'DM Mono', monospace" font-size="6" fill="rgba(217,130,43,0.75)" letter-spacing="1">TYPE II</text>

      <!-- Left spinning reel -->
      <g transform="translate(116, 125)">
        <g class="reel-spin">
          <circle cx="0" cy="0" r="19" fill="#F6F0E4" stroke="#C8BFA8" stroke-width="1.2"/>
          <circle cx="0" cy="0" r="12.5" fill="#1A222B"/>
          <!-- 6 gear teeth -->
          <rect x="-2" y="-13" width="4" height="5" rx="0.8" fill="#F6F0E4"/>
          <rect x="-2" y="-13" width="4" height="5" rx="0.8" fill="#F6F0E4" transform="rotate(60)"/>
          <rect x="-2" y="-13" width="4" height="5" rx="0.8" fill="#F6F0E4" transform="rotate(120)"/>
          <rect x="-2" y="-13" width="4" height="5" rx="0.8" fill="#F6F0E4" transform="rotate(180)"/>
          <rect x="-2" y="-13" width="4" height="5" rx="0.8" fill="#F6F0E4" transform="rotate(240)"/>
          <rect x="-2" y="-13" width="4" height="5" rx="0.8" fill="#F6F0E4" transform="rotate(300)"/>
          <!-- 3 spoke cutouts -->
          <circle cx="0" cy="-15.5" r="1.7" fill="#D9822B"/>
          <circle cx="13.4" cy="7.8" r="1.7" fill="#1F242B"/>
          <circle cx="-13.4" cy="7.8" r="1.7" fill="#1F242B"/>
          <circle cx="0" cy="0" r="5" fill="#242E3A" stroke="#475669" stroke-width="0.9"/>
        </g>
      </g>

      <!-- Right spinning reel -->
      <g transform="translate(244, 125)">
        <g class="reel-spin">
          <circle cx="0" cy="0" r="19" fill="#F6F0E4" stroke="#C8BFA8" stroke-width="1.2"/>
          <circle cx="0" cy="0" r="12.5" fill="#1A222B"/>
          <!-- 6 gear teeth -->
          <rect x="-2" y="-13" width="4" height="5" rx="0.8" fill="#F6F0E4"/>
          <rect x="-2" y="-13" width="4" height="5" rx="0.8" fill="#F6F0E4" transform="rotate(60)"/>
          <rect x="-2" y="-13" width="4" height="5" rx="0.8" fill="#F6F0E4" transform="rotate(120)"/>
          <rect x="-2" y="-13" width="4" height="5" rx="0.8" fill="#F6F0E4" transform="rotate(180)"/>
          <rect x="-2" y="-13" width="4" height="5" rx="0.8" fill="#F6F0E4" transform="rotate(240)"/>
          <rect x="-2" y="-13" width="4" height="5" rx="0.8" fill="#F6F0E4" transform="rotate(300)"/>
          <!-- 3 spoke markers -->
          <circle cx="0" cy="-15.5" r="1.7" fill="#D9822B"/>
          <circle cx="13.4" cy="7.8" r="1.7" fill="#1F242B"/>
          <circle cx="-13.4" cy="7.8" r="1.7" fill="#1F242B"/>
          <circle cx="0" cy="0" r="5" fill="#242E3A" stroke="#475669" stroke-width="0.9"/>
        </g>
      </g>

      <!-- Subtle glass sheen over window -->
      <polygon points="74,96 155,96 122,154 74,154" fill="#FFFFFF" opacity="0.04"/>
    </g>

    <!-- Label footer micro-credits -->
    <text x="40" y="156" font-family="'DM Mono', monospace" font-size="6.5" fill="#5A6672" letter-spacing="0.9">NOISE REDUCTION</text>
    <text x="320" y="156" text-anchor="end" font-family="'DM Mono', monospace" font-size="6.5" fill="#5A6672" letter-spacing="0.9">IN-OUT ARCHIVE</text>

    <!-- Bottom trapezoid tape head bay -->
    <path d="M 76 224 L 92 178 L 268 178 L 284 224 Z" fill="url(#trapezoidGrad)" stroke="#3B4959" stroke-width="1.1"/>
    <rect x="122" y="185" width="116" height="4" rx="2" fill="url(#chromeBar)" opacity="0.72"/>

    <!-- Capstan & guide holes -->
    <circle cx="114" cy="204" r="6.5" fill="#0F141A" stroke="#3C4A5A" stroke-width="1"/>
    <circle cx="246" cy="204" r="6.5" fill="#0F141A" stroke="#3C4A5A" stroke-width="1"/>
    <rect x="140" y="198" width="10" height="12" rx="2.5" fill="#0F141A" stroke="#3C4A5A" stroke-width="0.9"/>
    <rect x="210" y="198" width="10" height="12" rx="2.5" fill="#0F141A" stroke="#3C4A5A" stroke-width="0.9"/>
  </svg>`;
}

function renderSprocketColumn(): string {
  const holes = Array.from({ length: 7 })
    .map(() => `<span class="sprocket-hole"></span>`)
    .join("");
  return `<div class="sprocket-rail" aria-hidden="true">${holes}</div>`;
}

/**
 * Memory Tape '27 — 2026 -> 2027 Analog Film & Time Capsule (New Year 2027)
 * Faded indie slate-denim deck, archival cream J-card liner notes,
 * tactile spinning cassette reels, 35mm film strip gallery with orange date stamps.
 * Zero emojis.
 */
export function generateNewYearMixtapeHtml(config: PublishedConfig): string {
  const isEn = config.lang === "en";
  const rawFromName =
    config.fromName?.trim() || (isEn ? "Someone Who Cares" : "Seseorang yang Peduli");
  const rawToName = config.toName?.trim() || (isEn ? "Dear Friend" : "Untukmu");

  const fromName = escapeHtml(rawFromName);
  const toName = escapeHtml(rawToName);
  const letterTitle = escapeHtml(
    config.letterTitle?.trim() ||
      (isEn ? "Notes Before Midnight" : "Catatan Sebelum Tahun Berganti")
  );
  const letterBodyHtml = formatBodyHtml(
    config.letterBody ||
      (isEn
        ? "Thank you for every small conversation, quiet laugh, and shared memory that carried us through 2026. Press play on 2027 knowing the best tracks are still ahead."
        : "Terima kasih untuk setiap percakapan kecil, tawa sederhana, dan kenangan yang menemani sepanjang 2026. Mari putar 2027 dengan hati yang lebih ringan dan penuh harapan.")
  );
  const finalMessage = escapeHtml(
    config.finalMessage?.trim() ||
      (isEn
        ? "Here is to Side B: slower mornings, louder laughter, and a 2027 worth recording."
        : "Selamat datang di Side B: pagi yang lebih tenang, tawa yang lebih lepas, dan 2027 yang layak direkam.")
  );

  const hasPasscode = Boolean(config.secretCode && config.secretCode.trim().length > 0);
  const photos = Array.isArray(config.photos) ? config.photos : [];
  const hasPhotos = photos.length > 0;
  const hasVoiceNote = Boolean(config.voiceNote?.src);
  const hasBgMusic = Boolean(config.bgMusic?.src);

  const nextAfterLetter = hasPhotos ? "ch-photos" : hasVoiceNote ? "ch-audio" : "ch-finale";
  const nextAfterLetterLabel = hasPhotos
    ? isEn
      ? "35mm Film Roll"
      : "Rol Film 35mm"
    : hasVoiceNote
    ? isEn
      ? "Voice Tape"
      : "Pita Suara"
    : isEn
    ? "Side B · 2027"
    : "Side B · 2027";

  const nextAfterPhotos = hasVoiceNote ? "ch-audio" : "ch-finale";
  const nextAfterPhotosLabel = hasVoiceNote
    ? isEn
      ? "Voice Tape"
      : "Pita Suara"
    : isEn
    ? "Side B · 2027"
    : "Side B · 2027";

  const prevBeforeFinale = hasVoiceNote
    ? "ch-audio"
    : hasPhotos
    ? "ch-photos"
    : "ch-letter";

  const cassetteSvg = renderCassetteSvg(rawToName, rawFromName, isEn);

  const photoFramesHtml = photos
    .map((photo, index) => {
      const frameNum = String(index + 1).padStart(2, "0");
      const frameCode = `${26 + index}A`;
      const altText = escapeHtml(photo.caption || `Memory frame ${frameNum}`);
      return `
      <figure class="film-frame-card">
        <div class="film-edge-meta">
          <span>KODAK GOLD 200 &#183; ${frameCode}</span>
          <span>FRAME ${frameNum}/${String(photos.length).padStart(2, "0")}</span>
        </div>
        <div class="film-strip-row">
          ${renderSprocketColumn()}
          <div class="film-photo-well">
            <img src="${escapeHtml(photo.src)}" alt="${altText}" loading="lazy" />
            <span class="film-date-stamp" aria-hidden="true">'26 12 31</span>
          </div>
          ${renderSprocketColumn()}
        </div>
        ${
          photo.caption
            ? `<figcaption class="film-caption">${escapeHtml(photo.caption)}</figcaption>`
            : `<div class="film-caption-spacer"></div>`
        }
      </figure>`;
    })
    .join("\n");

  return `<!DOCTYPE html>
<html lang="${isEn ? "en" : "id"}">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no" />
  <title>${letterTitle} — Memory Tape '27</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500;1,600&family=DM+Mono:wght@400;500&family=Space+Grotesk:wght@400;500;600;700&display=swap" rel="stylesheet" />
  <style>
    :root {
      --denim-top: #242E3A;
      --denim-deep: #171E26;
      --denim-panel: #1C2530;
      --cream: #F6F0E4;
      --cream-warm: #EDE4D3;
      --amber: #D9822B;
      --amber-soft: #E59B4D;
      --sage: #6C8272;
      --stamp-orange: #E86A2C;
      --ink: #1F242B;
      --ink-muted: #4E5864;
      --line-light: rgba(246, 240, 228, 0.14);
      --line-paper: rgba(31, 36, 43, 0.14);
    }

    *, *::before, *::after {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
    }

    html, body {
      min-height: 100%;
      background: linear-gradient(168deg, var(--denim-top) 0%, #1C2530 48%, var(--denim-deep) 100%);
      background-attachment: fixed;
      color: var(--cream);
      font-family: 'Space Grotesk', -apple-system, BlinkMacSystemFont, sans-serif;
      -webkit-font-smoothing: antialiased;
      overflow-x: hidden;
    }

    /* Subtle analog film grain overlay */
    body::before {
      content: "";
      position: fixed;
      inset: 0;
      pointer-events: none;
      z-index: 0;
      opacity: 0.055;
      background-image:
        radial-gradient(rgba(246, 240, 228, 0.7) 0.6px, transparent 0.6px),
        radial-gradient(rgba(217, 130, 43, 0.45) 0.6px, transparent 0.6px);
      background-size: 22px 22px, 31px 31px;
      background-position: 0 0, 11px 14px;
    }

    button {
      font-family: inherit;
      white-space: nowrap;
      cursor: pointer;
      border: none;
      background: none;
      color: inherit;
    }

    /* Floating BGM toggle */
    .bgm-toggle {
      position: fixed;
      top: 16px;
      right: 16px;
      z-index: 60;
      height: 40px;
      padding: 0 13px;
      border-radius: 999px;
      background: rgba(23, 30, 38, 0.84);
      border: 1px solid rgba(246, 240, 228, 0.22);
      color: var(--cream);
      display: inline-flex;
      align-items: center;
      gap: 7px;
      font-family: 'DM Mono', monospace;
      font-size: 11px;
      letter-spacing: 0.08em;
      backdrop-filter: blur(8px);
      box-shadow: 0 8px 22px rgba(0, 0, 0, 0.32);
      transition: transform 0.2s ease, opacity 0.2s ease, border-color 0.2s ease;
    }
    .bgm-toggle:hover {
      border-color: var(--amber);
      transform: translateY(-1px);
    }
    .bgm-toggle.paused {
      opacity: 0.56;
    }

    /* Passcode Gate */
    .gate-overlay {
      position: fixed;
      inset: 0;
      z-index: 90;
      background: rgba(16, 22, 29, 0.92);
      backdrop-filter: blur(10px);
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 20px;
      transition: opacity 0.45s ease, visibility 0.45s ease;
    }
    .gate-overlay.hidden {
      opacity: 0;
      visibility: hidden;
      pointer-events: none;
    }
    .gate-card {
      width: 100%;
      max-width: 390px;
      background: var(--cream);
      color: var(--ink);
      border-radius: 14px;
      padding: 28px 24px 24px;
      text-align: center;
      box-shadow: 0 24px 60px rgba(0, 0, 0, 0.48);
      border-top: 6px solid var(--amber);
      position: relative;
    }
    .gate-badge {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 48px;
      height: 48px;
      border-radius: 50%;
      background: #242E3A;
      color: var(--cream);
      margin-bottom: 14px;
    }
    .gate-kicker {
      font-family: 'DM Mono', monospace;
      font-size: 11px;
      letter-spacing: 0.16em;
      color: var(--sage);
      text-transform: uppercase;
      margin-bottom: 6px;
    }
    .gate-title {
      font-family: 'Cormorant Garamond', Georgia, serif;
      font-size: 30px;
      font-weight: 600;
      line-height: 1.15;
      color: var(--ink);
      margin-bottom: 8px;
    }
    .gate-sub {
      font-size: 13.5px;
      line-height: 1.5;
      color: var(--ink-muted);
      margin-bottom: 18px;
    }
    .gate-input {
      width: 100%;
      height: 46px;
      padding: 0 14px;
      border-radius: 8px;
      border: 1.5px solid rgba(31, 36, 43, 0.22);
      background: #FFFDF8;
      color: var(--ink);
      font-family: 'DM Mono', monospace;
      font-size: 14px;
      letter-spacing: 0.14em;
      text-align: center;
      outline: none;
      transition: border-color 0.2s ease, box-shadow 0.2s ease;
    }
    .gate-input:focus {
      border-color: var(--amber);
      box-shadow: 0 0 0 3px rgba(217, 130, 43, 0.18);
    }
    .gate-error {
      min-height: 20px;
      margin: 8px 0 10px;
      font-family: 'DM Mono', monospace;
      font-size: 11.5px;
      color: #C24124;
    }

    /* Main Stage & Chapters */
    .stage {
      position: relative;
      z-index: 1;
      min-height: 100vh;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      padding: 28px 16px 44px;
    }

    .chapter {
      display: none;
      width: 100%;
      max-width: 520px;
      animation: chapterFade 0.55s cubic-bezier(0.22, 1, 0.36, 1) both;
    }
    .chapter.active {
      display: block;
    }

    @keyframes chapterFade {
      from {
        opacity: 0;
        transform: translateY(14px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }

    /* Shared Buttons */
    .primary-btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 9px;
      height: 46px;
      padding: 0 20px;
      border-radius: 10px;
      background: var(--amber);
      color: #181C21;
      font-family: 'Space Grotesk', sans-serif;
      font-size: 13.5px;
      font-weight: 700;
      letter-spacing: 0.03em;
      box-shadow: 0 10px 24px rgba(217, 130, 43, 0.28), inset 0 1px 0 rgba(255, 255, 255, 0.32);
      transition: transform 0.18s ease, background 0.18s ease, box-shadow 0.18s ease;
      white-space: nowrap;
    }
    .primary-btn:hover {
      background: var(--amber-soft);
      transform: translateY(-1px);
    }
    .primary-btn:active {
      transform: translateY(0);
    }
    .primary-btn.full {
      width: 100%;
    }

    .ghost-btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 7px;
      height: 46px;
      padding: 0 16px;
      border-radius: 10px;
      background: rgba(246, 240, 228, 0.06);
      border: 1px solid rgba(246, 240, 228, 0.2);
      color: var(--cream);
      font-family: 'Space Grotesk', sans-serif;
      font-size: 13px;
      font-weight: 500;
      transition: background 0.18s ease, border-color 0.18s ease;
      white-space: nowrap;
    }
    .ghost-btn:hover {
      background: rgba(246, 240, 228, 0.12);
      border-color: rgba(246, 240, 228, 0.38);
    }

    .chapter-nav {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      margin-top: 22px;
    }
    .chapter-nav .primary-btn,
    .chapter-nav .ghost-btn {
      flex: 0 1 auto;
    }

    /* ===========================
       CHAPTER 1: CASSETTE DECK
       =========================== */
    .deck-chassis {
      background: linear-gradient(180deg, #273240 0%, #1B232E 100%);
      border: 1px solid rgba(246, 240, 228, 0.14);
      border-radius: 18px;
      padding: 22px 20px 22px;
      box-shadow:
        0 26px 64px rgba(0, 0, 0, 0.45),
        inset 0 1px 0 rgba(246, 240, 228, 0.12);
    }

    .deck-topbar {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      padding-bottom: 14px;
      margin-bottom: 16px;
      border-bottom: 1px solid var(--line-light);
    }
    .deck-brand {
      display: flex;
      align-items: center;
      gap: 8px;
      font-family: 'DM Mono', monospace;
      font-size: 11px;
      letter-spacing: 0.14em;
      color: rgba(246, 240, 228, 0.78);
      text-transform: uppercase;
    }
    .status-led {
      width: 7px;
      height: 7px;
      border-radius: 50%;
      background: var(--sage);
      box-shadow: 0 0 8px rgba(108, 130, 114, 0.7);
      transition: background 0.3s ease, box-shadow 0.3s ease;
    }
    .deck-chassis.playing .status-led {
      background: var(--stamp-orange);
      box-shadow: 0 0 10px rgba(232, 106, 44, 0.9);
    }

    /* Digital mechanical tape counter */
    .tape-counter {
      display: inline-flex;
      align-items: center;
      gap: 7px;
      background: #10151B;
      border: 1px solid rgba(246, 240, 228, 0.14);
      border-radius: 6px;
      padding: 5px 10px;
      box-shadow: inset 0 2px 5px rgba(0, 0, 0, 0.65);
    }
    .counter-label {
      font-family: 'DM Mono', monospace;
      font-size: 9px;
      letter-spacing: 0.12em;
      color: rgba(246, 240, 228, 0.45);
    }
    .counter-digits {
      font-family: 'DM Mono', monospace;
      font-size: 14px;
      font-weight: 500;
      letter-spacing: 0.14em;
      color: var(--stamp-orange);
      text-shadow: 0 0 10px rgba(232, 106, 44, 0.38);
      min-width: 44px;
      text-align: right;
    }

    /* Interactive cassette bay */
    .cassette-bay {
      display: block;
      width: 100%;
      padding: 12px;
      border-radius: 14px;
      background: #121820;
      border: 1px solid rgba(246, 240, 228, 0.09);
      box-shadow: inset 0 4px 16px rgba(0, 0, 0, 0.55);
      cursor: pointer;
      transition: transform 0.25s ease, border-color 0.25s ease;
    }
    .cassette-bay:hover {
      border-color: rgba(217, 130, 43, 0.5);
      transform: translateY(-2px);
    }
    .cassette-bay:focus-visible {
      outline: 2px solid var(--amber);
      outline-offset: 3px;
    }
    .cassette-svg {
      display: block;
      width: 100%;
      height: auto;
      filter: drop-shadow(0 12px 20px rgba(0, 0, 0, 0.45));
    }

    @keyframes spinReel {
      from { transform: rotate(0deg); }
      to { transform: rotate(360deg); }
    }
    .deck-chassis.playing .reel-spin {
      animation: spinReel 1.35s linear infinite;
    }

    .cover-copy {
      text-align: center;
      margin: 20px 0 18px;
    }
    .cover-kicker {
      font-family: 'DM Mono', monospace;
      font-size: 11px;
      letter-spacing: 0.16em;
      color: var(--amber-soft);
      text-transform: uppercase;
      margin-bottom: 6px;
    }
    .cover-heading {
      font-family: 'Cormorant Garamond', Georgia, serif;
      font-size: 38px;
      font-weight: 600;
      line-height: 1.08;
      color: var(--cream);
      margin-bottom: 8px;
    }
    .cover-sub {
      font-size: 13.5px;
      color: rgba(246, 240, 228, 0.72);
      line-height: 1.5;
    }
    .cover-sub strong {
      color: var(--cream);
      font-weight: 600;
    }

    .deck-hint {
      margin-top: 12px;
      text-align: center;
      font-family: 'DM Mono', monospace;
      font-size: 10.5px;
      letter-spacing: 0.08em;
      color: rgba(246, 240, 228, 0.48);
    }

    /* ===========================
       CHAPTER 2: J-CARD LINER NOTES
       =========================== */
    .jcard-sheet {
      background: var(--cream);
      color: var(--ink);
      border-radius: 12px;
      overflow: hidden;
      box-shadow: 0 24px 58px rgba(0, 0, 0, 0.42);
      position: relative;
    }
    .jcard-spine-bar {
      display: flex;
      height: 10px;
      width: 100%;
    }
    .jcard-spine-bar span:nth-child(1) {
      flex: 2;
      background: var(--amber);
    }
    .jcard-spine-bar span:nth-child(2) {
      flex: 1;
      background: var(--sage);
    }
    .jcard-spine-bar span:nth-child(3) {
      flex: 0.6;
      background: var(--stamp-orange);
    }

    .jcard-header {
      padding: 18px 24px 14px;
      border-bottom: 1px dashed rgba(31, 36, 43, 0.22);
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      background: var(--cream-warm);
    }
    .jcard-track {
      font-family: 'DM Mono', monospace;
      font-size: 11px;
      font-weight: 500;
      letter-spacing: 0.14em;
      color: var(--ink);
      text-transform: uppercase;
    }
    .jcard-cat {
      font-family: 'DM Mono', monospace;
      font-size: 10.5px;
      letter-spacing: 0.1em;
      color: var(--sage);
    }

    .jcard-inner {
      padding: 26px 26px 28px;
      background-image: linear-gradient(
        to bottom,
        transparent 0%,
        transparent calc(100% - 1px),
        rgba(31, 36, 43, 0.03) 100%
      );
    }
    .jcard-to-row {
      font-family: 'DM Mono', monospace;
      font-size: 11px;
      letter-spacing: 0.12em;
      color: var(--ink-muted);
      text-transform: uppercase;
      margin-bottom: 8px;
    }
    .jcard-title {
      font-family: 'Cormorant Garamond', Georgia, serif;
      font-size: 34px;
      font-weight: 600;
      line-height: 1.12;
      color: var(--ink);
      margin-bottom: 16px;
    }
    .jcard-rule {
      width: 54px;
      height: 2px;
      background: var(--amber);
      margin-bottom: 20px;
    }

    .letter-body {
      font-family: 'Cormorant Garamond', Georgia, serif;
      font-size: 20px;
      line-height: 1.68;
      color: var(--ink);
    }
    .letter-body p + p {
      margin-top: 15px;
    }
    .letter-body p.drop-cap::first-letter {
      float: left;
      font-family: 'Cormorant Garamond', Georgia, serif;
      font-size: 58px;
      line-height: 0.82;
      font-weight: 700;
      color: var(--amber);
      padding-right: 9px;
      padding-top: 4px;
    }

    .jcard-signoff {
      margin-top: 28px;
      padding-top: 18px;
      border-top: 1px solid var(--line-paper);
      display: flex;
      align-items: flex-end;
      justify-content: space-between;
      gap: 14px;
    }
    .signoff-label {
      font-family: 'DM Mono', monospace;
      font-size: 10px;
      letter-spacing: 0.16em;
      color: var(--sage);
      text-transform: uppercase;
      margin-bottom: 4px;
    }
    .signoff-name {
      font-family: 'Cormorant Garamond', Georgia, serif;
      font-style: italic;
      font-size: 26px;
      font-weight: 600;
      color: var(--ink);
    }
    .catalog-stamp {
      border: 1.5px solid var(--stamp-orange);
      color: var(--stamp-orange);
      padding: 5px 9px;
      border-radius: 4px;
      font-family: 'DM Mono', monospace;
      font-size: 10px;
      letter-spacing: 0.1em;
      line-height: 1.3;
      text-align: center;
      transform: rotate(-2deg);
      flex-shrink: 0;
    }

    /* ===========================
       CHAPTER 3: 35MM FILM STRIP
       =========================== */
    .section-head {
      text-align: center;
      margin-bottom: 20px;
    }
    .section-kicker {
      font-family: 'DM Mono', monospace;
      font-size: 11px;
      letter-spacing: 0.16em;
      color: var(--amber-soft);
      text-transform: uppercase;
      margin-bottom: 6px;
    }
    .section-title {
      font-family: 'Cormorant Garamond', Georgia, serif;
      font-size: 34px;
      font-weight: 600;
      line-height: 1.12;
      color: var(--cream);
    }

    .film-strip-stack {
      display: flex;
      flex-direction: column;
      gap: 20px;
    }
    .film-frame-card {
      background: #12171D;
      border: 1px solid rgba(246, 240, 228, 0.12);
      border-radius: 10px;
      padding: 10px 8px 12px;
      box-shadow: 0 20px 44px rgba(0, 0, 0, 0.45);
    }
    .film-edge-meta {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 0 26px 7px;
      font-family: 'DM Mono', monospace;
      font-size: 9.5px;
      letter-spacing: 0.14em;
      color: var(--amber-soft);
      opacity: 0.85;
    }
    .film-strip-row {
      display: grid;
      grid-template-columns: 18px 1fr 18px;
      gap: 8px;
      align-items: stretch;
    }
    .sprocket-rail {
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      align-items: center;
      padding: 6px 0;
    }
    .sprocket-hole {
      width: 11px;
      height: 15px;
      border-radius: 2.5px;
      background: #242E3A;
      border: 1px solid rgba(246, 240, 228, 0.14);
      box-shadow: inset 0 1px 3px rgba(0, 0, 0, 0.7);
    }
    .film-photo-well {
      position: relative;
      border-radius: 3px;
      overflow: hidden;
      background: #0B0E12;
      aspect-ratio: 4 / 3;
      border: 1px solid rgba(246, 240, 228, 0.1);
    }
    .film-photo-well img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      display: block;
      filter: contrast(1.03) saturate(0.95);
    }
    .film-date-stamp {
      position: absolute;
      right: 11px;
      bottom: 9px;
      font-family: 'DM Mono', monospace;
      font-size: 12px;
      font-weight: 500;
      letter-spacing: 0.14em;
      color: var(--stamp-orange);
      text-shadow:
        0 0 6px rgba(232, 106, 44, 0.8),
        0 1px 2px rgba(0, 0, 0, 0.85);
      pointer-events: none;
    }
    .film-caption {
      margin-top: 11px;
      padding: 0 26px;
      font-family: 'Cormorant Garamond', Georgia, serif;
      font-style: italic;
      font-size: 19px;
      line-height: 1.45;
      color: var(--cream);
      text-align: center;
    }
    .film-caption-spacer {
      height: 4px;
    }

    /* ===========================
       CHAPTER 4: MINI DECK AUDIO
       =========================== */
    .mini-deck {
      background: linear-gradient(180deg, #273240 0%, #19212B 100%);
      border: 1px solid rgba(246, 240, 228, 0.14);
      border-radius: 16px;
      padding: 26px 22px 24px;
      text-align: center;
      box-shadow: 0 24px 56px rgba(0, 0, 0, 0.44);
    }
    .mini-deck-window {
      margin: 18px auto 18px;
      max-width: 280px;
      background: #10151C;
      border: 1px solid rgba(246, 240, 228, 0.14);
      border-radius: 12px;
      padding: 18px 16px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 14px;
      box-shadow: inset 0 3px 12px rgba(0, 0, 0, 0.65);
    }
    .mini-reel-svg {
      width: 50px;
      height: 50px;
      flex-shrink: 0;
    }
    .mini-deck.playing .mini-reel-spin {
      animation: spinReel 1.6s linear infinite;
    }
    .mini-counter-box {
      flex: 1;
      text-align: center;
    }
    .mini-counter-label {
      font-family: 'DM Mono', monospace;
      font-size: 9.5px;
      letter-spacing: 0.14em;
      color: rgba(246, 240, 228, 0.5);
      margin-bottom: 4px;
    }
    .audio-time {
      font-family: 'DM Mono', monospace;
      font-size: 22px;
      font-weight: 500;
      letter-spacing: 0.14em;
      color: var(--stamp-orange);
      text-shadow: 0 0 10px rgba(232, 106, 44, 0.4);
    }
    .voice-progress-track {
      width: 100%;
      max-width: 280px;
      height: 4px;
      border-radius: 999px;
      background: rgba(246, 240, 228, 0.12);
      margin: 0 auto 20px;
      overflow: hidden;
    }
    .voice-progress-fill {
      width: 0%;
      height: 100%;
      background: linear-gradient(90deg, var(--sage), var(--amber));
      transition: width 0.2s linear;
    }
    .deck-play-btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 10px;
      height: 48px;
      padding: 0 26px;
      border-radius: 999px;
      background: var(--cream);
      color: var(--ink);
      font-family: 'Space Grotesk', sans-serif;
      font-size: 13.5px;
      font-weight: 700;
      letter-spacing: 0.04em;
      box-shadow: 0 10px 24px rgba(0, 0, 0, 0.32);
      transition: transform 0.18s ease, background 0.18s ease;
    }
    .deck-play-btn:hover {
      background: #FFFFFF;
      transform: translateY(-1px);
    }

    /* ===========================
       CHAPTER 5: SIDE B FINALE
       =========================== */
    .finale-card {
      background: var(--cream);
      color: var(--ink);
      border-radius: 14px;
      overflow: hidden;
      text-align: center;
      box-shadow: 0 26px 64px rgba(0, 0, 0, 0.46);
    }
    .finale-header-strip {
      background: #1B232E;
      color: var(--cream);
      padding: 13px 20px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      font-family: 'DM Mono', monospace;
      font-size: 11px;
      letter-spacing: 0.14em;
    }
    .finale-header-strip .accent {
      color: var(--amber-soft);
    }
    .finale-body {
      padding: 30px 26px 26px;
    }
    .finale-crest {
      display: block;
      margin: 0 auto 14px;
    }
    .finale-year {
      font-family: 'DM Mono', monospace;
      font-size: 12px;
      letter-spacing: 0.22em;
      color: var(--sage);
      text-transform: uppercase;
      margin-bottom: 14px;
    }
    .finale-msg {
      font-family: 'Cormorant Garamond', Georgia, serif;
      font-style: italic;
      font-size: 24px;
      line-height: 1.5;
      color: var(--ink);
      margin-bottom: 18px;
    }
    .finale-from {
      font-family: 'DM Mono', monospace;
      font-size: 12px;
      letter-spacing: 0.16em;
      color: var(--ink-muted);
      text-transform: uppercase;
      margin-bottom: 26px;
    }
    .finale-nav {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 12px;
    }
    .finale-ghost {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 7px;
      height: 46px;
      padding: 0 18px;
      border-radius: 10px;
      border: 1.5px solid rgba(31, 36, 43, 0.22);
      color: var(--ink);
      font-size: 13px;
      font-weight: 600;
      transition: background 0.18s ease, border-color 0.18s ease;
      white-space: nowrap;
    }
    .finale-ghost:hover {
      background: rgba(31, 36, 43, 0.06);
      border-color: rgba(31, 36, 43, 0.42);
    }

    /* Responsive adjustments for 360px+ */
    @media (max-width: 420px) {
      .stage {
        padding: 22px 12px 36px;
      }
      .deck-chassis {
        padding: 18px 14px 18px;
      }
      .cover-heading {
        font-size: 32px;
      }
      .jcard-header {
        padding: 14px 16px 12px;
      }
      .jcard-inner {
        padding: 22px 18px 24px;
      }
      .jcard-title {
        font-size: 29px;
      }
      .letter-body {
        font-size: 18.5px;
      }
      .film-edge-meta {
        padding: 0 22px 6px;
        font-size: 8.8px;
      }
      .film-strip-row {
        grid-template-columns: 14px 1fr 14px;
        gap: 6px;
      }
      .sprocket-hole {
        width: 9px;
        height: 13px;
      }
      .film-caption {
        padding: 0 14px;
        font-size: 17.5px;
      }
      .finale-body {
        padding: 24px 18px 22px;
      }
      .finale-msg {
        font-size: 21px;
      }
      .primary-btn,
      .ghost-btn,
      .finale-ghost {
        padding: 0 14px;
        font-size: 12.5px;
      }
    }
  </style>
</head>
<body>
  ${
    hasBgMusic
      ? `<audio id="bgm-audio" src="${escapeHtml(config.bgMusic!.src)}" loop preload="auto"></audio>
         <button type="button" class="bgm-toggle" id="bgm-toggle" aria-label="${isEn ? "Toggle background music" : "Putar atau jeda musik"}">
           <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
             <path d="M9 18V5l12-2v13"/>
             <circle cx="6" cy="18" r="3"/>
             <circle cx="18" cy="16" r="3"/>
           </svg>
           <span id="bgm-label">${isEn ? "TAPE BGM" : "MUSIK"}</span>
         </button>`
      : ""
  }

  ${
    hasPasscode
      ? `<section id="passcode-gate" class="gate-overlay" role="dialog" aria-modal="true" aria-label="${isEn ? "Passcode Verification" : "Verifikasi Kode Akses"}">
          <div class="gate-card">
            <div class="gate-badge" aria-hidden="true">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
                <rect x="4" y="11" width="16" height="9" rx="2"/>
                <path d="M8 11V7a4 4 0 0 1 8 0v4"/>
              </svg>
            </div>
            <p class="gate-kicker">MEMORY TAPE '27</p>
            <h2 class="gate-title">${isEn ? "Private Time Capsule" : "Kapsul Waktu Pribadi"}</h2>
            <p class="gate-sub">${isEn ? "Enter the access code to unlock this 2026–2027 cassette." : "Masukkan kode akses untuk memutar kaset 2026–2027 ini."}</p>
            <input type="password" id="code-input" class="gate-input" placeholder="${isEn ? "ACCESS CODE" : "KODE AKSES"}" autocomplete="off" />
            <div id="gate-error" class="gate-error"></div>
            <button type="button" class="primary-btn full" id="gate-submit">${isEn ? "Unlock Cassette" : "Buka Kaset"}</button>
          </div>
        </section>`
      : ""
  }

  <main class="stage">
    <!-- Chapter 1: Tactile Time Capsule Cassette Deck -->
    <section class="chapter active" id="ch-cover" aria-label="${isEn ? "Cassette Cover" : "Sampul Kaset"}">
      <div class="deck-chassis" id="deck-chassis">
        <div class="deck-topbar">
          <div class="deck-brand">
            <span class="status-led" aria-hidden="true"></span>
            <span>DECK 01 &#183; TIME CAPSULE</span>
          </div>
          <div class="tape-counter" aria-live="polite">
            <span class="counter-label">CNT</span>
            <span class="counter-digits" id="tape-counter">2026</span>
          </div>
        </div>

        <div class="cassette-bay" id="cassette-trigger" role="button" tabindex="0" aria-label="${isEn ? "Play Side A 2027" : "Putar Side A 2027"}">
          ${cassetteSvg}
        </div>

        <div class="cover-copy">
          <p class="cover-kicker">SIDE A &#183; 2026 &#8594; 2027</p>
          <h1 class="cover-heading">Memory Tape '27</h1>
          <p class="cover-sub">${isEn ? "Recorded for" : "Direkam untuk"} <strong>${toName}</strong> &#183; ${isEn ? "from" : "dari"} ${fromName}</p>
        </div>

        <button type="button" class="primary-btn full" id="play-side-a-btn">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <polygon points="6,4 20,12 6,20"/>
          </svg>
          <span>${isEn ? "Play Side A · 2027" : "Putar Side A · 2027"}</span>
        </button>

        <p class="deck-hint">${isEn ? "TAP THE CASSETTE OR PRESS PLAY TO ROLL INTO 2027" : "KETUK KASET ATAU TEKAN PUTAR UNTUK MENUJU 2027"}</p>
      </div>
    </section>

    <!-- Chapter 2: Folded Cassette J-Card Liner Notes -->
    <section class="chapter" id="ch-letter" aria-label="${isEn ? "Liner Notes Letter" : "Surat Liner Notes"}">
      <article class="jcard-sheet">
        <div class="jcard-spine-bar" aria-hidden="true">
          <span></span><span></span><span></span>
        </div>
        <div class="jcard-header">
          <span class="jcard-track">${isEn ? "TRACK 01 · NEW YEAR NOTE" : "TRACK 01 · CATATAN TAHUN BARU"}</span>
          <span class="jcard-cat">SIDE A · 2027</span>
        </div>
        <div class="jcard-inner">
          <p class="jcard-to-row">${isEn ? "FOR" : "UNTUK"} ${toName}</p>
          <h2 class="jcard-title">${letterTitle}</h2>
          <div class="jcard-rule" aria-hidden="true"></div>
          <div class="letter-body">${letterBodyHtml}</div>
          <div class="jcard-signoff">
            <div>
              <div class="signoff-label">${isEn ? "LINER NOTES BY" : "DITULIS OLEH"}</div>
              <div class="signoff-name">${fromName}</div>
            </div>
            <div class="catalog-stamp" aria-hidden="true">
              '26 &#8594; '27<br/>CR-O2
            </div>
          </div>
        </div>
      </article>
      <div class="chapter-nav">
        <button type="button" class="ghost-btn" data-goto="ch-cover">&larr; ${isEn ? "Deck" : "Kaset"}</button>
        <button type="button" class="primary-btn" data-goto="${nextAfterLetter}">${nextAfterLetterLabel} &rarr;</button>
      </div>
    </section>

    ${
      hasPhotos
        ? `<!-- Chapter 3: 35mm Analog Film-Strip Gallery -->
    <section class="chapter" id="ch-photos" aria-label="${isEn ? "35mm Film Gallery" : "Galeri Film 35mm"}">
      <header class="section-head">
        <p class="section-kicker">ROLL 26-27 &#183; 35MM ARCHIVE</p>
        <h2 class="section-title">${isEn ? "Frames from Our Year" : "Bingkai Kenangan Kita"}</h2>
      </header>
      <div class="film-strip-stack">
        ${photoFramesHtml}
      </div>
      <div class="chapter-nav">
        <button type="button" class="ghost-btn" data-goto="ch-letter">&larr; ${isEn ? "Liner Notes" : "Catatan"}</button>
        <button type="button" class="primary-btn" data-goto="${nextAfterPhotos}">${nextAfterPhotosLabel} &rarr;</button>
      </div>
    </section>`
        : ""
    }

    ${
      hasVoiceNote
        ? `<!-- Chapter 4: Mini Cassette Deck Voice Note Player -->
    <section class="chapter" id="ch-audio" aria-label="${isEn ? "Voice Note" : "Pesan Suara"}">
      <div class="mini-deck" id="mini-deck">
        <p class="section-kicker">${isEn ? "BONUS TRACK · VOICE TAPE" : "TRACK BONUS · PITA SUARA"}</p>
        <h2 class="section-title">${isEn ? "A Voice Note from" : "Pesan Suara dari"} ${fromName}</h2>
        <audio id="voice-audio" src="${escapeHtml(config.voiceNote!.src)}" preload="metadata"></audio>

        <div class="mini-deck-window">
          <svg class="mini-reel-svg" viewBox="0 0 60 60" aria-hidden="true">
            <g transform="translate(30, 30)">
              <g class="mini-reel-spin">
                <circle cx="0" cy="0" r="24" fill="#F6F0E4" stroke="#C8BFA8" stroke-width="1.5"/>
                <circle cx="0" cy="0" r="15" fill="#171E26"/>
                <rect x="-2.4" y="-15.5" width="4.8" height="6" rx="1" fill="#F6F0E4"/>
                <rect x="-2.4" y="-15.5" width="4.8" height="6" rx="1" fill="#F6F0E4" transform="rotate(60)"/>
                <rect x="-2.4" y="-15.5" width="4.8" height="6" rx="1" fill="#F6F0E4" transform="rotate(120)"/>
                <rect x="-2.4" y="-15.5" width="4.8" height="6" rx="1" fill="#F6F0E4" transform="rotate(180)"/>
                <rect x="-2.4" y="-15.5" width="4.8" height="6" rx="1" fill="#F6F0E4" transform="rotate(240)"/>
                <rect x="-2.4" y="-15.5" width="4.8" height="6" rx="1" fill="#F6F0E4" transform="rotate(300)"/>
                <circle cx="0" cy="-19.5" r="2.2" fill="#D9822B"/>
                <circle cx="0" cy="0" r="6" fill="#242E3A" stroke="#536375" stroke-width="1"/>
              </g>
            </g>
          </svg>

          <div class="mini-counter-box">
            <div class="mini-counter-label">${isEn ? "TAPE COUNTER" : "PENGHITUNG"}</div>
            <div class="audio-time" id="voice-time">00:00</div>
          </div>

          <svg class="mini-reel-svg" viewBox="0 0 60 60" aria-hidden="true">
            <g transform="translate(30, 30)">
              <g class="mini-reel-spin">
                <circle cx="0" cy="0" r="24" fill="#F6F0E4" stroke="#C8BFA8" stroke-width="1.5"/>
                <circle cx="0" cy="0" r="15" fill="#171E26"/>
                <rect x="-2.4" y="-15.5" width="4.8" height="6" rx="1" fill="#F6F0E4"/>
                <rect x="-2.4" y="-15.5" width="4.8" height="6" rx="1" fill="#F6F0E4" transform="rotate(60)"/>
                <rect x="-2.4" y="-15.5" width="4.8" height="6" rx="1" fill="#F6F0E4" transform="rotate(120)"/>
                <rect x="-2.4" y="-15.5" width="4.8" height="6" rx="1" fill="#F6F0E4" transform="rotate(180)"/>
                <rect x="-2.4" y="-15.5" width="4.8" height="6" rx="1" fill="#F6F0E4" transform="rotate(240)"/>
                <rect x="-2.4" y="-15.5" width="4.8" height="6" rx="1" fill="#F6F0E4" transform="rotate(300)"/>
                <circle cx="0" cy="-19.5" r="2.2" fill="#D9822B"/>
                <circle cx="0" cy="0" r="6" fill="#242E3A" stroke="#536375" stroke-width="1"/>
              </g>
            </g>
          </svg>
        </div>

        <div class="voice-progress-track" aria-hidden="true">
          <div class="voice-progress-fill" id="voice-progress"></div>
        </div>

        <button type="button" class="deck-play-btn" id="voice-play-btn" aria-label="${isEn ? "Play or pause voice note" : "Putar atau jeda pesan suara"}">
          <svg id="voice-icon" width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <polygon points="7,4 20,12 7,20"/>
          </svg>
          <span id="voice-btn-label">${isEn ? "Play Voice Tape" : "Putar Pesan Suara"}</span>
        </button>
      </div>

      <div class="chapter-nav">
        <button type="button" class="ghost-btn" data-goto="${hasPhotos ? "ch-photos" : "ch-letter"}">&larr; ${isEn ? "Back" : "Kembali"}</button>
        <button type="button" class="primary-btn" data-goto="ch-finale">Side B &#183; 2027 &rarr;</button>
      </div>
    </section>`
        : ""
    }

    <!-- Chapter 5: SIDE B · 2027 Time Capsule Closing Card -->
    <section class="chapter" id="ch-finale" aria-label="${isEn ? "Side B Closing Card" : "Kartu Penutup Side B"}">
      <div class="finale-card">
        <div class="finale-header-strip">
          <span>SIDE B &#183; 2027</span>
          <span class="accent">TIME CAPSULE</span>
        </div>
        <div class="finale-body">
          <svg class="finale-crest" width="84" height="44" viewBox="0 0 84 44" fill="none" aria-hidden="true">
            <rect x="2" y="4" width="80" height="36" rx="6" fill="#242E3A" stroke="#D9822B" stroke-width="1.4"/>
            <rect x="10" y="10" width="64" height="20" rx="3" fill="#F6F0E4"/>
            <circle cx="29" cy="20" r="6" fill="#171E26" stroke="#D9822B" stroke-width="1.4"/>
            <circle cx="55" cy="20" r="6" fill="#171E26" stroke="#D9822B" stroke-width="1.4"/>
            <line x1="35" y1="20" x2="49" y2="20" stroke="#6C8272" stroke-width="1.4"/>
            <rect x="24" y="34" width="36" height="3" rx="1.5" fill="#D9822B"/>
          </svg>
          <div class="finale-year">SIDE B &#183; 2027</div>
          <p class="finale-msg">&ldquo;${finalMessage}&rdquo;</p>
          <p class="finale-from">— ${fromName}</p>
          <div class="finale-nav">
            <button type="button" class="finale-ghost" data-goto="${prevBeforeFinale}">&larr; ${isEn ? "Back" : "Kembali"}</button>
            <button type="button" class="primary-btn" id="replay-btn" data-goto="ch-cover">${isEn ? "Replay Tape" : "Putar Ulang"}</button>
          </div>
        </div>
      </div>
    </section>
  </main>

  <script>
    var config = ${safeJson({
      secretCode: config.secretCode || "",
      wrongCodeMsg: isEn ? "Incorrect access code." : "Kode akses tidak sesuai.",
      playLabel: isEn ? "Play Voice Tape" : "Putar Pesan Suara",
      pauseLabel: isEn ? "Pause Voice Tape" : "Jeda Pesan Suara",
    })};

    (function() {
      function goTo(targetId) {
        var chapters = document.querySelectorAll('.chapter');
        for (var i = 0; i < chapters.length; i++) {
          chapters[i].classList.remove('active');
        }
        var target = document.getElementById(targetId);
        if (target) {
          target.classList.add('active');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      }

      document.addEventListener('click', function(e) {
        var btn = e.target.closest('[data-goto]');
        if (!btn) return;
        var dest = btn.getAttribute('data-goto');
        if (dest) goTo(dest);
      });

      // Background music
      var bgm = document.getElementById('bgm-audio');
      var bgmToggle = document.getElementById('bgm-toggle');
      var bgmStarted = false;

      function startBgmIfNeeded() {
        if (!bgm || bgmStarted) return;
        bgmStarted = true;
        bgm.volume = 0.5;
        bgm.play().catch(function() {});
      }

      if (bgm && bgmToggle) {
        bgmToggle.addEventListener('click', function() {
          if (bgm.paused) {
            bgmStarted = true;
            bgm.play().catch(function() {});
            bgmToggle.classList.remove('paused');
          } else {
            bgm.pause();
            bgmToggle.classList.add('paused');
          }
        });
      }

      // Passcode Gate
      var gate = document.getElementById('passcode-gate');
      var codeInput = document.getElementById('code-input');
      var gateSubmit = document.getElementById('gate-submit');
      var gateError = document.getElementById('gate-error');

      window.verifyCode = function() {
        if (!gate || !codeInput) return;
        var entered = (codeInput.value || '').trim().toLowerCase();
        var expected = (config.secretCode || '').trim().toLowerCase();
        if (!expected || entered === expected) {
          gate.classList.add('hidden');
          startBgmIfNeeded();
        } else if (gateError) {
          gateError.textContent = config.wrongCodeMsg;
        }
      };

      if (gateSubmit) gateSubmit.addEventListener('click', window.verifyCode);
      if (codeInput) {
        codeInput.addEventListener('keydown', function(e) {
          if (e.key === 'Enter') window.verifyCode();
        });
      }

      // Chapter 1: Cassette Deck Reel Spin + 2026 -> 2027 Counter Roll
      var deckChassis = document.getElementById('deck-chassis');
      var cassetteTrigger = document.getElementById('cassette-trigger');
      var playSideABtn = document.getElementById('play-side-a-btn');
      var tapeCounter = document.getElementById('tape-counter');
      var replayBtn = document.getElementById('replay-btn');
      var isRolling = false;

      function triggerCassettePlay() {
        startBgmIfNeeded();
        if (isRolling) return;
        isRolling = true;

        if (deckChassis) deckChassis.classList.add('playing');

        var steps = ['2026', '2026', '2027'];
        var stepIdx = 0;
        if (tapeCounter) tapeCounter.textContent = '2026';

        var rollInterval = setInterval(function() {
          stepIdx++;
          if (tapeCounter && steps[stepIdx]) {
            tapeCounter.textContent = steps[stepIdx];
          }
          if (stepIdx >= steps.length - 1) {
            clearInterval(rollInterval);
          }
        }, 360);

        setTimeout(function() {
          goTo('ch-letter');
          isRolling = false;
        }, 1250);
      }

      if (cassetteTrigger) {
        cassetteTrigger.addEventListener('click', triggerCassettePlay);
        cassetteTrigger.addEventListener('keydown', function(e) {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            triggerCassettePlay();
          }
        });
      }
      if (playSideABtn) {
        playSideABtn.addEventListener('click', triggerCassettePlay);
      }
      if (replayBtn) {
        replayBtn.addEventListener('click', function() {
          if (deckChassis) deckChassis.classList.remove('playing');
          if (tapeCounter) tapeCounter.textContent = '2026';
        });
      }

      // Chapter 4: Mini Cassette Deck Voice Note Player
      var voiceAudio = document.getElementById('voice-audio');
      var voiceBtn = document.getElementById('voice-play-btn');
      var voiceIcon = document.getElementById('voice-icon');
      var voiceLabel = document.getElementById('voice-btn-label');
      var voiceTime = document.getElementById('voice-time');
      var voiceProgress = document.getElementById('voice-progress');
      var miniDeck = document.getElementById('mini-deck');

      function setVoicePlayingUI(playing) {
        if (miniDeck) miniDeck.classList.toggle('playing', playing);
        if (voiceIcon) {
          voiceIcon.innerHTML = playing
            ? '<rect x="6" y="5" width="4" height="14"/><rect x="14" y="5" width="4" height="14"/>'
            : '<polygon points="7,4 20,12 7,20"/>';
        }
        if (voiceLabel) {
          voiceLabel.textContent = playing ? config.pauseLabel : config.playLabel;
        }
      }

      if (voiceAudio && voiceBtn) {
        voiceBtn.addEventListener('click', function() {
          if (voiceAudio.paused) {
            if (bgm && !bgm.paused) bgm.volume = 0.14;
            voiceAudio.play().catch(function() {});
            setVoicePlayingUI(true);
          } else {
            voiceAudio.pause();
            if (bgm && !bgm.paused) bgm.volume = 0.5;
            setVoicePlayingUI(false);
          }
        });

        voiceAudio.addEventListener('timeupdate', function() {
          var cur = voiceAudio.currentTime || 0;
          var s = Math.floor(cur);
          if (voiceTime) {
            voiceTime.textContent =
              String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0');
          }
          if (voiceProgress && voiceAudio.duration && isFinite(voiceAudio.duration)) {
            voiceProgress.style.width = Math.min(100, (cur / voiceAudio.duration) * 100) + '%';
          }
        });

        voiceAudio.addEventListener('ended', function() {
          if (bgm && !bgm.paused) bgm.volume = 0.5;
          setVoicePlayingUI(false);
          if (voiceProgress) voiceProgress.style.width = '0%';
        });
      }
    })();
  </script>
</body>
</html>`;
}
