import { PublishedConfig } from "../../schemas/card-draft";

function escapeHtml(str: string): string {
  return str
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

function renderParisianCornersSvg(className = "filigree-corners"): string {
  return `<svg class="${className}" viewBox="0 0 360 360" preserveAspectRatio="none" fill="none" aria-hidden="true">
    <g stroke="currentColor" stroke-width="0.9" stroke-linecap="round" stroke-linejoin="round">
      <!-- Top-Left -->
      <path d="M 10 42 L 10 10 L 42 10" opacity="0.72" vector-effect="non-scaling-stroke"/>
      <path d="M 15 34 C 15 21, 21 15, 34 15" opacity="0.48" vector-effect="non-scaling-stroke"/>
      <path d="M 10 22 C 18 22, 22 18, 22 10" opacity="0.55" vector-effect="non-scaling-stroke"/>
      <circle cx="15" cy="15" r="1.4" fill="currentColor" stroke="none" opacity="0.75"/>
      <!-- Top-Right -->
      <path d="M 318 10 L 350 10 L 350 42" opacity="0.72" vector-effect="non-scaling-stroke"/>
      <path d="M 326 15 C 339 15, 345 21, 345 34" opacity="0.48" vector-effect="non-scaling-stroke"/>
      <path d="M 338 10 C 338 18, 342 22, 350 22" opacity="0.55" vector-effect="non-scaling-stroke"/>
      <circle cx="345" cy="15" r="1.4" fill="currentColor" stroke="none" opacity="0.75"/>
      <!-- Bottom-Left -->
      <path d="M 10 318 L 10 350 L 42 350" opacity="0.72" vector-effect="non-scaling-stroke"/>
      <path d="M 15 326 C 15 339, 21 345, 34 345" opacity="0.48" vector-effect="non-scaling-stroke"/>
      <path d="M 10 338 C 18 338, 22 342, 22 350" opacity="0.55" vector-effect="non-scaling-stroke"/>
      <circle cx="15" cy="345" r="1.4" fill="currentColor" stroke="none" opacity="0.75"/>
      <!-- Bottom-Right -->
      <path d="M 318 350 L 350 350 L 350 318" opacity="0.72" vector-effect="non-scaling-stroke"/>
      <path d="M 326 345 C 339 345, 345 339, 345 326" opacity="0.48" vector-effect="non-scaling-stroke"/>
      <path d="M 338 350 C 338 342, 342 338, 350 338" opacity="0.55" vector-effect="non-scaling-stroke"/>
      <circle cx="345" cy="345" r="1.4" fill="currentColor" stroke="none" opacity="0.75"/>
    </g>
  </svg>`;
}

function renderLetterCrestSvg(): string {
  return `<svg class="letter-crest" viewBox="0 0 220 38" width="196" height="34" fill="none" aria-hidden="true">
    <line x1="8" y1="19" x2="74" y2="19" stroke="#C9937E" stroke-width="0.85" opacity="0.7"/>
    <line x1="146" y1="19" x2="212" y2="19" stroke="#C9937E" stroke-width="0.85" opacity="0.7"/>
    <path d="M 74 19 C 82 19, 86 11, 94 11 C 99 11, 102 15, 102 19 C 102 23, 99 27, 94 27 C 86 27, 82 19, 74 19 Z" stroke="#5E1525" stroke-width="0.95" opacity="0.78"/>
    <path d="M 146 19 C 138 19, 134 11, 126 11 C 121 11, 118 15, 118 19 C 118 23, 121 27, 126 27 C 134 27, 138 19, 146 19 Z" stroke="#5E1525" stroke-width="0.95" opacity="0.78"/>
    <path d="M 110 5 L 113.2 15.8 L 124 19 L 113.2 22.2 L 110 33 L 106.8 22.2 L 96 19 L 106.8 15.8 Z" fill="#5E1525" opacity="0.9"/>
    <circle cx="110" cy="19" r="2.2" fill="#FBF6EE"/>
    <circle cx="64" cy="19" r="1.4" fill="#C9937E"/>
    <circle cx="156" cy="19" r="1.4" fill="#C9937E"/>
  </svg>`;
}

function renderChampagneFlutesSvg(): string {
  return `<svg class="flutes-svg" viewBox="0 0 240 205" width="232" height="198" fill="none" aria-hidden="true">
    <defs>
      <linearGradient id="roseStroke" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#F7E3D7"/>
        <stop offset="50%" stop-color="#E8BCA8"/>
        <stop offset="100%" stop-color="#C9937E"/>
      </linearGradient>
      <linearGradient id="champagneFill" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="#F5E2C8" stop-opacity="0.46"/>
        <stop offset="65%" stop-color="#E8BCA8" stop-opacity="0.22"/>
        <stop offset="100%" stop-color="#C9937E" stop-opacity="0.08"/>
      </linearGradient>
    </defs>

    <!-- Subtle arched frame behind glasses -->
    <path d="M 38 186 L 38 92 A 82 82 0 0 1 202 92 L 202 186" stroke="url(#roseStroke)" stroke-width="0.7" opacity="0.24"/>
    <line x1="28" y1="186" x2="212" y2="186" stroke="url(#roseStroke)" stroke-width="0.75" opacity="0.32"/>

    <!-- Shimmer rings at clink contact point -->
    <g class="clink-shimmer" transform="translate(120, 44)">
      <circle class="shimmer-ring ring-1" cx="0" cy="0" r="8" stroke="#F5E2C8" stroke-width="1.2"/>
      <circle class="shimmer-ring ring-2" cx="0" cy="0" r="14" stroke="#E8BCA8" stroke-width="0.8"/>
      <g class="spark-rays" stroke="#F5E2C8" stroke-width="1" stroke-linecap="round">
        <line x1="0" y1="-26" x2="0" y2="-14"/>
        <line x1="0" y1="14" x2="0" y2="24"/>
        <line x1="-24" y1="0" x2="-14" y2="0"/>
        <line x1="14" y1="0" x2="24" y2="0"/>
        <line x1="-17" y1="-17" x2="-10" y2="-10"/>
        <line x1="17" y1="-17" x2="10" y2="-10"/>
        <line x1="-15" y1="15" x2="-9" y2="9"/>
        <line x1="15" y1="15" x2="9" y2="9"/>
      </g>
    </g>

    <!-- Ambient delicate sparkle stars -->
    <g class="star-twinkle star-a" transform="translate(120, 22)">
      <path d="M 0 -8 L 1.7 -1.7 L 8 0 L 1.7 1.7 L 0 8 L -1.7 1.7 L -8 0 L -1.7 -1.7 Z" fill="#F5E2C8"/>
    </g>
    <g class="star-twinkle star-b" transform="translate(52, 46)">
      <path d="M 0 -5.5 L 1.2 -1.2 L 5.5 0 L 1.2 1.2 L 0 5.5 L -1.2 1.2 L -5.5 0 L -1.2 -1.2 Z" fill="#E8BCA8"/>
    </g>
    <g class="star-twinkle star-c" transform="translate(188, 48)">
      <path d="M 0 -5.5 L 1.2 -1.2 L 5.5 0 L 1.2 1.2 L 0 5.5 L -1.2 1.2 L -5.5 0 L -1.2 -1.2 Z" fill="#E8BCA8"/>
    </g>
    <circle cx="72" cy="28" r="1.2" fill="#F5E2C8" opacity="0.65"/>
    <circle cx="168" cy="28" r="1.2" fill="#F5E2C8" opacity="0.65"/>

    <!-- Left Champagne Flute -->
    <g class="flute-left">
      <!-- Champagne liquid -->
      <path d="M 73.5 72 Q 86 75.5 98.5 72 L 96 105 C 95 117, 91 124, 86 125 C 81 124, 77 117, 76 105 Z" fill="url(#champagneFill)"/>
      <!-- Rising micro bubbles inside left flute -->
      <circle cx="84" cy="110" r="1.1" fill="#F5E2C8" opacity="0.85"/>
      <circle cx="88" cy="96" r="1.3" fill="#F5E2C8" opacity="0.9"/>
      <circle cx="83" cy="83" r="0.95" fill="#F5E2C8" opacity="0.8"/>
      <!-- Crystal bowl -->
      <path d="M 72 44 L 100 44 L 96.5 106 C 95.5 119, 91.5 126, 86 127 C 80.5 126, 76.5 119, 75.5 106 Z" stroke="url(#roseStroke)" stroke-width="1.35" stroke-linejoin="round"/>
      <!-- Rim ellipse -->
      <ellipse cx="86" cy="44" rx="14" ry="2.6" stroke="#F7E3D7" stroke-width="1.05" fill="rgba(245,226,200,0.06)"/>
      <!-- Liquid meniscus -->
      <path d="M 73.8 72 Q 86 75.2 98.2 72" stroke="#F5E2C8" stroke-width="0.9" opacity="0.72"/>
      <!-- Crystal highlight -->
      <path d="M 77.5 52 L 79.6 105" stroke="#FFF7EE" stroke-width="0.8" opacity="0.42" stroke-linecap="round"/>
      <!-- Slender stem -->
      <line x1="86" y1="127" x2="86" y2="174" stroke="url(#roseStroke)" stroke-width="1.45" stroke-linecap="round"/>
      <!-- Foot / base -->
      <path d="M 70 176 Q 86 171 102 176" stroke="url(#roseStroke)" stroke-width="1.4" stroke-linecap="round"/>
      <ellipse cx="86" cy="176.5" rx="16" ry="2.5" stroke="url(#roseStroke)" stroke-width="0.9" opacity="0.55"/>
    </g>

    <!-- Right Champagne Flute -->
    <g class="flute-right">
      <!-- Champagne liquid -->
      <path d="M 141.5 72 Q 154 75.5 166.5 72 L 164 105 C 163 117, 159 124, 154 125 C 149 124, 145 117, 144 105 Z" fill="url(#champagneFill)"/>
      <!-- Rising micro bubbles inside right flute -->
      <circle cx="155" cy="108" r="1.1" fill="#F5E2C8" opacity="0.85"/>
      <circle cx="151" cy="94" r="1.3" fill="#F5E2C8" opacity="0.9"/>
      <circle cx="157" cy="82" r="0.95" fill="#F5E2C8" opacity="0.8"/>
      <!-- Crystal bowl -->
      <path d="M 140 44 L 168 44 L 164.5 106 C 163.5 119, 159.5 126, 154 127 C 148.5 126, 144.5 119, 143.5 106 Z" stroke="url(#roseStroke)" stroke-width="1.35" stroke-linejoin="round"/>
      <!-- Rim ellipse -->
      <ellipse cx="154" cy="44" rx="14" ry="2.6" stroke="#F7E3D7" stroke-width="1.05" fill="rgba(245,226,200,0.06)"/>
      <!-- Liquid meniscus -->
      <path d="M 141.8 72 Q 154 75.2 166.2 72" stroke="#F5E2C8" stroke-width="0.9" opacity="0.72"/>
      <!-- Crystal highlight -->
      <path d="M 162.5 52 L 160.4 105" stroke="#FFF7EE" stroke-width="0.8" opacity="0.42" stroke-linecap="round"/>
      <!-- Slender stem -->
      <line x1="154" y1="127" x2="154" y2="174" stroke="url(#roseStroke)" stroke-width="1.45" stroke-linecap="round"/>
      <!-- Foot / base -->
      <path d="M 138 176 Q 154 171 170 176" stroke="url(#roseStroke)" stroke-width="1.4" stroke-linecap="round"/>
      <ellipse cx="154" cy="176.5" rx="16" ry="2.5" stroke="url(#roseStroke)" stroke-width="0.9" opacity="0.55"/>
    </g>
  </svg>`;
}

/**
 * La Nuit 2027 — Velvet Wine & Champagne Toast (New Year 2027)
 * Deep Parisian velvet burgundy, pearl cream letterpress stationery,
 * luminous rose-gold accents, effervescent champagne bubbles canvas,
 * interactive clinking crystal flutes with acoustic Web Audio harmonic. Zero emojis.
 */
export function generateNewYearVelvetHtml(config: PublishedConfig): string {
  const isEn = config.lang === "en";
  const fromName = escapeHtml(
    config.fromName?.trim() || (isEn ? "Someone Who Adores You" : "Seseorang yang Menyayangimu")
  );
  const toName = escapeHtml(
    config.toName?.trim() || (isEn ? "Dearest Guest" : "Untukmu")
  );
  const letterTitle = escapeHtml(
    config.letterTitle?.trim() ||
      (isEn ? "A Midnight Toast to 2027" : "Bersulang di Tengah Malam 2027")
  );
  const letterBodyHtml = formatBodyHtml(
    config.letterBody?.trim() ||
      (isEn
        ? "As the final embers of midnight soften into a brand-new year, I raise this glass to you. May 2027 pour generously into your days with quiet elegance, deep joy, and nights worth remembering forever."
        : "Saat detik tengah malam perlahan berganti menuju tahun yang baru, kuangkat gelas ini untukmu. Semoga 2027 mengalirkan keanggunan yang tenang, kebahagiaan yang hangat, dan kenangan indah yang tak lekang oleh waktu.")
  );
  const finalMessage = escapeHtml(
    config.finalMessage?.trim() ||
      (isEn
        ? "Here is to luminous nights, unhurried grace, and every quiet wonder waiting for you in 2027."
        : "Untuk malam-malam yang berkilau, langkah yang penuh syukur, dan segala keajaiban indah yang menantimu di 2027.")
  );

  const hasPasscode = Boolean(config.secretCode && config.secretCode.trim().length > 0);
  const photos = Array.isArray(config.photos) ? config.photos : [];
  const hasPhotos = photos.length > 0;
  const hasVoiceNote = Boolean(config.voiceNote?.src);
  const hasBgMusic = Boolean(config.bgMusic?.src);

  const nextAfterLetter = hasPhotos ? "ch-photos" : hasVoiceNote ? "ch-audio" : "ch-finale";
  const nextAfterLetterLabel = hasPhotos
    ? isEn
      ? "Soirée Gallery"
      : "Galeri Momen"
    : hasVoiceNote
    ? isEn
      ? "Voice Toast"
      : "Pesan Suara"
    : isEn
    ? "Midnight Toast"
    : "Penutup 2027";

  const nextAfterPhotos = hasVoiceNote ? "ch-audio" : "ch-finale";
  const nextAfterPhotosLabel = hasVoiceNote
    ? isEn
      ? "Voice Toast"
      : "Pesan Suara"
    : isEn
    ? "Midnight Toast"
    : "Penutup 2027";

  const prevBeforeFinale = hasVoiceNote
    ? "ch-audio"
    : hasPhotos
    ? "ch-photos"
    : "ch-letter";

  const photoFramesHtml = photos
    .map(
      (p, i) => `
      <figure class="velvet-frame-card">
        <div class="frame-archival-bar">
          <span>${isEn ? "ARCHIVE · LA NUIT" : "ARSIP · LA NUIT"}</span>
          <span>NO. ${String(i + 1).padStart(2, "0")} / ${String(photos.length).padStart(2, "0")}</span>
        </div>
        <div class="frame-mat">
          <div class="frame-aperture">
            <img src="${escapeHtml(p.src)}" alt="${escapeHtml(p.caption || `Memory ${i + 1}`)}" loading="lazy" />
          </div>
        </div>
        ${
          p.caption
            ? `<figcaption class="frame-caption">${escapeHtml(p.caption)}</figcaption>`
            : `<figcaption class="frame-caption frame-caption-muted">${isEn ? `Plate ${String(i + 1).padStart(2, "0")} · 2026–2027` : `Momen ${String(i + 1).padStart(2, "0")} · 2026–2027`}</figcaption>`
        }
      </figure>
    `
    )
    .join("\n");

  const waveBarsHtml = Array.from({ length: 24 }, (_, i) => {
    const heightPct = 24 + Math.round(Math.abs(Math.sin(i * 0.62 + 0.5)) * 70);
    const delay = (i * 0.055).toFixed(3);
    return `<span class="toast-wave-bar" style="--h:${heightPct}%;--d:${delay}s"></span>`;
  }).join("");

  return `<!DOCTYPE html>
<html lang="${isEn ? "en" : "id"}">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover" />
  <title>La Nuit 2027 — ${toName}</title>
  <meta name="robots" content="noindex, nofollow" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Cinzel:wght@400;500;600;700&family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500;1,600&family=DM+Mono:wght@400;500&family=EB+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500&display=swap" rel="stylesheet" />
  <style>
    :root {
      --velvet-top: #3D0E18;
      --velvet-mid: #280810;
      --velvet-deep: #1B050A;
      --velvet-card: rgba(45, 11, 19, 0.84);
      --pearl: #FBF6EE;
      --pearl-warm: #F4ECDF;
      --rose-light: #F6DDD0;
      --rose-gold: #E8BCA8;
      --rose-deep: #C9937E;
      --champagne: #F5E2C8;
      --wine-ink: #260D12;
      --wine-ink-soft: #63444A;
      --wine-accent: #5C1424;
      --border-rose: rgba(232, 188, 168, 0.34);
      --border-rose-strong: rgba(232, 188, 168, 0.62);
      --ease-luxe: cubic-bezier(0.22, 1, 0.36, 1);
    }

    *, *::before, *::after {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
    }

    html, body {
      min-height: 100%;
      background-color: var(--velvet-deep);
      background-image:
        radial-gradient(ellipse 85% 58% at 50% 8%, rgba(112, 27, 46, 0.42) 0%, transparent 66%),
        radial-gradient(ellipse 75% 55% at 50% 100%, rgba(16, 3, 6, 0.92) 0%, transparent 72%),
        linear-gradient(180deg, var(--velvet-top) 0%, var(--velvet-mid) 48%, var(--velvet-deep) 100%);
      background-attachment: fixed;
      color: var(--champagne);
      font-family: 'EB Garamond', Georgia, serif;
      -webkit-font-smoothing: antialiased;
      -moz-osx-font-smoothing: grayscale;
      overflow-x: hidden;
    }

    /* Subtle velvet & paper grain via feTurbulence */
    .grain-layer {
      position: fixed;
      inset: 0;
      pointer-events: none;
      z-index: 2;
      opacity: 0.055;
      background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.82' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
    }

    /* Ambient rising champagne bubbles canvas */
    #bubbles-canvas {
      position: fixed;
      inset: 0;
      width: 100%;
      height: 100%;
      pointer-events: none;
      z-index: 1;
    }

    /* Top-right BGM control */
    .bgm-toggle {
      position: fixed;
      top: max(14px, env(safe-area-inset-top));
      right: max(14px, env(safe-area-inset-right));
      z-index: 90;
      display: inline-flex;
      align-items: center;
      gap: 7px;
      padding: 8px 13px;
      border-radius: 999px;
      border: 1px solid var(--border-rose);
      background: rgba(27, 5, 10, 0.78);
      backdrop-filter: blur(10px);
      -webkit-backdrop-filter: blur(10px);
      color: var(--champagne);
      font-family: 'DM Mono', monospace;
      font-size: 10px;
      letter-spacing: 0.16em;
      text-transform: uppercase;
      cursor: pointer;
      white-space: nowrap;
      transition: border-color 0.25s ease, transform 0.2s ease, opacity 0.25s ease;
    }
    .bgm-toggle:hover {
      border-color: var(--rose-gold);
      transform: translateY(-1px);
    }
    .bgm-toggle.is-muted {
      opacity: 0.55;
    }

    /* Optional Passcode Gate */
    .gate-overlay {
      position: fixed;
      inset: 0;
      z-index: 110;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 24px 16px;
      background:
        radial-gradient(ellipse 80% 55% at 50% 20%, rgba(112, 27, 46, 0.45) 0%, transparent 65%),
        linear-gradient(180deg, #3D0E18 0%, #1B050A 100%);
      transition: opacity 0.5s var(--ease-luxe), visibility 0.5s ease;
    }
    .gate-overlay.hidden {
      opacity: 0;
      visibility: hidden;
      pointer-events: none;
    }
    .gate-card {
      position: relative;
      width: 100%;
      max-width: 356px;
      padding: 38px 26px 30px;
      border-radius: 20px;
      background: linear-gradient(180deg, rgba(55, 13, 23, 0.94) 0%, rgba(28, 6, 11, 0.96) 100%);
      border: 1px solid var(--border-rose);
      box-shadow: 0 28px 72px rgba(8, 1, 3, 0.72), inset 0 1px 0 rgba(246, 221, 208, 0.14);
      text-align: center;
      overflow: hidden;
    }
    .gate-emblem {
      margin: 0 auto 14px;
      display: block;
      color: var(--rose-gold);
    }
    .gate-kicker {
      font-family: 'Cinzel', Georgia, serif;
      font-size: 10px;
      letter-spacing: 0.28em;
      color: var(--rose-gold);
      text-transform: uppercase;
      margin-bottom: 8px;
    }
    .gate-title {
      font-family: 'Cormorant Garamond', Georgia, serif;
      font-style: italic;
      font-size: 30px;
      font-weight: 500;
      color: var(--champagne);
      line-height: 1.15;
      margin-bottom: 8px;
    }
    .gate-sub {
      font-family: 'EB Garamond', Georgia, serif;
      font-size: 15.5px;
      color: rgba(245, 226, 200, 0.78);
      line-height: 1.5;
      margin-bottom: 20px;
    }
    .gate-input {
      width: 100%;
      padding: 13px 14px;
      border-radius: 12px;
      border: 1px solid rgba(232, 188, 168, 0.36);
      background: rgba(18, 3, 7, 0.68);
      color: var(--champagne);
      font-family: 'DM Mono', monospace;
      font-size: 14px;
      letter-spacing: 0.2em;
      text-align: center;
      outline: none;
      margin-bottom: 10px;
      transition: border-color 0.25s ease, box-shadow 0.25s ease;
    }
    .gate-input::placeholder {
      color: rgba(232, 188, 168, 0.45);
    }
    .gate-input:focus {
      border-color: var(--rose-gold);
      box-shadow: 0 0 0 3px rgba(232, 188, 168, 0.14);
    }
    .gate-error {
      min-height: 18px;
      font-family: 'DM Mono', monospace;
      font-size: 11px;
      color: #F4A89A;
      margin-bottom: 10px;
    }

    /* Parisian filigree corner overlay */
    .filigree-corners {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      pointer-events: none;
      color: var(--rose-gold);
      z-index: 1;
    }
    .filigree-corners-ink {
      color: var(--rose-deep);
    }

    /* Main Stage & Chapters */
    main.stage {
      position: relative;
      z-index: 4;
      min-height: 100vh;
      min-height: 100dvh;
      width: 100%;
    }
    .chapter {
      display: none;
      min-height: 100vh;
      min-height: 100dvh;
      width: 100%;
      padding: 28px 16px 36px;
      align-items: center;
      justify-content: center;
      opacity: 0;
      transform: translateY(8px);
      transition: opacity 0.48s var(--ease-luxe), transform 0.48s var(--ease-luxe);
    }
    .chapter.active {
      display: flex;
      opacity: 1;
      transform: translateY(0);
    }
    .chapter-shell {
      width: 100%;
      max-width: 400px;
      margin: auto;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 18px;
    }

    /* Buttons — always white-space: nowrap */
    .btn-primary,
    .btn-ghost {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      border-radius: 999px;
      font-family: 'Cinzel', Georgia, serif;
      font-size: 11px;
      font-weight: 600;
      letter-spacing: 0.16em;
      text-transform: uppercase;
      cursor: pointer;
      white-space: nowrap;
      transition: transform 0.22s var(--ease-luxe), background 0.25s ease, border-color 0.25s ease, box-shadow 0.25s ease;
    }
    .btn-primary {
      padding: 13px 22px;
      border: 1px solid rgba(246, 221, 208, 0.58);
      background: linear-gradient(135deg, #E8BCA8 0%, #C9937E 100%);
      color: #24080E;
      box-shadow: 0 10px 26px rgba(10, 2, 4, 0.42), inset 0 1px 0 rgba(255, 245, 238, 0.55);
    }
    .btn-primary:hover {
      transform: translateY(-1px);
      box-shadow: 0 14px 32px rgba(232, 188, 168, 0.24), inset 0 1px 0 rgba(255, 245, 238, 0.72);
    }
    .btn-primary:active {
      transform: translateY(0);
    }
    .btn-primary.full {
      width: 100%;
    }

    .btn-ghost {
      padding: 12px 16px;
      border: 1px solid var(--border-rose);
      background: rgba(27, 5, 10, 0.58);
      color: var(--champagne);
      backdrop-filter: blur(8px);
      -webkit-backdrop-filter: blur(8px);
    }
    .btn-ghost:hover {
      border-color: var(--rose-gold);
      background: rgba(61, 14, 24, 0.72);
    }

    .chapter-nav {
      width: 100%;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
    }
    .chapter-nav .btn-primary {
      flex: 1;
    }

    /* Chapter 1: Velvet Soiree Cover */
    .soiree-card {
      position: relative;
      width: 100%;
      border-radius: 22px;
      background: linear-gradient(180deg, rgba(61, 14, 24, 0.86) 0%, rgba(29, 6, 12, 0.94) 100%);
      border: 1px solid var(--border-rose);
      box-shadow:
        0 30px 76px rgba(8, 1, 3, 0.68),
        inset 0 1px 0 rgba(246, 221, 208, 0.16);
      padding: 26px 22px 28px;
      text-align: center;
      overflow: hidden;
    }
    .soiree-inner {
      position: relative;
      z-index: 2;
    }
    .soiree-masthead {
      display: flex;
      align-items: center;
      justify-content: space-between;
      font-family: 'DM Mono', monospace;
      font-size: 9.5px;
      letter-spacing: 0.18em;
      color: rgba(232, 188, 168, 0.78);
      padding-bottom: 14px;
      border-bottom: 1px solid rgba(232, 188, 168, 0.18);
      margin-bottom: 18px;
    }
    .soiree-eyebrow {
      font-family: 'Cinzel', Georgia, serif;
      font-size: 10px;
      letter-spacing: 0.3em;
      color: var(--rose-gold);
      text-transform: uppercase;
      margin-bottom: 6px;
    }
    .soiree-title {
      font-family: 'Cormorant Garamond', Georgia, serif;
      font-size: 40px;
      font-weight: 500;
      letter-spacing: 0.03em;
      line-height: 1.04;
      color: var(--champagne);
      margin-bottom: 4px;
    }
    .soiree-title em {
      font-style: italic;
      color: var(--rose-light);
    }

    /* Interactive Champagne Flutes Stage */
    .toast-stage {
      position: relative;
      margin: 12px auto 12px;
      width: 100%;
      max-width: 248px;
      padding: 6px 0 2px;
      cursor: pointer;
      outline: none;
      -webkit-tap-highlight-color: transparent;
      user-select: none;
    }
    .toast-stage:focus-visible {
      box-shadow: 0 0 0 2px var(--rose-gold);
      border-radius: 14px;
    }
    .flutes-svg {
      display: block;
      margin: 0 auto;
      max-width: 100%;
      height: auto;
      overflow: visible;
    }
    .flute-left {
      transform-origin: 86px 175px;
      transition: transform 0.72s cubic-bezier(0.34, 1.4, 0.64, 1);
    }
    .flute-right {
      transform-origin: 154px 175px;
      transition: transform 0.72s cubic-bezier(0.34, 1.4, 0.64, 1);
    }
    .toast-stage:hover .flute-left {
      transform: rotate(3deg);
    }
    .toast-stage:hover .flute-right {
      transform: rotate(-3deg);
    }
    .toast-stage.clinked .flute-left {
      transform: translate(9px, -2px) rotate(13.5deg);
    }
    .toast-stage.clinked .flute-right {
      transform: translate(-9px, -2px) rotate(-13.5deg);
    }

    /* Shimmer ring & rays triggered on clink */
    .clink-shimmer .shimmer-ring,
    .clink-shimmer .spark-rays {
      opacity: 0;
      transform-box: fill-box;
      transform-origin: center;
    }
    .toast-stage.clinked .shimmer-ring.ring-1 {
      animation: shimmerExpand 0.95s var(--ease-luxe) 0.28s forwards;
    }
    .toast-stage.clinked .shimmer-ring.ring-2 {
      animation: shimmerExpand 1.1s var(--ease-luxe) 0.36s forwards;
    }
    .toast-stage.clinked .spark-rays {
      animation: sparkBurst 0.85s var(--ease-luxe) 0.28s forwards;
    }
    @keyframes shimmerExpand {
      0%   { opacity: 0.95; transform: scale(0.4); }
      60%  { opacity: 0.65; }
      100% { opacity: 0; transform: scale(3.1); }
    }
    @keyframes sparkBurst {
      0%   { opacity: 0; transform: scale(0.45) rotate(-12deg); }
      35%  { opacity: 1; transform: scale(1.1) rotate(0deg); }
      100% { opacity: 0; transform: scale(1.55) rotate(10deg); }
    }

    /* Gentle ambient star twinkle */
    .star-twinkle {
      transform-box: fill-box;
      transform-origin: center;
      animation: starPulse 3.6s ease-in-out infinite;
    }
    .star-b { animation-delay: 1.1s; }
    .star-c { animation-delay: 2.2s; }
    @keyframes starPulse {
      0%, 100% { opacity: 0.42; transform: scale(0.88); }
      50%      { opacity: 0.95; transform: scale(1.12); }
    }

    .toast-hint {
      font-family: 'DM Mono', monospace;
      font-size: 9.5px;
      letter-spacing: 0.2em;
      text-transform: uppercase;
      color: rgba(232, 188, 168, 0.72);
      margin-bottom: 14px;
    }
    .soiree-recipient {
      font-family: 'Cormorant Garamond', Georgia, serif;
      font-style: italic;
      font-size: 26px;
      font-weight: 500;
      color: var(--rose-light);
      margin-bottom: 4px;
    }
    .soiree-sender {
      font-family: 'EB Garamond', Georgia, serif;
      font-size: 14.5px;
      color: rgba(245, 226, 200, 0.74);
      margin-bottom: 20px;
    }

    /* Chapter 2: Pearl Cream Letterpress Card */
    .letter-card {
      position: relative;
      width: 100%;
      border-radius: 18px;
      background: linear-gradient(180deg, #FCF8F1 0%, var(--pearl) 55%, var(--pearl-warm) 100%);
      color: var(--wine-ink);
      border: 1px solid rgba(201, 147, 126, 0.56);
      box-shadow:
        0 28px 68px rgba(8, 1, 3, 0.58),
        inset 0 0 0 5px rgba(251, 246, 238, 0.9),
        inset 0 0 0 6px rgba(201, 147, 126, 0.26);
      padding: 28px 24px 28px;
      overflow: hidden;
    }
    /* Subtle cotton paper texture inside letterpress card */
    .letter-card::before {
      content: "";
      position: absolute;
      inset: 0;
      pointer-events: none;
      opacity: 0.04;
      background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 180 180' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='p'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23p)'/%3E%3C/svg%3E");
    }
    .letter-inner {
      position: relative;
      z-index: 2;
    }
    .letter-crest-wrap {
      text-align: center;
      margin-bottom: 10px;
    }
    .letter-crest {
      display: inline-block;
      max-width: 100%;
      height: auto;
    }
    .letter-kicker {
      text-align: center;
      font-family: 'Cinzel', Georgia, serif;
      font-size: 9.5px;
      letter-spacing: 0.26em;
      color: var(--wine-accent);
      text-transform: uppercase;
      margin-bottom: 10px;
    }
    .letter-title {
      text-align: center;
      font-family: 'Cormorant Garamond', Georgia, serif;
      font-size: 31px;
      font-weight: 600;
      line-height: 1.14;
      color: var(--wine-ink);
      margin-bottom: 16px;
    }
    .letter-rule {
      width: 56px;
      height: 1px;
      background: linear-gradient(90deg, transparent, var(--rose-deep), transparent);
      margin: 0 auto 20px;
    }
    .letter-body {
      font-family: 'EB Garamond', Georgia, serif;
      font-size: 18px;
      line-height: 1.72;
      color: var(--wine-ink);
    }
    .letter-body p {
      margin-bottom: 14px;
    }
    .letter-body p:last-child {
      margin-bottom: 0;
    }
    .letter-body p.drop-cap::first-letter {
      float: left;
      font-family: 'Cormorant Garamond', Georgia, serif;
      font-size: 56px;
      line-height: 0.82;
      font-weight: 600;
      color: var(--wine-accent);
      padding-right: 10px;
      padding-top: 5px;
    }
    .letter-signoff {
      margin-top: 24px;
      padding-top: 16px;
      border-top: 1px solid rgba(92, 20, 36, 0.14);
      display: flex;
      align-items: flex-end;
      justify-content: space-between;
      gap: 12px;
    }
    .signoff-kicker {
      font-family: 'Cinzel', Georgia, serif;
      font-size: 9px;
      letter-spacing: 0.2em;
      color: var(--wine-ink-soft);
      text-transform: uppercase;
    }
    .signoff-signature {
      font-family: 'Cormorant Garamond', Georgia, serif;
      font-style: italic;
      font-size: 27px;
      font-weight: 600;
      color: var(--wine-accent);
      line-height: 1.15;
      margin-top: 3px;
    }
    .letter-seal {
      width: 48px;
      height: 48px;
      border-radius: 50%;
      border: 1.2px solid rgba(92, 20, 36, 0.45);
      background: radial-gradient(circle at 35% 32%, #6D1B2D 0%, #3D0E18 72%, #24070D 100%);
      color: var(--champagne);
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      font-family: 'Cinzel', Georgia, serif;
      font-size: 8.5px;
      letter-spacing: 0.12em;
      line-height: 1.2;
      flex-shrink: 0;
      box-shadow: 0 4px 12px rgba(38, 13, 18, 0.26);
    }

    /* Chapter 3: Velvet & Rose-Gold Matted Gallery */
    .section-header {
      text-align: center;
    }
    .section-kicker {
      font-family: 'Cinzel', Georgia, serif;
      font-size: 10px;
      letter-spacing: 0.28em;
      color: var(--rose-gold);
      text-transform: uppercase;
      margin-bottom: 5px;
    }
    .section-title {
      font-family: 'Cormorant Garamond', Georgia, serif;
      font-style: italic;
      font-size: 32px;
      font-weight: 500;
      color: var(--champagne);
      line-height: 1.12;
    }
    .gallery-stack {
      width: 100%;
      display: flex;
      flex-direction: column;
      gap: 18px;
    }
    .velvet-frame-card {
      position: relative;
      border-radius: 18px;
      background: linear-gradient(180deg, rgba(56, 13, 23, 0.9) 0%, rgba(27, 5, 10, 0.95) 100%);
      border: 1px solid var(--border-rose);
      padding: 14px 14px 16px;
      box-shadow: 0 20px 50px rgba(8, 1, 3, 0.56);
    }
    .frame-archival-bar {
      display: flex;
      align-items: center;
      justify-content: space-between;
      font-family: 'DM Mono', monospace;
      font-size: 9.5px;
      letter-spacing: 0.16em;
      color: rgba(232, 188, 168, 0.78);
      margin-bottom: 10px;
    }
    .frame-mat {
      padding: 9px;
      border-radius: 12px;
      background: var(--pearl);
      border: 1px solid rgba(201, 147, 126, 0.65);
      box-shadow: inset 0 0 0 1px rgba(92, 20, 36, 0.14);
    }
    .frame-aperture {
      border-radius: 7px;
      overflow: hidden;
      background: #22070D;
    }
    .frame-aperture img {
      display: block;
      width: 100%;
      max-height: 350px;
      object-fit: cover;
    }
    .frame-caption {
      font-family: 'Cormorant Garamond', Georgia, serif;
      font-style: italic;
      font-size: 18px;
      line-height: 1.42;
      color: var(--champagne);
      text-align: center;
      margin-top: 12px;
      padding: 0 6px;
    }
    .frame-caption-muted {
      font-family: 'DM Mono', monospace;
      font-style: normal;
      font-size: 10.5px;
      letter-spacing: 0.16em;
      color: rgba(232, 188, 168, 0.66);
      text-transform: uppercase;
    }

    /* Chapter 4: Velvet & Rose-Gold Voice Toast Player */
    .audio-card {
      position: relative;
      width: 100%;
      border-radius: 22px;
      background: linear-gradient(180deg, rgba(61, 14, 24, 0.9) 0%, rgba(27, 5, 10, 0.96) 100%);
      border: 1px solid var(--border-rose);
      box-shadow: 0 26px 64px rgba(8, 1, 3, 0.64);
      padding: 30px 22px 28px;
      text-align: center;
      overflow: hidden;
    }
    .audio-inner {
      position: relative;
      z-index: 2;
    }
    .audio-sub {
      font-family: 'EB Garamond', Georgia, serif;
      font-size: 16px;
      color: rgba(245, 226, 200, 0.78);
      margin-top: 6px;
      margin-bottom: 22px;
    }
    .toast-wave {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 4px;
      height: 44px;
      margin-bottom: 20px;
    }
    .toast-wave-bar {
      width: 3px;
      height: var(--h);
      border-radius: 999px;
      background: linear-gradient(180deg, var(--champagne) 0%, var(--rose-deep) 100%);
      opacity: 0.42;
      transition: opacity 0.3s ease;
    }
    .audio-card.is-playing .toast-wave-bar {
      opacity: 0.92;
      animation: wavePulse 1.05s ease-in-out var(--d) infinite alternate;
    }
    @keyframes wavePulse {
      from { transform: scaleY(0.45); }
      to   { transform: scaleY(1.12); }
    }
    .audio-controls-row {
      display: flex;
      align-items: center;
      gap: 14px;
      text-align: left;
    }
    .voice-play-btn {
      width: 54px;
      height: 54px;
      border-radius: 50%;
      border: 1px solid rgba(246, 221, 208, 0.6);
      background: linear-gradient(135deg, #E8BCA8 0%, #C9937E 100%);
      color: #24080E;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      flex-shrink: 0;
      white-space: nowrap;
      box-shadow: 0 10px 24px rgba(8, 1, 3, 0.45);
      transition: transform 0.2s ease, box-shadow 0.2s ease;
    }
    .voice-play-btn:hover {
      transform: scale(1.05);
    }
    .voice-track-col {
      flex: 1;
      min-width: 0;
    }
    .voice-meta-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      font-family: 'DM Mono', monospace;
      font-size: 10.5px;
      letter-spacing: 0.14em;
      color: rgba(232, 188, 168, 0.82);
      margin-bottom: 8px;
    }
    .voice-progress-track {
      position: relative;
      width: 100%;
      height: 5px;
      border-radius: 999px;
      background: rgba(232, 188, 168, 0.2);
      overflow: hidden;
      cursor: pointer;
    }
    .voice-progress-fill {
      width: 0%;
      height: 100%;
      border-radius: 999px;
      background: linear-gradient(90deg, var(--rose-deep) 0%, var(--champagne) 100%);
      transition: width 0.12s linear;
    }

    /* Chapter 5: Midnight Champagne Toast Finale Plaque */
    .finale-plaque {
      position: relative;
      width: 100%;
      border-radius: 22px;
      background: linear-gradient(180deg, rgba(61, 14, 24, 0.92) 0%, rgba(25, 5, 10, 0.97) 100%);
      border: 1px solid var(--border-rose-strong);
      box-shadow:
        0 32px 76px rgba(8, 1, 3, 0.7),
        inset 0 0 0 6px rgba(27, 5, 10, 0.4),
        inset 0 0 0 7px rgba(232, 188, 168, 0.18);
      padding: 36px 24px 28px;
      text-align: center;
      overflow: hidden;
    }
    .finale-inner {
      position: relative;
      z-index: 2;
    }
    .finale-emblem {
      margin: 0 auto 14px;
      display: block;
    }
    .finale-plaque-label {
      font-family: 'Cinzel', Georgia, serif;
      font-size: 12px;
      font-weight: 600;
      letter-spacing: 0.34em;
      color: var(--rose-gold);
      margin-bottom: 14px;
    }
    .finale-divider {
      width: 68px;
      height: 1px;
      background: linear-gradient(90deg, transparent, var(--rose-gold), transparent);
      margin: 0 auto 18px;
    }
    .finale-message {
      font-family: 'Cormorant Garamond', Georgia, serif;
      font-style: italic;
      font-size: 23px;
      line-height: 1.56;
      color: var(--champagne);
      margin-bottom: 18px;
    }
    .finale-from {
      font-family: 'Cinzel', Georgia, serif;
      font-size: 11px;
      letter-spacing: 0.22em;
      color: var(--rose-gold);
      text-transform: uppercase;
      margin-bottom: 24px;
    }

    /* Mobile responsiveness for 360px+ */
    @media (max-width: 390px) {
      .chapter {
        padding: 20px 12px 28px;
      }
      .soiree-card {
        padding: 22px 16px 24px;
      }
      .soiree-title {
        font-size: 34px;
      }
      .letter-card {
        padding: 24px 18px 24px;
      }
      .letter-title {
        font-size: 27px;
      }
      .letter-body {
        font-size: 17px;
      }
      .finale-plaque {
        padding: 30px 18px 24px;
      }
      .finale-message {
        font-size: 20.5px;
      }
      .btn-primary,
      .btn-ghost {
        font-size: 10px;
        letter-spacing: 0.13em;
        padding: 12px 14px;
      }
    }
  </style>
</head>
<body>
  <canvas id="bubbles-canvas" aria-hidden="true"></canvas>
  <div class="grain-layer" aria-hidden="true"></div>

  ${
    hasBgMusic
      ? `<audio id="bgm-audio" src="${escapeHtml(config.bgMusic!.src)}" loop preload="auto"></audio>
         <button type="button" class="bgm-toggle" id="bgm-toggle" aria-label="${isEn ? "Toggle background music" : "Putar atau jeda musik latar"}" aria-pressed="false">
           <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
             <path d="M9 18V5l12-2v13"/>
             <circle cx="6" cy="18" r="3"/>
             <circle cx="18" cy="16" r="3"/>
           </svg>
           <span>${isEn ? "SOUND" : "MUSIK"}</span>
         </button>`
      : ""
  }

  ${
    hasPasscode
      ? `<section id="passcode-gate" class="gate-overlay" role="dialog" aria-modal="true" aria-labelledby="gate-title">
          <div class="gate-card">
            ${renderParisianCornersSvg()}
            <div class="soiree-inner">
              <svg class="gate-emblem" viewBox="0 0 56 56" width="46" height="46" fill="none" aria-hidden="true">
                <circle cx="28" cy="28" r="24" stroke="currentColor" stroke-width="0.9" opacity="0.5"/>
                <circle cx="28" cy="28" r="19" stroke="currentColor" stroke-width="0.7" stroke-dasharray="2 3" opacity="0.45"/>
                <path d="M 28 15 L 30.2 25.8 L 41 28 L 30.2 30.2 L 28 41 L 25.8 30.2 L 15 28 L 25.8 25.8 Z" fill="currentColor" opacity="0.88"/>
              </svg>
              <p class="gate-kicker">LA NUIT · 2027</p>
              <h2 id="gate-title" class="gate-title">${isEn ? "Private Soirée" : "Undangan Pribadi"}</h2>
              <p class="gate-sub">${isEn ? "Enter your invitation code to step inside the midnight salon." : "Masukkan kode undangan untuk membuka perayaan malam ini."}</p>
              <input
                type="password"
                id="code-input"
                class="gate-input"
                placeholder="${isEn ? "PASSCODE" : "KODE RAHASIA"}"
                aria-label="${isEn ? "Passcode" : "Kode Rahasia"}"
                autocomplete="off"
              />
              <div id="gate-error" class="gate-error" aria-live="polite"></div>
              <button type="button" class="btn-primary full" id="gate-submit">${isEn ? "Enter the Soirée" : "Buka Undangan"}</button>
            </div>
          </div>
        </section>`
      : ""
  }

  <main class="stage">
    <!-- Chapter 1: Velvet Soiree Cover -->
    <section class="chapter active" id="ch-cover" aria-label="${isEn ? "Invitation Cover" : "Sampul Undangan"}">
      <div class="chapter-shell">
        <div class="soiree-card">
          ${renderParisianCornersSvg()}
          <div class="soiree-inner">
            <div class="soiree-masthead">
              <span>SALON DE MINUIT</span>
              <span id="soiree-date">31 · XII · 2026</span>
            </div>

            <p class="soiree-eyebrow">${isEn ? "VELVET SOIRÉE · NEW YEAR" : "MALAM PERAYAAN · TAHUN BARU"}</p>
            <h1 class="soiree-title">La Nuit <em>2027</em></h1>

            <div
              class="toast-stage"
              id="toast-stage"
              role="button"
              tabindex="0"
              aria-label="${isEn ? "Clink champagne glasses to toast 2027" : "Sentuh gelas sampanye untuk bersulang 2027"}"
            >
              ${renderChampagneFlutesSvg()}
            </div>

            <p class="toast-hint" id="toast-hint">${isEn ? "TAP THE FLUTES TO TOAST" : "SENTUH GELAS UNTUK BERSULANG"}</p>
            <p class="soiree-recipient">${toName}</p>
            <p class="soiree-sender">${isEn ? "With warm wishes from" : "Dengan salam hangat dari"} ${fromName}</p>

            <button type="button" class="btn-primary full" id="toast-btn">
              <span>${isEn ? "Toast to 2027" : "Bersulang 2027"}</span>
              <span aria-hidden="true">&rarr;</span>
            </button>
          </div>
        </div>
      </div>
    </section>

    <!-- Chapter 2: Pearl Cream Letterpress Card -->
    <section class="chapter" id="ch-letter" aria-label="${isEn ? "New Year Letter" : "Surat Tahun Baru"}">
      <div class="chapter-shell">
        <article class="letter-card">
          ${renderParisianCornersSvg("filigree-corners filigree-corners-ink")}
          <div class="letter-inner">
            <div class="letter-crest-wrap">
              ${renderLetterCrestSvg()}
            </div>
            <p class="letter-kicker">LA NUIT · 01 JANVIER 2027</p>
            <h2 class="letter-title">${letterTitle}</h2>
            <div class="letter-rule" aria-hidden="true"></div>
            <div class="letter-body">${letterBodyHtml}</div>
            <div class="letter-signoff">
              <div>
                <div class="signoff-kicker">${isEn ? "YOURS IN 2027" : "SALAM HANGAT"}</div>
                <div class="signoff-signature">${fromName}</div>
              </div>
              <div class="letter-seal" aria-hidden="true">
                <span>LN</span>
                <span>2027</span>
              </div>
            </div>
          </div>
        </article>

        <div class="chapter-nav">
          <button type="button" class="btn-ghost" data-goto="ch-cover">&larr; ${isEn ? "Cover" : "Sampul"}</button>
          <button type="button" class="btn-primary" data-goto="${nextAfterLetter}">${nextAfterLetterLabel} &rarr;</button>
        </div>
      </div>
    </section>

    ${
      hasPhotos
        ? `<!-- Chapter 3: Velvet & Rose-Gold Matted Gallery -->
    <section class="chapter" id="ch-photos" aria-label="${isEn ? "Soirée Gallery" : "Galeri Momen"}">
      <div class="chapter-shell">
        <header class="section-header">
          <p class="section-kicker">${isEn ? "ARCHIVAL PLATES" : "ARSIP KENANGAN"}</p>
          <h2 class="section-title">${isEn ? "Moments in Velvet" : "Momen yang Abadi"}</h2>
        </header>

        <div class="gallery-stack">
          ${photoFramesHtml}
        </div>

        <div class="chapter-nav">
          <button type="button" class="btn-ghost" data-goto="ch-letter">&larr; ${isEn ? "Letter" : "Surat"}</button>
          <button type="button" class="btn-primary" data-goto="${nextAfterPhotos}">${nextAfterPhotosLabel} &rarr;</button>
        </div>
      </div>
    </section>`
        : ""
    }

    ${
      hasVoiceNote
        ? `<!-- Chapter 4: Velvet & Rose-Gold Voice Toast Player -->
    <section class="chapter" id="ch-audio" aria-label="${isEn ? "Voice Toast" : "Pesan Suara"}">
      <div class="chapter-shell">
        <div class="audio-card" id="audio-card">
          ${renderParisianCornersSvg()}
          <div class="audio-inner">
            <p class="section-kicker">${isEn ? "MIDNIGHT VOICE TOAST" : "PESAN SUARA MALAM INI"}</p>
            <h2 class="section-title">${isEn ? "A Toast from" : "Suara dari"} ${fromName}</h2>
            <p class="audio-sub">${isEn ? "Press play to hear a personal wish for 2027." : "Tekan putar untuk mendengarkan ucapan pribadi untukmu."}</p>

            <div class="toast-wave" aria-hidden="true">
              ${waveBarsHtml}
            </div>

            <div class="audio-controls-row">
              <button
                type="button"
                class="voice-play-btn"
                id="voice-play-btn"
                aria-label="${isEn ? "Play voice toast" : "Putar pesan suara"}"
                aria-pressed="false"
              >
                <svg id="voice-icon" width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <polygon points="8,5 20,12 8,19"/>
                </svg>
              </button>

              <div class="voice-track-col">
                <div class="voice-meta-row">
                  <span>LA NUIT · 2027</span>
                  <span><span id="voice-current">00:00</span> / <span id="voice-duration">00:00</span></span>
                </div>
                <div class="voice-progress-track" id="voice-track">
                  <div class="voice-progress-fill" id="voice-progress"></div>
                </div>
              </div>
            </div>

            <audio id="voice-audio" src="${escapeHtml(config.voiceNote!.src)}" preload="metadata"></audio>
          </div>
        </div>

        <div class="chapter-nav">
          <button type="button" class="btn-ghost" data-goto="${hasPhotos ? "ch-photos" : "ch-letter"}">&larr; ${isEn ? "Back" : "Kembali"}</button>
          <button type="button" class="btn-primary" data-goto="ch-finale">${isEn ? "Midnight Toast" : "Penutup 2027"} &rarr;</button>
        </div>
      </div>
    </section>`
        : ""
    }

    <!-- Chapter 5: Midnight Champagne Toast Finale Plaque -->
    <section class="chapter" id="ch-finale" aria-label="${isEn ? "Midnight Toast Finale" : "Penutup 2027"}">
      <div class="chapter-shell">
        <div class="finale-plaque">
          ${renderParisianCornersSvg()}
          <div class="finale-inner">
            <svg class="finale-emblem" viewBox="0 0 92 48" width="84" height="44" fill="none" aria-hidden="true">
              <line x1="6" y1="24" x2="30" y2="24" stroke="#E8BCA8" stroke-width="0.85" opacity="0.6"/>
              <line x1="62" y1="24" x2="86" y2="24" stroke="#E8BCA8" stroke-width="0.85" opacity="0.6"/>
              <path d="M 46 6 L 49.4 20.6 L 64 24 L 49.4 27.4 L 46 42 L 42.6 27.4 L 28 24 L 42.6 20.6 Z" fill="#F5E2C8" opacity="0.92"/>
              <circle cx="46" cy="24" r="3" fill="#3D0E18"/>
            </svg>
            <p class="finale-plaque-label">LA NUIT · 2027</p>
            <div class="finale-divider" aria-hidden="true"></div>
            <p class="finale-message">&ldquo;${finalMessage}&rdquo;</p>
            <p class="finale-from">&mdash; ${fromName}</p>
            <div class="chapter-nav">
              <button type="button" class="btn-ghost" data-goto="${prevBeforeFinale}">&larr; ${isEn ? "Back" : "Kembali"}</button>
              <button type="button" class="btn-primary" data-goto="ch-cover" id="replay-btn">${isEn ? "Replay" : "Ulangi"}</button>
            </div>
          </div>
        </div>
      </div>
    </section>
  </main>

  <script>
    var config = ${safeJson({ secretCode: (config.secretCode || "").trim(), isEn })};

    (function() {
      // Ambient rising effervescent champagne bubbles canvas
      var canvas = document.getElementById('bubbles-canvas');
      var ctx = canvas ? canvas.getContext('2d') : null;
      var bubbles = [];
      var width = 0;
      var height = 0;

      function resizeCanvas() {
        if (!canvas || !ctx) return;
        var dpr = Math.min(window.devicePixelRatio || 1, 2);
        width = window.innerWidth;
        height = window.innerHeight;
        canvas.width = Math.floor(width * dpr);
        canvas.height = Math.floor(height * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      }

      function createBubble(randomY) {
        return {
          x: Math.random() * (width || window.innerWidth),
          y: randomY ? Math.random() * (height || window.innerHeight) : (height || window.innerHeight) + 12 + Math.random() * 40,
          r: 0.9 + Math.random() * 2.4,
          vy: 0.28 + Math.random() * 0.62,
          drift: (Math.random() - 0.5) * 0.35,
          phase: Math.random() * Math.PI * 2,
          alpha: 0.12 + Math.random() * 0.38,
          warm: Math.random() > 0.45
        };
      }

      function burstBubbles() {
        if (!width || !height) return;
        for (var i = 0; i < 20; i++) {
          var b = createBubble(false);
          b.x = width * 0.5 + (Math.random() - 0.5) * 140;
          b.y = height * 0.42 + (Math.random() - 0.5) * 50;
          b.vy = 0.8 + Math.random() * 1.1;
          b.alpha = 0.32 + Math.random() * 0.42;
          bubbles.push(b);
        }
        if (bubbles.length > 78) bubbles.splice(0, bubbles.length - 78);
      }

      if (canvas && ctx) {
        resizeCanvas();
        window.addEventListener('resize', resizeCanvas);
        var initialCount = Math.min(48, Math.max(26, Math.floor(width / 20)));
        for (var i = 0; i < initialCount; i++) {
          bubbles.push(createBubble(true));
        }

        function tickBubbles() {
          ctx.clearRect(0, 0, width, height);
          for (var j = 0; j < bubbles.length; j++) {
            var b = bubbles[j];
            b.phase += 0.018;
            b.y -= b.vy;
            b.x += Math.sin(b.phase) * 0.22 + b.drift;
            if (b.y < -16) {
              bubbles[j] = createBubble(false);
              continue;
            }
            ctx.beginPath();
            ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
            ctx.strokeStyle = b.warm
              ? 'rgba(245, 226, 200, ' + b.alpha.toFixed(3) + ')'
              : 'rgba(232, 188, 168, ' + (b.alpha * 0.85).toFixed(3) + ')';
            ctx.lineWidth = 0.8;
            ctx.stroke();

            if (b.r > 1.7) {
              ctx.beginPath();
              ctx.arc(b.x - b.r * 0.3, b.y - b.r * 0.3, b.r * 0.28, 0, Math.PI * 2);
              ctx.fillStyle = 'rgba(255, 248, 240, ' + (b.alpha * 0.9).toFixed(3) + ')';
              ctx.fill();
            }
          }
          requestAnimationFrame(tickBubbles);
        }
        requestAnimationFrame(tickBubbles);
      }

      // Delicate acoustic crystal-clink Web Audio harmonic
      var audioCtx = null;
      function playCrystalClink() {
        try {
          var Ctx = window.AudioContext || window.webkitAudioContext;
          if (!Ctx) return;
          if (!audioCtx) audioCtx = new Ctx();
          if (audioCtx.state === 'suspended') audioCtx.resume();

          var now = audioCtx.currentTime;
          var master = audioCtx.createGain();
          master.gain.setValueAtTime(0.0001, now);
          master.gain.linearRampToValueAtTime(0.24, now + 0.008);
          master.gain.exponentialRampToValueAtTime(0.0001, now + 1.45);
          master.connect(audioCtx.destination);

          var partials = [
            { freq: 2349.32, gain: 0.55, decay: 1.35 },
            { freq: 2368.0,  gain: 0.32, decay: 1.2 },
            { freq: 3729.31, gain: 0.28, decay: 0.95 },
            { freq: 5274.04, gain: 0.16, decay: 0.65 }
          ];

          for (var p = 0; p < partials.length; p++) {
            var osc = audioCtx.createOscillator();
            var g = audioCtx.createGain();
            osc.type = 'sine';
            osc.frequency.setValueAtTime(partials[p].freq, now);
            g.gain.setValueAtTime(partials[p].gain, now);
            g.gain.exponentialRampToValueAtTime(0.0001, now + partials[p].decay);
            osc.connect(g);
            g.connect(master);
            osc.start(now);
            osc.stop(now + partials[p].decay + 0.05);
          }
        } catch (err) {}
      }

      // BGM controls
      var bgm = document.getElementById('bgm-audio');
      var bgmToggle = document.getElementById('bgm-toggle');
      var bgmStarted = false;

      function startBgmIfNeeded() {
        if (!bgm || bgmStarted) return;
        bgmStarted = true;
        bgm.volume = 0.45;
        bgm.play().then(function() {
          if (bgmToggle) {
            bgmToggle.classList.remove('is-muted');
            bgmToggle.setAttribute('aria-pressed', 'true');
          }
        }).catch(function() {
          bgmStarted = false;
        });
      }

      if (bgm && bgmToggle) {
        bgmToggle.addEventListener('click', function() {
          if (bgm.paused) {
            bgmStarted = true;
            bgm.volume = 0.45;
            bgm.play().catch(function() {});
            bgmToggle.classList.remove('is-muted');
            bgmToggle.setAttribute('aria-pressed', 'true');
          } else {
            bgm.pause();
            bgmToggle.classList.add('is-muted');
            bgmToggle.setAttribute('aria-pressed', 'false');
          }
        });
      }

      // Voice note player
      var voiceAudio = document.getElementById('voice-audio');
      var voiceBtn = document.getElementById('voice-play-btn');
      var voiceIcon = document.getElementById('voice-icon');
      var voiceCurrent = document.getElementById('voice-current');
      var voiceDuration = document.getElementById('voice-duration');
      var voiceProgress = document.getElementById('voice-progress');
      var voiceTrack = document.getElementById('voice-track');
      var audioCard = document.getElementById('audio-card');

      function formatTime(sec) {
        var s = Math.max(0, Math.floor(sec || 0));
        return String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0');
      }

      function setVoicePlayingUi(playing) {
        if (audioCard) audioCard.classList.toggle('is-playing', playing);
        if (voiceBtn) voiceBtn.setAttribute('aria-pressed', playing ? 'true' : 'false');
        if (voiceIcon) {
          voiceIcon.innerHTML = playing
            ? '<rect x="6" y="5" width="4" height="14"/><rect x="14" y="5" width="4" height="14"/>'
            : '<polygon points="8,5 20,12 8,19"/>';
        }
      }

      if (voiceAudio && voiceBtn) {
        voiceAudio.addEventListener('loadedmetadata', function() {
          if (voiceDuration && isFinite(voiceAudio.duration)) {
            voiceDuration.textContent = formatTime(voiceAudio.duration);
          }
        });
        voiceBtn.addEventListener('click', function() {
          if (voiceAudio.paused) {
            if (bgm && !bgm.paused) bgm.volume = 0.14;
            voiceAudio.play().then(function() {
              setVoicePlayingUi(true);
            }).catch(function() {});
          } else {
            voiceAudio.pause();
            if (bgm && !bgm.paused) bgm.volume = 0.45;
            setVoicePlayingUi(false);
          }
        });
        voiceAudio.addEventListener('timeupdate', function() {
          if (voiceCurrent) voiceCurrent.textContent = formatTime(voiceAudio.currentTime);
          if (voiceProgress && isFinite(voiceAudio.duration) && voiceAudio.duration > 0) {
            var pct = (voiceAudio.currentTime / voiceAudio.duration) * 100;
            voiceProgress.style.width = pct.toFixed(2) + '%';
          }
        });
        voiceAudio.addEventListener('ended', function() {
          if (bgm && !bgm.paused) bgm.volume = 0.45;
          setVoicePlayingUi(false);
          if (voiceProgress) voiceProgress.style.width = '0%';
          if (voiceCurrent) voiceCurrent.textContent = '00:00';
        });
        if (voiceTrack) {
          voiceTrack.addEventListener('click', function(e) {
            if (!isFinite(voiceAudio.duration) || voiceAudio.duration <= 0) return;
            var rect = voiceTrack.getBoundingClientRect();
            var ratio = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
            voiceAudio.currentTime = ratio * voiceAudio.duration;
          });
        }
      }

      // Chapter navigation
      var toastStage = document.getElementById('toast-stage');
      var toastBtn = document.getElementById('toast-btn');
      var soireeDate = document.getElementById('soiree-date');
      var toastHint = document.getElementById('toast-hint');
      var hasToasted = false;
      var toastTimer = null;

      function goTo(targetId) {
        if (voiceAudio && !voiceAudio.paused && targetId !== 'ch-audio') {
          voiceAudio.pause();
          if (bgm && !bgm.paused) bgm.volume = 0.45;
          setVoicePlayingUi(false);
        }
        if (targetId === 'ch-cover') {
          if (toastTimer) {
            clearTimeout(toastTimer);
            toastTimer = null;
          }
          hasToasted = false;
          if (toastStage) toastStage.classList.remove('clinked');
          if (soireeDate) soireeDate.textContent = '31 · XII · 2026';
          if (toastHint) {
            toastHint.textContent = config.isEn ? 'TAP THE FLUTES TO TOAST' : 'SENTUH GELAS UNTUK BERSULANG';
          }
        }
        var all = document.querySelectorAll('.chapter');
        for (var i = 0; i < all.length; i++) all[i].classList.remove('active');
        var target = document.getElementById(targetId);
        if (target) {
          target.classList.add('active');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      }

      document.addEventListener('click', function(e) {
        var btn = e.target && e.target.closest ? e.target.closest('[data-goto]') : null;
        if (!btn) return;
        var dest = btn.getAttribute('data-goto');
        if (dest) goTo(dest);
      });

      // Interactive Champagne Toast
      function triggerToast() {
        startBgmIfNeeded();
        if (!hasToasted) {
          hasToasted = true;
          if (toastStage) toastStage.classList.add('clinked');
          if (soireeDate) soireeDate.textContent = '01 · I · 2027';
          if (toastHint) {
            toastHint.textContent = config.isEn ? 'SANTÉ · HAPPY 2027' : 'SANTÉ · SELAMAT 2027';
          }
          burstBubbles();
          setTimeout(playCrystalClink, 240);
          toastTimer = setTimeout(function() {
            goTo('ch-letter');
          }, 1180);
        } else {
          goTo('ch-letter');
        }
      }

      if (toastStage) {
        toastStage.addEventListener('click', triggerToast);
        toastStage.addEventListener('keydown', function(e) {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            triggerToast();
          }
        });
      }
      if (toastBtn) toastBtn.addEventListener('click', triggerToast);

      // Passcode Gate
      var gate = document.getElementById('passcode-gate');
      var codeInput = document.getElementById('code-input');
      var gateSubmit = document.getElementById('gate-submit');
      var gateError = document.getElementById('gate-error');

      window.verifyCode = function() {
        if (!gate || !codeInput) return;
        var val = (codeInput.value || '').trim().toLowerCase();
        var expected = (config.secretCode || '').trim().toLowerCase();
        if (!expected || val === expected) {
          gate.classList.add('hidden');
          startBgmIfNeeded();
        } else if (gateError) {
          gateError.textContent = config.isEn
            ? 'Incorrect invitation code.'
            : 'Kode undangan tidak sesuai.';
        }
      };

      if (gateSubmit) gateSubmit.addEventListener('click', window.verifyCode);
      if (codeInput) {
        codeInput.addEventListener('keydown', function(e) {
          if (e.key === 'Enter') window.verifyCode();
        });
      }
    })();
  </script>
</body>
</html>`;
}
