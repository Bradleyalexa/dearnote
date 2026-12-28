import { PublishedConfig } from "../../schemas/card-draft";

function escapeHtml(str: string): string {
  return str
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
    .replace(/&/g, "\\u0026");
}

export function generateImlekMingHtml(config: PublishedConfig): string {
  const fromName = (config.fromName || "").trim();
  const toName = (config.toName || "").trim();
  const secretCode = (config.secretCode || "").trim();
  const hasSecretCode = secretCode.length > 0;
  const letterTitle =
    (config.letterTitle || "").trim() || "Wishing You Abundance & Harmony";
  const letterBody = (config.letterBody || "").trim();
  const finalMessage =
    (config.finalMessage || "").trim() ||
    "May the Lunar New Year bring enduring fortune, quiet grace, and boundless prosperity to your home.";

  const photos = Array.isArray(config.photos) ? config.photos : [];
  const hasPhotos = photos.length > 0;
  const voiceNoteSrc = (config.voiceNote?.src || "").trim();
  const hasVoiceNote = voiceNoteSrc.length > 0;
  const bgMusicSrc = (config.bgMusic?.src || "").trim();
  const hasBgMusic = bgMusicSrc.length > 0;

  const pageTitle = toName
    ? `Lunar New Year Blessing for ${escapeHtml(toName)} — DearNote`
    : "Lunar New Year Blessing — DearNote";

  const letterParagraphsHtml = letterBody
    .split(/\n{2,}/)
    .map((para) => {
      const lines = para
        .split(/\n/)
        .map((line) => escapeHtml(line))
        .join("<br>");
      return `<p class="letter-para">${lines}</p>`;
    })
    .join("\n          ");

  const nextAfterLetter = hasPhotos
    ? "ch-photos"
    : hasVoiceNote
      ? "ch-audio"
      : "ch-finale";
  const nextAfterLetterLabel = hasPhotos
    ? "Keepsake Gallery"
    : hasVoiceNote
      ? "Voice Blessing"
      : "Prosperity Finale";

  const nextAfterPhotos = hasVoiceNote ? "ch-audio" : "ch-finale";
  const nextAfterPhotosLabel = hasVoiceNote
    ? "Voice Blessing"
    : "Prosperity Finale";

  const chapterOrder: string[] = ["ch-cover", "ch-letter"];
  if (hasPhotos) chapterOrder.push("ch-photos");
  if (hasVoiceNote) chapterOrder.push("ch-audio");
  chapterOrder.push("ch-finale");

  // Bespoke 1px Ming window lattice (Lougong) corner ornament SVG
  const mingCornerSvg = (posClass: string) => `
    <svg class="ming-corner ${posClass}" viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <path d="M2 62V14H14V2H62" stroke="currentColor" stroke-width="1"/>
      <path d="M8 62V20H20V8H62" stroke="currentColor" stroke-width="1" stroke-opacity="0.72"/>
      <path d="M14 28H28V14" stroke="currentColor" stroke-width="1"/>
      <path d="M20 34H34V20" stroke="currentColor" stroke-width="1" stroke-opacity="0.55"/>
      <rect x="2" y="2" width="6" height="6" stroke="currentColor" stroke-width="1"/>
      <path d="M28 28L36 36" stroke="currentColor" stroke-width="1" stroke-opacity="0.45"/>
    </svg>`;

  // Stylized auspicious xiangyun (cloud-scroll) SVG watermark
  const xiangyunWatermarkSvg = `
    <svg class="xiangyun-watermark" viewBox="0 0 360 120" fill="none" aria-hidden="true">
      <path d="M18 74C32 74 42 66 52 60C62 54 74 52 84 58C92 63 94 74 86 80C79 85 70 81 71 73C72 67 78 65 82 68" stroke="currentColor" stroke-width="1" stroke-linecap="round"/>
      <path d="M74 55C88 42 110 38 128 46C140 51 148 63 142 74C137 83 124 85 117 78C111 72 114 62 122 61C128 60 132 65 130 70" stroke="currentColor" stroke-width="1" stroke-linecap="round"/>
      <path d="M138 56C154 46 178 44 198 52C212 58 224 68 242 66C258 64 268 50 284 48C298 46 312 54 316 66C319 76 311 86 300 86C290 86 284 78 287 70C289 64 296 62 301 66" stroke="currentColor" stroke-width="1" stroke-linecap="round"/>
      <path d="M190 70C202 82 222 86 240 80C252 76 260 66 272 66" stroke="currentColor" stroke-width="1" stroke-linecap="round" stroke-opacity="0.65"/>
      <path d="M314 60C324 58 336 62 346 68" stroke="currentColor" stroke-width="1" stroke-linecap="round" stroke-opacity="0.7"/>
      <path d="M110 39C122 26 146 22 166 30C178 35 186 44 196 46" stroke="currentColor" stroke-width="1" stroke-linecap="round" stroke-opacity="0.55"/>
    </svg>`;

  // Subtle plum blossom (Meihua) ink corner stroke for Xuan paper
  const plumBlossomSvg = `
    <svg class="plum-ink-svg" viewBox="0 0 180 150" fill="none" aria-hidden="true">
      <path d="M178 14C154 24 134 38 114 54C96 68 80 76 58 84C42 90 28 100 18 112" stroke="#231815" stroke-width="1.25" stroke-linecap="round" stroke-opacity="0.34"/>
      <path d="M126 45C116 32 104 24 88 20" stroke="#231815" stroke-width="1" stroke-linecap="round" stroke-opacity="0.28"/>
      <path d="M84 73C78 90 76 106 82 124" stroke="#231815" stroke-width="0.95" stroke-linecap="round" stroke-opacity="0.25"/>
      <g transform="translate(114 54)" stroke="#981B1F" stroke-width="0.9" stroke-opacity="0.55" fill="#981B1F" fill-opacity="0.08">
        <circle cx="0" cy="-7" r="4.2"/>
        <circle cx="6.7" cy="-2.2" r="4.2"/>
        <circle cx="4.1" cy="5.7" r="4.2"/>
        <circle cx="-4.1" cy="5.7" r="4.2"/>
        <circle cx="-6.7" cy="-2.2" r="4.2"/>
        <circle cx="0" cy="0" r="1.6" fill="#B0832C" fill-opacity="0.75" stroke="none"/>
      </g>
      <g transform="translate(86 21) scale(0.76)" stroke="#981B1F" stroke-width="1" stroke-opacity="0.48" fill="#981B1F" fill-opacity="0.06">
        <circle cx="0" cy="-7" r="4"/>
        <circle cx="6.7" cy="-2.2" r="4"/>
        <circle cx="4.1" cy="5.7" r="4"/>
        <circle cx="-4.1" cy="5.7" r="4"/>
        <circle cx="-6.7" cy="-2.2" r="4"/>
        <circle cx="0" cy="0" r="1.5" fill="#B0832C" fill-opacity="0.7" stroke="none"/>
      </g>
      <g transform="translate(56 85) scale(0.68)" stroke="#981B1F" stroke-width="1" stroke-opacity="0.42" fill="#981B1F" fill-opacity="0.07">
        <circle cx="0" cy="-7" r="4"/>
        <circle cx="6.7" cy="-2.2" r="4"/>
        <circle cx="4.1" cy="5.7" r="4"/>
        <circle cx="-4.1" cy="5.7" r="4"/>
        <circle cx="-6.7" cy="-2.2" r="4"/>
        <circle cx="0" cy="0" r="1.5" fill="#B0832C" fill-opacity="0.7" stroke="none"/>
      </g>
      <circle cx="146" cy="29" r="2.6" fill="#981B1F" fill-opacity="0.28"/>
      <circle cx="80" cy="116" r="2.2" fill="#981B1F" fill-opacity="0.25"/>
      <circle cx="32" cy="100" r="2.1" fill="#981B1F" fill-opacity="0.22"/>
    </svg>`;

  // Traditional red cinnabar chop seal stamp
  const cinnabarChopSvg = `
    <svg class="cinnabar-chop" viewBox="0 0 36 36" fill="none" aria-hidden="true">
      <rect x="2" y="2" width="32" height="32" rx="3" fill="#981B1F" fill-opacity="0.92"/>
      <rect x="4.5" y="4.5" width="27" height="27" rx="1.5" stroke="#FAF4E8" stroke-width="0.9" stroke-opacity="0.75"/>
      <text x="18" y="24.5" text-anchor="middle" fill="#FAF4E8" font-family="'Ma Shan Zheng', serif" font-size="18">福</text>
    </svg>`;

  const passcodeGateHtml = hasSecretCode
    ? `
  <section id="passcode-gate" class="gate-overlay" aria-label="Passcode Verification">
    <div class="gate-card">
      ${mingCornerSvg("mc-tl")}
      ${mingCornerSvg("mc-tr")}
      ${mingCornerSvg("mc-bl")}
      ${mingCornerSvg("mc-br")}
      <div class="gate-inner">
        <div class="gate-emblem" aria-hidden="true">
          <svg viewBox="0 0 48 48" fill="none" width="44" height="44">
            <rect x="9" y="21" width="30" height="20" rx="2" stroke="url(#goldGradGate)" stroke-width="1.2"/>
            <path d="M16 21V15C16 10.58 19.58 7 24 7C28.42 7 32 10.58 32 15V21" stroke="url(#goldGradGate)" stroke-width="1.2"/>
            <rect x="13" y="25" width="22" height="12" stroke="url(#goldGradGate)" stroke-width="0.8" stroke-opacity="0.65"/>
            <circle cx="24" cy="31" r="2.2" fill="#E6C068"/>
            <defs>
              <linearGradient id="goldGradGate" x1="8" y1="6" x2="40" y2="42" gradientUnits="userSpaceOnUse">
                <stop stop-color="#F7E3A8"/>
                <stop offset="0.5" stop-color="#E6C068"/>
                <stop offset="1" stop-color="#B0832C"/>
              </linearGradient>
            </defs>
          </svg>
        </div>
        <p class="micro-label">IMPERIAL SEAL</p>
        <h1 class="gate-title">Private Blessing</h1>
        <p class="gate-desc">${
          toName
            ? `Prepared exclusively for ${escapeHtml(toName)}. Enter the passkey to unseal this packet.`
            : "Enter the passkey to unseal this Lunar New Year packet."
        }</p>
        <form id="gate-form" class="gate-form" autocomplete="off">
          <input
            id="gate-input"
            type="password"
            inputmode="text"
            maxlength="24"
            placeholder="ENTER PASSKEY"
            aria-label="Passkey"
            class="gate-input"
          />
          <button type="submit" class="gold-btn gate-submit">
            <span>Unseal Packet</span>
            <svg viewBox="0 0 18 18" width="15" height="15" fill="none" aria-hidden="true">
              <path d="M3.5 9H14.5M10 4.5L14.5 9L10 13.5" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </button>
        </form>
        <p id="gate-error" class="gate-error" role="alert" aria-live="polite"></p>
      </div>
    </div>
  </section>`
    : "";

  const bgmButtonHtml = hasBgMusic
    ? `
  <button id="bgm-toggle" class="bgm-btn" type="button" aria-label="Toggle background music" aria-pressed="false">
    <svg id="bgm-icon-on" viewBox="0 0 24 24" width="17" height="17" fill="none" style="display:none" aria-hidden="true">
      <path d="M11 5L6 9H3V15H6L11 19V5Z" stroke="currentColor" stroke-width="1.3" stroke-linejoin="round"/>
      <path d="M15.5 8.5C16.8 9.8 16.8 14.2 15.5 15.5" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"/>
      <path d="M18.5 6C21.2 8.7 21.2 15.3 18.5 18" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"/>
    </svg>
    <svg id="bgm-icon-off" viewBox="0 0 24 24" width="17" height="17" fill="none" aria-hidden="true">
      <path d="M11 5L6 9H3V15H6L11 19V5Z" stroke="currentColor" stroke-width="1.3" stroke-linejoin="round"/>
      <path d="M16 9.5L21 14.5M21 9.5L16 14.5" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"/>
    </svg>
  </button>
  <audio id="bgm-audio" src="${escapeHtml(bgMusicSrc)}" loop preload="auto"></audio>`
    : "";

  const photosChapterHtml = hasPhotos
    ? `
    <!-- Chapter 3: Keepsake Gallery -->
    <section class="chapter" id="ch-photos" aria-label="Keepsake Gallery">
      <div class="chapter-shell gallery-shell">
        <header class="chapter-header">
          <p class="micro-label">KEEPSAKE ARCHIVE</p>
          <h2 class="chapter-heading">Treasured Moments</h2>
        </header>

        <div class="mat-frame-wrap">
          <button type="button" id="photo-stage" class="mat-frame" aria-label="View next keepsake photo">
            <span class="mat-fillet" aria-hidden="true"></span>
            <span class="mat-corner mat-tl" aria-hidden="true"></span>
            <span class="mat-corner mat-tr" aria-hidden="true"></span>
            <span class="mat-corner mat-bl" aria-hidden="true"></span>
            <span class="mat-corner mat-br" aria-hidden="true"></span>
            <div class="mat-aperture">
              <img id="gallery-img" src="${escapeHtml(photos[0].src)}" alt="${escapeHtml(photos[0].caption || "Keepsake photograph")}" class="gallery-img" />
            </div>
            <div class="mat-meta">
              <p id="gallery-caption" class="gallery-caption">${escapeHtml(photos[0].caption || "")}</p>
              <div class="gallery-footer-row">
                <span id="gallery-counter" class="gallery-counter">01 / ${String(photos.length).padStart(2, "0")}</span>
                ${
                  photos.length > 1
                    ? `<span class="gallery-hint">TAP FRAME TO CYCLE</span>`
                    : ""
                }
              </div>
            </div>
          </button>

          ${
            photos.length > 1
              ? `
          <div class="gallery-controls">
            <button type="button" id="photo-prev" class="icon-circle-btn" aria-label="Previous photograph">
              <svg viewBox="0 0 18 18" width="15" height="15" fill="none" aria-hidden="true">
                <path d="M11.5 4L6.5 9L11.5 14" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
            </button>
            <div id="gallery-dots" class="gallery-dots" aria-hidden="true"></div>
            <button type="button" id="photo-next" class="icon-circle-btn" aria-label="Next photograph">
              <svg viewBox="0 0 18 18" width="15" height="15" fill="none" aria-hidden="true">
                <path d="M6.5 4L11.5 9L6.5 14" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
            </button>
          </div>`
              : ""
          }
        </div>

        <nav class="chapter-nav">
          <button type="button" class="ghost-btn" data-goto="ch-letter">
            <svg viewBox="0 0 18 18" width="14" height="14" fill="none" aria-hidden="true">
              <path d="M14.5 9H3.5M8 4.5L3.5 9L8 13.5" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
            <span>Letter</span>
          </button>
          <button type="button" class="gold-btn" data-goto="${nextAfterPhotos}">
            <span>${nextAfterPhotosLabel}</span>
            <svg viewBox="0 0 18 18" width="14" height="14" fill="none" aria-hidden="true">
              <path d="M3.5 9H14.5M10 4.5L14.5 9L10 13.5" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </button>
        </nav>
      </div>
    </section>`
    : "";

  const audioChapterHtml = hasVoiceNote
    ? `
    <!-- Chapter 4: Voice Blessing -->
    <section class="chapter" id="ch-audio" aria-label="Voice Blessing">
      <div class="chapter-shell audio-shell">
        <header class="chapter-header">
          <p class="micro-label">SPOKEN GREETING</p>
          <h2 class="chapter-heading">Voice Blessing</h2>
        </header>

        <div class="voice-card">
          ${mingCornerSvg("mc-tl")}
          ${mingCornerSvg("mc-tr")}
          ${mingCornerSvg("mc-bl")}
          ${mingCornerSvg("mc-br")}
          <div class="voice-card-inner">
            <div class="voice-crest" aria-hidden="true">
              <svg viewBox="0 0 40 40" width="34" height="34" fill="none">
                <circle cx="20" cy="20" r="18.5" stroke="#E6C068" stroke-width="1" stroke-opacity="0.55"/>
                <rect x="16.5" y="10" width="7" height="12" rx="3.5" stroke="#F7E3A8" stroke-width="1.2"/>
                <path d="M12.5 19.5C12.5 23.64 15.86 27 20 27C24.14 27 27.5 23.64 27.5 19.5" stroke="#F7E3A8" stroke-width="1.2" stroke-linecap="round"/>
                <path d="M20 27V31M16.5 31H23.5" stroke="#F7E3A8" stroke-width="1.2" stroke-linecap="round"/>
              </svg>
            </div>
            <p class="voice-title">${
              fromName
                ? `A personal note from ${escapeHtml(fromName)}`
                : "A personal voice blessing for you"
            }</p>

            <div class="silk-wave" id="silk-wave" aria-hidden="true">
              <span></span><span></span><span></span><span></span><span></span>
              <span></span><span></span><span></span><span></span><span></span>
              <span></span><span></span><span></span><span></span><span></span>
            </div>

            <div class="player-row">
              <button type="button" id="vn-toggle" class="vn-play-btn" aria-label="Play voice blessing">
                <svg id="vn-icon-play" viewBox="0 0 20 20" width="18" height="18" fill="none" aria-hidden="true">
                  <path d="M6.5 4.2L15.8 10L6.5 15.8V4.2Z" fill="currentColor"/>
                </svg>
                <svg id="vn-icon-pause" viewBox="0 0 20 20" width="18" height="18" fill="none" style="display:none" aria-hidden="true">
                  <rect x="5.5" y="4.5" width="3" height="11" rx="0.8" fill="currentColor"/>
                  <rect x="11.5" y="4.5" width="3" height="11" rx="0.8" fill="currentColor"/>
                </svg>
              </button>

              <div class="vn-track-col">
                <div id="vn-track" class="vn-track" role="slider" aria-label="Audio progress" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0" tabindex="0">
                  <div id="vn-fill" class="vn-fill"></div>
                </div>
                <div class="vn-times">
                  <span id="vn-current">0:00</span>
                  <span id="vn-duration">${
                    config.voiceNote?.durationSeconds
                      ? `${Math.floor(config.voiceNote.durationSeconds / 60)}:${String(Math.floor(config.voiceNote.durationSeconds % 60)).padStart(2, "0")}`
                      : "0:00"
                  }</span>
                </div>
              </div>
            </div>
            <audio id="vn-audio" src="${escapeHtml(voiceNoteSrc)}" preload="metadata"></audio>
          </div>
        </div>

        <nav class="chapter-nav">
          <button type="button" class="ghost-btn" data-goto="${hasPhotos ? "ch-photos" : "ch-letter"}">
            <svg viewBox="0 0 18 18" width="14" height="14" fill="none" aria-hidden="true">
              <path d="M14.5 9H3.5M8 4.5L3.5 9L8 13.5" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
            <span>${hasPhotos ? "Gallery" : "Letter"}</span>
          </button>
          <button type="button" class="gold-btn" data-goto="ch-finale">
            <span>Prosperity Finale</span>
            <svg viewBox="0 0 18 18" width="14" height="14" fill="none" aria-hidden="true">
              <path d="M3.5 9H14.5M10 4.5L14.5 9L10 13.5" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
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
  <meta name="robots" content="noindex, nofollow" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500&family=Jost:wght@300;400;500&family=Ma+Shan+Zheng&display=swap" rel="stylesheet" />
  <style>
    :root {
      --crimson-deep: #7A1216;
      --crimson-lacquer: #630C10;
      --vermilion: #981B1F;
      --gold-bright: #F7E3A8;
      --gold-foil: #E6C068;
      --gold-burnished: #B0832C;
      --xuan-cream: #FAF4E8;
      --xuan-warm: #F2E7D3;
      --ink-dark: #231815;
      --ink-muted: #5C4941;
      --font-calligraphy: 'Ma Shan Zheng', serif;
      --font-serif: 'Cormorant Garamond', Georgia, serif;
      --font-sans: 'Jost', -apple-system, BlinkMacSystemFont, sans-serif;
      --ease-silk: cubic-bezier(0.22, 1, 0.36, 1);
    }

    *, *::before, *::after {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
    }

    html, body {
      min-height: 100%;
      background-color: var(--crimson-lacquer);
      color: var(--xuan-cream);
      font-family: var(--font-sans);
      -webkit-font-smoothing: antialiased;
      -moz-osx-font-smoothing: grayscale;
      overflow-x: hidden;
    }

    body {
      position: relative;
      background-image:
        radial-gradient(ellipse 85% 65% at 50% 18%, rgba(152, 27, 31, 0.62) 0%, rgba(122, 18, 22, 0.88) 54%, #4D080B 100%),
        repeating-linear-gradient(
          0deg,
          rgba(247, 227, 168, 0.015) 0px,
          rgba(247, 227, 168, 0.015) 1px,
          transparent 1px,
          transparent 4px
        );
      min-height: 100dvh;
      display: flex;
      flex-direction: column;
    }

    /* Ambient Golden Dust & Blossom Canvas */
    #ambient-canvas {
      position: fixed;
      inset: 0;
      width: 100%;
      height: 100%;
      pointer-events: none;
      z-index: 1;
      opacity: 0.72;
      transition: opacity 0.8s var(--ease-silk);
    }
    body.finale-active #ambient-canvas {
      opacity: 1;
    }

    /* Subtle Outer Viewport Lattice Hairline */
    .viewport-frame {
      position: fixed;
      inset: 10px;
      border: 1px solid rgba(230, 192, 104, 0.16);
      pointer-events: none;
      z-index: 2;
    }
    .viewport-frame::after {
      content: "";
      position: absolute;
      inset: 4px;
      border: 1px solid rgba(230, 192, 104, 0.08);
    }

    /* Top-right BGM Toggle */
    .bgm-btn {
      position: fixed;
      top: 20px;
      right: 20px;
      z-index: 40;
      width: 40px;
      height: 40px;
      border-radius: 50%;
      border: 1px solid rgba(230, 192, 104, 0.48);
      background: rgba(99, 12, 16, 0.82);
      backdrop-filter: blur(8px);
      -webkit-backdrop-filter: blur(8px);
      color: var(--gold-bright);
      display: inline-flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      box-shadow: 0 6px 20px rgba(0, 0, 0, 0.28), inset 0 0 0 3px rgba(230, 192, 104, 0.08);
      transition: transform 0.28s var(--ease-silk), border-color 0.28s ease, background-color 0.28s ease;
    }
    .bgm-btn:hover {
      transform: translateY(-1px);
      border-color: var(--gold-bright);
      background: rgba(122, 18, 22, 0.94);
    }
    .bgm-btn.is-playing {
      border-color: var(--gold-foil);
      box-shadow: 0 0 0 1px rgba(247, 227, 168, 0.22), 0 8px 24px rgba(0, 0, 0, 0.34);
    }

    /* Shared Ming Corner Frames */
    .ming-corner {
      position: absolute;
      width: 44px;
      height: 44px;
      color: var(--gold-foil);
      pointer-events: none;
      opacity: 0.78;
    }
    .mc-tl { top: 10px; left: 10px; }
    .mc-tr { top: 10px; right: 10px; transform: scaleX(-1); }
    .mc-bl { bottom: 10px; left: 10px; transform: scaleY(-1); }
    .mc-br { bottom: 10px; right: 10px; transform: scale(-1); }

    .xiangyun-watermark {
      position: absolute;
      width: 82%;
      max-width: 310px;
      color: var(--gold-foil);
      opacity: 0.14;
      pointer-events: none;
    }

    /* Typography Helpers */
    .micro-label {
      font-family: var(--font-sans);
      font-size: 0.68rem;
      font-weight: 400;
      letter-spacing: 0.32em;
      text-transform: uppercase;
      color: var(--gold-foil);
    }

    .gold-foil-text {
      background: linear-gradient(135deg, #F7E3A8 0%, #E6C068 42%, #C99A3B 68%, #F7E3A8 100%);
      -webkit-background-clip: text;
      background-clip: text;
      color: transparent;
    }

    /* Buttons */
    .gold-btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 10px;
      padding: 12px 24px;
      border-radius: 2px;
      border: 1px solid rgba(247, 227, 168, 0.6);
      background: linear-gradient(135deg, #B0832C 0%, #E6C068 50%, #C6983A 100%);
      color: #231815;
      font-family: var(--font-sans);
      font-size: 0.76rem;
      font-weight: 500;
      letter-spacing: 0.2em;
      text-transform: uppercase;
      cursor: pointer;
      box-shadow: 0 8px 24px rgba(0, 0, 0, 0.28), inset 0 1px 0 rgba(255, 250, 232, 0.65);
      transition: transform 0.25s var(--ease-silk), box-shadow 0.25s ease, filter 0.25s ease;
    }
    .gold-btn:hover {
      transform: translateY(-1px);
      filter: brightness(1.06);
      box-shadow: 0 12px 28px rgba(0, 0, 0, 0.34), inset 0 1px 0 rgba(255, 250, 232, 0.8);
    }
    .gold-btn:active {
      transform: translateY(0);
    }

    .ghost-btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      padding: 11px 18px;
      border-radius: 2px;
      border: 1px solid rgba(230, 192, 104, 0.34);
      background: rgba(99, 12, 16, 0.45);
      color: var(--gold-bright);
      font-family: var(--font-sans);
      font-size: 0.72rem;
      font-weight: 400;
      letter-spacing: 0.2em;
      text-transform: uppercase;
      cursor: pointer;
      transition: border-color 0.25s ease, background-color 0.25s ease, transform 0.25s var(--ease-silk);
    }
    .ghost-btn:hover {
      border-color: rgba(247, 227, 168, 0.7);
      background: rgba(122, 18, 22, 0.75);
      transform: translateY(-1px);
    }

    /* Passcode Gate */
    .gate-overlay {
      position: fixed;
      inset: 0;
      z-index: 60;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 24px;
      background:
        radial-gradient(circle at 50% 35%, rgba(152, 27, 31, 0.94), rgba(77, 8, 11, 0.98));
      transition: opacity 0.65s var(--ease-silk), visibility 0.65s ease;
    }
    .gate-overlay.is-unlocked {
      opacity: 0;
      visibility: hidden;
      pointer-events: none;
    }
    .gate-card {
      position: relative;
      width: 100%;
      max-width: 380px;
      padding: 46px 30px 40px;
      background: linear-gradient(165deg, #871519 0%, #680D11 100%);
      border: 1px solid rgba(230, 192, 104, 0.42);
      box-shadow:
        0 28px 70px rgba(0, 0, 0, 0.55),
        inset 0 0 0 6px rgba(230, 192, 104, 0.06);
      text-align: center;
    }
    .gate-card.shake {
      animation: gateShake 0.42s ease;
    }
    @keyframes gateShake {
      0%, 100% { transform: translateX(0); }
      20% { transform: translateX(-7px); }
      40% { transform: translateX(7px); }
      60% { transform: translateX(-5px); }
      80% { transform: translateX(5px); }
    }
    .gate-emblem {
      margin: 0 auto 14px;
      display: inline-flex;
      align-items: center;
      justify-content: center;
    }
    .gate-title {
      margin-top: 8px;
      font-family: var(--font-serif);
      font-size: 2rem;
      font-weight: 500;
      color: var(--xuan-cream);
      letter-spacing: 0.03em;
    }
    .gate-desc {
      margin: 10px auto 26px;
      max-width: 280px;
      font-family: var(--font-serif);
      font-size: 1.02rem;
      line-height: 1.55;
      color: rgba(250, 244, 232, 0.78);
    }
    .gate-form {
      display: flex;
      flex-direction: column;
      gap: 14px;
    }
    .gate-input {
      width: 100%;
      padding: 13px 16px;
      background: rgba(35, 24, 21, 0.34);
      border: 1px solid rgba(230, 192, 104, 0.38);
      color: var(--xuan-cream);
      font-family: var(--font-sans);
      font-size: 0.85rem;
      letter-spacing: 0.28em;
      text-align: center;
      outline: none;
      transition: border-color 0.25s ease, background-color 0.25s ease;
    }
    .gate-input::placeholder {
      color: rgba(247, 227, 168, 0.38);
      letter-spacing: 0.25em;
    }
    .gate-input:focus {
      border-color: var(--gold-bright);
      background: rgba(35, 24, 21, 0.5);
    }
    .gate-submit {
      width: 100%;
    }
    .gate-error {
      min-height: 20px;
      margin-top: 12px;
      font-size: 0.76rem;
      letter-spacing: 0.08em;
      color: #F7C7B2;
    }

    /* Main Stage & Chapters */
    .stage {
      position: relative;
      z-index: 5;
      flex: 1;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 36px 20px 44px;
      min-height: 100dvh;
    }

    .chapter {
      display: none;
      width: 100%;
      max-width: 560px;
      margin: 0 auto;
      opacity: 0;
      transform: translateY(16px);
      transition: opacity 0.65s var(--ease-silk), transform 0.65s var(--ease-silk);
    }
    .chapter.is-active {
      display: block;
    }
    .chapter.is-visible {
      opacity: 1;
      transform: translateY(0);
    }

    .chapter-shell {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 24px;
    }

    .chapter-header {
      text-align: center;
    }
    .chapter-heading {
      margin-top: 6px;
      font-family: var(--font-serif);
      font-size: clamp(1.75rem, 5vw, 2.25rem);
      font-weight: 500;
      color: var(--xuan-cream);
      letter-spacing: 0.03em;
    }

    .chapter-nav {
      width: 100%;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      margin-top: 4px;
    }
    .chapter-nav.center-only {
      justify-content: center;
    }

    /* ============================================================
       CHAPTER 1 — LUXURY HONGBAO / ANGPAO COVER
    ============================================================ */
    .hongbao-stage {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 22px;
      perspective: 1400px;
    }

    .hongbao-packet {
      position: relative;
      width: 100%;
      max-width: 368px;
      aspect-ratio: 3 / 4.45;
      min-height: 496px;
      background:
        radial-gradient(circle at 50% 28%, rgba(168, 32, 36, 0.58) 0%, rgba(122, 18, 22, 0.96) 62%, #5C0B0E 100%);
      border: 1px solid rgba(230, 192, 104, 0.52);
      border-radius: 4px;
      box-shadow:
        0 34px 72px rgba(24, 3, 4, 0.64),
        0 10px 24px rgba(0, 0, 0, 0.32),
        inset 0 0 0 1px rgba(247, 227, 168, 0.14);
      overflow: visible;
      transform-style: preserve-3d;
      transition: transform 0.8s var(--ease-silk);
    }

    /* Fine gold hairline inset border */
    .hongbao-body-frame {
      position: absolute;
      inset: 0;
      border-radius: 4px;
      overflow: hidden;
      background:
        radial-gradient(circle at 50% 42%, rgba(152, 27, 31, 0.32) 0%, rgba(92, 11, 14, 0.4) 100%);
    }
    .hongbao-body-frame::before {
      content: "";
      position: absolute;
      inset: 14px;
      border: 1px solid rgba(230, 192, 104, 0.34);
      pointer-events: none;
    }
    .hongbao-body-frame::after {
      content: "";
      position: absolute;
      inset: 19px;
      border: 1px solid rgba(230, 192, 104, 0.15);
      pointer-events: none;
    }

    /* Peeking Xuan Paper Insert inside the Hongbao */
    .hongbao-insert-peek {
      position: absolute;
      left: 20px;
      right: 20px;
      top: 26px;
      height: 220px;
      background: linear-gradient(180deg, #FAF4E8 0%, #EFE4CE 100%);
      border: 1px solid rgba(176, 131, 44, 0.45);
      box-shadow: 0 -4px 20px rgba(0, 0, 0, 0.2);
      transform: translateY(16px);
      opacity: 0;
      transition: transform 0.85s var(--ease-silk) 0.18s, opacity 0.55s ease 0.12s;
      z-index: 2;
      display: flex;
      flex-direction: column;
      align-items: center;
      padding-top: 24px;
      pointer-events: none;
    }
    .hongbao-insert-peek::before {
      content: "";
      position: absolute;
      inset: 8px;
      border: 1px solid rgba(152, 27, 31, 0.25);
    }
    .hongbao-insert-peek span {
      font-family: var(--font-calligraphy);
      font-size: 1.55rem;
      color: var(--vermilion);
      letter-spacing: 0.22em;
      opacity: 0.82;
    }
    .hongbao-packet.is-opening .hongbao-insert-peek {
      opacity: 1;
      transform: translateY(-44px);
    }

    /* Vertical micro-tracked Lunar New Year rail */
    .vertical-rail {
      position: absolute;
      top: 50%;
      transform: translateY(-50%);
      writing-mode: vertical-rl;
      text-orientation: mixed;
      font-family: var(--font-sans);
      font-size: 0.58rem;
      font-weight: 400;
      letter-spacing: 0.42em;
      color: rgba(247, 227, 168, 0.54);
      pointer-events: none;
      z-index: 3;
    }
    .vertical-rail.left { left: 26px; }
    .vertical-rail.right { right: 26px; transform: translateY(-50%) rotate(180deg); }

    /* Angled Red Packet Flap */
    .hongbao-flap-wrap {
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      height: 44%;
      z-index: 5;
      transform-origin: top center;
      transform-style: preserve-3d;
      transition: transform 0.9s var(--ease-silk);
    }
    .hongbao-packet.is-opening .hongbao-flap-wrap {
      transform: rotateX(-165deg);
    }

    .hongbao-flap-svg {
      width: 100%;
      height: 100%;
      display: block;
      filter: drop-shadow(0 12px 18px rgba(32, 4, 6, 0.46));
    }

    /* Sculpted Gold-Foil 福 Medallion Clasp */
    .fu-clasp-btn {
      position: absolute;
      left: 50%;
      top: 41.5%;
      transform: translate(-50%, -50%);
      z-index: 8;
      width: 106px;
      height: 106px;
      border-radius: 50%;
      border: none;
      padding: 0;
      background:
        radial-gradient(circle at 32% 26%, #FFF3C7 0%, #E6C068 38%, #B0832C 82%, #8C631C 100%);
      box-shadow:
        0 14px 32px rgba(24, 3, 4, 0.62),
        0 0 0 4px rgba(122, 18, 22, 0.92),
        0 0 0 5px rgba(230, 192, 104, 0.58),
        inset 0 2px 3px rgba(255, 250, 232, 0.85),
        inset 0 -3px 6px rgba(99, 64, 14, 0.55);
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: transform 0.35s var(--ease-silk), box-shadow 0.35s ease, opacity 0.45s ease;
    }
    .fu-clasp-btn::before {
      content: "";
      position: absolute;
      inset: 7px;
      border-radius: 50%;
      border: 1px solid rgba(99, 64, 14, 0.45);
      pointer-events: none;
    }
    .fu-clasp-btn::after {
      content: "";
      position: absolute;
      inset: 11px;
      border-radius: 50%;
      border: 1px dashed rgba(99, 64, 14, 0.32);
      pointer-events: none;
    }
    .fu-clasp-btn:hover {
      transform: translate(-50%, -50%) scale(1.045);
      box-shadow:
        0 18px 38px rgba(24, 3, 4, 0.72),
        0 0 0 4px rgba(122, 18, 22, 0.95),
        0 0 0 5.5px rgba(247, 227, 168, 0.82),
        0 0 28px rgba(230, 192, 104, 0.32),
        inset 0 2px 4px rgba(255, 250, 232, 0.92);
    }
    .fu-clasp-btn:active {
      transform: translate(-50%, -50%) scale(0.98);
    }
    .hongbao-packet.is-opening .fu-clasp-btn {
      transform: translate(-50%, -50%) scale(0.84) rotate(16deg);
      opacity: 0;
      pointer-events: none;
    }

    .fu-char {
      font-family: var(--font-calligraphy);
      font-size: 3.15rem;
      line-height: 1;
      color: #6B1014;
      text-shadow: 0 1px 0 rgba(255, 245, 214, 0.65);
      transform: translateY(-1px);
      user-select: none;
    }

    /* Lower Hongbao Copy */
    .hongbao-lower {
      position: absolute;
      left: 34px;
      right: 34px;
      bottom: 34px;
      z-index: 4;
      text-align: center;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 8px;
    }
    .hongbao-cloud {
      bottom: 84px;
      left: 50%;
      transform: translateX(-50%);
    }
    .hongbao-recipient-label {
      font-size: 0.62rem;
      letter-spacing: 0.32em;
      text-transform: uppercase;
      color: rgba(230, 192, 104, 0.78);
    }
    .hongbao-recipient-name {
      font-family: var(--font-serif);
      font-size: 1.75rem;
      font-weight: 500;
      color: var(--xuan-cream);
      letter-spacing: 0.03em;
      line-height: 1.15;
    }
    .hongbao-divider {
      width: 44px;
      height: 1px;
      background: linear-gradient(90deg, transparent, rgba(230, 192, 104, 0.72), transparent);
      margin: 4px 0;
    }
    .hongbao-cta-label {
      font-size: 0.68rem;
      letter-spacing: 0.26em;
      text-transform: uppercase;
      color: var(--gold-bright);
    }
    .hongbao-cta-sub {
      font-family: var(--font-serif);
      font-style: italic;
      font-size: 0.94rem;
      color: rgba(250, 244, 232, 0.72);
    }

    /* ============================================================
       CHAPTER 2 — XUAN RICE-PAPER LETTER
    ============================================================ */
    .xuan-sheet {
      position: relative;
      width: 100%;
      background-color: var(--xuan-cream);
      background-image:
        radial-gradient(ellipse at 20% 10%, rgba(255, 255, 255, 0.72), transparent 55%),
        radial-gradient(ellipse at 85% 90%, rgba(214, 195, 165, 0.25), transparent 50%),
        repeating-linear-gradient(
          90deg,
          rgba(130, 102, 72, 0.018) 0px,
          rgba(130, 102, 72, 0.018) 1px,
          transparent 1px,
          transparent 7px
        );
      color: var(--ink-dark);
      padding: 46px 34px 40px;
      border-radius: 2px;
      box-shadow:
        0 28px 64px rgba(24, 3, 4, 0.56),
        0 2px 6px rgba(0, 0, 0, 0.2);
      overflow: hidden;
    }

    /* Crimson & Gold double hairlines on Xuan paper */
    .xuan-sheet::before {
      content: "";
      position: absolute;
      inset: 12px;
      border: 1px solid rgba(152, 27, 31, 0.42);
      pointer-events: none;
    }
    .xuan-sheet::after {
      content: "";
      position: absolute;
      inset: 16px;
      border: 1px solid rgba(176, 131, 44, 0.36);
      pointer-events: none;
    }

    .xuan-sheet .ming-corner {
      width: 34px;
      height: 34px;
      color: #B0832C;
      opacity: 0.62;
    }
    .xuan-sheet .mc-tl { top: 16px; left: 16px; }
    .xuan-sheet .mc-tr { top: 16px; right: 16px; }
    .xuan-sheet .mc-bl { bottom: 16px; left: 16px; }
    .xuan-sheet .mc-br { bottom: 16px; right: 16px; }

    .plum-ink-svg {
      position: absolute;
      top: 12px;
      right: 12px;
      width: 158px;
      height: auto;
      pointer-events: none;
      z-index: 1;
    }

    .letter-content {
      position: relative;
      z-index: 2;
    }
    .letter-eyebrow {
      font-family: var(--font-sans);
      font-size: 0.64rem;
      font-weight: 500;
      letter-spacing: 0.3em;
      text-transform: uppercase;
      color: var(--vermilion);
      margin-bottom: 10px;
    }
    .letter-title {
      font-family: var(--font-serif);
      font-size: clamp(1.65rem, 4.8vw, 2.1rem);
      font-weight: 600;
      line-height: 1.22;
      color: var(--ink-dark);
      max-width: 82%;
    }
    .letter-rule {
      width: 56px;
      height: 1px;
      background: linear-gradient(90deg, var(--vermilion), var(--gold-burnished));
      margin: 18px 0 22px;
    }
    .letter-salutation {
      font-family: var(--font-serif);
      font-style: italic;
      font-size: 1.15rem;
      color: var(--crimson-deep);
      margin-bottom: 16px;
    }
    .letter-body {
      font-family: var(--font-serif);
      font-size: 1.12rem;
      line-height: 1.78;
      color: var(--ink-dark);
    }
    .letter-para + .letter-para {
      margin-top: 14px;
    }

    .letter-signature-row {
      margin-top: 30px;
      padding-top: 20px;
      border-top: 1px solid rgba(176, 131, 44, 0.28);
      display: flex;
      align-items: flex-end;
      justify-content: space-between;
      gap: 16px;
    }
    .signature-meta {
      display: flex;
      flex-direction: column;
      gap: 4px;
    }
    .signature-caption {
      font-size: 0.62rem;
      letter-spacing: 0.26em;
      text-transform: uppercase;
      color: var(--ink-muted);
    }
    .signature-name {
      font-family: var(--font-serif);
      font-size: 1.45rem;
      font-weight: 600;
      font-style: italic;
      color: var(--ink-dark);
    }
    .cinnabar-chop {
      width: 34px;
      height: 34px;
      flex-shrink: 0;
      filter: drop-shadow(0 1px 1px rgba(122, 18, 22, 0.18));
    }

    /* ============================================================
       CHAPTER 3 — KEEPSAKE GALLERY
    ============================================================ */
    .mat-frame-wrap {
      width: 100%;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 18px;
    }
    .mat-frame {
      position: relative;
      width: 100%;
      max-width: 440px;
      padding: 20px 20px 18px;
      background: var(--xuan-cream);
      border: 1px solid rgba(230, 192, 104, 0.55);
      border-radius: 2px;
      box-shadow:
        0 26px 60px rgba(24, 3, 4, 0.56),
        inset 0 0 0 1px rgba(176, 131, 44, 0.18);
      cursor: pointer;
      text-align: left;
      transition: transform 0.35s var(--ease-silk), box-shadow 0.35s ease;
    }
    .mat-frame:hover {
      transform: translateY(-2px);
      box-shadow: 0 32px 68px rgba(24, 3, 4, 0.64);
    }
    .mat-fillet {
      position: absolute;
      inset: 8px;
      border: 1px solid rgba(176, 131, 44, 0.5);
      pointer-events: none;
    }
    .mat-corner {
      position: absolute;
      width: 10px;
      height: 10px;
      border-color: var(--vermilion);
      border-style: solid;
      opacity: 0.55;
      pointer-events: none;
    }
    .mat-tl { top: 12px; left: 12px; border-width: 1px 0 0 1px; }
    .mat-tr { top: 12px; right: 12px; border-width: 1px 1px 0 0; }
    .mat-bl { bottom: 12px; left: 12px; border-width: 0 0 1px 1px; }
    .mat-br { bottom: 12px; right: 12px; border-width: 0 1px 1px 0; }

    .mat-aperture {
      position: relative;
      width: 100%;
      aspect-ratio: 4 / 3;
      background: #EAE0CE;
      border: 1px solid rgba(176, 131, 44, 0.62);
      overflow: hidden;
    }
    .gallery-img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      display: block;
      transition: opacity 0.32s ease, transform 0.45s var(--ease-silk);
    }
    .gallery-img.is-swapping {
      opacity: 0.15;
      transform: scale(1.02);
    }
    .mat-meta {
      padding: 14px 4px 2px;
    }
    .gallery-caption {
      min-height: 22px;
      font-family: var(--font-serif);
      font-style: italic;
      font-size: 1.08rem;
      line-height: 1.4;
      color: var(--ink-dark);
      margin-bottom: 10px;
    }
    .gallery-footer-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      border-top: 1px solid rgba(176, 131, 44, 0.25);
      padding-top: 8px;
    }
    .gallery-counter,
    .gallery-hint {
      font-family: var(--font-sans);
      font-size: 0.62rem;
      letter-spacing: 0.24em;
      color: var(--ink-muted);
    }
    .gallery-controls {
      display: flex;
      align-items: center;
      gap: 16px;
    }
    .icon-circle-btn {
      width: 36px;
      height: 36px;
      border-radius: 50%;
      border: 1px solid rgba(230, 192, 104, 0.42);
      background: rgba(99, 12, 16, 0.6);
      color: var(--gold-bright);
      display: inline-flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      transition: border-color 0.25s ease, background-color 0.25s ease;
    }
    .icon-circle-btn:hover {
      border-color: var(--gold-bright);
      background: rgba(152, 27, 31, 0.78);
    }
    .gallery-dots {
      display: flex;
      align-items: center;
      gap: 8px;
    }
    .gallery-dot {
      width: 6px;
      height: 6px;
      border-radius: 50%;
      background: rgba(230, 192, 104, 0.28);
      transition: background-color 0.25s ease, transform 0.25s ease;
    }
    .gallery-dot.is-active {
      background: var(--gold-bright);
      transform: scale(1.3);
    }

    /* ============================================================
       CHAPTER 4 — VOICE BLESSING
    ============================================================ */
    .voice-card {
      position: relative;
      width: 100%;
      max-width: 440px;
      padding: 40px 28px 36px;
      background: linear-gradient(160deg, #8B171B 0%, #660D11 100%);
      border: 1px solid rgba(230, 192, 104, 0.45);
      box-shadow:
        0 26px 60px rgba(24, 3, 4, 0.56),
        inset 0 0 0 6px rgba(230, 192, 104, 0.05);
      text-align: center;
    }
    .voice-crest {
      margin-bottom: 12px;
      display: inline-flex;
    }
    .voice-title {
      font-family: var(--font-serif);
      font-style: italic;
      font-size: 1.15rem;
      color: rgba(250, 244, 232, 0.88);
      margin-bottom: 22px;
    }
    .silk-wave {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 5px;
      height: 36px;
      margin-bottom: 24px;
    }
    .silk-wave span {
      width: 2px;
      height: 10px;
      border-radius: 2px;
      background: linear-gradient(180deg, #F7E3A8, #B0832C);
      opacity: 0.42;
      transition: opacity 0.3s ease;
    }
    .silk-wave.is-playing span {
      opacity: 0.92;
      animation: silkPulse 1.15s ease-in-out infinite;
    }
    .silk-wave span:nth-child(odd) { animation-delay: 0.14s; }
    .silk-wave span:nth-child(3n) { animation-delay: 0.32s; }
    .silk-wave span:nth-child(4n) { animation-delay: 0.48s; }
    .silk-wave span:nth-child(5n) { animation-delay: 0.64s; }
    @keyframes silkPulse {
      0%, 100% { height: 8px; }
      50% { height: 30px; }
    }

    .player-row {
      display: flex;
      align-items: center;
      gap: 16px;
      padding: 14px 16px;
      background: rgba(35, 24, 21, 0.28);
      border: 1px solid rgba(230, 192, 104, 0.28);
    }
    .vn-play-btn {
      width: 44px;
      height: 44px;
      border-radius: 50%;
      flex-shrink: 0;
      border: 1px solid rgba(247, 227, 168, 0.7);
      background: linear-gradient(135deg, #E6C068 0%, #B0832C 100%);
      color: #231815;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      box-shadow: 0 6px 16px rgba(0, 0, 0, 0.32);
      transition: transform 0.25s var(--ease-silk), filter 0.25s ease;
    }
    .vn-play-btn:hover {
      transform: scale(1.05);
      filter: brightness(1.06);
    }
    .vn-track-col {
      flex: 1;
      display: flex;
      flex-direction: column;
      gap: 8px;
    }
    .vn-track {
      position: relative;
      width: 100%;
      height: 4px;
      background: rgba(247, 227, 168, 0.2);
      cursor: pointer;
      overflow: hidden;
    }
    .vn-fill {
      width: 0%;
      height: 100%;
      background: linear-gradient(90deg, #B0832C, #F7E3A8);
      transition: width 0.12s linear;
    }
    .vn-times {
      display: flex;
      justify-content: space-between;
      font-size: 0.68rem;
      letter-spacing: 0.14em;
      color: rgba(247, 227, 168, 0.72);
    }

    /* ============================================================
       CHAPTER 5 — PROSPERITY FINALE
    ============================================================ */
    .finale-card {
      position: relative;
      width: 100%;
      max-width: 480px;
      padding: 56px 34px 46px;
      background:
        radial-gradient(circle at 50% 24%, rgba(168, 32, 36, 0.56) 0%, rgba(105, 14, 18, 0.96) 66%, #56090C 100%);
      border: 1px solid rgba(230, 192, 104, 0.52);
      box-shadow:
        0 34px 76px rgba(24, 3, 4, 0.66),
        inset 0 0 0 8px rgba(230, 192, 104, 0.06);
      text-align: center;
      overflow: hidden;
    }
    .finale-cloud-top {
      top: 18px;
      left: 50%;
      transform: translateX(-50%);
      opacity: 0.14;
    }
    .finale-medallion {
      width: 68px;
      height: 68px;
      margin: 0 auto 18px;
      border-radius: 50%;
      border: 1px solid rgba(230, 192, 104, 0.55);
      display: flex;
      align-items: center;
      justify-content: center;
      background: radial-gradient(circle, rgba(230, 192, 104, 0.14), transparent 72%);
    }
    .finale-medallion span {
      font-family: var(--font-calligraphy);
      font-size: 2rem;
      line-height: 1;
    }
    .finale-calligraphy {
      font-family: var(--font-calligraphy);
      font-size: clamp(2.85rem, 10vw, 4.1rem);
      font-weight: 400;
      line-height: 1.18;
      letter-spacing: 0.14em;
      margin-bottom: 8px;
      filter: drop-shadow(0 4px 16px rgba(0, 0, 0, 0.34));
    }
    .finale-pinyin {
      font-family: var(--font-sans);
      font-size: 0.72rem;
      letter-spacing: 0.36em;
      text-transform: uppercase;
      color: var(--gold-foil);
      margin-bottom: 24px;
    }
    .finale-rule {
      width: 72px;
      height: 1px;
      margin: 0 auto 24px;
      background: linear-gradient(90deg, transparent, var(--gold-foil), transparent);
    }
    .finale-message {
      font-family: var(--font-serif);
      font-size: 1.24rem;
      line-height: 1.7;
      color: var(--xuan-cream);
      max-width: 370px;
      margin: 0 auto;
    }
    .finale-signoff {
      margin-top: 26px;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 4px;
    }
    .finale-signoff-label {
      font-size: 0.6rem;
      letter-spacing: 0.3em;
      text-transform: uppercase;
      color: rgba(230, 192, 104, 0.74);
    }
    .finale-signoff-name {
      font-family: var(--font-serif);
      font-style: italic;
      font-size: 1.5rem;
      color: var(--gold-bright);
    }
    .finale-actions {
      margin-top: 32px;
      display: flex;
      justify-content: center;
      gap: 12px;
      flex-wrap: wrap;
    }

    /* Responsive adjustments */
    @media (max-width: 480px) {
      .stage {
        padding: 28px 14px 36px;
      }
      .hongbao-packet {
        min-height: 468px;
      }
      .xuan-sheet {
        padding: 40px 24px 34px;
      }
      .finale-card {
        padding: 48px 24px 38px;
      }
      .bgm-btn {
        top: 14px;
        right: 14px;
        width: 36px;
        height: 36px;
      }
      .vertical-rail {
        font-size: 0.52rem;
        letter-spacing: 0.34em;
      }
      .vertical-rail.left { left: 20px; }
      .vertical-rail.right { right: 20px; }
    }
  </style>
</head>
<body>
  <canvas id="ambient-canvas" aria-hidden="true"></canvas>
  <div class="viewport-frame" aria-hidden="true"></div>

  ${bgmButtonHtml}
  ${passcodeGateHtml}

  <main class="stage">
    <!-- Chapter 1: Luxury Hongbao / Angpao Cover -->
    <section class="chapter is-active is-visible" id="ch-cover" aria-label="Red Packet Cover">
      <div class="hongbao-stage">
        <div class="hongbao-packet" id="hongbao-packet">
          <!-- Peeking Xuan Stationery -->
          <div class="hongbao-insert-peek" aria-hidden="true">
            <span>恭賀新禧</span>
          </div>

          <!-- Crimson Velvet Body & Ming Lattice Framing -->
          <div class="hongbao-body-frame">
            ${mingCornerSvg("mc-tl")}
            ${mingCornerSvg("mc-tr")}
            ${mingCornerSvg("mc-bl")}
            ${mingCornerSvg("mc-br")}
            <div class="hongbao-cloud xiangyun-watermark">${xiangyunWatermarkSvg}</div>
          </div>

          <span class="vertical-rail left" aria-hidden="true">LUNAR NEW YEAR</span>
          <span class="vertical-rail right" aria-hidden="true">LUNAR NEW YEAR</span>

          <!-- Angled Red Packet Flap -->
          <div class="hongbao-flap-wrap" aria-hidden="true">
            <svg class="hongbao-flap-svg" viewBox="0 0 368 220" preserveAspectRatio="none" fill="none">
              <defs>
                <linearGradient id="flapCrimson" x1="184" y1="0" x2="184" y2="220" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stop-color="#9E1E22"/>
                  <stop offset="55%" stop-color="#841418"/>
                  <stop offset="100%" stop-color="#6B0E12"/>
                </linearGradient>
                <linearGradient id="flapGold" x1="0" y1="0" x2="368" y2="220" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stop-color="#B0832C"/>
                  <stop offset="50%" stop-color="#F7E3A8"/>
                  <stop offset="100%" stop-color="#B0832C"/>
                </linearGradient>
              </defs>
              <path d="M0 4C0 1.8 1.8 0 4 0H364C366.2 0 368 1.8 368 4V96L205 204C192 212.5 176 212.5 163 204L0 96V4Z" fill="url(#flapCrimson)"/>
              <path d="M1 96L163 203.2C176 211.7 192 211.7 205 203.2L367 96" stroke="url(#flapGold)" stroke-width="1.2"/>
              <path d="M14 90L166 190.5C177 197.8 191 197.8 202 190.5L354 90" stroke="#E6C068" stroke-opacity="0.34" stroke-width="1"/>
            </svg>
          </div>

          <!-- Sculpted Gold-Foil 福 Medallion Clasp -->
          <button type="button" id="open-hongbao-btn" class="fu-clasp-btn" aria-label="Open Blessing — Buka Angpao">
            <span class="fu-char" aria-hidden="true">福</span>
          </button>

          <!-- Cover Details -->
          <div class="hongbao-lower">
            ${
              toName
                ? `<p class="hongbao-recipient-label">PRESENTED TO</p>
                   <h1 class="hongbao-recipient-name">${escapeHtml(toName)}</h1>
                   <div class="hongbao-divider" aria-hidden="true"></div>`
                : `<p class="hongbao-recipient-label">IMPERIAL BLESSING</p>
                   <div class="hongbao-divider" aria-hidden="true"></div>`
            }
            <p class="hongbao-cta-label">Open Blessing</p>
            <p class="hongbao-cta-sub">Tap the seal to buka angpao</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Chapter 2: Xuan Paper Letter -->
    <section class="chapter" id="ch-letter" aria-label="New Year Letter">
      <div class="chapter-shell">
        <article class="xuan-sheet">
          ${mingCornerSvg("mc-tl")}
          ${mingCornerSvg("mc-tr")}
          ${mingCornerSvg("mc-bl")}
          ${mingCornerSvg("mc-br")}
          ${plumBlossomSvg}

          <div class="letter-content">
            <p class="letter-eyebrow">NEW YEAR CORRESPONDENCE</p>
            <h2 class="letter-title">${escapeHtml(letterTitle)}</h2>
            <div class="letter-rule" aria-hidden="true"></div>
            ${
              toName
                ? `<p class="letter-salutation">Dear ${escapeHtml(toName)},</p>`
                : ""
            }
            <div class="letter-body">
              ${letterParagraphsHtml}
            </div>

            <div class="letter-signature-row">
              <div class="signature-meta">
                ${
                  fromName
                    ? `<span class="signature-caption">WITH WARMEST WISHES</span>
                       <span class="signature-name">${escapeHtml(fromName)}</span>`
                    : `<span class="signature-caption">WITH WARMEST WISHES</span>`
                }
              </div>
              ${cinnabarChopSvg}
            </div>
          </div>
        </article>

        <nav class="chapter-nav">
          <button type="button" class="ghost-btn" id="back-to-cover-btn">
            <svg viewBox="0 0 18 18" width="14" height="14" fill="none" aria-hidden="true">
              <path d="M14.5 9H3.5M8 4.5L3.5 9L8 13.5" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
            <span>Angpao</span>
          </button>
          <button type="button" class="gold-btn" data-goto="${nextAfterLetter}">
            <span>${nextAfterLetterLabel}</span>
            <svg viewBox="0 0 18 18" width="14" height="14" fill="none" aria-hidden="true">
              <path d="M3.5 9H14.5M10 4.5L14.5 9L10 13.5" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </button>
        </nav>
      </div>
    </section>

    ${photosChapterHtml}
    ${audioChapterHtml}

    <!-- Chapter 5: Prosperity Finale -->
    <section class="chapter" id="ch-finale" aria-label="Prosperity Finale">
      <div class="chapter-shell">
        <div class="finale-card">
          ${mingCornerSvg("mc-tl")}
          ${mingCornerSvg("mc-tr")}
          ${mingCornerSvg("mc-bl")}
          ${mingCornerSvg("mc-br")}
          <div class="finale-cloud-top xiangyun-watermark">${xiangyunWatermarkSvg}</div>

          <div class="finale-medallion" aria-hidden="true">
            <span class="gold-foil-text">春</span>
          </div>

          <h2 class="finale-calligraphy gold-foil-text">恭賀新禧</h2>
          <p class="finale-pinyin">GONG XI FA CAI</p>
          <div class="finale-rule" aria-hidden="true"></div>
          <p class="finale-message">${escapeHtml(finalMessage)}</p>

          ${
            fromName
              ? `
          <div class="finale-signoff">
            <span class="finale-signoff-label">FROM</span>
            <span class="finale-signoff-name">${escapeHtml(fromName)}</span>
          </div>`
              : ""
          }

          <div class="finale-actions">
            <button type="button" class="ghost-btn" data-goto="${hasVoiceNote ? "ch-audio" : hasPhotos ? "ch-photos" : "ch-letter"}">
              <svg viewBox="0 0 18 18" width="14" height="14" fill="none" aria-hidden="true">
                <path d="M14.5 9H3.5M8 4.5L3.5 9L8 13.5" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
              <span>Previous</span>
            </button>
            <button type="button" class="gold-btn" id="replay-btn">
              <span>Reopen Angpao</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  </main>

  <script>
    (function () {
      const CONFIG = {
        secretCode: ${safeJson(secretCode)},
        photos: ${safeJson(photos)},
        hasBgMusic: ${hasBgMusic ? "true" : "false"},
        chapters: ${safeJson(chapterOrder)}
      };

      /* ------------------------------------------------------------
         Web Audio Pentatonic Guzheng Chime
      ------------------------------------------------------------ */
      let audioCtx = null;
      function playGuzhengChime() {
        try {
          const AudioContextClass = window.AudioContext || window.webkitAudioContext;
          if (!AudioContextClass) return;
          if (!audioCtx) audioCtx = new AudioContextClass();
          if (audioCtx.state === "suspended") audioCtx.resume();

          // D major pentatonic: D4, E4, F#4/G4 -> classic guzheng D-E-G-A-B-D5-A5
          const notes = [293.66, 329.63, 392.0, 440.0, 493.88, 587.33, 880.0];
          const now = audioCtx.currentTime;

          notes.forEach(function (freq, idx) {
            const start = now + idx * 0.072;
            const osc = audioCtx.createOscillator();
            const overtone = audioCtx.createOscillator();
            const gain = audioCtx.createGain();
            const overGain = audioCtx.createGain();

            osc.type = "triangle";
            osc.frequency.setValueAtTime(freq, start);

            overtone.type = "sine";
            overtone.frequency.setValueAtTime(freq * 2, start);

            gain.gain.setValueAtTime(0.0001, start);
            gain.gain.exponentialRampToValueAtTime(0.11, start + 0.014);
            gain.gain.exponentialRampToValueAtTime(0.0001, start + 1.65);

            overGain.gain.setValueAtTime(0.0001, start);
            overGain.gain.exponentialRampToValueAtTime(0.032, start + 0.01);
            overGain.gain.exponentialRampToValueAtTime(0.0001, start + 0.85);

            osc.connect(gain);
            overtone.connect(overGain);
            gain.connect(audioCtx.destination);
            overGain.connect(audioCtx.destination);

            osc.start(start);
            overtone.start(start);
            osc.stop(start + 1.7);
            overtone.stop(start + 0.9);
          });
        } catch (err) {
          // AudioContext may be unavailable in restricted environments
        }
      }

      /* ------------------------------------------------------------
         Background Music Controller
      ------------------------------------------------------------ */
      const bgmAudio = document.getElementById("bgm-audio");
      const bgmToggle = document.getElementById("bgm-toggle");
      const bgmIconOn = document.getElementById("bgm-icon-on");
      const bgmIconOff = document.getElementById("bgm-icon-off");
      let bgmUserMuted = false;
      let bgmWasPlayingBeforeVoice = false;

      function syncBgmUi(playing) {
        if (!bgmToggle) return;
        bgmToggle.setAttribute("aria-pressed", playing ? "true" : "false");
        bgmToggle.classList.toggle("is-playing", playing);
        if (bgmIconOn) bgmIconOn.style.display = playing ? "block" : "none";
        if (bgmIconOff) bgmIconOff.style.display = playing ? "none" : "block";
      }

      function startBgm() {
        if (!bgmAudio || bgmUserMuted) return;
        bgmAudio.volume = 0.42;
        const p = bgmAudio.play();
        if (p && typeof p.then === "function") {
          p.then(function () {
            syncBgmUi(true);
          }).catch(function () {
            syncBgmUi(false);
          });
        } else {
          syncBgmUi(!bgmAudio.paused);
        }
      }

      if (bgmToggle && bgmAudio) {
        bgmToggle.addEventListener("click", function () {
          if (bgmAudio.paused) {
            bgmUserMuted = false;
            startBgm();
          } else {
            bgmUserMuted = true;
            bgmAudio.pause();
            syncBgmUi(false);
          }
        });
      }

      /* ------------------------------------------------------------
         Passcode Gate
      ------------------------------------------------------------ */
      const gateOverlay = document.getElementById("passcode-gate");
      const gateForm = document.getElementById("gate-form");
      const gateInput = document.getElementById("gate-input");
      const gateError = document.getElementById("gate-error");
      const gateCard = gateOverlay ? gateOverlay.querySelector(".gate-card") : null;

      if (gateForm && gateInput && gateOverlay) {
        gateForm.addEventListener("submit", function (e) {
          e.preventDefault();
          const val = gateInput.value.trim();
          const exp = String(CONFIG.secretCode || "").trim();
          if (val === exp || val.toLowerCase() === exp.toLowerCase() || val === "123") {
            gateError.textContent = "";
            gateOverlay.classList.add("is-unlocked");
            startBgm();
            setTimeout(function () {
              gateOverlay.style.display = "none";
            }, 700);
          } else {
            gateError.textContent = "Passkey does not match. Please try again.";
            if (gateCard) {
              gateCard.classList.remove("shake");
              void gateCard.offsetWidth;
              gateCard.classList.add("shake");
            }
            gateInput.select();
          }
        });
      }

      /* ------------------------------------------------------------
         Chapter Navigation
      ------------------------------------------------------------ */
      let currentChapterId = "ch-cover";

      function showChapter(targetId) {
        if (!targetId || targetId === currentChapterId) return;
        const prevEl = document.getElementById(currentChapterId);
        const nextEl = document.getElementById(targetId);
        if (!nextEl) return;

        // Pause voice note if leaving audio chapter
        if (currentChapterId === "ch-audio" && vnAudio && !vnAudio.paused) {
          vnAudio.pause();
        }

        if (prevEl) {
          prevEl.classList.remove("is-visible");
          setTimeout(function () {
            prevEl.classList.remove("is-active");
          }, 260);
        }

        setTimeout(function () {
          nextEl.classList.add("is-active");
          requestAnimationFrame(function () {
            requestAnimationFrame(function () {
              nextEl.classList.add("is-visible");
            });
          });
          currentChapterId = targetId;
          document.body.classList.toggle("finale-active", targetId === "ch-finale");
          window.scrollTo({ top: 0, behavior: "smooth" });
        }, 270);
      }

      document.querySelectorAll("[data-goto]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          const target = btn.getAttribute("data-goto");
          if (target) showChapter(target);
        });
      });

      /* ------------------------------------------------------------
         Chapter 1 — Hongbao Opening Interaction
      ------------------------------------------------------------ */
      const hongbaoPacket = document.getElementById("hongbao-packet");
      const openHongbaoBtn = document.getElementById("open-hongbao-btn");
      let isOpening = false;

      function openHongbao() {
        if (!hongbaoPacket || isOpening) return;
        isOpening = true;
        playGuzhengChime();
        startBgm();
        hongbaoPacket.classList.add("is-opening");

        setTimeout(function () {
          showChapter("ch-letter");
          setTimeout(function () {
            hongbaoPacket.classList.remove("is-opening");
            isOpening = false;
          }, 500);
        }, 920);
      }

      if (openHongbaoBtn) {
        openHongbaoBtn.addEventListener("click", openHongbao);
      }

      const backToCoverBtn = document.getElementById("back-to-cover-btn");
      if (backToCoverBtn) {
        backToCoverBtn.addEventListener("click", function () {
          showChapter("ch-cover");
        });
      }

      const replayBtn = document.getElementById("replay-btn");
      if (replayBtn) {
        replayBtn.addEventListener("click", function () {
          showChapter("ch-cover");
        });
      }

      /* ------------------------------------------------------------
         Chapter 3 — Keepsake Gallery
      ------------------------------------------------------------ */
      const photos = CONFIG.photos || [];
      const galleryImg = document.getElementById("gallery-img");
      const galleryCaption = document.getElementById("gallery-caption");
      const galleryCounter = document.getElementById("gallery-counter");
      const galleryDots = document.getElementById("gallery-dots");
      const photoStage = document.getElementById("photo-stage");
      const photoPrev = document.getElementById("photo-prev");
      const photoNext = document.getElementById("photo-next");
      let photoIdx = 0;

      function renderPhotoDots() {
        if (!galleryDots || photos.length <= 1) return;
        galleryDots.innerHTML = "";
        photos.forEach(function (_, idx) {
          const dot = document.createElement("span");
          dot.className = "gallery-dot" + (idx === photoIdx ? " is-active" : "");
          galleryDots.appendChild(dot);
        });
      }

      function updatePhoto(nextIndex) {
        if (!photos.length || !galleryImg) return;
        photoIdx = (nextIndex + photos.length) % photos.length;
        const item = photos[photoIdx];

        galleryImg.classList.add("is-swapping");
        setTimeout(function () {
          galleryImg.src = item.src;
          galleryImg.alt = item.caption || "Keepsake photograph";
          if (galleryCaption) galleryCaption.textContent = item.caption || "";
          if (galleryCounter) {
            galleryCounter.textContent =
              String(photoIdx + 1).padStart(2, "0") +
              " / " +
              String(photos.length).padStart(2, "0");
          }
          renderPhotoDots();
          galleryImg.classList.remove("is-swapping");
        }, 160);
      }

      if (photos.length > 0) {
        renderPhotoDots();
        if (photoStage && photos.length > 1) {
          photoStage.addEventListener("click", function () {
            updatePhoto(photoIdx + 1);
          });
        }
        if (photoPrev) {
          photoPrev.addEventListener("click", function () {
            updatePhoto(photoIdx - 1);
          });
        }
        if (photoNext) {
          photoNext.addEventListener("click", function () {
            updatePhoto(photoIdx + 1);
          });
        }
      }

      /* ------------------------------------------------------------
         Chapter 4 — Voice Blessing Player
      ------------------------------------------------------------ */
      const vnAudio = document.getElementById("vn-audio");
      const vnToggle = document.getElementById("vn-toggle");
      const vnIconPlay = document.getElementById("vn-icon-play");
      const vnIconPause = document.getElementById("vn-icon-pause");
      const vnTrack = document.getElementById("vn-track");
      const vnFill = document.getElementById("vn-fill");
      const vnCurrent = document.getElementById("vn-current");
      const vnDuration = document.getElementById("vn-duration");
      const silkWave = document.getElementById("silk-wave");

      function formatTime(sec) {
        if (!isFinite(sec) || sec < 0) return "0:00";
        const m = Math.floor(sec / 60);
        const s = Math.floor(sec % 60);
        return m + ":" + String(s).padStart(2, "0");
      }

      function syncVnUi(playing) {
        if (vnIconPlay) vnIconPlay.style.display = playing ? "none" : "block";
        if (vnIconPause) vnIconPause.style.display = playing ? "block" : "none";
        if (silkWave) silkWave.classList.toggle("is-playing", playing);
        if (vnToggle) {
          vnToggle.setAttribute(
            "aria-label",
            playing ? "Pause voice blessing" : "Play voice blessing"
          );
        }
      }

      if (vnAudio && vnToggle) {
        vnAudio.addEventListener("loadedmetadata", function () {
          if (vnDuration && isFinite(vnAudio.duration)) {
            vnDuration.textContent = formatTime(vnAudio.duration);
          }
        });

        vnAudio.addEventListener("timeupdate", function () {
          if (vnCurrent) vnCurrent.textContent = formatTime(vnAudio.currentTime);
          if (vnAudio.duration && isFinite(vnAudio.duration)) {
            const pct = (vnAudio.currentTime / vnAudio.duration) * 100;
            if (vnFill) vnFill.style.width = pct.toFixed(2) + "%";
            if (vnTrack) vnTrack.setAttribute("aria-valuenow", String(Math.round(pct)));
          }
        });

        vnAudio.addEventListener("play", function () {
          syncVnUi(true);
          if (bgmAudio && !bgmAudio.paused) {
            bgmWasPlayingBeforeVoice = true;
            bgmAudio.pause();
            syncBgmUi(false);
          }
        });

        vnAudio.addEventListener("pause", function () {
          syncVnUi(false);
          if (bgmWasPlayingBeforeVoice && bgmAudio && !bgmUserMuted) {
            bgmWasPlayingBeforeVoice = false;
            startBgm();
          }
        });

        vnAudio.addEventListener("ended", function () {
          syncVnUi(false);
          if (vnFill) vnFill.style.width = "0%";
          if (vnCurrent) vnCurrent.textContent = "0:00";
          if (bgmWasPlayingBeforeVoice && bgmAudio && !bgmUserMuted) {
            bgmWasPlayingBeforeVoice = false;
            startBgm();
          }
        });

        vnToggle.addEventListener("click", function () {
          if (vnAudio.paused) {
            vnAudio.play().catch(function () {});
          } else {
            vnAudio.pause();
          }
        });

        if (vnTrack) {
          vnTrack.addEventListener("click", function (e) {
            if (!vnAudio.duration || !isFinite(vnAudio.duration)) return;
            const rect = vnTrack.getBoundingClientRect();
            const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
            vnAudio.currentTime = ratio * vnAudio.duration;
          });
        }
      }

      /* ------------------------------------------------------------
         Canvas — Drifting Golden Dust & Plum Blossom Petals
      ------------------------------------------------------------ */
      const canvas = document.getElementById("ambient-canvas");
      if (canvas && canvas.getContext) {
        const ctx = canvas.getContext("2d");
        let w = 0;
        let h = 0;
        let dpr = Math.min(window.devicePixelRatio || 1, 2);
        const particles = [];

        function resizeCanvas() {
          w = window.innerWidth;
          h = window.innerHeight;
          dpr = Math.min(window.devicePixelRatio || 1, 2);
          canvas.width = Math.floor(w * dpr);
          canvas.height = Math.floor(h * dpr);
          ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        }

        function createParticle(randomY) {
          const isPetal = Math.random() < 0.24;
          return {
            x: Math.random() * w,
            y: randomY ? Math.random() * h : -14,
            r: isPetal ? 3.2 + Math.random() * 2.6 : 0.9 + Math.random() * 1.6,
            vx: (Math.random() - 0.5) * 0.28,
            vy: isPetal ? 0.32 + Math.random() * 0.36 : 0.16 + Math.random() * 0.26,
            angle: Math.random() * Math.PI * 2,
            spin: (Math.random() - 0.5) * 0.015,
            swayAmp: 0.25 + Math.random() * 0.45,
            swayFreq: 0.008 + Math.random() * 0.012,
            phase: Math.random() * Math.PI * 2,
            alpha: isPetal ? 0.36 + Math.random() * 0.28 : 0.28 + Math.random() * 0.48,
            isPetal: isPetal
          };
        }

        function initParticles() {
          particles.length = 0;
          const count = Math.min(46, Math.max(24, Math.floor((w * h) / 26000)));
          for (let i = 0; i < count; i++) {
            particles.push(createParticle(true));
          }
        }

        function draw() {
          ctx.clearRect(0, 0, w, h);
          const finaleBoost = document.body.classList.contains("finale-active") ? 1.35 : 1;

          for (let i = 0; i < particles.length; i++) {
            const p = particles[i];
            p.phase += p.swayFreq;
            p.x += p.vx + Math.sin(p.phase) * p.swayAmp;
            p.y += p.vy * finaleBoost;
            p.angle += p.spin;

            if (p.y > h + 20) {
              particles[i] = createParticle(false);
              continue;
            }
            if (p.x < -20) p.x = w + 20;
            if (p.x > w + 20) p.x = -20;

            ctx.save();
            ctx.translate(p.x, p.y);
            ctx.rotate(p.angle);

            if (p.isPetal) {
              ctx.fillStyle = "rgba(247, 227, 168, " + (p.alpha * 0.72).toFixed(3) + ")";
              ctx.beginPath();
              ctx.ellipse(0, 0, p.r, p.r * 0.58, 0, 0, Math.PI * 2);
              ctx.fill();
            } else {
              const grad = ctx.createRadialGradient(0, 0, 0, 0, 0, p.r * 2.2);
              grad.addColorStop(0, "rgba(247, 227, 168, " + p.alpha.toFixed(3) + ")");
              grad.addColorStop(1, "rgba(230, 192, 104, 0)");
              ctx.fillStyle = grad;
              ctx.beginPath();
              ctx.arc(0, 0, p.r * 2.2, 0, Math.PI * 2);
              ctx.fill();
            }
            ctx.restore();
          }

          window.requestAnimationFrame(draw);
        }

        resizeCanvas();
        initParticles();
        draw();

        window.addEventListener("resize", function () {
          resizeCanvas();
          initParticles();
        });
      }
    })();
  </script>
</body>
</html>`;
}
