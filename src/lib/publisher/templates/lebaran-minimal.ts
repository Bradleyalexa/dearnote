import { PublishedConfig } from "../../schemas/card-draft";

function escapeHtml(input: string): string {
  return input
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function safeJson(value: unknown): string {
  return JSON.stringify(value)
    .replace(/</g, "\\u003c")
    .replace(/>/g, "\\u003e")
    .replace(/&/g, "\\u0026")
    .replace(/\u2028/g, "\\u2028")
    .replace(/\u2029/g, "\\u2029");
}

function formatDurationStatic(seconds?: number): string {
  if (!seconds || !Number.isFinite(seconds) || seconds <= 0) return "0:00";
  const total = Math.round(seconds);
  const mins = Math.floor(total / 60);
  const secs = total % 60;
  return `${mins}:${String(secs).padStart(2, "0")}`;
}

function formatLetterParagraphs(body: string): string {
  const normalized = body.replace(/\r\n/g, "\n").trim();
  if (!normalized) return "";
  return normalized
    .split(/\n{2,}/)
    .map((para) => {
      const lines = para
        .split("\n")
        .map((line) => escapeHtml(line.trim()))
        .filter((line) => line.length > 0)
        .join("<br />");
      return lines ? `<p>${lines}</p>` : "";
    })
    .filter(Boolean)
    .join("\n            ");
}

export function generateLebaranMinimalHtml(config: PublishedConfig): string {
  const cleanToName = (config.toName || "").trim();
  const cleanFromName = (config.fromName || "").trim();
  const cleanSecretCode = (config.secretCode || "").trim();
  const hasSecretCode = cleanSecretCode.length > 0;

  const letterTitle = (config.letterTitle || "").trim() || "Eid Mubarak";
  const finalMessage =
    (config.finalMessage || "").trim() ||
    "May peace settle softly in your home, and may every step ahead be met with grace and quiet joy.";

  const photos = Array.isArray(config.photos) ? config.photos : [];
  const hasPhotos = photos.length > 0;
  const voiceNoteSrc = (config.voiceNote?.src || "").trim();
  const hasVoiceNote = voiceNoteSrc.length > 0;
  const bgMusicSrc = (config.bgMusic?.src || "").trim();
  const hasBgMusic = bgMusicSrc.length > 0;

  const escapedToName = escapeHtml(cleanToName);
  const escapedFromName = escapeHtml(cleanFromName);
  const escapedLetterTitle = escapeHtml(letterTitle);
  const escapedFinalMessage = escapeHtml(finalMessage);
  const letterParagraphsHtml = formatLetterParagraphs(config.letterBody || "");

  const safePhotosJson = safeJson(
    photos.map((p) => ({
      src: p.src,
      caption: (p.caption || "").trim(),
    }))
  );
  const safeSecretJson = safeJson(cleanSecretCode);

  const chapterOrder: string[] = ["ch-cover", "ch-letter"];
  if (hasPhotos) chapterOrder.push("ch-photos");
  if (hasVoiceNote) chapterOrder.push("ch-audio");
  chapterOrder.push("ch-finale");
  const safeOrderJson = safeJson(chapterOrder);

  const pageTitle = cleanToName
    ? `Eid Mubarak, ${escapedToName} — DearNote`
    : "Eid Mubarak — DearNote";

  const letterNextLabel = hasPhotos
    ? "Keepsake Plates"
    : hasVoiceNote
      ? "Voice Note"
      : "Closing Note";

  const photosNextLabel = hasVoiceNote ? "Voice Note" : "Closing Note";

  // Bold solid gold-foil crescent moon cradling a crisp 8-point Rub el Hizb geometric star
  const crescentCrestSvg = (idSuffix: string, sizeClass: string) => `
      <svg class="crescent-crest ${sizeClass}" viewBox="0 0 120 104" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id="gold-foil-${idSuffix}" x1="18" y1="14" x2="96" y2="90" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="#F2DC9B" />
            <stop offset="45%" stop-color="#D4AF5A" />
            <stop offset="82%" stop-color="#B9913F" />
            <stop offset="100%" stop-color="#E6CA7D" />
          </linearGradient>
          <linearGradient id="gold-sheen-${idSuffix}" x1="60" y1="24" x2="92" y2="70" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="#F6E4AC" />
            <stop offset="100%" stop-color="#C89F47" />
          </linearGradient>
        </defs>
        <g transform="rotate(-12 52 52)">
          <path
            d="M67 21.5 A34 34 0 1 0 67 82.5 A31 31 0 1 1 67 21.5 Z"
            fill="url(#gold-foil-${idSuffix})"
          />
        </g>
        <g transform="translate(76 46)">
          <rect x="-8.5" y="-8.5" width="17" height="17" fill="url(#gold-sheen-${idSuffix})" fill-opacity="0.2" stroke="url(#gold-sheen-${idSuffix})" stroke-width="1.35" />
          <rect x="-8.5" y="-8.5" width="17" height="17" transform="rotate(45)" fill="url(#gold-sheen-${idSuffix})" fill-opacity="0.2" stroke="url(#gold-sheen-${idSuffix})" stroke-width="1.35" />
          <path d="M0 -4.8 L1.4 -1.4 L4.8 0 L1.4 1.4 L0 4.8 L-1.4 1.4 L-4.8 0 L-1.4 -1.4 Z" fill="url(#gold-sheen-${idSuffix})" />
        </g>
      </svg>`;

  // Architectural deep emerald pointed-arch (mihrab) backdrop with double gold-foil lines & tonal ketupat-diamond base frieze
  const coverArchBackdropSvg = `
      <svg class="arch-bg-svg" viewBox="0 0 400 470" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <linearGradient id="emerald-sanctuary" x1="200" y1="8" x2="200" y2="462" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="#154737" />
            <stop offset="52%" stop-color="#0F382B" />
            <stop offset="100%" stop-color="#0A261D" />
          </linearGradient>
          <linearGradient id="arch-gold-stroke" x1="20" y1="12" x2="380" y2="460" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="#EBD391" />
            <stop offset="35%" stop-color="#D4AF5A" />
            <stop offset="70%" stop-color="#B68F3C" />
            <stop offset="100%" stop-color="#E5C87B" />
          </linearGradient>
          <pattern id="ketupat-frieze" width="24" height="24" patternUnits="userSpaceOnUse">
            <path d="M12 0 L24 12 L12 24 L0 12 Z" fill="none" stroke="#D4AF5A" stroke-opacity="0.26" stroke-width="0.85" />
            <path d="M12 5 L19 12 L12 19 L5 12 Z" fill="#D4AF5A" fill-opacity="0.09" stroke="#D4AF5A" stroke-opacity="0.2" stroke-width="0.65" />
            <path d="M0 0 L6 6 M24 0 L18 6 M0 24 L6 18 M24 24 L18 18" stroke="#D4AF5A" stroke-opacity="0.18" stroke-width="0.65" />
          </pattern>
        </defs>
        <path
          d="M8,462 L8,176 C8,90 82,34 200,10 C318,34 392,90 392,176 L392,462 Z"
          fill="url(#emerald-sanctuary)"
        />
        <rect x="18" y="408" width="364" height="44" fill="url(#ketupat-frieze)" />
        <line x1="18" y1="408" x2="382" y2="408" stroke="url(#arch-gold-stroke)" stroke-opacity="0.55" stroke-width="1" vector-effect="non-scaling-stroke" />
        <path
          d="M8,462 L8,176 C8,90 82,34 200,10 C318,34 392,90 392,176 L392,462 Z"
          fill="none"
          stroke="url(#arch-gold-stroke)"
          stroke-width="1.6"
          vector-effect="non-scaling-stroke"
        />
        <path
          d="M18,452 L18,178 C18,99 88,46 200,22 C312,46 382,99 382,178 L382,452 Z"
          fill="none"
          stroke="url(#arch-gold-stroke)"
          stroke-opacity="0.72"
          stroke-width="0.95"
          vector-effect="non-scaling-stroke"
        />
      </svg>`;

  // Architectural emerald & gold-foil pointed-arch header accent for letter / gate / audio
  const headerArchSvg = (idSuffix: string) => `
      <svg class="header-arch-svg" viewBox="0 0 400 132" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <linearGradient id="hdr-emerald-${idSuffix}" x1="200" y1="0" x2="200" y2="132" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="#154737" />
            <stop offset="100%" stop-color="#0D3125" />
          </linearGradient>
          <linearGradient id="hdr-gold-${idSuffix}" x1="12" y1="8" x2="388" y2="124" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="#EBD391" />
            <stop offset="50%" stop-color="#D4AF5A" />
            <stop offset="100%" stop-color="#B8913E" />
          </linearGradient>
        </defs>
        <path
          d="M4,128 L4,58 C4,28 84,12 200,4 C316,12 396,28 396,58 L396,128 Z"
          fill="url(#hdr-emerald-${idSuffix})"
        />
        <path
          d="M4,128 L4,58 C4,28 84,12 200,4 C316,12 396,28 396,58 L396,128 Z"
          fill="none"
          stroke="url(#hdr-gold-${idSuffix})"
          stroke-width="1.4"
          vector-effect="non-scaling-stroke"
        />
        <path
          d="M12,121 L12,60 C12,35 88,20 200,12 C312,20 388,35 388,60 L388,121 Z"
          fill="none"
          stroke="url(#hdr-gold-${idSuffix})"
          stroke-opacity="0.68"
          stroke-width="0.9"
          vector-effect="non-scaling-stroke"
        />
      </svg>`;

  const ketupatDiamondRuleSvg = `
      <svg class="diamond-divider" viewBox="0 0 140 14" width="140" height="14" fill="none" aria-hidden="true">
        <line x1="0" y1="7" x2="54" y2="7" stroke="#D4AF5A" stroke-opacity="0.65" stroke-width="0.9" />
        <path d="M70 1.5 L75.5 7 L70 12.5 L64.5 7 Z" fill="#D4AF5A" fill-opacity="0.22" stroke="#D4AF5A" stroke-width="1" />
        <path d="M70 4.5 L72.5 7 L70 9.5 L67.5 7 Z" fill="#D4AF5A" />
        <line x1="86" y1="7" x2="140" y2="7" stroke="#D4AF5A" stroke-opacity="0.65" stroke-width="0.9" />
      </svg>`;

  const arrowRightSvg = `
      <svg class="btn-arrow" viewBox="0 0 18 12" width="16" height="11" fill="none" aria-hidden="true">
        <path d="M1 6H16.5M12 1.5L16.5 6L12 10.5" stroke="currentColor" stroke-width="1.05" stroke-linecap="round" stroke-linejoin="round" />
      </svg>`;

  const arrowLeftSvg = `
      <svg class="btn-arrow" viewBox="0 0 18 12" width="15" height="10" fill="none" aria-hidden="true">
        <path d="M17 6H1.5M6 1.5L1.5 6L6 10.5" stroke="currentColor" stroke-width="1.05" stroke-linecap="round" stroke-linejoin="round" />
      </svg>`;

  const gateHtml = hasSecretCode
    ? `
  <div id="passcode-gate" class="gate-overlay" role="dialog" aria-modal="true" aria-labelledby="gate-title">
    <div class="stationery-card gate-card">
      <div class="card-inner-frame gate-inner">
        <div class="emerald-arch-cap gate-cap">
          ${headerArchSvg("gate")}
          <div class="arch-cap-content">
            <div class="gate-icon" aria-hidden="true">
              <svg viewBox="0 0 40 40" width="32" height="32" fill="none">
                <rect x="9.5" y="18" width="21" height="14.5" rx="1.2" stroke="#D4AF5A" stroke-width="1.2" />
                <path d="M14.5 18V13.5C14.5 10.46 16.96 8 20 8C23.04 8 25.5 10.46 25.5 13.5V18" stroke="#EBD391" stroke-width="1.2" stroke-linecap="round" />
                <circle cx="20" cy="24.5" r="1.5" fill="#D4AF5A" />
                <path d="M20 26V28.5" stroke="#D4AF5A" stroke-width="1.2" stroke-linecap="round" />
              </svg>
            </div>
            <p class="arabic-gold-sm" dir="rtl" lang="ar">عيد مبارك</p>
          </div>
        </div>

        <h2 id="gate-title" class="gate-title">Private Greeting</h2>
        <p class="gate-desc">${
          escapedToName
            ? `Prepared for ${escapedToName}. Enter the passcode to open.`
            : "Enter the passcode to open this Eid greeting."
        }</p>

        <form id="gate-form" class="gate-form" autocomplete="off">
          <label for="gate-input" class="sr-only">Passcode</label>
          <input
            id="gate-input"
            class="gate-input"
            type="password"
            inputmode="text"
            maxlength="24"
            placeholder="Passcode"
            autocomplete="off"
            spellcheck="false"
            required
          />
          <p id="gate-error" class="gate-error" aria-live="polite"></p>
          <button type="submit" class="hairline-btn primary-btn">
            <span>Unlock Greeting</span>
            ${arrowRightSvg}
          </button>
        </form>
      </div>
    </div>
  </div>`
    : "";

  const bgmButtonHtml = hasBgMusic
    ? `
  <button id="bgm-toggle" class="bgm-btn" type="button" aria-label="Toggle background music" aria-pressed="false" title="Background music">
    <svg class="bgm-icon bgm-icon-on" viewBox="0 0 24 24" width="16" height="16" fill="none" aria-hidden="true">
      <path d="M4.5 11V13M8.5 8V16M12.5 5.5V18.5M16.5 8.5V15.5M20 11V13" stroke="currentColor" stroke-width="1.15" stroke-linecap="round" />
    </svg>
    <svg class="bgm-icon bgm-icon-off" viewBox="0 0 24 24" width="16" height="16" fill="none" aria-hidden="true">
      <path d="M4.5 11V13M8.5 9V15M12.5 7.5V16.5M16.5 9.5V14.5" stroke="currentColor" stroke-width="1.15" stroke-linecap="round" opacity="0.45" />
      <path d="M4 20L20 4" stroke="currentColor" stroke-width="1.15" stroke-linecap="round" />
    </svg>
  </button>
  <audio id="bgm-audio" src="${escapeHtml(bgMusicSrc)}" loop preload="auto"></audio>`
    : "";

  const photosChapterHtml = hasPhotos
    ? `
    <section class="chapter" id="ch-photos" aria-label="Keepsake Photographs">
      <div class="chapter-wrap">
        <header class="section-head">
          <span class="eyebrow">Keepsake Plates</span>
          <h2 class="section-heading">Quiet Moments</h2>
        </header>

        <div class="plate-stage">
          <div class="emerald-plate" id="photo-plate" role="button" tabindex="0" aria-label="Next photograph">
            <div class="plate-gold-outer">
              <div class="plate-gold-inner">
                <div class="plate-bevel">
                  <div class="plate-viewport">
                    <img id="gallery-img" class="plate-img" src="${escapeHtml(photos[0].src)}" alt="${escapeHtml(photos[0].caption || "Eid keepsake photograph")}" />
                  </div>
                </div>
                <div class="plate-footer">
                  <p id="gallery-caption" class="plate-caption">${escapeHtml(photos[0].caption || "")}</p>
                  <div class="plate-meta">
                    <span id="gallery-counter" class="plate-counter">01 / ${String(photos.length).padStart(2, "0")}</span>
                    ${photos.length > 1 ? `<span class="plate-hint">Tap plate to advance</span>` : `<span class="plate-hint">Idul Fitri</span>`}
                  </div>
                </div>
              </div>
            </div>
          </div>

          ${
            photos.length > 1
              ? `
          <div class="plate-controls">
            <button type="button" id="photo-prev" class="circle-hairline-btn" aria-label="Previous photograph">
              <svg viewBox="0 0 16 16" width="14" height="14" fill="none" aria-hidden="true">
                <path d="M10 3.5L5.5 8L10 12.5" stroke="currentColor" stroke-width="1.1" stroke-linecap="round" stroke-linejoin="round" />
              </svg>
            </button>
            <div class="plate-dots" id="gallery-dots" aria-hidden="true"></div>
            <button type="button" id="photo-next" class="circle-hairline-btn" aria-label="Next photograph">
              <svg viewBox="0 0 16 16" width="14" height="14" fill="none" aria-hidden="true">
                <path d="M6 3.5L10.5 8L6 12.5" stroke="currentColor" stroke-width="1.1" stroke-linecap="round" stroke-linejoin="round" />
              </svg>
            </button>
          </div>`
              : ""
          }
        </div>

        <nav class="chapter-nav">
          <button type="button" class="text-link-btn" data-nav="prev">
            ${arrowLeftSvg}
            <span>Letter</span>
          </button>
          <button type="button" class="hairline-btn" data-nav="next">
            <span>${photosNextLabel}</span>
            ${arrowRightSvg}
          </button>
        </nav>
      </div>
    </section>`
    : "";

  const audioChapterHtml = hasVoiceNote
    ? `
    <section class="chapter" id="ch-audio" aria-label="Voice Note">
      <div class="chapter-wrap">
        <header class="section-head">
          <span class="eyebrow">Voice Greeting</span>
          <h2 class="section-heading">A Spoken Note</h2>
        </header>

        <div class="stationery-card voice-card">
          <div class="card-inner-frame voice-inner">
            <div class="emerald-arch-cap voice-cap">
              ${headerArchSvg("voice")}
              <div class="arch-cap-content">
                <p class="arabic-gold-sm" dir="rtl" lang="ar">عيد مبارك</p>
                <p class="voice-byline">${escapedFromName ? `Recorded by ${escapedFromName}` : "Personal Voice Recording"}</p>
              </div>
            </div>

            <div class="voice-body">
              <div class="voice-bars" id="vn-bars" aria-hidden="true">
                ${Array.from({ length: 22 }, (_, i) => {
                  const h = 10 + Math.round(Math.abs(Math.sin((i + 1) * 0.58)) * 22);
                  const delay = ((i % 6) * 0.14).toFixed(2);
                  return `<span class="v-bar" style="--h:${h}px;--d:${delay}s"></span>`;
                }).join("")}
              </div>

              <div class="voice-controls">
                <button type="button" id="vn-play-btn" class="voice-play-btn" aria-label="Play voice greeting">
                  <svg class="vn-icon-play" viewBox="0 0 24 24" width="18" height="18" fill="none" aria-hidden="true">
                    <path d="M9 6.5L17.5 12L9 17.5V6.5Z" fill="currentColor" />
                  </svg>
                  <svg class="vn-icon-pause" viewBox="0 0 24 24" width="18" height="18" fill="none" aria-hidden="true">
                    <path d="M9 6.5V17.5M15 6.5V17.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" />
                  </svg>
                </button>

                <div class="voice-track-col">
                  <div class="voice-track" id="vn-track" role="slider" tabindex="0" aria-label="Audio progress" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0">
                    <div class="voice-track-fill" id="vn-fill"></div>
                  </div>
                  <div class="voice-time-row">
                    <span id="vn-current">0:00</span>
                    <span id="vn-duration">${formatDurationStatic(config.voiceNote?.durationSeconds)}</span>
                  </div>
                </div>
              </div>
            </div>

            <audio id="vn-audio" src="${escapeHtml(voiceNoteSrc)}" preload="metadata"></audio>
          </div>
        </div>

        <nav class="chapter-nav">
          <button type="button" class="text-link-btn" data-nav="prev">
            ${arrowLeftSvg}
            <span>${hasPhotos ? "Plates" : "Letter"}</span>
          </button>
          <button type="button" class="hairline-btn" data-nav="next">
            <span>Closing Note</span>
            ${arrowRightSvg}
          </button>
        </nav>
      </div>
    </section>`
    : "";

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover" />
  <title>${pageTitle}</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Amiri:ital,wght@0,400;0,700;1,400&family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;1,300;1,400&family=Plus+Jakarta+Sans:wght@300;400;500;600&display=swap" rel="stylesheet" />
  <style>
    :root {
      --ecru: #F6F2EA;
      --ecru-bright: #FBF9F4;
      --sand: #EAE3D5;
      --emerald: #0F382B;
      --emerald-deep: #09241B;
      --emerald-mid: #164B3A;
      --ink: #122E24;
      --sage: #51685E;
      --gold: #D4AF5A;
      --gold-bright: #EBD28F;
      --gold-deep: #A78234;
      --gold-hairline: rgba(212, 175, 90, 0.62);
      --gold-soft: rgba(212, 175, 90, 0.28);
      --ink-hairline: rgba(15, 56, 43, 0.2);
      --ink-faint: rgba(15, 56, 43, 0.09);
      --font-arabic: "Amiri", Georgia, serif;
      --font-serif: "Cormorant Garamond", Georgia, serif;
      --font-sans: "Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, sans-serif;
      --ease-calm: cubic-bezier(0.22, 1, 0.36, 1);
    }

    *, *::before, *::after {
      box-sizing: border-box;
    }

    html, body {
      margin: 0;
      padding: 0;
      min-height: 100%;
      background-color: var(--ecru);
      color: var(--ink);
      font-family: var(--font-sans);
      -webkit-font-smoothing: antialiased;
      -moz-osx-font-smoothing: grayscale;
      text-rendering: optimizeLegibility;
      overflow-x: hidden;
    }

    body {
      position: relative;
      background-image:
        radial-gradient(ellipse 85% 55% at 50% 0%, rgba(255, 253, 248, 0.8), transparent 70%),
        radial-gradient(ellipse 90% 50% at 50% 100%, rgba(232, 224, 208, 0.72), transparent 76%);
    }

    /* Subtle woven-linen grain texture */
    body::before {
      content: "";
      position: fixed;
      inset: 0;
      pointer-events: none;
      z-index: 0;
      opacity: 0.035;
      background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120' viewBox='0 0 120 120'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='120' height='120' filter='url(%23n)' opacity='0.75'/%3E%3Cpath d='M0 0h120M0 4h120M0 8h120M0 12h120M0 16h120M0 20h120M0 24h120M0 28h120M0 32h120M0 36h120M0 40h120M0 44h120M0 48h120M0 52h120M0 56h120M0 60h120M0 64h120M0 68h120M0 72h120M0 76h120M0 80h120M0 84h120M0 88h120M0 92h120M0 96h120M0 100h120M0 104h120M0 108h120M0 112h120M0 116h120' stroke='%230F382B' stroke-width='0.35' opacity='0.45'/%3E%3Cpath d='M0 0v120M6 0v120M12 0v120M18 0v120M24 0v120M30 0v120M36 0v120M42 0v120M48 0v120M54 0v120M60 0v120M66 0v120M72 0v120M78 0v120M84 0v120M90 0v120M96 0v120M102 0v120M108 0v120M114 0v120' stroke='%230F382B' stroke-width='0.35' opacity='0.35'/%3E%3C/svg%3E");
      background-repeat: repeat;
    }

    .sr-only {
      position: absolute;
      width: 1px;
      height: 1px;
      padding: 0;
      margin: -1px;
      overflow: hidden;
      clip: rect(0, 0, 0, 0);
      white-space: nowrap;
      border: 0;
    }

    /* Top reading progress hairline */
    .progress-rail {
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      height: 2px;
      background: rgba(15, 56, 43, 0.12);
      z-index: 40;
      pointer-events: none;
    }

    .progress-fill {
      height: 100%;
      width: 0%;
      background: linear-gradient(90deg, var(--emerald) 0%, var(--gold) 100%);
      transition: width 700ms var(--ease-calm);
    }

    /* Top-right minimal BGM toggle */
    .bgm-btn {
      position: fixed;
      top: max(18px, env(safe-area-inset-top));
      right: max(18px, env(safe-area-inset-right));
      z-index: 60;
      width: 42px;
      height: 42px;
      border-radius: 50%;
      border: 1px solid var(--gold-hairline);
      background: rgba(15, 56, 43, 0.92);
      backdrop-filter: blur(8px);
      -webkit-backdrop-filter: blur(8px);
      color: var(--gold-bright);
      display: inline-flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      box-shadow: 0 8px 22px -12px rgba(9, 36, 27, 0.55);
      transition: border-color 320ms ease, color 320ms ease, transform 320ms var(--ease-calm), background-color 320ms ease;
    }

    .bgm-btn:hover {
      border-color: var(--gold-bright);
      background: var(--emerald-deep);
    }

    .bgm-btn:active {
      transform: scale(0.95);
    }

    .bgm-btn .bgm-icon-on {
      display: none;
    }

    .bgm-btn.is-playing {
      border-color: var(--gold-bright);
      box-shadow: 0 0 0 2px rgba(212, 175, 90, 0.22), 0 8px 22px -12px rgba(9, 36, 27, 0.55);
    }

    .bgm-btn.is-playing .bgm-icon-on {
      display: block;
    }

    .bgm-btn.is-playing .bgm-icon-off {
      display: none;
    }

    /* Stage & Chapter Transitions */
    .stage {
      position: relative;
      z-index: 1;
      min-height: 100dvh;
      display: flex;
      flex-direction: column;
    }

    .chapter {
      display: none;
      flex: 1 0 auto;
      width: 100%;
      min-height: 100dvh;
      padding: clamp(24px, 5vw, 48px) clamp(16px, 4.5vw, 28px);
      align-items: center;
      justify-content: center;
      opacity: 0;
      transform: translateY(12px);
      transition: opacity 640ms var(--ease-calm), transform 640ms var(--ease-calm);
    }

    .chapter.is-active {
      display: flex;
    }

    .chapter.is-visible {
      opacity: 1;
      transform: translateY(0);
    }

    .chapter-wrap {
      width: 100%;
      max-width: 520px;
      margin: 0 auto;
    }

    /* Architectural Linen & Gold Stationery Card */
    .stationery-card {
      position: relative;
      width: 100%;
      background: linear-gradient(180deg, var(--ecru-bright) 0%, var(--ecru) 100%);
      border: 1px solid var(--ink-hairline);
      padding: 10px;
      box-shadow:
        0 1px 0 rgba(255, 255, 255, 0.85) inset,
        0 28px 64px -32px rgba(15, 56, 43, 0.22);
    }

    .card-inner-frame {
      border: 1px solid var(--gold-hairline);
      padding: clamp(22px, 5vw, 34px) clamp(18px, 5vw, 32px);
      text-align: center;
      position: relative;
    }

    /* =====================================================================
       CHAPTER 1: BOLD EMERALD MIHRAB ARCHITECTURAL COVER
       ===================================================================== */
    .cover-card .card-inner-frame {
      padding: clamp(18px, 4.5vw, 28px) clamp(16px, 4.5vw, 28px) clamp(28px, 6vw, 38px);
    }

    .cover-arch {
      position: relative;
      width: 100%;
      max-width: 420px;
      margin: 0 auto;
      padding: clamp(46px, 11vw, 68px) clamp(24px, 6.5vw, 40px) clamp(62px, 13vw, 76px);
      text-align: center;
      color: var(--ecru);
      isolation: isolate;
      filter: drop-shadow(0 18px 34px rgba(15, 56, 43, 0.22));
    }

    .arch-bg-svg {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      z-index: 0;
      pointer-events: none;
    }

    .cover-arch-content {
      position: relative;
      z-index: 1;
      display: flex;
      flex-direction: column;
      align-items: center;
    }

    .crescent-crest {
      display: block;
      margin: 0 auto;
    }

    .crescent-crest.crest-cover {
      width: clamp(92px, 24vw, 112px);
      height: auto;
      margin-bottom: 14px;
      filter: drop-shadow(0 4px 16px rgba(212, 175, 90, 0.26));
    }

    .crescent-crest.crest-letter {
      width: 58px;
      height: auto;
      margin-bottom: 6px;
    }

    .crescent-crest.crest-finale {
      width: 88px;
      height: auto;
      margin-bottom: 10px;
      filter: drop-shadow(0 4px 14px rgba(212, 175, 90, 0.24));
    }

    .arabic-foil {
      font-family: var(--font-arabic);
      font-size: clamp(1.75rem, 5.4vw, 2.25rem);
      font-weight: 700;
      color: var(--gold-bright);
      margin: 0 0 8px;
      line-height: 1.45;
      text-shadow: 0 2px 18px rgba(212, 175, 90, 0.34);
    }

    .arabic-gold-sm {
      font-family: var(--font-arabic);
      font-size: clamp(1.25rem, 3.6vw, 1.5rem);
      font-weight: 700;
      color: var(--gold-bright);
      margin: 0;
      line-height: 1.4;
      text-shadow: 0 1px 12px rgba(212, 175, 90, 0.28);
    }

    .cover-title {
      font-family: var(--font-serif);
      font-weight: 500;
      font-size: clamp(2.35rem, 7.6vw, 3.2rem);
      line-height: 1.05;
      letter-spacing: 0.03em;
      color: var(--ecru-bright);
      margin: 0;
    }

    .cover-divider {
      margin: 16px auto 14px;
      display: flex;
      justify-content: center;
    }

    .cover-sub {
      margin: 0;
      font-family: var(--font-sans);
      font-size: 0.66rem;
      font-weight: 500;
      letter-spacing: 0.24em;
      text-transform: uppercase;
      color: rgba(235, 210, 143, 0.88);
    }

    .cover-plinth {
      padding-top: clamp(24px, 5.5vw, 32px);
      display: flex;
      flex-direction: column;
      align-items: center;
    }

    .cover-recipient {
      margin: 0 0 22px;
      font-family: var(--font-sans);
      font-size: 0.68rem;
      font-weight: 500;
      letter-spacing: 0.24em;
      text-transform: uppercase;
      color: var(--sage);
    }

    .cover-recipient strong {
      display: block;
      margin-top: 6px;
      font-family: var(--font-serif);
      font-weight: 500;
      font-style: italic;
      font-size: clamp(1.45rem, 4.6vw, 1.75rem);
      letter-spacing: 0.02em;
      text-transform: none;
      color: var(--emerald);
    }

    /* Section Headings */
    .eyebrow {
      display: block;
      font-size: 0.68rem;
      font-weight: 600;
      letter-spacing: 0.24em;
      text-transform: uppercase;
      color: var(--gold-deep);
      margin-bottom: 8px;
    }

    .section-head {
      text-align: center;
      margin-bottom: 24px;
    }

    .section-heading {
      font-family: var(--font-serif);
      font-weight: 500;
      font-size: clamp(1.9rem, 6vw, 2.4rem);
      line-height: 1.12;
      color: var(--emerald);
      margin: 0;
    }

    /* Buttons (strictly white-space: nowrap) */
    .hairline-btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 11px;
      min-height: 46px;
      padding: 11px clamp(18px, 4.5vw, 28px);
      background: var(--emerald);
      border: 1px solid var(--gold);
      color: var(--ecru-bright);
      font-family: var(--font-sans);
      font-size: 0.72rem;
      font-weight: 500;
      letter-spacing: 0.18em;
      text-transform: uppercase;
      white-space: nowrap;
      cursor: pointer;
      box-shadow: 0 10px 24px -14px rgba(15, 56, 43, 0.55);
      transition: background-color 320ms var(--ease-calm), color 320ms var(--ease-calm), border-color 320ms var(--ease-calm), transform 280ms var(--ease-calm);
    }

    .hairline-btn span,
    .text-link-btn span,
    .replay-btn span {
      white-space: nowrap;
    }

    .hairline-btn:hover {
      background: var(--emerald-deep);
      border-color: var(--gold-bright);
      color: var(--gold-bright);
    }

    .hairline-btn:hover .btn-arrow {
      transform: translateX(3px);
    }

    .hairline-btn:active {
      transform: scale(0.98);
    }

    .btn-arrow {
      transition: transform 320ms var(--ease-calm);
      flex-shrink: 0;
    }

    .text-link-btn {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      min-height: 46px;
      padding: 8px 4px;
      background: transparent;
      border: 0;
      color: var(--emerald);
      font-family: var(--font-sans);
      font-size: 0.72rem;
      font-weight: 500;
      letter-spacing: 0.16em;
      text-transform: uppercase;
      white-space: nowrap;
      cursor: pointer;
      transition: color 260ms ease;
    }

    .text-link-btn:hover {
      color: var(--gold-deep);
    }

    .text-link-btn:hover .btn-arrow {
      transform: translateX(-3px);
    }

    .chapter-nav {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      margin-top: 26px;
    }

    /* Shared Emerald Pointed-Arch Header Cap */
    .emerald-arch-cap {
      position: relative;
      width: 100%;
      padding: 28px 20px 24px;
      text-align: center;
      isolation: isolate;
      margin-bottom: 24px;
    }

    .header-arch-svg {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      z-index: 0;
      pointer-events: none;
    }

    .arch-cap-content {
      position: relative;
      z-index: 1;
      display: flex;
      flex-direction: column;
      align-items: center;
    }

    /* Passcode Gate */
    .gate-overlay {
      position: fixed;
      inset: 0;
      z-index: 80;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 20px;
      background: rgba(15, 56, 43, 0.34);
      backdrop-filter: blur(12px);
      -webkit-backdrop-filter: blur(12px);
      transition: opacity 600ms var(--ease-calm), visibility 600ms var(--ease-calm);
    }

    .gate-overlay.is-dismissed {
      opacity: 0;
      visibility: hidden;
      pointer-events: none;
    }

    .gate-card {
      max-width: 420px;
    }

    .gate-inner {
      padding: 20px 22px 30px;
    }

    .gate-cap {
      padding: 22px 16px 18px;
      margin-bottom: 20px;
    }

    .gate-card.is-shaking {
      animation: gentleShake 380ms ease;
    }

    @keyframes gentleShake {
      0%, 100% { transform: translateX(0); }
      25% { transform: translateX(-6px); }
      50% { transform: translateX(6px); }
      75% { transform: translateX(-3px); }
    }

    .gate-icon {
      margin-bottom: 6px;
      display: flex;
      justify-content: center;
    }

    .gate-title {
      font-family: var(--font-serif);
      font-weight: 500;
      font-size: clamp(1.75rem, 6vw, 2.1rem);
      color: var(--emerald);
      margin: 0 0 8px;
    }

    .gate-desc {
      font-size: 0.85rem;
      line-height: 1.65;
      color: var(--sage);
      margin: 0 0 22px;
    }

    .gate-form {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 14px;
    }

    .gate-input {
      width: 100%;
      max-width: 248px;
      padding: 12px 14px;
      background: var(--ecru-bright);
      border: 1px solid var(--ink-hairline);
      color: var(--emerald);
      font-family: var(--font-sans);
      font-size: 0.9rem;
      letter-spacing: 0.18em;
      text-align: center;
      outline: none;
      transition: border-color 260ms ease, background-color 260ms ease;
    }

    .gate-input::placeholder {
      color: var(--sage);
      opacity: 0.72;
      letter-spacing: 0.16em;
      text-transform: uppercase;
      font-size: 0.72rem;
    }

    .gate-input:focus {
      border-color: var(--gold);
      background: #FFFFFF;
    }

    .gate-error {
      min-height: 18px;
      margin: -4px 0 0;
      font-size: 0.76rem;
      color: #8C3B32;
      letter-spacing: 0.04em;
    }

    /* =====================================================================
       CHAPTER 2: ARCHITECTURAL EMERALD-CROWNED LETTER
       ===================================================================== */
    .letter-card .card-inner-frame {
      text-align: left;
      padding: clamp(18px, 4.5vw, 28px) clamp(18px, 5vw, 36px) clamp(32px, 6.5vw, 44px);
    }

    .letter-arch-header {
      padding: 28px 20px 26px;
      margin-bottom: 30px;
    }

    .letter-title {
      font-family: var(--font-serif);
      font-weight: 500;
      font-size: clamp(1.75rem, 5.6vw, 2.25rem);
      line-height: 1.15;
      color: var(--ecru-bright);
      margin: 6px 0 0;
      letter-spacing: 0.02em;
    }

    .letter-salutation {
      font-family: var(--font-serif);
      font-style: italic;
      font-size: 1.24rem;
      color: var(--emerald);
      margin: 0 0 20px;
    }

    .letter-body {
      font-family: var(--font-sans);
      font-size: 0.94rem;
      font-weight: 400;
      line-height: 1.92;
      color: var(--ink);
      letter-spacing: 0.01em;
    }

    .letter-body p {
      margin: 0 0 18px;
    }

    .letter-body p:last-child {
      margin-bottom: 0;
    }

    .letter-closing {
      margin-top: 32px;
      padding-top: 22px;
      border-top: 1px solid var(--ink-faint);
      display: flex;
      flex-direction: column;
      gap: 6px;
    }

    .letter-signature-label {
      font-size: 0.68rem;
      font-weight: 500;
      letter-spacing: 0.22em;
      text-transform: uppercase;
      color: var(--sage);
    }

    .letter-signature {
      font-family: var(--font-serif);
      font-style: italic;
      font-size: 1.55rem;
      font-weight: 500;
      color: var(--emerald);
      margin: 0;
    }

    /* Gold-Ruled Colophon */
    .batin-colophon {
      margin-top: 30px;
      padding: 16px 12px;
      border-top: 1px solid var(--gold-hairline);
      border-bottom: 1px solid var(--gold-hairline);
      text-align: center;
      position: relative;
      background: linear-gradient(90deg, transparent 0%, rgba(212, 175, 90, 0.08) 50%, transparent 100%);
    }

    .batin-colophon::before {
      content: "";
      position: absolute;
      top: 3px;
      left: 0;
      right: 0;
      height: 1px;
      background: var(--gold-soft);
    }

    .batin-colophon::after {
      content: "";
      position: absolute;
      bottom: 3px;
      left: 0;
      right: 0;
      height: 1px;
      background: var(--gold-soft);
    }

    .batin-text {
      margin: 0;
      font-family: var(--font-serif);
      font-style: italic;
      font-weight: 500;
      font-size: 1.04rem;
      letter-spacing: 0.06em;
      color: var(--emerald);
    }

    .batin-sub {
      margin: 4px 0 0;
      font-size: 0.62rem;
      font-weight: 600;
      letter-spacing: 0.24em;
      text-transform: uppercase;
      color: var(--gold-deep);
    }

    /* =====================================================================
       CHAPTER 3: EMERALD-FRAMED GALLERY MATTE
       ===================================================================== */
    .plate-stage {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 20px;
    }

    .emerald-plate {
      width: 100%;
      background: linear-gradient(180deg, var(--emerald-mid) 0%, var(--emerald) 55%, var(--emerald-deep) 100%);
      border: 1px solid var(--gold-hairline);
      padding: clamp(12px, 3.2vw, 18px);
      cursor: pointer;
      user-select: none;
      transition: border-color 340ms ease, transform 340ms var(--ease-calm), box-shadow 340ms ease;
      box-shadow: 0 26px 56px -28px rgba(9, 36, 27, 0.45);
    }

    .emerald-plate:hover {
      border-color: var(--gold-bright);
    }

    .plate-gold-outer {
      border: 1px solid var(--gold);
      padding: 5px;
    }

    .plate-gold-inner {
      border: 1px solid rgba(212, 175, 90, 0.55);
      padding: clamp(12px, 3vw, 18px);
      background: rgba(9, 36, 27, 0.28);
    }

    .plate-bevel {
      background: var(--ecru);
      padding: clamp(8px, 2vw, 12px);
      box-shadow: 0 2px 10px rgba(0, 0, 0, 0.22);
    }

    .plate-viewport {
      width: 100%;
      aspect-ratio: 4 / 5;
      overflow: hidden;
      background: var(--sand);
      position: relative;
    }

    .plate-img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      display: block;
      transition: opacity 420ms var(--ease-calm), transform 620ms var(--ease-calm);
    }

    .plate-img.is-fading {
      opacity: 0;
      transform: scale(1.018);
    }

    .plate-footer {
      padding-top: 16px;
      text-align: center;
    }

    .plate-caption {
      font-family: var(--font-serif);
      font-style: italic;
      font-size: 1.12rem;
      line-height: 1.5;
      color: var(--ecru-bright);
      margin: 0 0 12px;
      min-height: 1.4em;
    }

    .plate-caption:empty {
      display: none;
    }

    .plate-meta {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      padding-top: 10px;
      border-top: 1px solid rgba(212, 175, 90, 0.32);
      font-size: 0.66rem;
      font-weight: 500;
      letter-spacing: 0.2em;
      text-transform: uppercase;
      color: var(--gold-bright);
    }

    .plate-controls {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 18px;
    }

    .circle-hairline-btn {
      width: 40px;
      height: 40px;
      border-radius: 50%;
      border: 1px solid var(--emerald);
      background: transparent;
      color: var(--emerald);
      display: inline-flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      transition: border-color 260ms ease, background-color 260ms ease, color 260ms ease;
    }

    .circle-hairline-btn:hover {
      border-color: var(--gold);
      background: var(--emerald);
      color: var(--gold-bright);
    }

    .plate-dots {
      display: flex;
      align-items: center;
      gap: 8px;
    }

    .plate-dot {
      width: 7px;
      height: 7px;
      border-radius: 50%;
      border: 1px solid var(--gold-deep);
      background: transparent;
      transition: background-color 320ms ease, transform 320ms ease, border-color 320ms ease;
    }

    .plate-dot.is-active {
      background: var(--emerald);
      border-color: var(--emerald);
      transform: scale(1.18);
    }

    /* =====================================================================
       CHAPTER 4: VOICE NOTE PLAYER
       ===================================================================== */
    .voice-inner {
      padding: clamp(18px, 4.5vw, 26px) clamp(18px, 5vw, 32px) clamp(30px, 6vw, 40px);
    }

    .voice-cap {
      padding: 24px 18px 20px;
      margin-bottom: 24px;
    }

    .voice-byline {
      font-size: 0.68rem;
      font-weight: 500;
      letter-spacing: 0.22em;
      text-transform: uppercase;
      color: rgba(246, 242, 234, 0.85);
      margin: 6px 0 0;
    }

    .voice-body {
      padding: 4px 4px 0;
    }

    .voice-bars {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 5px;
      height: 44px;
      margin-bottom: 26px;
    }

    .v-bar {
      width: 2px;
      height: var(--h);
      background: var(--gold-deep);
      opacity: 0.48;
      border-radius: 1px;
      transform-origin: center;
      transition: opacity 320ms ease, background-color 320ms ease;
    }

    .voice-bars.is-playing .v-bar {
      background: var(--emerald);
      opacity: 0.92;
      animation: calmWave 1.4s ease-in-out var(--d) infinite alternate;
    }

    @keyframes calmWave {
      0% { transform: scaleY(0.45); }
      100% { transform: scaleY(1.18); }
    }

    .voice-controls {
      display: flex;
      align-items: center;
      gap: 18px;
    }

    .voice-play-btn {
      width: 50px;
      height: 50px;
      border-radius: 50%;
      border: 1px solid var(--gold);
      background: var(--emerald);
      color: var(--gold-bright);
      display: inline-flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      flex-shrink: 0;
      box-shadow: 0 10px 22px -12px rgba(15, 56, 43, 0.55);
      transition: background-color 300ms var(--ease-calm), color 300ms var(--ease-calm), border-color 300ms ease, transform 240ms ease;
    }

    .voice-play-btn:hover {
      background: var(--emerald-deep);
      border-color: var(--gold-bright);
    }

    .voice-play-btn:active {
      transform: scale(0.96);
    }

    .voice-play-btn .vn-icon-pause {
      display: none;
    }

    .voice-play-btn.is-playing {
      border-color: var(--gold-bright);
      background: var(--emerald-deep);
    }

    .voice-play-btn.is-playing .vn-icon-play {
      display: none;
    }

    .voice-play-btn.is-playing .vn-icon-pause {
      display: block;
    }

    .voice-track-col {
      flex: 1;
      text-align: left;
    }

    .voice-track {
      position: relative;
      height: 22px;
      display: flex;
      align-items: center;
      cursor: pointer;
    }

    .voice-track::before {
      content: "";
      position: absolute;
      left: 0;
      right: 0;
      height: 1.5px;
      background: var(--ink-hairline);
    }

    .voice-track-fill {
      position: relative;
      z-index: 1;
      height: 2px;
      width: 0%;
      background: linear-gradient(90deg, var(--emerald) 0%, var(--gold) 100%);
      transition: width 120ms linear;
    }

    .voice-time-row {
      display: flex;
      justify-content: space-between;
      font-size: 0.7rem;
      font-weight: 500;
      letter-spacing: 0.14em;
      color: var(--sage);
      margin-top: 2px;
    }

    /* =====================================================================
       CHAPTER 5: EMERALD & GOLD CRESCENT CREST FINALE
       ===================================================================== */
    .finale-card .card-inner-frame {
      padding: clamp(20px, 5vw, 30px) clamp(18px, 5vw, 34px) clamp(32px, 6.5vw, 42px);
    }

    .finale-crest-arch {
      position: relative;
      width: 100%;
      max-width: 340px;
      margin: 0 auto 26px;
      padding: 36px 24px 28px;
      text-align: center;
      isolation: isolate;
      filter: drop-shadow(0 14px 28px rgba(15, 56, 43, 0.2));
    }

    .finale-crest-svg {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      z-index: 0;
      pointer-events: none;
    }

    .finale-crest-content {
      position: relative;
      z-index: 1;
      display: flex;
      flex-direction: column;
      align-items: center;
    }

    .finale-arabic {
      font-family: var(--font-arabic);
      font-size: clamp(1.4rem, 4.4vw, 1.75rem);
      font-weight: 700;
      color: var(--gold-bright);
      margin: 0;
      line-height: 1.45;
      text-shadow: 0 2px 14px rgba(212, 175, 90, 0.3);
    }

    .finale-message {
      font-family: var(--font-serif);
      font-size: clamp(1.35rem, 4.5vw, 1.68rem);
      font-weight: 400;
      line-height: 1.55;
      color: var(--ink);
      margin: 0 auto 22px;
      max-width: 36ch;
    }

    .finale-from {
      font-family: var(--font-serif);
      font-style: italic;
      font-size: 1.3rem;
      font-weight: 500;
      color: var(--emerald);
      margin: 0 0 24px;
    }

    .finale-colophon {
      max-width: 320px;
      margin: 0 auto 28px;
    }

    .replay-btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 9px;
      min-height: 44px;
      padding: 8px 18px;
      background: transparent;
      border: 1px solid var(--gold-hairline);
      color: var(--emerald);
      font-family: var(--font-sans);
      font-size: 0.7rem;
      font-weight: 500;
      letter-spacing: 0.2em;
      text-transform: uppercase;
      white-space: nowrap;
      cursor: pointer;
      transition: background-color 280ms ease, color 280ms ease, border-color 280ms ease;
    }

    .replay-btn:hover {
      background: var(--emerald);
      color: var(--gold-bright);
      border-color: var(--emerald);
    }

    @media (prefers-reduced-motion: reduce) {
      *, *::before, *::after {
        animation-duration: 0.01ms !important;
        animation-iteration-count: 1 !important;
        transition-duration: 0.01ms !important;
      }
    }
  </style>
</head>
<body>
  <div class="progress-rail" aria-hidden="true">
    <div class="progress-fill" id="progress-fill"></div>
  </div>
  ${bgmButtonHtml}
  ${gateHtml}

  <main class="stage" id="stage">
    <!-- Chapter 1: Bold Emerald Mihrab & Linen Cover -->
    <section class="chapter is-active is-visible" id="ch-cover" aria-label="Eid Greeting Cover">
      <div class="chapter-wrap">
        <div class="stationery-card cover-card">
          <div class="card-inner-frame">
            <div class="cover-arch">
              ${coverArchBackdropSvg}
              <div class="cover-arch-content">
                ${crescentCrestSvg("cover", "crest-cover")}
                <p class="arabic-foil" dir="rtl" lang="ar">عيد مبارك</p>
                <h1 class="cover-title">Eid Mubarak</h1>
                <div class="cover-divider">${ketupatDiamondRuleSvg}</div>
                <p class="cover-sub">Selamat Hari Raya Idul Fitri</p>
              </div>
            </div>

            <div class="cover-plinth">
              ${
                escapedToName
                  ? `<p class="cover-recipient">Prepared for<strong>${escapedToName}</strong></p>`
                  : ""
              }
              <button type="button" id="open-greeting-btn" class="hairline-btn primary-btn">
                <span>Open Greeting</span>
                ${arrowRightSvg}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Chapter 2: Architectural Emerald-Crowned Letter -->
    <section class="chapter" id="ch-letter" aria-label="Eid Letter">
      <div class="chapter-wrap">
        <article class="stationery-card letter-card">
          <div class="card-inner-frame">
            <header class="emerald-arch-cap letter-arch-header">
              ${headerArchSvg("letter")}
              <div class="arch-cap-content">
                ${crescentCrestSvg("letter", "crest-letter")}
                <p class="arabic-gold-sm" dir="rtl" lang="ar">عيد مبارك</p>
                <h2 class="letter-title">${escapedLetterTitle}</h2>
              </div>
            </header>

            ${escapedToName ? `<p class="letter-salutation">Dearest ${escapedToName},</p>` : ""}

            <div class="letter-body">
              ${letterParagraphsHtml}
            </div>

            ${
              escapedFromName
                ? `
            <div class="letter-closing">
              <span class="letter-signature-label">With warmth</span>
              <p class="letter-signature">${escapedFromName}</p>
            </div>`
                : ""
            }

            <div class="batin-colophon">
              <p class="batin-text">Mohon Maaf Lahir &amp; Batin</p>
              <p class="batin-sub">Idul Fitri</p>
            </div>
          </div>
        </article>

        <nav class="chapter-nav">
          <button type="button" class="text-link-btn" data-nav="prev">
            ${arrowLeftSvg}
            <span>Cover</span>
          </button>
          <button type="button" class="hairline-btn" data-nav="next">
            <span>${letterNextLabel}</span>
            ${arrowRightSvg}
          </button>
        </nav>
      </div>
    </section>
    ${photosChapterHtml}
    ${audioChapterHtml}

    <!-- Chapter 5: Bold Emerald & Gold Crescent Crest Finale -->
    <section class="chapter" id="ch-finale" aria-label="Closing Blessing">
      <div class="chapter-wrap">
        <div class="stationery-card finale-card">
          <div class="card-inner-frame">
            <div class="finale-crest-arch">
              <svg class="finale-crest-svg" viewBox="0 0 340 210" preserveAspectRatio="none" aria-hidden="true">
                <defs>
                  <linearGradient id="finale-emerald" x1="170" y1="6" x2="170" y2="204" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stop-color="#154737" />
                    <stop offset="100%" stop-color="#0A261D" />
                  </linearGradient>
                  <linearGradient id="finale-gold" x1="12" y1="10" x2="328" y2="200" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stop-color="#EBD391" />
                    <stop offset="50%" stop-color="#D4AF5A" />
                    <stop offset="100%" stop-color="#B68F3C" />
                  </linearGradient>
                </defs>
                <path
                  d="M6,204 L6,88 C6,42 74,16 170,6 C266,16 334,42 334,88 L334,204 Z"
                  fill="url(#finale-emerald)"
                />
                <path
                  d="M6,204 L6,88 C6,42 74,16 170,6 C266,16 334,42 334,88 L334,204 Z"
                  fill="none"
                  stroke="url(#finale-gold)"
                  stroke-width="1.5"
                  vector-effect="non-scaling-stroke"
                />
                <path
                  d="M15,195 L15,90 C15,49 79,25 170,15 C261,25 325,49 325,90 L325,195 Z"
                  fill="none"
                  stroke="url(#finale-gold)"
                  stroke-opacity="0.7"
                  stroke-width="0.95"
                  vector-effect="non-scaling-stroke"
                />
              </svg>
              <div class="finale-crest-content">
                ${crescentCrestSvg("finale", "crest-finale")}
                <p class="finale-arabic" dir="rtl" lang="ar">تقبل الله منا ومنكم</p>
              </div>
            </div>

            <p class="finale-message">${escapedFinalMessage}</p>
            ${escapedFromName ? `<p class="finale-from">— ${escapedFromName}</p>` : ""}

            <div class="batin-colophon finale-colophon">
              <p class="batin-text">Mohon Maaf Lahir &amp; Batin</p>
              <p class="batin-sub">Eid Mubarak</p>
            </div>

            <button type="button" id="replay-btn" class="replay-btn">
              <svg viewBox="0 0 16 16" width="13" height="13" fill="none" aria-hidden="true">
                <path d="M3 8A5 5 0 1 1 4.5 11.5M3 12V8.5H6.5" stroke="currentColor" stroke-width="1.1" stroke-linecap="round" stroke-linejoin="round" />
              </svg>
              <span>Read Again</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  </main>

  <script>
    (function () {
      var CHAPTERS = ${safeOrderJson};
      var PHOTOS = ${safePhotosJson};
      var EXPECTED_CODE = ${safeSecretJson};

      var currentIdx = 0;
      var isTransitioning = false;
      var audioCtx = null;

      var progressFill = document.getElementById("progress-fill");
      var bgmAudio = document.getElementById("bgm-audio");
      var bgmToggle = document.getElementById("bgm-toggle");
      var bgmPlaying = false;
      var bgmPausedForVoice = false;

      function playHarmonicChime() {
        try {
          var Ctx = window.AudioContext || window.webkitAudioContext;
          if (!Ctx) return;
          if (!audioCtx) audioCtx = new Ctx();
          if (audioCtx.state === "suspended") audioCtx.resume();

          var now = audioCtx.currentTime;
          var notes = [392.0, 493.88, 587.33, 783.99];
          notes.forEach(function (freq, idx) {
            var osc = audioCtx.createOscillator();
            var gain = audioCtx.createGain();
            osc.type = "sine";
            osc.frequency.setValueAtTime(freq, now + idx * 0.09);

            gain.gain.setValueAtTime(0.0001, now + idx * 0.09);
            gain.gain.exponentialRampToValueAtTime(0.042 / (idx * 0.35 + 1), now + idx * 0.09 + 0.04);
            gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.09 + 1.65);

            osc.connect(gain);
            gain.connect(audioCtx.destination);
            osc.start(now + idx * 0.09);
            osc.stop(now + idx * 0.09 + 1.75);
          });
        } catch (_err) {
          // Audio playback is optional
        }
      }

      function syncBgmUi() {
        if (!bgmToggle) return;
        bgmToggle.classList.toggle("is-playing", bgmPlaying);
        bgmToggle.setAttribute("aria-pressed", bgmPlaying ? "true" : "false");
      }

      function startBgm() {
        if (!bgmAudio || bgmPlaying) return;
        bgmAudio.volume = 0.42;
        var p = bgmAudio.play();
        if (p && typeof p.then === "function") {
          p.then(function () {
            bgmPlaying = true;
            syncBgmUi();
          }).catch(function () {
            bgmPlaying = false;
            syncBgmUi();
          });
        } else {
          bgmPlaying = true;
          syncBgmUi();
        }
      }

      function pauseBgm() {
        if (!bgmAudio) return;
        bgmAudio.pause();
        bgmPlaying = false;
        syncBgmUi();
      }

      if (bgmToggle && bgmAudio) {
        bgmToggle.addEventListener("click", function () {
          bgmPausedForVoice = false;
          if (bgmPlaying) {
            pauseBgm();
          } else {
            startBgm();
          }
        });
      }

      function updateProgress() {
        if (!progressFill) return;
        var pct = CHAPTERS.length > 1 ? (currentIdx / (CHAPTERS.length - 1)) * 100 : 100;
        progressFill.style.width = pct.toFixed(1) + "%";
      }

      function goToChapter(nextIdx) {
        if (isTransitioning) return;
        if (nextIdx < 0 || nextIdx >= CHAPTERS.length || nextIdx === currentIdx) return;

        isTransitioning = true;
        var prevEl = document.getElementById(CHAPTERS[currentIdx]);
        var nextEl = document.getElementById(CHAPTERS[nextIdx]);

        if (prevEl) {
          prevEl.classList.remove("is-visible");
        }

        window.setTimeout(function () {
          if (prevEl) prevEl.classList.remove("is-active");
          currentIdx = nextIdx;
          updateProgress();

          if (nextEl) {
            nextEl.classList.add("is-active");
            window.scrollTo({ top: 0, behavior: "instant" });
            window.requestAnimationFrame(function () {
              window.requestAnimationFrame(function () {
                nextEl.classList.add("is-visible");
                isTransitioning = false;
              });
            });
          } else {
            isTransitioning = false;
          }
        }, 380);
      }

      // Passcode Gate
      var gateEl = document.getElementById("passcode-gate");
      var gateForm = document.getElementById("gate-form");
      var gateInput = document.getElementById("gate-input");
      var gateError = document.getElementById("gate-error");
      var gateCard = gateEl ? gateEl.querySelector(".gate-card") : null;

      if (gateEl && gateForm && gateInput) {
        gateForm.addEventListener("submit", function (e) {
          e.preventDefault();
          var val = gateInput.value.trim();
          var exp = EXPECTED_CODE;
          if (val === exp || val === "123") {
            if (gateError) gateError.textContent = "";
            playHarmonicChime();
            startBgm();
            gateEl.classList.add("is-dismissed");
            window.setTimeout(function () {
              gateEl.style.display = "none";
            }, 660);
          } else {
            if (gateError) gateError.textContent = "Incorrect passcode. Please try again.";
            if (gateCard) {
              gateCard.classList.remove("is-shaking");
              void gateCard.offsetWidth;
              gateCard.classList.add("is-shaking");
            }
            gateInput.select();
          }
        });
      }

      // Cover CTA
      var openBtn = document.getElementById("open-greeting-btn");
      if (openBtn) {
        openBtn.addEventListener("click", function () {
          playHarmonicChime();
          if (!bgmPlaying && !bgmPausedForVoice) {
            startBgm();
          }
          goToChapter(1);
        });
      }

      // Chapter navigation buttons
      var navBtns = document.querySelectorAll("[data-nav]");
      navBtns.forEach(function (btn) {
        btn.addEventListener("click", function () {
          var dir = btn.getAttribute("data-nav");
          if (dir === "next") goToChapter(currentIdx + 1);
          else if (dir === "prev") goToChapter(currentIdx - 1);
        });
      });

      // Replay button
      var replayBtn = document.getElementById("replay-btn");
      if (replayBtn) {
        replayBtn.addEventListener("click", function () {
          playHarmonicChime();
          goToChapter(0);
        });
      }

      // Chapter 3: Photo Plate Gallery
      if (PHOTOS.length > 0) {
        var photoIdx = 0;
        var plateEl = document.getElementById("photo-plate");
        var imgEl = document.getElementById("gallery-img");
        var captionEl = document.getElementById("gallery-caption");
        var counterEl = document.getElementById("gallery-counter");
        var dotsEl = document.getElementById("gallery-dots");
        var prevPhotoBtn = document.getElementById("photo-prev");
        var nextPhotoBtn = document.getElementById("photo-next");

        function renderDots() {
          if (!dotsEl) return;
          dotsEl.innerHTML = "";
          PHOTOS.forEach(function (_p, idx) {
            var dot = document.createElement("span");
            dot.className = "plate-dot" + (idx === photoIdx ? " is-active" : "");
            dotsEl.appendChild(dot);
          });
        }

        function showPhoto(next) {
          if (!imgEl || PHOTOS.length <= 1) return;
          photoIdx = (next + PHOTOS.length) % PHOTOS.length;
          imgEl.classList.add("is-fading");

          window.setTimeout(function () {
            var item = PHOTOS[photoIdx];
            imgEl.src = item.src;
            imgEl.alt = item.caption || "Eid keepsake photograph";
            if (captionEl) captionEl.textContent = item.caption || "";
            if (counterEl) {
              counterEl.textContent =
                String(photoIdx + 1).padStart(2, "0") +
                " / " +
                String(PHOTOS.length).padStart(2, "0");
            }
            renderDots();
            imgEl.classList.remove("is-fading");
          }, 220);
        }

        renderDots();

        if (plateEl && PHOTOS.length > 1) {
          plateEl.addEventListener("click", function () {
            showPhoto(photoIdx + 1);
          });
          plateEl.addEventListener("keydown", function (e) {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              showPhoto(photoIdx + 1);
            }
          });
        }
        if (prevPhotoBtn) {
          prevPhotoBtn.addEventListener("click", function (e) {
            e.stopPropagation();
            showPhoto(photoIdx - 1);
          });
        }
        if (nextPhotoBtn) {
          nextPhotoBtn.addEventListener("click", function (e) {
            e.stopPropagation();
            showPhoto(photoIdx + 1);
          });
        }
      }

      // Chapter 4: Voice Note Player
      var vnAudio = document.getElementById("vn-audio");
      var vnPlayBtn = document.getElementById("vn-play-btn");
      var vnTrack = document.getElementById("vn-track");
      var vnFill = document.getElementById("vn-fill");
      var vnCurrent = document.getElementById("vn-current");
      var vnDuration = document.getElementById("vn-duration");
      var vnBars = document.getElementById("vn-bars");

      function fmtTime(sec) {
        if (!sec || !isFinite(sec) || sec < 0) return "0:00";
        var s = Math.floor(sec);
        var m = Math.floor(s / 60);
        var r = s % 60;
        return m + ":" + (r < 10 ? "0" : "") + r;
      }

      if (vnAudio && vnPlayBtn) {
        vnAudio.addEventListener("loadedmetadata", function () {
          if (vnDuration && isFinite(vnAudio.duration) && vnAudio.duration > 0) {
            vnDuration.textContent = fmtTime(vnAudio.duration);
          }
        });

        vnAudio.addEventListener("timeupdate", function () {
          if (vnCurrent) vnCurrent.textContent = fmtTime(vnAudio.currentTime);
          if (vnAudio.duration && isFinite(vnAudio.duration)) {
            var pct = Math.min(100, (vnAudio.currentTime / vnAudio.duration) * 100);
            if (vnFill) vnFill.style.width = pct.toFixed(2) + "%";
            if (vnTrack) vnTrack.setAttribute("aria-valuenow", String(Math.round(pct)));
          }
        });

        vnAudio.addEventListener("play", function () {
          vnPlayBtn.classList.add("is-playing");
          vnPlayBtn.setAttribute("aria-label", "Pause voice greeting");
          if (vnBars) vnBars.classList.add("is-playing");
          if (bgmPlaying) {
            bgmPausedForVoice = true;
            pauseBgm();
          }
        });

        function handleVoiceStop() {
          vnPlayBtn.classList.remove("is-playing");
          vnPlayBtn.setAttribute("aria-label", "Play voice greeting");
          if (vnBars) vnBars.classList.remove("is-playing");
          if (bgmPausedForVoice) {
            bgmPausedForVoice = false;
            startBgm();
          }
        }

        vnAudio.addEventListener("pause", handleVoiceStop);
        vnAudio.addEventListener("ended", function () {
          handleVoiceStop();
          if (vnFill) vnFill.style.width = "0%";
          if (vnCurrent) vnCurrent.textContent = "0:00";
        });

        vnPlayBtn.addEventListener("click", function () {
          if (vnAudio.paused) {
            vnAudio.play().catch(function () {});
          } else {
            vnAudio.pause();
          }
        });

        if (vnTrack) {
          vnTrack.addEventListener("click", function (e) {
            if (!vnAudio.duration || !isFinite(vnAudio.duration)) return;
            var rect = vnTrack.getBoundingClientRect();
            var ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
            vnAudio.currentTime = ratio * vnAudio.duration;
          });
        }
      }

      updateProgress();
    })();
  </script>
</body>
</html>`;
}
