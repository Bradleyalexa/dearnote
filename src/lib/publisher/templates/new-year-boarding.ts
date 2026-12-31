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

function renderBarcodeSvg(): string {
  const bars = [
    { x: 0, w: 3 },
    { x: 5, w: 1.5 },
    { x: 9, w: 4 },
    { x: 15, w: 1.5 },
    { x: 19, w: 2.5 },
    { x: 24, w: 1.5 },
    { x: 28, w: 3.5 },
    { x: 34, w: 1.5 },
    { x: 38, w: 2 },
    { x: 42, w: 4.5 },
    { x: 49, w: 1.5 },
    { x: 53, w: 2.5 },
    { x: 58, w: 1.5 },
    { x: 62, w: 3.5 },
    { x: 68, w: 2 },
    { x: 72, w: 1.5 },
    { x: 76, w: 4 },
    { x: 82, w: 1.5 },
    { x: 86, w: 3 },
    { x: 91, w: 1.5 },
    { x: 95, w: 2.5 },
    { x: 100, w: 4 },
    { x: 106, w: 1.5 },
    { x: 110, w: 2 },
    { x: 114, w: 3.5 },
    { x: 120, w: 1.5 },
    { x: 124, w: 2.5 },
    { x: 129, w: 4 },
    { x: 135, w: 1.5 },
    { x: 139, w: 3 },
    { x: 144, w: 1.5 },
    { x: 148, w: 2 },
    { x: 152, w: 4.5 },
    { x: 159, w: 1.5 },
    { x: 163, w: 2.5 },
    { x: 168, w: 3 },
    { x: 173, w: 1.5 },
    { x: 177, w: 4 },
    { x: 183, w: 2 },
    { x: 187, w: 1.5 },
    { x: 191, w: 3.5 },
    { x: 197, w: 1.5 },
    { x: 201, w: 2.5 },
    { x: 206, w: 4 },
    { x: 212, w: 1.5 },
    { x: 216, w: 3 },
  ];

  const rects = bars
    .map(
      (b) =>
        `<rect x="${b.x}" y="0" width="${b.w}" height="42" fill="#1A222D" />`
    )
    .join("");

  return `<svg class="barcode-svg" viewBox="0 0 219 42" preserveAspectRatio="none" aria-hidden="true">
    ${rects}
  </svg>`;
}

function renderCompassSvg(className = "compass-svg"): string {
  return `<svg class="${className}" viewBox="0 0 64 64" fill="none" aria-hidden="true">
    <circle cx="32" cy="32" r="28" stroke="currentColor" stroke-width="0.9" opacity="0.55" />
    <circle cx="32" cy="32" r="23" stroke="currentColor" stroke-width="0.7" stroke-dasharray="2 3" opacity="0.45" />
    <line x1="32" y1="6" x2="32" y2="12" stroke="currentColor" stroke-width="1" />
    <line x1="32" y1="52" x2="32" y2="58" stroke="currentColor" stroke-width="1" />
    <line x1="6" y1="32" x2="12" y2="32" stroke="currentColor" stroke-width="1" />
    <line x1="52" y1="32" x2="58" y2="32" stroke="currentColor" stroke-width="1" />
    <polygon points="32,14 35.5,28.5 50,32 35.5,35.5 32,50 28.5,35.5 14,32 28.5,28.5" stroke="currentColor" stroke-width="1" fill="none" />
    <polygon points="32,14 35.5,28.5 32,32 28.5,28.5" fill="currentColor" opacity="0.85" />
    <circle cx="32" cy="32" r="2.2" fill="currentColor" />
  </svg>`;
}

function renderAirplaneSvg(className = "plane-svg"): string {
  return `<svg class="${className}" viewBox="0 0 28 24" fill="none" aria-hidden="true">
    <path d="M25.5 12L17.2 10.1L11.4 3.2L8.9 3.2L11.8 10.1L5.2 10.6L3.1 7.6L1.4 7.6L2.7 12L1.4 16.4L3.1 16.4L5.2 13.4L11.8 13.9L8.9 20.8L11.4 20.8L17.2 13.9L25.5 12Z" fill="currentColor" />
  </svg>`;
}

function renderPostmarkSvg(): string {
  return `<svg class="postmark-svg" viewBox="0 0 116 54" fill="none" aria-hidden="true">
    <circle cx="27" cy="27" r="23" stroke="#C84B31" stroke-width="1.3" opacity="0.8" />
    <circle cx="27" cy="27" r="18.5" stroke="#C84B31" stroke-width="0.7" stroke-dasharray="2 2" opacity="0.65" />
    <text x="27" y="21" text-anchor="middle" fill="#C84B31" style="font-family:'DM Mono',monospace;font-size:6.4px;letter-spacing:0.08em;">AIRMAIL</text>
    <text x="27" y="30" text-anchor="middle" fill="#C84B31" style="font-family:'DM Mono',monospace;font-size:6.8px;font-weight:600;letter-spacing:0.04em;">01·01·27</text>
    <text x="27" y="38.5" text-anchor="middle" fill="#C84B31" style="font-family:'DM Mono',monospace;font-size:5.6px;letter-spacing:0.12em;">NY-2027</text>
    <path d="M54 15 Q 64 11, 74 15 T 94 15 T 114 15" stroke="#C84B31" stroke-width="1" opacity="0.58" />
    <path d="M54 23 Q 64 19, 74 23 T 94 23 T 114 23" stroke="#C84B31" stroke-width="1" opacity="0.58" />
    <path d="M54 31 Q 64 27, 74 31 T 94 31 T 114 31" stroke="#C84B31" stroke-width="1" opacity="0.58" />
    <path d="M54 39 Q 64 35, 74 39 T 94 39 T 114 39" stroke="#C84B31" stroke-width="1" opacity="0.58" />
  </svg>`;
}

function renderPassportStampSvg(): string {
  return `<svg class="passport-stamp-svg" viewBox="0 0 132 132" fill="none" aria-hidden="true">
    <circle cx="66" cy="66" r="60" stroke="#C84B31" stroke-width="2.4" opacity="0.88" />
    <circle cx="66" cy="66" r="54" stroke="#C84B31" stroke-width="1" stroke-dasharray="3 2.5" opacity="0.72" />
    <circle cx="66" cy="66" r="38" stroke="#C84B31" stroke-width="1" opacity="0.65" />
    <line x1="18" y1="53" x2="114" y2="53" stroke="#C84B31" stroke-width="0.9" opacity="0.6" />
    <line x1="18" y1="79" x2="114" y2="79" stroke="#C84B31" stroke-width="0.9" opacity="0.6" />
    <text x="66" y="34" text-anchor="middle" fill="#C84B31" style="font-family:'DM Mono',monospace;font-size:8.5px;font-weight:500;letter-spacing:0.18em;">IMMIGRATION</text>
    <text x="66" y="70" text-anchor="middle" fill="#C84B31" style="font-family:'DM Mono',monospace;font-size:11.5px;font-weight:600;letter-spacing:0.12em;">APPROVED · 2027</text>
    <text x="66" y="96" text-anchor="middle" fill="#C84B31" style="font-family:'DM Mono',monospace;font-size:8px;font-weight:500;letter-spacing:0.18em;">01 JAN 2027</text>
    <path d="M74 44.5L68.8 43.3L65.2 39L63.7 39L65.5 43.3L61.4 43.6L60.1 41.8L59 41.8L59.8 44.5L59 47.2L60.1 47.2L61.4 45.4L65.5 45.7L63.7 50L65.2 50L68.8 45.7L74 44.5Z" fill="#C84B31" opacity="0.88" />
    <polygon points="66,104 67.6,107.6 71.4,108 68.5,110.4 69.3,114.2 66,112.2 62.7,114.2 63.5,110.4 60.6,108 64.4,107.6" fill="#C84B31" opacity="0.78" />
  </svg>`;
}

/**
 * First-Class Boarding Pass 2027 (2026 -> 2027)
 * Aviation deep navy backdrop, archival warm ivory ticket paper, terracotta-red ink stamps,
 * brushed brass accents, and crisp charcoal ink. Zero emojis.
 */
export function generateNewYearBoardingHtml(config: PublishedConfig): string {
  const isEn = config.lang === "en";
  const fromName = escapeHtml(
    config.fromName?.trim() || (isEn ? "Your Captain" : "Pengirim")
  );
  const toName = escapeHtml(
    config.toName?.trim() || (isEn ? "Honored Passenger" : "Penumpang Istimewa")
  );
  const letterTitle = escapeHtml(
    config.letterTitle?.trim() ||
      (isEn ? "Cleared for Takeoff into 2027" : "Siap Terbang Menuju 2027")
  );
  const letterBodyHtml = formatBodyHtml(
    config.letterBody ||
      (isEn
        ? "Thank you for every mile we shared throughout 2026. As we board flight NY-2027 together, may the year ahead bring smooth skies, quiet wonder, and destinations worthy of your heart."
        : "Terima kasih untuk setiap langkah dan perjalanan yang telah kita lalui sepanjang 2026. Saat kita naik ke penerbangan NY-2027, semoga tahun baru ini membawa langit yang tenang, langkah yang mantap, dan tujuan-tujuan indah yang layak kamu capai.")
  );
  const finalMessage = escapeHtml(
    config.finalMessage?.trim() ||
      (isEn
        ? "Welcome to 2027. May your passport be filled with bright mornings, gentle landings, and unforgettable horizons."
        : "Selamat datang di 2027. Semoga tahun ini dipenuhi pagi yang cerah, pendaratan yang hangat, dan cakrawala baru yang tak terlupakan.")
  );

  const hasPasscode = Boolean(
    config.secretCode && config.secretCode.trim().length > 0
  );
  const photos = Array.isArray(config.photos) ? config.photos : [];
  const hasPhotos = photos.length > 0;
  const hasVoiceNote = Boolean(config.voiceNote?.src);
  const hasBgMusic = Boolean(config.bgMusic?.src);

  const nextAfterLetter = hasPhotos
    ? "ch-photos"
    : hasVoiceNote
      ? "ch-audio"
      : "ch-finale";
  const nextAfterLetterLabel = hasPhotos
    ? isEn
      ? "Postcards"
      : "Kartu Pos"
    : hasVoiceNote
      ? isEn
        ? "In-Flight Audio"
        : "Pesan Suara"
      : isEn
        ? "Arrival"
        : "Kedatangan";

  const nextAfterPhotos = hasVoiceNote ? "ch-audio" : "ch-finale";
  const nextAfterPhotosLabel = hasVoiceNote
    ? isEn
      ? "In-Flight Audio"
      : "Pesan Suara"
    : isEn
      ? "Arrival"
      : "Kedatangan";

  const prevBeforeFinale = hasVoiceNote
    ? "ch-audio"
    : hasPhotos
      ? "ch-photos"
      : "ch-letter";

  const photoCardsHtml = photos
    .map(
      (p, i) => `
      <figure class="postcard">
        <div class="postcard-header">
          <div class="postcard-meta">
            <span class="postcard-tag">POST CARD · ${String(i + 1).padStart(2, "0")}/${String(photos.length).padStart(2, "0")}</span>
            <span class="postcard-route">DEP 2026 &rarr; ARR 2027</span>
          </div>
          ${renderPostmarkSvg()}
        </div>
        <div class="postcard-frame">
          <img src="${escapeHtml(p.src)}" alt="${escapeHtml(p.caption || `Travel Postcard ${i + 1}`)}" loading="lazy" />
        </div>
        <div class="postcard-footer">
          <span class="postcard-date">01 · 01 · 2027</span>
          ${
            p.caption
              ? `<figcaption class="postcard-caption">${escapeHtml(p.caption)}</figcaption>`
              : `<figcaption class="postcard-caption muted">${isEn ? "Flight NY-2027 Keepsake" : "Kenangan Penerbangan NY-2027"}</figcaption>`
          }
        </div>
      </figure>
    `
    )
    .join("\n");

  const waveBarsHtml = Array.from({ length: 24 }, (_, idx) => {
    const heights = [
      26, 48, 36, 72, 54, 88, 42, 64, 92, 58, 34, 78, 96, 62, 40, 84, 52, 70,
      44, 86, 56, 38, 60, 30,
    ];
    const h = heights[idx % heights.length];
    return `<span class="wave-bar" style="--bar-h:${h}%;--bar-d:${(idx * 0.06).toFixed(2)}s"></span>`;
  }).join("");

  return `<!DOCTYPE html>
<html lang="${isEn ? "en" : "id"}">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no" />
  <title>${isEn ? "First-Class Boarding Pass 2027" : "Tiket Penerbangan 2027"} — ${toName}</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500;1,600&family=DM+Mono:wght@400;500&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap" rel="stylesheet" />
  <style>
    :root {
      --navy: #122640;
      --navy-deep: #0B192C;
      --navy-light: #1C375B;
      --ivory: #FBF7EF;
      --ivory-warm: #F3EBDC;
      --ivory-edge: #E5D9C3;
      --terracotta: #C84B31;
      --terracotta-deep: #A13822;
      --brass: #C8A258;
      --brass-soft: #DFC388;
      --ink: #1A222D;
      --ink-soft: #566272;
    }

    * {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
    }

    html, body {
      min-height: 100%;
      background:
        radial-gradient(ellipse at 50% 0%, #1F3D66 0%, var(--navy) 52%, var(--navy-deep) 100%);
      color: var(--ink);
      font-family: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif;
      -webkit-font-smoothing: antialiased;
      overflow-x: hidden;
    }

    /* Subtle aeronautical chart grid backdrop */
    body::before {
      content: "";
      position: fixed;
      inset: 0;
      pointer-events: none;
      z-index: 0;
      opacity: 0.09;
      background-image:
        linear-gradient(to right, rgba(200, 162, 88, 0.35) 1px, transparent 1px),
        linear-gradient(to bottom, rgba(200, 162, 88, 0.35) 1px, transparent 1px);
      background-size: 44px 44px;
    }

    /* Fine grain texture */
    body::after {
      content: "";
      position: fixed;
      inset: 0;
      pointer-events: none;
      z-index: 0;
      opacity: 0.04;
      background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 180 180' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
    }

    button {
      white-space: nowrap;
      font-family: inherit;
    }

    /* BGM Toggle */
    .bgm-toggle {
      position: fixed;
      top: 14px;
      right: 14px;
      z-index: 90;
      height: 36px;
      padding: 0 12px;
      border-radius: 999px;
      border: 1px solid rgba(200, 162, 88, 0.45);
      background: rgba(18, 38, 64, 0.82);
      backdrop-filter: blur(8px);
      -webkit-backdrop-filter: blur(8px);
      color: var(--ivory);
      display: inline-flex;
      align-items: center;
      gap: 6px;
      cursor: pointer;
      font-family: 'DM Mono', monospace;
      font-size: 10px;
      letter-spacing: 0.14em;
      text-transform: uppercase;
      transition: transform 0.2s ease, border-color 0.2s ease, opacity 0.2s ease;
    }
    .bgm-toggle:hover {
      transform: translateY(-1px);
      border-color: var(--brass-soft);
    }
    .bgm-toggle.is-muted {
      opacity: 0.55;
    }

    /* Passcode Gate */
    .gate-overlay {
      position: fixed;
      inset: 0;
      z-index: 120;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 20px 16px;
      background: radial-gradient(ellipse at 50% 15%, #1D3A61 0%, var(--navy) 58%, var(--navy-deep) 100%);
      transition: opacity 0.45s ease, visibility 0.45s ease;
    }
    .gate-overlay.hidden {
      opacity: 0;
      visibility: hidden;
      pointer-events: none;
    }
    .gate-card {
      width: 100%;
      max-width: 348px;
      padding: 32px 24px 28px;
      border-radius: 18px;
      background: var(--ivory);
      border: 1px solid var(--brass);
      box-shadow: 0 28px 64px rgba(5, 12, 24, 0.52);
      text-align: center;
      position: relative;
      overflow: hidden;
    }
    .gate-card::before {
      content: "";
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      height: 5px;
      background: repeating-linear-gradient(
        -45deg,
        var(--terracotta) 0,
        var(--terracotta) 10px,
        var(--ivory) 10px,
        var(--ivory) 16px,
        var(--navy) 16px,
        var(--navy) 26px,
        var(--ivory) 26px,
        var(--ivory) 32px
      );
    }
    .gate-compass {
      width: 48px;
      height: 48px;
      margin: 4px auto 12px;
      color: var(--brass);
      display: block;
    }
    .gate-kicker {
      font-family: 'DM Mono', monospace;
      font-size: 10px;
      letter-spacing: 0.22em;
      color: var(--terracotta);
      text-transform: uppercase;
    }
    .gate-title {
      font-family: 'Cormorant Garamond', Georgia, serif;
      font-size: 29px;
      font-weight: 600;
      color: var(--ink);
      margin: 6px 0 8px;
      line-height: 1.15;
    }
    .gate-sub {
      font-size: 13px;
      color: var(--ink-soft);
      line-height: 1.5;
      margin-bottom: 18px;
    }
    .gate-input {
      width: 100%;
      padding: 12px 14px;
      border-radius: 10px;
      border: 1px solid rgba(26, 34, 45, 0.22);
      background: #FFFFFF;
      color: var(--ink);
      font-family: 'DM Mono', monospace;
      font-size: 15px;
      letter-spacing: 0.18em;
      text-align: center;
      outline: none;
      margin-bottom: 8px;
      transition: border-color 0.2s ease;
    }
    .gate-input:focus {
      border-color: var(--terracotta);
    }
    .gate-error {
      min-height: 18px;
      font-size: 12px;
      color: var(--terracotta-deep);
      margin-bottom: 10px;
    }

    /* Stage & Chapters */
    main.stage {
      position: relative;
      z-index: 2;
      min-height: 100vh;
      width: 100%;
      display: flex;
      flex-direction: column;
    }

    .chapter {
      display: none;
      width: 100%;
      min-height: 100vh;
      padding: 58px 14px 36px;
      align-items: center;
      justify-content: center;
    }
    .chapter.active {
      display: flex;
      animation: chapterFadeIn 0.48s cubic-bezier(0.22, 1, 0.36, 1);
    }
    @keyframes chapterFadeIn {
      from {
        opacity: 0;
        transform: translateY(14px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }

    .chapter-shell {
      width: 100%;
      max-width: 410px;
      margin: auto;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 18px;
    }

    /* Buttons */
    .primary-btn,
    .ghost-btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      padding: 12px 18px;
      border-radius: 10px;
      font-family: 'DM Mono', monospace;
      font-size: 11.5px;
      font-weight: 500;
      letter-spacing: 0.1em;
      text-transform: uppercase;
      cursor: pointer;
      white-space: nowrap;
      transition: transform 0.2s ease, background-color 0.2s ease, border-color 0.2s ease, box-shadow 0.2s ease;
    }
    .primary-btn {
      border: 1px solid var(--terracotta);
      background: var(--terracotta);
      color: var(--ivory);
      box-shadow: 0 10px 24px rgba(200, 75, 49, 0.28);
    }
    .primary-btn:hover {
      background: var(--terracotta-deep);
      border-color: var(--terracotta-deep);
      transform: translateY(-1px);
    }
    .primary-btn.full {
      width: 100%;
    }
    .ghost-btn {
      border: 1px solid rgba(251, 247, 239, 0.32);
      background: rgba(251, 247, 239, 0.08);
      color: var(--ivory);
    }
    .ghost-btn:hover {
      background: rgba(251, 247, 239, 0.16);
      border-color: var(--brass-soft);
      transform: translateY(-1px);
    }
    .ghost-btn-light {
      border: 1px solid rgba(26, 34, 45, 0.2);
      background: transparent;
      color: var(--ink);
    }
    .ghost-btn-light:hover {
      border-color: var(--ink);
      background: rgba(26, 34, 45, 0.05);
    }

    .chapter-nav {
      width: 100%;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
    }

    /* Chapter 1: First-Class Boarding Pass */
    .airline-kicker {
      display: flex;
      align-items: center;
      gap: 10px;
      color: var(--brass-soft);
      font-family: 'DM Mono', monospace;
      font-size: 10px;
      letter-spacing: 0.22em;
      text-transform: uppercase;
      text-align: center;
    }
    .airline-kicker::before,
    .airline-kicker::after {
      content: "";
      width: 24px;
      height: 1px;
      background: rgba(200, 162, 88, 0.55);
    }

    .boarding-pass {
      position: relative;
      width: 100%;
      border-radius: 18px;
      background: var(--ivory);
      border: 1px solid rgba(200, 162, 88, 0.55);
      box-shadow:
        0 28px 66px rgba(5, 12, 24, 0.52),
        0 0 0 1px rgba(251, 247, 239, 0.08);
      overflow: hidden;
      transition: transform 0.24s cubic-bezier(0.22, 1, 0.36, 1);
    }
    .boarding-pass.stamp-recoil {
      animation: ticketRecoil 0.34s ease;
    }
    @keyframes ticketRecoil {
      0% { transform: scale(1); }
      35% { transform: scale(0.985) translateY(2px); }
      100% { transform: scale(1) translateY(0); }
    }

    .bp-header {
      background: linear-gradient(135deg, #162E4E 0%, #0F2038 100%);
      color: var(--ivory);
      padding: 15px 20px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      border-bottom: 2px solid var(--brass);
    }
    .bp-brand {
      display: flex;
      align-items: center;
      gap: 9px;
    }
    .bp-compass-mini {
      width: 24px;
      height: 24px;
      color: var(--brass-soft);
      flex-shrink: 0;
    }
    .bp-brand-title {
      font-family: 'Cormorant Garamond', Georgia, serif;
      font-size: 17px;
      font-weight: 600;
      letter-spacing: 0.06em;
      color: var(--ivory);
      line-height: 1.1;
    }
    .bp-brand-sub {
      font-family: 'DM Mono', monospace;
      font-size: 8.5px;
      letter-spacing: 0.18em;
      color: var(--brass-soft);
      text-transform: uppercase;
    }
    .bp-class-badge {
      padding: 4px 9px;
      border-radius: 999px;
      border: 1px solid rgba(200, 162, 88, 0.65);
      font-family: 'DM Mono', monospace;
      font-size: 9px;
      letter-spacing: 0.14em;
      color: var(--brass-soft);
      text-transform: uppercase;
    }

    .bp-main {
      position: relative;
      padding: 22px 20px 20px;
    }

    /* Route Row: 2026 -> 2027 */
    .bp-route {
      display: grid;
      grid-template-columns: auto 1fr auto;
      align-items: center;
      gap: 12px;
      padding-bottom: 18px;
      border-bottom: 1px solid var(--ivory-edge);
    }
    .bp-port {
      display: flex;
      flex-direction: column;
      gap: 2px;
    }
    .bp-port.right {
      text-align: right;
    }
    .bp-port-label {
      font-family: 'DM Mono', monospace;
      font-size: 9.5px;
      letter-spacing: 0.18em;
      color: var(--ink-soft);
      text-transform: uppercase;
    }
    .bp-port-code {
      font-family: 'Cormorant Garamond', Georgia, serif;
      font-size: 40px;
      font-weight: 700;
      line-height: 0.96;
      letter-spacing: 0.02em;
      color: var(--ink);
    }
    .bp-port.right .bp-port-code {
      color: var(--terracotta);
    }
    .bp-port-sub {
      font-size: 10.5px;
      color: var(--ink-soft);
    }

    .bp-flight-path {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 4px;
    }
    .bp-path-line {
      width: 100%;
      display: flex;
      align-items: center;
      gap: 6px;
      color: var(--navy);
    }
    .bp-path-line::before,
    .bp-path-line::after {
      content: "";
      flex: 1;
      border-top: 1.5px dashed rgba(26, 34, 45, 0.3);
    }
    .bp-plane-icon {
      width: 22px;
      height: 19px;
      color: var(--terracotta);
      flex-shrink: 0;
    }
    .bp-path-mono {
      font-family: 'DM Mono', monospace;
      font-size: 9px;
      letter-spacing: 0.12em;
      color: var(--ink-soft);
      text-transform: uppercase;
    }

    /* Passenger & Host */
    .bp-people {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 14px;
      padding: 16px 0;
      border-bottom: 1px solid var(--ivory-edge);
    }
    .bp-field-label {
      font-family: 'DM Mono', monospace;
      font-size: 9px;
      letter-spacing: 0.16em;
      color: var(--ink-soft);
      text-transform: uppercase;
      margin-bottom: 4px;
    }
    .bp-field-value {
      font-family: 'Cormorant Garamond', Georgia, serif;
      font-size: 21px;
      font-weight: 600;
      color: var(--ink);
      line-height: 1.15;
      word-break: break-word;
    }
    .bp-field-value.host {
      font-style: italic;
    }

    /* Flight Meta Grid */
    .bp-meta-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 10px;
      padding-top: 15px;
    }
    .bp-meta-box {
      background: var(--ivory-warm);
      border: 1px solid var(--ivory-edge);
      border-radius: 10px;
      padding: 9px 10px;
      text-align: center;
    }
    .bp-meta-label {
      font-family: 'DM Mono', monospace;
      font-size: 8.5px;
      letter-spacing: 0.16em;
      color: var(--ink-soft);
      text-transform: uppercase;
      margin-bottom: 3px;
    }
    .bp-meta-val {
      font-family: 'DM Mono', monospace;
      font-size: 13.5px;
      font-weight: 500;
      letter-spacing: 0.06em;
      color: var(--ink);
    }

    /* Terracotta BOARDED · 2027 Ink Stamp */
    .boarded-stamp {
      position: absolute;
      top: 50%;
      left: 50%;
      z-index: 8;
      padding: 8px 16px;
      border: 2.5px solid var(--terracotta);
      border-radius: 8px;
      background: rgba(251, 247, 239, 0.9);
      color: var(--terracotta);
      font-family: 'DM Mono', monospace;
      font-size: 14px;
      font-weight: 500;
      letter-spacing: 0.18em;
      text-transform: uppercase;
      white-space: nowrap;
      pointer-events: none;
      opacity: 0;
      transform: translate(-50%, -50%) scale(1.75) rotate(-16deg);
      box-shadow: inset 0 0 0 2px rgba(200, 75, 49, 0.25);
    }
    .boarded-stamp::after {
      content: "";
      position: absolute;
      inset: 3px;
      border: 1px dashed rgba(200, 75, 49, 0.55);
      border-radius: 4px;
      pointer-events: none;
    }
    .boarding-pass.is-boarded .boarded-stamp {
      animation: stampThump 0.44s cubic-bezier(0.22, 1, 0.36, 1) forwards;
    }
    @keyframes stampThump {
      0% {
        opacity: 0;
        transform: translate(-50%, -50%) scale(1.85) rotate(-16deg);
      }
      55% {
        opacity: 1;
        transform: translate(-50%, -50%) scale(0.94) rotate(-8deg);
      }
      100% {
        opacity: 0.94;
        transform: translate(-50%, -50%) scale(1) rotate(-9deg);
      }
    }

    /* Perforated Tear Divider with Semicircular Notches */
    .bp-tear {
      position: relative;
      height: 24px;
      display: flex;
      align-items: center;
      background: var(--ivory);
    }
    .bp-tear::before,
    .bp-tear::after {
      content: "";
      position: absolute;
      top: 50%;
      width: 22px;
      height: 22px;
      border-radius: 50%;
      background: var(--navy);
      transform: translateY(-50%);
      box-shadow: inset 0 0 0 1px rgba(200, 162, 88, 0.45);
    }
    .bp-tear::before {
      left: -12px;
    }
    .bp-tear::after {
      right: -12px;
    }
    .bp-tear-line {
      width: calc(100% - 32px);
      margin: 0 auto;
      border-top: 1.5px dashed rgba(26, 34, 45, 0.28);
    }

    /* Boarding Stub (Clickable) */
    .bp-stub {
      padding: 12px 20px 20px;
      background: linear-gradient(180deg, var(--ivory) 0%, var(--ivory-warm) 100%);
      cursor: pointer;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 12px;
      transition: background-color 0.2s ease;
    }
    .bp-stub:hover {
      background: #F5ECDC;
    }
    .barcode-wrap {
      width: 100%;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 6px;
    }
    .barcode-svg {
      width: 100%;
      max-width: 280px;
      height: 40px;
      display: block;
    }
    .barcode-caption {
      font-family: 'DM Mono', monospace;
      font-size: 9.5px;
      letter-spacing: 0.22em;
      color: var(--ink-soft);
      text-transform: uppercase;
    }
    .bp-hint {
      font-family: 'DM Mono', monospace;
      font-size: 9.5px;
      letter-spacing: 0.14em;
      color: rgba(251, 247, 239, 0.72);
      text-transform: uppercase;
      text-align: center;
    }

    /* Chapter 2: Airmail Correspondence Sheet */
    .airmail-sheet {
      position: relative;
      width: 100%;
      border-radius: 16px;
      background: var(--ivory);
      border: 1px solid rgba(200, 162, 88, 0.52);
      box-shadow: 0 26px 60px rgba(5, 12, 24, 0.46);
      overflow: hidden;
    }
    .airmail-stripe {
      height: 7px;
      width: 100%;
      background: repeating-linear-gradient(
        -45deg,
        var(--terracotta) 0,
        var(--terracotta) 12px,
        var(--ivory) 12px,
        var(--ivory) 19px,
        var(--navy) 19px,
        var(--navy) 31px,
        var(--ivory) 31px,
        var(--ivory) 38px
      );
    }
    .airmail-inner {
      padding: 24px 22px 26px;
    }
    .airmail-top {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      padding-bottom: 12px;
      border-bottom: 1px solid var(--ivory-edge);
      font-family: 'DM Mono', monospace;
      font-size: 9.5px;
      letter-spacing: 0.14em;
      color: var(--ink-soft);
      text-transform: uppercase;
    }
    .airmail-badge {
      padding: 3px 8px;
      border: 1px solid var(--terracotta);
      border-radius: 4px;
      color: var(--terracotta);
      font-size: 8.5px;
      letter-spacing: 0.16em;
    }
    .letter-title {
      font-family: 'Cormorant Garamond', Georgia, serif;
      font-size: 31px;
      font-weight: 600;
      line-height: 1.15;
      color: var(--ink);
      margin: 18px 0 10px;
    }
    .letter-rule {
      width: 44px;
      height: 2px;
      background: var(--brass);
      margin-bottom: 18px;
    }
    .letter-body {
      font-size: 14.5px;
      line-height: 1.82;
      color: var(--ink);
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
      font-size: 52px;
      font-weight: 600;
      line-height: 0.82;
      padding: 4px 9px 0 0;
      color: var(--terracotta);
    }
    .letter-signoff {
      margin-top: 24px;
      padding-top: 16px;
      border-top: 1px solid var(--ivory-edge);
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
    }
    .signoff-kicker {
      font-family: 'DM Mono', monospace;
      font-size: 9px;
      letter-spacing: 0.16em;
      color: var(--ink-soft);
      text-transform: uppercase;
      margin-bottom: 3px;
    }
    .signoff-name {
      font-family: 'Cormorant Garamond', Georgia, serif;
      font-style: italic;
      font-size: 24px;
      font-weight: 600;
      color: var(--ink);
    }
    .dispatch-seal {
      width: 52px;
      height: 52px;
      border-radius: 50%;
      border: 1.2px solid rgba(200, 75, 49, 0.7);
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      font-family: 'DM Mono', monospace;
      font-size: 8px;
      letter-spacing: 0.1em;
      color: var(--terracotta);
      transform: rotate(-10deg);
      flex-shrink: 0;
    }

    /* Chapter 3: Vintage Travel Postcard Gallery */
    .section-head {
      text-align: center;
      color: var(--ivory);
    }
    .section-kicker {
      font-family: 'DM Mono', monospace;
      font-size: 10px;
      letter-spacing: 0.22em;
      color: var(--brass-soft);
      text-transform: uppercase;
      margin-bottom: 5px;
    }
    .section-title {
      font-family: 'Cormorant Garamond', Georgia, serif;
      font-size: 31px;
      font-weight: 600;
      color: var(--ivory);
      line-height: 1.15;
    }

    .postcard-stack {
      width: 100%;
      display: flex;
      flex-direction: column;
      gap: 16px;
    }
    .postcard {
      width: 100%;
      border-radius: 14px;
      background: var(--ivory);
      border: 1px solid rgba(200, 162, 88, 0.52);
      padding: 13px 13px 15px;
      box-shadow: 0 20px 44px rgba(5, 12, 24, 0.4);
    }
    .postcard-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      margin-bottom: 9px;
    }
    .postcard-meta {
      display: flex;
      flex-direction: column;
      gap: 2px;
    }
    .postcard-tag {
      font-family: 'DM Mono', monospace;
      font-size: 9px;
      letter-spacing: 0.16em;
      color: var(--ink);
      font-weight: 500;
    }
    .postcard-route {
      font-family: 'DM Mono', monospace;
      font-size: 8.5px;
      letter-spacing: 0.12em;
      color: var(--ink-soft);
    }
    .postmark-svg {
      width: 96px;
      height: 44px;
      flex-shrink: 0;
    }
    .postcard-frame {
      border-radius: 8px;
      overflow: hidden;
      background: var(--ivory-warm);
      border: 1px solid var(--ivory-edge);
    }
    .postcard-frame img {
      display: block;
      width: 100%;
      max-height: 330px;
      object-fit: cover;
    }
    .postcard-footer {
      margin-top: 10px;
      padding-top: 9px;
      border-top: 1px dashed var(--ivory-edge);
      display: flex;
      flex-direction: column;
      gap: 4px;
      text-align: center;
    }
    .postcard-date {
      font-family: 'DM Mono', monospace;
      font-size: 9px;
      letter-spacing: 0.18em;
      color: var(--terracotta);
    }
    .postcard-caption {
      font-family: 'Cormorant Garamond', Georgia, serif;
      font-style: italic;
      font-size: 18px;
      color: var(--ink);
      line-height: 1.38;
    }
    .postcard-caption.muted {
      color: var(--ink-soft);
      font-size: 15px;
    }

    /* Chapter 4: In-Flight Voice Message */
    .audio-card {
      width: 100%;
      border-radius: 18px;
      background: var(--ivory);
      border: 1px solid rgba(200, 162, 88, 0.55);
      box-shadow: 0 24px 56px rgba(5, 12, 24, 0.45);
      padding: 26px 22px 24px;
      text-align: center;
    }
    .audio-kicker {
      font-family: 'DM Mono', monospace;
      font-size: 9.5px;
      letter-spacing: 0.2em;
      color: var(--terracotta);
      text-transform: uppercase;
      margin-bottom: 6px;
    }
    .audio-title {
      font-family: 'Cormorant Garamond', Georgia, serif;
      font-size: 28px;
      font-weight: 600;
      color: var(--ink);
      margin-bottom: 4px;
    }
    .audio-sub {
      font-size: 12.5px;
      color: var(--ink-soft);
      margin-bottom: 18px;
    }
    .wave-box {
      height: 52px;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 4px;
      padding: 0 8px;
      margin-bottom: 18px;
    }
    .wave-bar {
      width: 3px;
      height: var(--bar-h, 40%);
      border-radius: 99px;
      background: rgba(18, 38, 64, 0.22);
      transition: background-color 0.25s ease;
    }
    .audio-card.is-playing .wave-bar {
      background: var(--terracotta);
      animation: wavePulse 0.9s ease-in-out infinite alternate;
      animation-delay: var(--bar-d, 0s);
    }
    @keyframes wavePulse {
      from { transform: scaleY(0.45); }
      to { transform: scaleY(1.08); }
    }
    .audio-controls {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 14px;
    }
    .play-btn {
      width: 56px;
      height: 56px;
      border-radius: 50%;
      border: 1.5px solid var(--brass);
      background: var(--navy);
      color: var(--ivory);
      display: inline-flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      box-shadow: 0 12px 24px rgba(18, 38, 64, 0.28);
      transition: transform 0.2s ease, background-color 0.2s ease;
    }
    .play-btn:hover {
      transform: scale(1.05);
      background: var(--terracotta);
      border-color: var(--terracotta);
    }
    .audio-timer {
      font-family: 'DM Mono', monospace;
      font-size: 13px;
      letter-spacing: 0.14em;
      color: var(--ink);
      min-width: 96px;
      text-align: left;
    }

    /* Chapter 5: Arrival Passport Page */
    .passport-page {
      position: relative;
      width: 100%;
      border-radius: 18px;
      background: var(--ivory);
      border: 1px solid rgba(200, 162, 88, 0.62);
      box-shadow: 0 28px 66px rgba(5, 12, 24, 0.52);
      padding: 26px 22px 24px;
      text-align: center;
      overflow: hidden;
    }
    .passport-page::before {
      content: "";
      position: absolute;
      inset: 10px;
      border: 1px solid rgba(200, 162, 88, 0.42);
      border-radius: 12px;
      pointer-events: none;
    }
    .passport-watermark {
      position: absolute;
      top: 50%;
      left: 50%;
      width: 220px;
      height: 220px;
      transform: translate(-50%, -50%);
      color: var(--brass);
      opacity: 0.08;
      pointer-events: none;
    }
    .passport-inner {
      position: relative;
      z-index: 2;
    }
    .passport-top-code {
      font-family: 'DM Mono', monospace;
      font-size: 9.5px;
      letter-spacing: 0.22em;
      color: var(--ink-soft);
      text-transform: uppercase;
      margin-bottom: 12px;
    }
    .passport-stamp-svg {
      width: 118px;
      height: 118px;
      margin: 0 auto 12px;
      display: block;
      transform: rotate(-7deg);
    }
    .passport-heading {
      font-family: 'DM Mono', monospace;
      font-size: 13px;
      font-weight: 500;
      letter-spacing: 0.22em;
      color: var(--navy);
      text-transform: uppercase;
      margin-bottom: 12px;
    }
    .passport-msg {
      font-family: 'Cormorant Garamond', Georgia, serif;
      font-style: italic;
      font-size: 22px;
      line-height: 1.5;
      color: var(--ink);
      margin-bottom: 16px;
    }
    .passport-from {
      font-family: 'DM Mono', monospace;
      font-size: 11px;
      letter-spacing: 0.16em;
      color: var(--ink-soft);
      text-transform: uppercase;
      margin-bottom: 22px;
    }
    .passport-mrz {
      margin-top: 18px;
      padding-top: 12px;
      border-top: 1px dashed var(--ivory-edge);
      font-family: 'DM Mono', monospace;
      font-size: 9px;
      letter-spacing: 0.16em;
      color: rgba(86, 98, 114, 0.72);
      overflow: hidden;
      text-overflow: clip;
      white-space: nowrap;
    }

    @media (max-width: 380px) {
      .chapter {
        padding: 54px 10px 28px;
      }
      .bp-header {
        padding: 13px 15px;
      }
      .bp-main {
        padding: 18px 15px 16px;
      }
      .bp-stub {
        padding: 10px 15px 16px;
      }
      .bp-port-code {
        font-size: 34px;
      }
      .bp-field-value {
        font-size: 19px;
      }
      .airmail-inner {
        padding: 20px 16px 22px;
      }
      .letter-title {
        font-size: 27px;
      }
      .primary-btn,
      .ghost-btn {
        padding: 11px 14px;
        font-size: 10.5px;
      }
    }
  </style>
</head>
<body>
  ${
    hasBgMusic
      ? `<audio id="bgm-audio" src="${escapeHtml(config.bgMusic!.src)}" loop preload="auto"></audio>
         <button type="button" class="bgm-toggle" id="bgm-toggle" aria-label="${isEn ? "Toggle music" : "Putar atau jeda musik"}">
           <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>
           <span id="bgm-label">${isEn ? "CABIN AUDIO" : "MUSIK"}</span>
         </button>`
      : ""
  }

  ${
    hasPasscode
      ? `<section id="passcode-gate" class="gate-overlay" role="dialog" aria-modal="true" aria-label="${isEn ? "Boarding Pass Verification" : "Verifikasi Kode Akses"}">
          <div class="gate-card">
            ${renderCompassSvg("gate-compass")}
            <p class="gate-kicker">FLIGHT NY-2027 · CHECK-IN</p>
            <h2 class="gate-title">${isEn ? "Priority Check-In" : "Check-In Prioritas"}</h2>
            <p class="gate-sub">${isEn ? "Enter your boarding code to unlock your 2027 pass." : "Masukkan kode akses untuk membuka tiket 2027."}</p>
            <input type="password" id="code-input" class="gate-input" placeholder="${isEn ? "ACCESS CODE" : "KODE AKSES"}" autocomplete="off" />
            <div id="gate-error" class="gate-error" aria-live="polite"></div>
            <button type="button" class="primary-btn full" id="gate-submit">${isEn ? "Verify & Check In" : "Verifikasi & Masuk"}</button>
          </div>
        </section>`
      : ""
  }

  <main class="stage">
    <!-- Chapter 1: First-Class Boarding Pass Cover -->
    <section class="chapter active" id="ch-cover" aria-label="Boarding Pass">
      <div class="chapter-shell">
        <p class="airline-kicker">${isEn ? "FIRST-CLASS NEW YEAR DISPATCH" : "PENERBANGAN KELAS UTAMA 2027"}</p>

        <article class="boarding-pass" id="boarding-pass">
          <header class="bp-header">
            <div class="bp-brand">
              ${renderCompassSvg("bp-compass-mini")}
              <div>
                <div class="bp-brand-title">DearNote Air</div>
                <div class="bp-brand-sub">BOARDING PASS · NY-2027</div>
              </div>
            </div>
            <span class="bp-class-badge">${isEn ? "FIRST CLASS" : "KELAS UTAMA"}</span>
          </header>

          <div class="bp-main">
            <div class="boarded-stamp" id="boarded-stamp" aria-hidden="true">BOARDED · 2027</div>

            <div class="bp-route">
              <div class="bp-port">
                <span class="bp-port-label">FROM</span>
                <span class="bp-port-code">2026</span>
                <span class="bp-port-sub">${isEn ? "Dec 31" : "31 Des"}</span>
              </div>

              <div class="bp-flight-path">
                <div class="bp-path-line">
                  ${renderAirplaneSvg("bp-plane-icon")}
                </div>
                <span class="bp-path-mono">DEP 2026 &rarr; ARR 2027</span>
              </div>

              <div class="bp-port right">
                <span class="bp-port-label">TO</span>
                <span class="bp-port-code">2027</span>
                <span class="bp-port-sub">${isEn ? "Jan 01" : "01 Jan"}</span>
              </div>
            </div>

            <div class="bp-people">
              <div>
                <div class="bp-field-label">${isEn ? "PASSENGER" : "PENUMPANG"}</div>
                <div class="bp-field-value">${toName}</div>
              </div>
              <div>
                <div class="bp-field-label">${isEn ? "CAPTAIN / HOST" : "KAPTEN / PENGIRIM"}</div>
                <div class="bp-field-value host">${fromName}</div>
              </div>
            </div>

            <div class="bp-meta-grid">
              <div class="bp-meta-box">
                <div class="bp-meta-label">${isEn ? "FLIGHT" : "FLIGHT"}</div>
                <div class="bp-meta-val">NY-2027</div>
              </div>
              <div class="bp-meta-box">
                <div class="bp-meta-label">${isEn ? "GATE" : "GERBANG"}</div>
                <div class="bp-meta-val">00:00</div>
              </div>
              <div class="bp-meta-box">
                <div class="bp-meta-label">${isEn ? "SEAT" : "KURSI"}</div>
                <div class="bp-meta-val">27A</div>
              </div>
            </div>
          </div>

          <div class="bp-tear" aria-hidden="true">
            <div class="bp-tear-line"></div>
          </div>

          <div class="bp-stub" id="boarding-stub" role="button" tabindex="0" aria-label="${isEn ? "Stamp and Board 2027" : "Stempel dan Naik ke 2027"}">
            <div class="barcode-wrap">
              ${renderBarcodeSvg()}
              <span class="barcode-caption">NY-2027 · SEAT 27A · GATE 00:00</span>
            </div>
            <button type="button" class="primary-btn full" id="board-btn">
              <span>${isEn ? "Stamp & Board 2027" : "Stempel & Naik 2027"}</span>
              <span>&rarr;</span>
            </button>
          </div>
        </article>

        <p class="bp-hint">${isEn ? "Tap ticket stub to stamp & board" : "Ketuk potongan tiket untuk stempel & berangkat"}</p>
      </div>
    </section>

    <!-- Chapter 2: Airmail / First-Class Correspondence Sheet -->
    <section class="chapter" id="ch-letter" aria-label="Letter">
      <div class="chapter-shell">
        <article class="airmail-sheet">
          <div class="airmail-stripe" aria-hidden="true"></div>
          <div class="airmail-inner">
            <div class="airmail-top">
              <span>FLIGHT NY-2027 · SEAT 27A</span>
              <span class="airmail-badge">PAR AVION</span>
            </div>
            <h2 class="letter-title">${letterTitle}</h2>
            <div class="letter-rule" aria-hidden="true"></div>
            <div class="letter-body">${letterBodyHtml}</div>
            <div class="letter-signoff">
              <div>
                <div class="signoff-kicker">${isEn ? "CAPTAIN'S DISPATCH" : "SALAM PENERBANGAN"}</div>
                <div class="signoff-name">${fromName}</div>
              </div>
              <div class="dispatch-seal" aria-hidden="true">
                <span>NY</span>
                <span>2027</span>
              </div>
            </div>
          </div>
          <div class="airmail-stripe" aria-hidden="true"></div>
        </article>

        <div class="chapter-nav">
          <button type="button" class="ghost-btn" data-goto="ch-cover">&larr; ${isEn ? "Ticket" : "Tiket"}</button>
          <button type="button" class="primary-btn" data-goto="${nextAfterLetter}">${nextAfterLetterLabel} &rarr;</button>
        </div>
      </div>
    </section>

    ${
      hasPhotos
        ? `<!-- Chapter 3: Vintage Travel Postcard Gallery -->
    <section class="chapter" id="ch-photos" aria-label="Postcard Gallery">
      <div class="chapter-shell">
        <header class="section-head">
          <p class="section-kicker">${isEn ? "IN-FLIGHT POSTCARDS" : "KARTU POS PERJALANAN"}</p>
          <h2 class="section-title">${isEn ? "Dispatches from 2026" : "Kenangan Sepanjang 2026"}</h2>
        </header>
        <div class="postcard-stack">${photoCardsHtml}</div>
        <div class="chapter-nav">
          <button type="button" class="ghost-btn" data-goto="ch-letter">&larr; ${isEn ? "Letter" : "Surat"}</button>
          <button type="button" class="primary-btn" data-goto="${nextAfterPhotos}">${nextAfterPhotosLabel} &rarr;</button>
        </div>
      </div>
    </section>`
        : ""
    }

    ${
      hasVoiceNote
        ? `<!-- Chapter 4: In-Flight Voice Message -->
    <section class="chapter" id="ch-audio" aria-label="In-Flight Voice Message">
      <div class="chapter-shell">
        <div class="audio-card" id="audio-card">
          <p class="audio-kicker">${isEn ? "CABIN ANNOUNCEMENT · NY-2027" : "PESAN SUARA KABIN · NY-2027"}</p>
          <h2 class="audio-title">${isEn ? "In-Flight Voice Message" : "Pesan Suara Penerbangan"}</h2>
          <p class="audio-sub">${isEn ? "Recorded for you by" : "Direkam khusus oleh"} ${fromName}</p>
          <audio id="voice-audio" src="${escapeHtml(config.voiceNote!.src)}" preload="metadata"></audio>
          <div class="wave-box" aria-hidden="true">${waveBarsHtml}</div>
          <div class="audio-controls">
            <button type="button" class="play-btn" id="voice-play-btn" aria-label="${isEn ? "Play voice message" : "Putar pesan suara"}">
              <svg id="voice-icon" width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><polygon points="7,4 20,12 7,20"/></svg>
            </button>
            <div class="audio-timer" id="voice-time">00:00</div>
          </div>
        </div>

        <div class="chapter-nav">
          <button type="button" class="ghost-btn" data-goto="${hasPhotos ? "ch-photos" : "ch-letter"}">&larr; ${isEn ? "Back" : "Kembali"}</button>
          <button type="button" class="primary-btn" data-goto="ch-finale">${isEn ? "Arrival" : "Kedatangan"} &rarr;</button>
        </div>
      </div>
    </section>`
        : ""
    }

    <!-- Chapter 5: Arrival Passport Page -->
    <section class="chapter" id="ch-finale" aria-label="Arrival Passport">
      <div class="chapter-shell">
        <article class="passport-page">
          ${renderCompassSvg("passport-watermark")}
          <div class="passport-inner">
            <p class="passport-top-code">PASSPORT ENTRY · FLIGHT NY-2027</p>
            ${renderPassportStampSvg()}
            <h2 class="passport-heading">ARRIVED IN 2027</h2>
            <p class="passport-msg">&ldquo;${finalMessage}&rdquo;</p>
            <p class="passport-from">&mdash; ${fromName}</p>

            <div class="chapter-nav">
              <button type="button" class="ghost-btn ghost-btn-light" data-goto="${prevBeforeFinale}">&larr; ${isEn ? "Back" : "Kembali"}</button>
              <button type="button" class="primary-btn" id="replay-btn" data-goto="ch-cover">${isEn ? "Replay" : "Ulangi"}</button>
            </div>

            <div class="passport-mrz" aria-hidden="true">P&lt;NY2027&lt;&lt;FIRSTCLASS&lt;&lt;SEAT27A&lt;&lt;&lt;&lt;0000&lt;&lt;2027</div>
          </div>
        </article>
      </div>
    </section>
  </main>

  <script>
    var config = ${safeJson({ secretCode: config.secretCode || "" })};

    (function() {
      function goTo(targetId) {
        var all = document.querySelectorAll('.chapter');
        for (var i = 0; i < all.length; i++) {
          all[i].classList.remove('active');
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

      // BGM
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
            bgmToggle.classList.remove('is-muted');
          } else {
            bgm.pause();
            bgmToggle.classList.add('is-muted');
          }
        });
      }

      // Boarding Pass Stamp & Transition
      var boardingPass = document.getElementById('boarding-pass');
      var boardingStub = document.getElementById('boarding-stub');
      var boardBtn = document.getElementById('board-btn');
      var replayBtn = document.getElementById('replay-btn');
      var isBoarding = false;
      var hasBoarded = false;

      function triggerBoard(e) {
        if (e) e.stopPropagation();
        startBgmIfNeeded();
        if (isBoarding) return;

        if (!hasBoarded && boardingPass) {
          isBoarding = true;
          hasBoarded = true;
          boardingPass.classList.add('is-boarded');
          boardingPass.classList.add('stamp-recoil');
          setTimeout(function() {
            boardingPass.classList.remove('stamp-recoil');
          }, 360);
          setTimeout(function() {
            isBoarding = false;
            goTo('ch-letter');
          }, 1050);
        } else {
          goTo('ch-letter');
        }
      }

      if (boardingStub) {
        boardingStub.addEventListener('click', triggerBoard);
        boardingStub.addEventListener('keydown', function(e) {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            triggerBoard(e);
          }
        });
      }
      if (boardBtn) {
        boardBtn.addEventListener('click', triggerBoard);
      }
      if (replayBtn) {
        replayBtn.addEventListener('click', function() {
          hasBoarded = false;
          isBoarding = false;
          if (boardingPass) {
            boardingPass.classList.remove('is-boarded');
            boardingPass.classList.remove('stamp-recoil');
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
        var val = (codeInput.value || '').trim().toLowerCase();
        var expected = (config.secretCode || '').trim().toLowerCase();
        if (!expected || val === expected) {
          gate.classList.add('hidden');
          startBgmIfNeeded();
        } else if (gateError) {
          gateError.textContent = ${safeJson(isEn ? "Incorrect boarding code." : "Kode akses tidak sesuai.")};
        }
      };

      if (gateSubmit) {
        gateSubmit.addEventListener('click', window.verifyCode);
      }
      if (codeInput) {
        codeInput.addEventListener('keydown', function(e) {
          if (e.key === 'Enter') window.verifyCode();
        });
      }

      // Voice Note Player
      var voiceAudio = document.getElementById('voice-audio');
      var voiceBtn = document.getElementById('voice-play-btn');
      var voiceIcon = document.getElementById('voice-icon');
      var voiceTime = document.getElementById('voice-time');
      var audioCard = document.getElementById('audio-card');

      function formatTime(sec) {
        var s = Math.max(0, Math.floor(sec || 0));
        return String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0');
      }

      function updateVoiceTimer() {
        if (!voiceTime || !voiceAudio) return;
        var current = formatTime(voiceAudio.currentTime);
        if (isFinite(voiceAudio.duration) && voiceAudio.duration > 0) {
          voiceTime.textContent = current + ' / ' + formatTime(voiceAudio.duration);
        } else {
          voiceTime.textContent = current;
        }
      }

      if (voiceAudio && voiceBtn) {
        voiceAudio.addEventListener('loadedmetadata', updateVoiceTimer);
        voiceAudio.addEventListener('timeupdate', updateVoiceTimer);

        voiceBtn.addEventListener('click', function() {
          if (voiceAudio.paused) {
            if (bgm && !bgm.paused) bgm.volume = 0.14;
            voiceAudio.play().catch(function() {});
            if (audioCard) audioCard.classList.add('is-playing');
            if (voiceIcon) {
              voiceIcon.innerHTML = '<rect x="6" y="5" width="4" height="14"/><rect x="14" y="5" width="4" height="14"/>';
            }
          } else {
            voiceAudio.pause();
            if (bgm && !bgm.paused) bgm.volume = 0.5;
            if (audioCard) audioCard.classList.remove('is-playing');
            if (voiceIcon) {
              voiceIcon.innerHTML = '<polygon points="7,4 20,12 7,20"/>';
            }
          }
        });

        voiceAudio.addEventListener('ended', function() {
          if (bgm && !bgm.paused) bgm.volume = 0.5;
          if (audioCard) audioCard.classList.remove('is-playing');
          if (voiceIcon) {
            voiceIcon.innerHTML = '<polygon points="7,4 20,12 7,20"/>';
          }
        });
      }
    })();
  </script>
</body>
</html>`;
}
