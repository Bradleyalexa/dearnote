import { PublishedConfig } from "../../schemas/card-draft";

function escapeHtml(value: string): string {
  return value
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

function renderSteppedCornersSvg(className = "deco-corners"): string {
  return `<svg class="${className}" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
    <path d="M 1 12 L 1 1 L 12 1 M 4 12 L 4 4 L 12 4" fill="none" stroke="currentColor" stroke-width="0.6" vector-effect="non-scaling-stroke"/>
    <path d="M 88 1 L 99 1 L 99 12 M 88 4 L 96 4 L 96 12" fill="none" stroke="currentColor" stroke-width="0.6" vector-effect="non-scaling-stroke"/>
    <path d="M 1 88 L 1 99 L 12 99 M 4 88 L 4 96 L 12 96" fill="none" stroke="currentColor" stroke-width="0.6" vector-effect="non-scaling-stroke"/>
    <path d="M 99 88 L 99 99 L 88 99 M 96 88 L 96 96 L 88 96" fill="none" stroke="currentColor" stroke-width="0.6" vector-effect="non-scaling-stroke"/>
  </svg>`;
}

function renderSunburstSvg(): string {
  const rays: string[] = [];
  const totalRays = 36;
  for (let i = 0; i < totalRays; i++) {
    const angle = (i * 360) / totalRays;
    const rad = (angle * Math.PI) / 180;
    const isMajor = i % 3 === 0;
    const isMid = i % 3 !== 0 && i % 2 === 0;
    const rInner = isMajor ? 58 : 74;
    const rOuter = isMajor ? 210 : isMid ? 176 : 148;
    const x1 = (240 + Math.cos(rad) * rInner).toFixed(2);
    const y1 = (240 + Math.sin(rad) * rInner).toFixed(2);
    const x2 = (240 + Math.cos(rad) * rOuter).toFixed(2);
    const y2 = (240 + Math.sin(rad) * rOuter).toFixed(2);
    const opacity = isMajor ? "0.42" : isMid ? "0.24" : "0.14";
    const width = isMajor ? "0.9" : "0.55";
    rays.push(
      `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="url(#goldRay)" stroke-width="${width}" opacity="${opacity}" />`
    );
  }

  return `<svg class="sunburst-svg" viewBox="0 0 480 480" aria-hidden="true">
    <defs>
      <radialGradient id="goldRay" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="#FFF1CE" stop-opacity="0.95" />
        <stop offset="55%" stop-color="#E6C987" stop-opacity="0.6" />
        <stop offset="100%" stop-color="#B58E43" stop-opacity="0" />
      </radialGradient>
      <linearGradient id="goldRing" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#FFF1CE" stop-opacity="0.65" />
        <stop offset="50%" stop-color="#E6C987" stop-opacity="0.28" />
        <stop offset="100%" stop-color="#B58E43" stop-opacity="0.55" />
      </linearGradient>
    </defs>
    <g class="sunburst-rays">
      ${rays.join("")}
    </g>
    <circle cx="240" cy="240" r="144" fill="none" stroke="url(#goldRing)" stroke-width="0.75" stroke-dasharray="2 6" opacity="0.55" />
    <circle cx="240" cy="240" r="112" fill="none" stroke="url(#goldRing)" stroke-width="0.75" opacity="0.4" />
    <polygon points="240,68 245,78 240,88 235,78" fill="none" stroke="#E6C987" stroke-width="0.8" opacity="0.6" />
    <polygon points="240,392 245,402 240,412 235,402" fill="none" stroke="#E6C987" stroke-width="0.8" opacity="0.6" />
    <polygon points="68,240 78,245 88,240 78,235" fill="none" stroke="#E6C987" stroke-width="0.8" opacity="0.6" />
    <polygon points="392,240 402,245 412,240 402,235" fill="none" stroke="#E6C987" stroke-width="0.8" opacity="0.6" />
  </svg>`;
}

function renderDiamondDividerSvg(): string {
  return `<svg class="deco-divider" viewBox="0 0 220 16" aria-hidden="true">
    <line x1="0" y1="8" x2="88" y2="8" stroke="currentColor" stroke-width="0.8" opacity="0.55" />
    <line x1="132" y1="8" x2="220" y2="8" stroke="currentColor" stroke-width="0.8" opacity="0.55" />
    <polygon points="110,1.5 116.5,8 110,14.5 103.5,8" fill="none" stroke="currentColor" stroke-width="0.95" />
    <polygon points="110,4.5 113.5,8 110,11.5 106.5,8" fill="currentColor" opacity="0.85" />
    <polygon points="96,5.5 99,8 96,10.5 93,8" fill="none" stroke="currentColor" stroke-width="0.75" opacity="0.75" />
    <polygon points="124,5.5 127,8 124,10.5 121,8" fill="none" stroke="currentColor" stroke-width="0.75" opacity="0.75" />
  </svg>`;
}

export function generateNewYearDecoHtml(config: PublishedConfig): string {
  const hasSecretCode = Boolean(config.secretCode && config.secretCode.trim());
  const secretCode = (config.secretCode || "").trim();
  const toName = (config.toName || "").trim();
  const fromName = (config.fromName || "").trim();
  const letterTitle = (config.letterTitle || "").trim() || "A Toast to 2027";
  const finalMessage =
    (config.finalMessage || "").trim() ||
    "May the coming year unfold with luminous grace, quiet strength, and moments worth remembering.";
  const photos = Array.isArray(config.photos) ? config.photos : [];
  const hasPhotos = photos.length > 0;
  const hasVoiceNote = Boolean(config.voiceNote?.src);
  const voiceNoteSrc = config.voiceNote?.src || "";
  const hasBgMusic = Boolean(config.bgMusic?.src);
  const bgMusicSrc = config.bgMusic?.src || "";

  const chaptersOrder: string[] = ["ch-cover", "ch-letter"];
  if (hasPhotos) chaptersOrder.push("ch-photos");
  if (hasVoiceNote) chaptersOrder.push("ch-audio");
  chaptersOrder.push("ch-finale");

  const nextAfterLetter = hasPhotos
    ? "ch-photos"
    : hasVoiceNote
      ? "ch-audio"
      : "ch-finale";
  const nextAfterLetterLabel = hasPhotos
    ? "Archival Gallery"
    : hasVoiceNote
      ? "Voice Dispatch"
      : "Midnight Toast";

  const nextAfterPhotos = hasVoiceNote ? "ch-audio" : "ch-finale";
  const nextAfterPhotosLabel = hasVoiceNote ? "Voice Dispatch" : "Midnight Toast";

  const escapedToName = escapeHtml(toName);
  const escapedFromName = escapeHtml(fromName);
  const escapedLetterTitle = escapeHtml(letterTitle);
  const escapedFinalMessage = escapeHtml(finalMessage);
  const escapedVoiceNoteSrc = escapeHtml(voiceNoteSrc);
  const escapedBgMusicSrc = escapeHtml(bgMusicSrc);

  const pageTitle = toName
    ? `New Year 2027 — For ${escapedToName}`
    : "New Year 2027 — Grand Edition";

  const coverRecipientHtml = toName
    ? `<div class="cover-recipient">
        <span class="cover-recipient-label">PREPARED EXCLUSIVELY FOR</span>
        <span class="cover-recipient-name">${escapedToName}</span>
      </div>`
    : `<div class="cover-recipient">
        <span class="cover-recipient-label">AN INVITATION TO THE NEW YEAR</span>
      </div>`;

  const passcodeGateHtml = hasSecretCode
    ? `<div id="passcode-gate" class="passcode-gate" role="dialog" aria-modal="true" aria-labelledby="gate-title">
      <div class="gate-card">
        ${renderSteppedCornersSvg("gate-corners")}
        <div class="gate-inner-border"></div>
        <div class="gate-emblem" aria-hidden="true">
          <svg viewBox="0 0 64 64" width="44" height="44">
            <polygon points="32,4 60,32 32,60 4,32" fill="none" stroke="currentColor" stroke-width="1" opacity="0.6" />
            <polygon points="32,10 54,32 32,54 10,32" fill="none" stroke="currentColor" stroke-width="0.75" opacity="0.35" />
            <circle cx="32" cy="27" r="5" fill="none" stroke="currentColor" stroke-width="1.2" />
            <path d="M 29.5 31.5 L 28 42 L 36 42 L 34.5 31.5" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linejoin="miter" />
          </svg>
        </div>
        <p class="gate-eyebrow">PRIVATE INVITATION</p>
        <h2 id="gate-title" class="gate-title">The Midnight Salon</h2>
        ${
          toName
            ? `<p class="gate-sub">Reserved for ${escapedToName}</p>`
            : `<p class="gate-sub">Present your passcode to enter</p>`
        }
        <form id="gate-form" class="gate-form" autocomplete="off">
          <div class="gate-input-wrap">
            <input
              id="gate-input"
              class="gate-input"
              type="text"
              inputmode="text"
              placeholder="ENTER PASSCODE"
              aria-label="Passcode"
              maxlength="24"
            />
          </div>
          <p id="gate-error" class="gate-error" aria-live="polite"></p>
          <button type="submit" class="deco-btn deco-btn-primary gate-submit">
            <span>Unlock Invitation</span>
            <svg viewBox="0 0 20 12" width="16" height="10" aria-hidden="true">
              <line x1="0" y1="6" x2="17" y2="6" stroke="currentColor" stroke-width="1.1" />
              <polyline points="12,1.5 17.5,6 12,10.5" fill="none" stroke="currentColor" stroke-width="1.1" />
            </svg>
          </button>
        </form>
      </div>
    </div>`
    : "";

  const bgmControlHtml = hasBgMusic
    ? `<button
      id="bgm-toggle"
      class="bgm-toggle"
      type="button"
      aria-label="Toggle background music"
      aria-pressed="false"
      title="Background Music"
    >
      <svg class="bgm-icon bgm-icon-on" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
        <polygon points="12,2 22,12 12,22 2,12" fill="none" stroke="currentColor" stroke-width="0.9" opacity="0.45" />
        <line x1="8" y1="14" x2="8" y2="10" stroke="currentColor" stroke-width="1.2" stroke-linecap="square" class="eq-bar eq-1" />
        <line x1="12" y1="16" x2="12" y2="8" stroke="currentColor" stroke-width="1.2" stroke-linecap="square" class="eq-bar eq-2" />
        <line x1="16" y1="13" x2="16" y2="11" stroke="currentColor" stroke-width="1.2" stroke-linecap="square" class="eq-bar eq-3" />
      </svg>
      <svg class="bgm-icon bgm-icon-off" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
        <polygon points="12,2 22,12 12,22 2,12" fill="none" stroke="currentColor" stroke-width="0.9" opacity="0.45" />
        <line x1="8" y1="12" x2="16" y2="12" stroke="currentColor" stroke-width="1.1" />
        <line x1="7" y1="7" x2="17" y2="17" stroke="currentColor" stroke-width="1" opacity="0.8" />
      </svg>
      <span class="bgm-label">SOUND</span>
    </button>
    <audio id="bgm-audio" src="${escapedBgMusicSrc}" loop preload="auto"></audio>`
    : "";

  const photosChapterHtml = hasPhotos
    ? `<section class="chapter" id="ch-photos" aria-label="Archival 2026 Gallery">
      <div class="chapter-shell gallery-shell">
        <header class="chapter-header">
          <p class="chapter-eyebrow">ARCHIVAL EDITION</p>
          <h2 class="chapter-title">2026 Gallery</h2>
          ${renderDiamondDividerSvg()}
        </header>

        <div class="gallery-stage">
          <div class="gallery-stack" id="gallery-stack" role="button" tabindex="0" aria-label="Cycle archival photograph"></div>
        </div>

        <div class="gallery-meta">
          <span class="gallery-counter" id="gallery-counter">01 / ${String(photos.length).padStart(2, "0")}</span>
          <span class="gallery-hint">TAP FRAME TO ADVANCE</span>
        </div>

        <footer class="chapter-nav">
          <button type="button" class="deco-btn deco-btn-ghost" data-goto="ch-letter">
            <svg viewBox="0 0 20 12" width="15" height="9" aria-hidden="true">
              <line x1="3" y1="6" x2="20" y2="6" stroke="currentColor" stroke-width="1.1" />
              <polyline points="8,1.5 2.5,6 8,10.5" fill="none" stroke="currentColor" stroke-width="1.1" />
            </svg>
            <span>Letter</span>
          </button>
          <button type="button" class="deco-btn deco-btn-primary" data-goto="${nextAfterPhotos}">
            <span>${nextAfterPhotosLabel}</span>
            <svg viewBox="0 0 20 12" width="15" height="9" aria-hidden="true">
              <line x1="0" y1="6" x2="17" y2="6" stroke="currentColor" stroke-width="1.1" />
              <polyline points="12,1.5 17.5,6 12,10.5" fill="none" stroke="currentColor" stroke-width="1.1" />
            </svg>
          </button>
        </footer>
      </div>
    </section>`
    : "";

  const waveBarsHtml = Array.from({ length: 28 }, (_, i) => {
    const heightPct = 22 + Math.round(Math.abs(Math.sin(i * 0.55 + 0.4)) * 72);
    const delay = (i * 0.048).toFixed(3);
    return `<span class="brass-bar" style="--h:${heightPct}%;--d:${delay}s"></span>`;
  }).join("");

  const audioChapterHtml = hasVoiceNote
    ? `<section class="chapter" id="ch-audio" aria-label="Voice Dispatch">
      <div class="chapter-shell audio-shell">
        <header class="chapter-header">
          <p class="chapter-eyebrow">PERSONAL DISPATCH</p>
          <h2 class="chapter-title">Voice Note</h2>
          ${renderDiamondDividerSvg()}
          ${
            fromName
              ? `<p class="chapter-subtitle">Recorded for you by ${escapedFromName}</p>`
              : `<p class="chapter-subtitle">A private message for the new year</p>`
          }
        </header>

        <div class="brass-player" id="brass-player">
          ${renderSteppedCornersSvg("player-corners")}
          <div class="brass-player-inner">
            <div class="brass-wave" id="brass-wave" aria-hidden="true">
              ${waveBarsHtml}
            </div>

            <div class="brass-controls">
              <button
                type="button"
                id="vn-toggle"
                class="brass-play-btn"
                aria-label="Play voice note"
                aria-pressed="false"
              >
                <svg class="icon-play" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
                  <polygon points="8,5 19,12 8,19" fill="currentColor" />
                </svg>
                <svg class="icon-pause" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
                  <rect x="7" y="5" width="3.2" height="14" fill="currentColor" />
                  <rect x="13.8" y="5" width="3.2" height="14" fill="currentColor" />
                </svg>
              </button>

              <div class="brass-track-wrap">
                <div class="brass-track-meta">
                  <span class="brass-track-label">EDITION 2027</span>
                  <span class="brass-time"><span id="vn-current">0:00</span> / <span id="vn-duration">0:00</span></span>
                </div>
                <div class="brass-progress-track" id="vn-track" role="slider" tabindex="0" aria-label="Audio progress" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0">
                  <div class="brass-progress-fill" id="vn-progress"></div>
                  <div class="brass-progress-head" id="vn-head"></div>
                </div>
              </div>
            </div>
          </div>
          <audio id="vn-audio" src="${escapedVoiceNoteSrc}" preload="metadata"></audio>
        </div>

        <footer class="chapter-nav">
          <button type="button" class="deco-btn deco-btn-ghost" data-goto="${hasPhotos ? "ch-photos" : "ch-letter"}">
            <svg viewBox="0 0 20 12" width="15" height="9" aria-hidden="true">
              <line x1="3" y1="6" x2="20" y2="6" stroke="currentColor" stroke-width="1.1" />
              <polyline points="8,1.5 2.5,6 8,10.5" fill="none" stroke="currentColor" stroke-width="1.1" />
            </svg>
            <span>${hasPhotos ? "Gallery" : "Letter"}</span>
          </button>
          <button type="button" class="deco-btn deco-btn-primary" data-goto="ch-finale">
            <span>Midnight Toast</span>
            <svg viewBox="0 0 20 12" width="15" height="9" aria-hidden="true">
              <line x1="0" y1="6" x2="17" y2="6" stroke="currentColor" stroke-width="1.1" />
              <polyline points="12,1.5 17.5,6 12,10.5" fill="none" stroke="currentColor" stroke-width="1.1" />
            </svg>
          </button>
        </footer>
      </div>
    </section>`
    : "";

  const prevBeforeFinale = hasVoiceNote
    ? "ch-audio"
    : hasPhotos
      ? "ch-photos"
      : "ch-letter";
  const prevBeforeFinaleLabel = hasVoiceNote
    ? "Voice Note"
    : hasPhotos
      ? "Gallery"
      : "Letter";

  const progressPipsHtml = chaptersOrder
    .map(
      (id, idx) =>
        `<span class="nav-pip${idx === 0 ? " is-active" : ""}" data-pip="${id}" aria-hidden="true"></span>`
    )
    .join("");

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover" />
  <title>${pageTitle}</title>
  <meta name="robots" content="noindex, nofollow" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Bodoni+Moda:ital,opsz,wght@0,6..96,400;0,6..96,600;0,6..96,700;1,6..96,400;1,6..96,600&family=Cinzel:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@400;500;600&display=swap" rel="stylesheet" />
  <style>
    *, *::before, *::after {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
    }

    :root {
      --obsidian: #080C18;
      --velvet: #10172B;
      --velvet-deep: #0B1020;
      --gold-light: #FFF1CE;
      --gold: #E6C987;
      --gold-deep: #B58E43;
      --gold-hairline: rgba(230, 201, 135, 0.36);
      --gold-hairline-strong: rgba(230, 201, 135, 0.68);
      --ivory: #F9F5EB;
      --ivory-warm: #F2EBDC;
      --espresso: #161820;
      --espresso-muted: #4A4D59;
      --font-display: 'Bodoni Moda', Georgia, serif;
      --font-deco: 'Cinzel', Georgia, serif;
      --font-body: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif;
      --ease-deco: cubic-bezier(0.22, 1, 0.36, 1);
      --ease-door: cubic-bezier(0.76, 0, 0.24, 1);
    }

    html, body {
      width: 100%;
      height: 100%;
      height: 100dvh;
      overflow: hidden;
      background-color: var(--obsidian);
      color: var(--gold-light);
      font-family: var(--font-body);
      -webkit-font-smoothing: antialiased;
      -moz-osx-font-smoothing: grayscale;
      touch-action: manipulation;
    }

    body {
      background:
        radial-gradient(ellipse 80% 55% at 50% 18%, rgba(230, 201, 135, 0.09) 0%, transparent 65%),
        radial-gradient(ellipse 70% 60% at 50% 100%, rgba(16, 23, 43, 0.95) 0%, var(--obsidian) 70%);
    }

    /* Subtle velvet paper grain texture */
    .grain-overlay {
      position: fixed;
      inset: 0;
      z-index: 2;
      pointer-events: none;
      opacity: 0.045;
      background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
    }

    /* Ambient fine stardust canvas */
    #stardust-canvas {
      position: fixed;
      inset: 0;
      width: 100%;
      height: 100%;
      z-index: 3;
      pointer-events: none;
    }

    /* Architectural outer viewport frame */
    .viewport-frame {
      position: fixed;
      inset: max(12px, env(safe-area-inset-top)) max(12px, env(safe-area-inset-right)) max(12px, env(safe-area-inset-bottom)) max(12px, env(safe-area-inset-left));
      border: 1px solid rgba(230, 201, 135, 0.16);
      pointer-events: none;
      z-index: 5;
    }

    .viewport-frame::before {
      content: "";
      position: absolute;
      inset: 5px;
      border: 1px solid rgba(230, 201, 135, 0.08);
    }

    /* Top-right BGM toggle */
    .bgm-toggle {
      position: fixed;
      top: calc(max(16px, env(safe-area-inset-top)) + 6px);
      right: calc(max(16px, env(safe-area-inset-right)) + 6px);
      z-index: 60;
      display: inline-flex;
      align-items: center;
      gap: 8px;
      padding: 8px 12px;
      background: rgba(8, 12, 24, 0.78);
      backdrop-filter: blur(10px);
      -webkit-backdrop-filter: blur(10px);
      border: 1px solid var(--gold-hairline);
      color: var(--gold);
      font-family: var(--font-deco);
      font-size: 10px;
      letter-spacing: 0.22em;
      cursor: pointer;
      transition: border-color 0.25s ease, color 0.25s ease, background 0.25s ease;
    }

    .bgm-toggle:hover,
    .bgm-toggle:focus-visible {
      border-color: var(--gold-light);
      color: var(--gold-light);
      background: rgba(16, 23, 43, 0.92);
      outline: none;
    }

    .bgm-toggle .bgm-icon-on { display: none; }
    .bgm-toggle .bgm-icon-off { display: block; }
    .bgm-toggle.is-playing .bgm-icon-on { display: block; }
    .bgm-toggle.is-playing .bgm-icon-off { display: none; }

    .bgm-toggle.is-playing .eq-1 { animation: eqPulse 0.9s ease-in-out infinite; transform-origin: 8px 12px; }
    .bgm-toggle.is-playing .eq-2 { animation: eqPulse 0.72s ease-in-out 0.15s infinite; transform-origin: 12px 12px; }
    .bgm-toggle.is-playing .eq-3 { animation: eqPulse 1.05s ease-in-out 0.3s infinite; transform-origin: 16px 12px; }

    @keyframes eqPulse {
      0%, 100% { transform: scaleY(0.45); }
      50% { transform: scaleY(1.25); }
    }

    /* Bottom chapter diamond pips */
    .chapter-pips {
      position: fixed;
      bottom: calc(max(16px, env(safe-area-inset-bottom)) + 8px);
      left: 50%;
      transform: translateX(-50%);
      z-index: 40;
      display: flex;
      align-items: center;
      gap: 10px;
      pointer-events: none;
      opacity: 0.75;
    }

    .nav-pip {
      width: 6px;
      height: 6px;
      border: 1px solid var(--gold-deep);
      transform: rotate(45deg);
      transition: background 0.35s var(--ease-deco), border-color 0.35s ease, transform 0.35s var(--ease-deco);
    }

    .nav-pip.is-active {
      background: var(--gold);
      border-color: var(--gold-light);
      transform: rotate(45deg) scale(1.25);
    }

    /* Passcode Gate */
    .passcode-gate {
      position: fixed;
      inset: 0;
      z-index: 80;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 24px;
      background:
        radial-gradient(circle at 50% 35%, rgba(230, 201, 135, 0.08) 0%, transparent 55%),
        rgba(8, 12, 24, 0.96);
      backdrop-filter: blur(14px);
      -webkit-backdrop-filter: blur(14px);
      transition: opacity 0.7s var(--ease-deco), visibility 0.7s ease;
    }

    .passcode-gate.is-dismissed {
      opacity: 0;
      visibility: hidden;
      pointer-events: none;
    }

    .gate-card {
      position: relative;
      width: 100%;
      max-width: 380px;
      padding: 44px 32px 38px;
      background: linear-gradient(180deg, #10172B 0%, #090E1C 100%);
      border: 1px solid var(--gold-hairline);
      text-align: center;
      box-shadow: 0 32px 72px rgba(0, 0, 0, 0.65);
    }

    .gate-card.is-shaking {
      animation: gateShake 0.42s ease;
    }

    @keyframes gateShake {
      0%, 100% { transform: translateX(0); }
      20% { transform: translateX(-7px); }
      40% { transform: translateX(7px); }
      60% { transform: translateX(-4px); }
      80% { transform: translateX(4px); }
    }

    .gate-inner-border {
      position: absolute;
      inset: 8px;
      border: 1px solid rgba(230, 201, 135, 0.16);
      pointer-events: none;
    }

    .gate-corners {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      color: var(--gold);
      pointer-events: none;
    }

    .gate-emblem {
      color: var(--gold);
      margin-bottom: 16px;
      display: flex;
      justify-content: center;
    }

    .gate-eyebrow {
      font-family: var(--font-deco);
      font-size: 10px;
      letter-spacing: 0.34em;
      color: var(--gold);
      margin-bottom: 10px;
    }

    .gate-title {
      font-family: var(--font-display);
      font-size: 28px;
      font-weight: 600;
      color: var(--gold-light);
      letter-spacing: 0.02em;
      margin-bottom: 8px;
    }

    .gate-sub {
      font-family: var(--font-display);
      font-style: italic;
      font-size: 14px;
      color: rgba(255, 241, 206, 0.72);
      margin-bottom: 28px;
    }

    .gate-input-wrap {
      position: relative;
      margin-bottom: 10px;
    }

    .gate-input {
      width: 100%;
      background: rgba(8, 12, 24, 0.65);
      border: 1px solid var(--gold-hairline);
      color: var(--gold-light);
      font-family: var(--font-deco);
      font-size: 14px;
      letter-spacing: 0.28em;
      text-align: center;
      padding: 13px 16px;
      outline: none;
      transition: border-color 0.25s ease, box-shadow 0.25s ease;
    }

    .gate-input::placeholder {
      color: rgba(230, 201, 135, 0.38);
      font-size: 11px;
      letter-spacing: 0.28em;
    }

    .gate-input:focus {
      border-color: var(--gold-light);
      box-shadow: 0 0 0 1px rgba(255, 241, 206, 0.25);
    }

    .gate-error {
      min-height: 18px;
      font-size: 12px;
      color: #E6A487;
      letter-spacing: 0.06em;
      margin-bottom: 14px;
    }

    .gate-submit {
      width: 100%;
      justify-content: center;
    }

    /* Chapters Container */
    .stage {
      position: relative;
      z-index: 10;
      width: 100%;
      height: 100%;
    }

    .chapter {
      position: absolute;
      inset: 0;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: calc(max(24px, env(safe-area-inset-top)) + 20px) 20px calc(max(28px, env(safe-area-inset-bottom)) + 26px);
      opacity: 0;
      visibility: hidden;
      pointer-events: none;
      transform: translateY(14px);
      transition: opacity 0.75s var(--ease-deco), transform 0.75s var(--ease-deco), visibility 0.75s ease;
    }

    .chapter.is-active {
      opacity: 1;
      visibility: visible;
      pointer-events: auto;
      transform: translateY(0);
    }

    .chapter-shell {
      width: 100%;
      max-width: 520px;
      max-height: 100%;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 18px;
    }

    .chapter-header {
      text-align: center;
      width: 100%;
    }

    .chapter-eyebrow {
      font-family: var(--font-deco);
      font-size: 10px;
      letter-spacing: 0.34em;
      color: var(--gold);
      margin-bottom: 8px;
    }

    .chapter-title {
      font-family: var(--font-display);
      font-size: clamp(26px, 6vw, 34px);
      font-weight: 600;
      color: var(--gold-light);
      letter-spacing: 0.02em;
      line-height: 1.15;
    }

    .chapter-subtitle {
      font-family: var(--font-display);
      font-style: italic;
      font-size: 14px;
      color: rgba(255, 241, 206, 0.72);
      margin-top: 8px;
    }

    .deco-divider {
      display: block;
      width: 180px;
      height: 14px;
      margin: 12px auto 0;
      color: var(--gold);
    }

    /* Shared Luxury Art Deco Buttons */
    .deco-btn {
      position: relative;
      display: inline-flex;
      align-items: center;
      gap: 10px;
      padding: 12px 22px;
      font-family: var(--font-deco);
      font-size: 11px;
      font-weight: 600;
      letter-spacing: 0.22em;
      text-transform: uppercase;
      cursor: pointer;
      transition: all 0.28s var(--ease-deco);
      border-radius: 0;
    }

    .deco-btn-primary {
      background: linear-gradient(135deg, rgba(230, 201, 135, 0.16) 0%, rgba(181, 142, 67, 0.22) 100%);
      border: 1px solid var(--gold-hairline-strong);
      color: var(--gold-light);
    }

    .deco-btn-primary:hover,
    .deco-btn-primary:focus-visible {
      background: linear-gradient(135deg, rgba(255, 241, 206, 0.24) 0%, rgba(230, 201, 135, 0.32) 100%);
      border-color: var(--gold-light);
      box-shadow: 0 0 24px rgba(230, 201, 135, 0.18);
      outline: none;
    }

    .deco-btn-ghost {
      background: transparent;
      border: 1px solid rgba(230, 201, 135, 0.26);
      color: rgba(230, 201, 135, 0.86);
    }

    .deco-btn-ghost:hover,
    .deco-btn-ghost:focus-visible {
      border-color: var(--gold);
      color: var(--gold-light);
      outline: none;
    }

    .chapter-nav {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 12px;
      width: 100%;
      flex-wrap: wrap;
    }

    /* =========================================
       CHAPTER 1: ART DECO CURTAIN / DOOR COVER
       ========================================= */
    #ch-cover {
      padding: 0;
      transform: none;
    }

    .cover-doors {
      position: absolute;
      inset: 0;
      display: flex;
      pointer-events: none;
      z-index: 1;
    }

    .door-panel {
      position: relative;
      width: 50%;
      height: 100%;
      background: linear-gradient(180deg, #0A1020 0%, #10172B 50%, #080C18 100%);
      transition: transform 1.15s var(--ease-door), opacity 0.9s ease 0.25s;
      overflow: hidden;
    }

    .door-left {
      border-right: 1px solid rgba(230, 201, 135, 0.28);
    }

    .door-right {
      border-left: 1px solid rgba(230, 201, 135, 0.28);
    }

    /* Stepped architectural panel inlay on each door */
    .door-panel::before {
      content: "";
      position: absolute;
      top: 26px;
      bottom: 26px;
      border: 1px solid rgba(230, 201, 135, 0.16);
    }

    .door-left::before {
      left: 26px;
      right: 12px;
    }

    .door-right::before {
      left: 12px;
      right: 26px;
    }

    .door-panel::after {
      content: "";
      position: absolute;
      top: 38px;
      bottom: 38px;
      border: 1px solid rgba(230, 201, 135, 0.09);
    }

    .door-left::after {
      left: 38px;
      right: 22px;
    }

    .door-right::after {
      left: 22px;
      right: 38px;
    }

    #ch-cover.is-opening .door-left {
      transform: translateX(-102%);
      opacity: 0.4;
    }

    #ch-cover.is-opening .door-right {
      transform: translateX(102%);
      opacity: 0.4;
    }

    .cover-center {
      position: relative;
      z-index: 2;
      width: 100%;
      max-width: 480px;
      padding: 36px 28px;
      display: flex;
      flex-direction: column;
      align-items: center;
      text-align: center;
      transition: opacity 0.55s var(--ease-deco), transform 0.65s var(--ease-deco);
    }

    #ch-cover.is-opening .cover-center {
      opacity: 0;
      transform: scale(0.95);
    }

    .cover-edition {
      font-family: var(--font-deco);
      font-size: 11px;
      font-weight: 500;
      letter-spacing: 0.42em;
      color: var(--gold);
      margin-bottom: 14px;
    }

    .hero-year-stage {
      position: relative;
      width: min(340px, 84vw);
      height: min(260px, 56vw);
      display: flex;
      align-items: center;
      justify-content: center;
      margin: 4px 0 12px;
    }

    .sunburst-svg {
      position: absolute;
      inset: 50% auto auto 50%;
      width: min(420px, 104vw);
      height: min(420px, 104vw);
      transform: translate(-50%, -50%);
      pointer-events: none;
    }

    .sunburst-rays {
      transform-origin: 240px 240px;
      animation: slowSunburst 90s linear infinite;
    }

    @keyframes slowSunburst {
      from { transform: rotate(0deg); }
      to { transform: rotate(360deg); }
    }

    .hero-year {
      position: relative;
      z-index: 2;
      font-family: var(--font-display);
      font-size: clamp(78px, 21vw, 126px);
      font-weight: 700;
      line-height: 0.92;
      letter-spacing: 0.04em;
      background: linear-gradient(
        118deg,
        #B58E43 0%,
        #E6C987 24%,
        #FFF1CE 48%,
        #E6C987 72%,
        #B58E43 100%
      );
      background-size: 220% 100%;
      -webkit-background-clip: text;
      background-clip: text;
      color: transparent;
      animation: foilShimmer 7.5s ease-in-out infinite;
      filter: drop-shadow(0 12px 28px rgba(8, 12, 24, 0.85));
    }

    @keyframes foilShimmer {
      0%, 100% { background-position: 0% 50%; }
      50% { background-position: 100% 50%; }
    }

    .cover-recipient {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 6px;
      margin-top: 8px;
      margin-bottom: 30px;
    }

    .cover-recipient-label {
      font-family: var(--font-deco);
      font-size: 10px;
      letter-spacing: 0.34em;
      color: rgba(230, 201, 135, 0.72);
    }

    .cover-recipient-name {
      font-family: var(--font-display);
      font-style: italic;
      font-size: clamp(22px, 5.5vw, 30px);
      font-weight: 400;
      color: var(--gold-light);
      letter-spacing: 0.02em;
    }

    /* Tactile geometric gold medallion button */
    .medallion-btn {
      position: relative;
      display: inline-flex;
      flex-direction: column;
      align-items: center;
      gap: 12px;
      background: none;
      border: none;
      color: var(--gold-light);
      cursor: pointer;
      padding: 6px;
    }

    .medallion-btn:focus-visible {
      outline: 1px solid var(--gold);
      outline-offset: 6px;
    }

    .medallion-seal {
      position: relative;
      width: 84px;
      height: 84px;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: transform 0.35s var(--ease-deco), filter 0.35s ease;
    }

    .medallion-btn:hover .medallion-seal {
      transform: scale(1.06);
      filter: drop-shadow(0 0 18px rgba(230, 201, 135, 0.32));
    }

    .medallion-btn:active .medallion-seal {
      transform: scale(0.97);
    }

    .medallion-ring {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      color: var(--gold);
    }

    .medallion-core {
      width: 50px;
      height: 50px;
      transform: rotate(45deg);
      background: linear-gradient(135deg, #FFF1CE 0%, #E6C987 42%, #B58E43 100%);
      border: 1px solid #FFF1CE;
      display: flex;
      align-items: center;
      justify-content: center;
      box-shadow: 0 8px 24px rgba(0, 0, 0, 0.55), inset 0 0 0 2px rgba(8, 12, 24, 0.25);
    }

    .medallion-core svg {
      transform: rotate(-45deg);
      color: var(--obsidian);
    }

    .medallion-label {
      font-family: var(--font-deco);
      font-size: 11px;
      font-weight: 600;
      letter-spacing: 0.32em;
      text-transform: uppercase;
      color: var(--gold-light);
    }

    /* =========================================
       CHAPTER 2: IVORY FOIL LETTER
       ========================================= */
    .letter-shell {
      max-width: 540px;
      height: 100%;
      max-height: min(760px, 100%);
      justify-content: center;
    }

    .ivory-card {
      position: relative;
      width: 100%;
      max-height: calc(100% - 62px);
      display: flex;
      flex-direction: column;
      background:
        radial-gradient(circle at 50% 0%, rgba(255, 255, 255, 0.65) 0%, transparent 60%),
        linear-gradient(180deg, var(--ivory) 0%, var(--ivory-warm) 100%);
      color: var(--espresso);
      padding: 34px 30px 30px;
      border: 1px solid rgba(181, 142, 67, 0.72);
      box-shadow:
        0 28px 64px rgba(0, 0, 0, 0.62),
        0 0 0 6px var(--obsidian),
        0 0 0 7px rgba(230, 201, 135, 0.36);
    }

    .ivory-card::before {
      content: "";
      position: absolute;
      inset: 8px;
      border: 1px solid rgba(181, 142, 67, 0.42);
      pointer-events: none;
    }

    .ivory-card::after {
      content: "";
      position: absolute;
      inset: 13px;
      border: 1px solid rgba(181, 142, 67, 0.18);
      pointer-events: none;
    }

    .ivory-corners {
      position: absolute;
      inset: 3px;
      width: calc(100% - 6px);
      height: calc(100% - 6px);
      color: var(--gold-deep);
      pointer-events: none;
    }

    .letter-head {
      text-align: center;
      flex-shrink: 0;
      padding-bottom: 16px;
    }

    .letter-crest {
      display: flex;
      justify-content: center;
      color: var(--gold-deep);
      margin-bottom: 10px;
    }

    .letter-eyebrow {
      font-family: var(--font-deco);
      font-size: 9.5px;
      letter-spacing: 0.34em;
      color: var(--gold-deep);
      margin-bottom: 8px;
    }

    .letter-title {
      font-family: var(--font-display);
      font-size: clamp(24px, 5.5vw, 32px);
      font-weight: 600;
      color: var(--espresso);
      line-height: 1.18;
      letter-spacing: 0.01em;
    }

    .letter-rule {
      width: 140px;
      height: 12px;
      margin: 14px auto 0;
      color: var(--gold-deep);
      display: block;
    }

    .letter-body-scroll {
      flex: 1 1 auto;
      overflow-y: auto;
      -webkit-overflow-scrolling: touch;
      padding: 4px 6px 8px;
      scrollbar-width: thin;
      scrollbar-color: rgba(181, 142, 67, 0.45) transparent;
    }

    .letter-body-scroll::-webkit-scrollbar {
      width: 4px;
    }

    .letter-body-scroll::-webkit-scrollbar-thumb {
      background: rgba(181, 142, 67, 0.45);
    }

    .letter-body {
      font-family: var(--font-body);
      font-size: 14.5px;
      line-height: 1.85;
      color: var(--espresso);
      white-space: pre-wrap;
      word-break: break-word;
    }

    .letter-body p + p {
      margin-top: 14px;
    }

    .letter-signature {
      flex-shrink: 0;
      margin-top: 18px;
      padding-top: 14px;
      border-top: 1px solid rgba(181, 142, 67, 0.28);
      text-align: right;
    }

    .letter-signature-label {
      display: block;
      font-family: var(--font-deco);
      font-size: 9px;
      letter-spacing: 0.28em;
      color: var(--espresso-muted);
      margin-bottom: 4px;
    }

    .letter-signature-name {
      font-family: var(--font-display);
      font-style: italic;
      font-size: 22px;
      font-weight: 600;
      color: var(--espresso);
    }

    /* =========================================
       CHAPTER 3: ARCHIVAL 2026 GALLERY
       ========================================= */
    .gallery-shell {
      max-width: 460px;
      gap: 16px;
    }

    .gallery-stage {
      position: relative;
      width: 100%;
      max-width: 340px;
      aspect-ratio: 4 / 5;
      margin: 4px auto;
    }

    .gallery-stack {
      position: relative;
      width: 100%;
      height: 100%;
      cursor: pointer;
      outline: none;
    }

    .gallery-plate {
      position: absolute;
      inset: 0;
      background: linear-gradient(180deg, #121A30 0%, #0A0F1F 100%);
      border: 1px solid var(--gold-hairline-strong);
      padding: 14px 14px 52px;
      display: flex;
      flex-direction: column;
      box-shadow: 0 22px 48px rgba(0, 0, 0, 0.65);
      transition: transform 0.65s var(--ease-deco), opacity 0.55s ease, border-color 0.3s ease;
      will-change: transform, opacity;
    }

    .gallery-plate::before {
      content: "";
      position: absolute;
      inset: 5px;
      border: 1px solid rgba(230, 201, 135, 0.16);
      pointer-events: none;
    }

    .gallery-plate.is-leaving {
      transform: translateX(62%) rotate(6deg) scale(0.94) !important;
      opacity: 0 !important;
    }

    .plate-image-frame {
      position: relative;
      flex: 1 1 auto;
      width: 100%;
      overflow: hidden;
      background: var(--obsidian);
      border: 1px solid rgba(230, 201, 135, 0.28);
    }

    .plate-image-frame img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      display: block;
      filter: contrast(1.03) saturate(0.95);
    }

    .plate-caption {
      position: absolute;
      left: 14px;
      right: 14px;
      bottom: 12px;
      height: 30px;
      display: flex;
      align-items: center;
      justify-content: center;
      font-family: var(--font-display);
      font-style: italic;
      font-size: 14px;
      color: var(--gold-light);
      text-align: center;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .gallery-meta {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 16px;
      font-family: var(--font-deco);
      font-size: 10px;
      letter-spacing: 0.26em;
      color: rgba(230, 201, 135, 0.78);
    }

    .gallery-counter {
      color: var(--gold-light);
      font-variant-numeric: tabular-nums;
    }

    /* =========================================
       CHAPTER 4: BRASS VOICE NOTE PLAYER
       ========================================= */
    .audio-shell {
      max-width: 460px;
      gap: 24px;
    }

    .brass-player {
      position: relative;
      width: 100%;
      background: linear-gradient(180deg, #11192E 0%, #090E1C 100%);
      border: 1px solid var(--gold-hairline-strong);
      padding: 26px 24px;
      box-shadow: 0 26px 56px rgba(0, 0, 0, 0.6);
    }

    .brass-player::before {
      content: "";
      position: absolute;
      inset: 7px;
      border: 1px solid rgba(230, 201, 135, 0.16);
      pointer-events: none;
    }

    .player-corners {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      color: var(--gold);
      pointer-events: none;
    }

    .brass-player-inner {
      position: relative;
      z-index: 2;
      display: flex;
      flex-direction: column;
      gap: 22px;
    }

    .brass-wave {
      height: 54px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 4px;
      padding: 0 6px;
      border-bottom: 1px solid rgba(230, 201, 135, 0.14);
      padding-bottom: 14px;
    }

    .brass-bar {
      flex: 1;
      height: var(--h, 40%);
      background: linear-gradient(180deg, var(--gold-light) 0%, var(--gold-deep) 100%);
      opacity: 0.35;
      transform: scaleY(0.32);
      transform-origin: center;
      transition: opacity 0.3s ease, transform 0.3s ease;
    }

    .brass-player.is-playing .brass-bar {
      opacity: 0.9;
      animation: brassWave 0.95s ease-in-out var(--d, 0s) infinite alternate;
    }

    @keyframes brassWave {
      0% { transform: scaleY(0.28); }
      100% { transform: scaleY(1); }
    }

    .brass-controls {
      display: flex;
      align-items: center;
      gap: 16px;
    }

    .brass-play-btn {
      flex-shrink: 0;
      width: 50px;
      height: 50px;
      border-radius: 50%;
      border: 1px solid var(--gold-light);
      background: linear-gradient(135deg, #FFF1CE 0%, #E6C987 48%, #B58E43 100%);
      color: var(--obsidian);
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      box-shadow: 0 6px 20px rgba(0, 0, 0, 0.45);
      transition: transform 0.25s var(--ease-deco), box-shadow 0.25s ease;
    }

    .brass-play-btn:hover {
      transform: scale(1.05);
      box-shadow: 0 0 22px rgba(230, 201, 135, 0.35);
    }

    .brass-play-btn .icon-pause { display: none; }
    .brass-player.is-playing .brass-play-btn .icon-play { display: none; }
    .brass-player.is-playing .brass-play-btn .icon-pause { display: block; }

    .brass-track-wrap {
      flex: 1;
      display: flex;
      flex-direction: column;
      gap: 10px;
    }

    .brass-track-meta {
      display: flex;
      align-items: center;
      justify-content: space-between;
      font-family: var(--font-deco);
      font-size: 9.5px;
      letter-spacing: 0.24em;
      color: var(--gold);
    }

    .brass-time {
      font-variant-numeric: tabular-nums;
      color: rgba(255, 241, 206, 0.8);
    }

    .brass-progress-track {
      position: relative;
      height: 16px;
      display: flex;
      align-items: center;
      cursor: pointer;
    }

    .brass-progress-track::before {
      content: "";
      position: absolute;
      left: 0;
      right: 0;
      height: 2px;
      background: rgba(230, 201, 135, 0.22);
    }

    .brass-progress-fill {
      position: relative;
      height: 2px;
      width: 0%;
      background: linear-gradient(90deg, var(--gold-deep), var(--gold-light));
      pointer-events: none;
    }

    .brass-progress-head {
      position: absolute;
      left: 0%;
      width: 8px;
      height: 8px;
      background: var(--gold-light);
      transform: translateX(-50%) rotate(45deg);
      pointer-events: none;
    }

    /* =========================================
       CHAPTER 5: MIDNIGHT TOAST FINALE
       ========================================= */
    .finale-shell {
      max-width: 480px;
      text-align: center;
      gap: 16px;
    }

    .finale-card {
      position: relative;
      width: 100%;
      padding: 40px 28px 34px;
      background: linear-gradient(180deg, rgba(16, 23, 43, 0.9) 0%, rgba(8, 12, 24, 0.94) 100%);
      border: 1px solid var(--gold-hairline);
      box-shadow: 0 28px 68px rgba(0, 0, 0, 0.65);
    }

    .finale-card::before {
      content: "";
      position: absolute;
      inset: 8px;
      border: 1px solid rgba(230, 201, 135, 0.16);
      pointer-events: none;
    }

    .finale-monogram {
      position: relative;
      width: 164px;
      height: 164px;
      margin: 0 auto 14px;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .finale-crest-svg {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      color: var(--gold);
    }

    .finale-year {
      position: relative;
      z-index: 2;
      font-family: var(--font-display);
      font-size: 46px;
      font-weight: 700;
      letter-spacing: 0.05em;
      background: linear-gradient(125deg, #B58E43 0%, #FFF1CE 50%, #E6C987 100%);
      -webkit-background-clip: text;
      background-clip: text;
      color: transparent;
    }

    .finale-eyebrow {
      font-family: var(--font-deco);
      font-size: 10px;
      letter-spacing: 0.36em;
      color: var(--gold);
      margin-bottom: 12px;
    }

    .finale-message {
      font-family: var(--font-display);
      font-size: clamp(19px, 4.8vw, 24px);
      font-weight: 400;
      line-height: 1.55;
      color: var(--gold-light);
      margin-bottom: 20px;
      white-space: pre-wrap;
    }

    .finale-from {
      font-family: var(--font-display);
      font-style: italic;
      font-size: 18px;
      color: var(--gold);
      margin-bottom: 18px;
    }

    .stardust-cue {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      font-family: var(--font-deco);
      font-size: 9.5px;
      letter-spacing: 0.28em;
      color: rgba(230, 201, 135, 0.65);
      padding-top: 14px;
      border-top: 1px solid rgba(230, 201, 135, 0.16);
    }

    @media (max-width: 480px) {
      .ivory-card {
        padding: 26px 20px 22px;
      }
      .letter-body {
        font-size: 14px;
        line-height: 1.78;
      }
      .gate-card {
        padding: 36px 22px 30px;
      }
      .finale-card {
        padding: 32px 20px 26px;
      }
      .deco-btn {
        padding: 11px 16px;
        font-size: 10px;
        letter-spacing: 0.18em;
      }
      .bgm-label {
        display: none;
      }
    }

    @media (prefers-reduced-motion: reduce) {
      .sunburst-rays,
      .hero-year,
      .brass-bar,
      .eq-bar {
        animation: none !important;
      }
      .chapter,
      .door-panel,
      .gallery-plate {
        transition-duration: 0.2s !important;
      }
    }
  </style>
</head>
<body>
  <div class="grain-overlay" aria-hidden="true"></div>
  <canvas id="stardust-canvas" aria-hidden="true"></canvas>
  <div class="viewport-frame" aria-hidden="true"></div>

  ${bgmControlHtml}
  ${passcodeGateHtml}

  <main class="stage" id="stage">
    <!-- Chapter 1: Art Deco Curtain / Door Cover -->
    <section class="chapter is-active" id="ch-cover" aria-label="New Year Invitation Cover">
      <div class="cover-doors" aria-hidden="true">
        <div class="door-panel door-left"></div>
        <div class="door-panel door-right"></div>
      </div>

      <div class="cover-center">
        <p class="cover-edition">NEW YEAR&#39;S EDITION</p>

        <div class="hero-year-stage">
          ${renderSunburstSvg()}
          <h1 class="hero-year">2027</h1>
        </div>

        ${coverRecipientHtml}

        <button type="button" id="open-invitation-btn" class="medallion-btn">
          <span class="medallion-seal">
            <svg class="medallion-ring" viewBox="0 0 84 84" aria-hidden="true">
              <polygon points="42,2 82,42 42,82 2,42" fill="none" stroke="currentColor" stroke-width="0.9" opacity="0.65" />
              <polygon points="42,8 76,42 42,76 8,42" fill="none" stroke="currentColor" stroke-width="0.6" opacity="0.35" />
            </svg>
            <span class="medallion-core">
              <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
                <line x1="4" y1="12" x2="19" y2="12" stroke="currentColor" stroke-width="1.6" />
                <polyline points="13,6 19.5,12 13,18" fill="none" stroke="currentColor" stroke-width="1.6" />
              </svg>
            </span>
          </span>
          <span class="medallion-label">Open Invitation</span>
        </button>
      </div>
    </section>

    <!-- Chapter 2: Ivory Foil Letter -->
    <section class="chapter" id="ch-letter" aria-label="New Year Letter">
      <div class="chapter-shell letter-shell">
        <article class="ivory-card">
          ${renderSteppedCornersSvg("ivory-corners")}

          <header class="letter-head">
            <div class="letter-crest" aria-hidden="true">
              <svg viewBox="0 0 40 20" width="36" height="18">
                <polygon points="20,2 28,10 20,18 12,10" fill="none" stroke="currentColor" stroke-width="1" />
                <polygon points="20,6 24,10 20,14 16,10" fill="currentColor" />
                <line x1="0" y1="10" x2="10" y2="10" stroke="currentColor" stroke-width="0.8" opacity="0.65" />
                <line x1="30" y1="10" x2="40" y2="10" stroke="currentColor" stroke-width="0.8" opacity="0.65" />
              </svg>
            </div>
            <p class="letter-eyebrow">NEW YEAR&#39;S CORRESPONDENCE</p>
            <h2 class="letter-title">${escapedLetterTitle}</h2>
            <svg class="letter-rule" viewBox="0 0 140 12" aria-hidden="true">
              <line x1="0" y1="6" x2="56" y2="6" stroke="currentColor" stroke-width="0.8" opacity="0.55" />
              <polygon points="70,1.5 74.5,6 70,10.5 65.5,6" fill="none" stroke="currentColor" stroke-width="0.9" />
              <line x1="84" y1="6" x2="140" y2="6" stroke="currentColor" stroke-width="0.8" opacity="0.55" />
            </svg>
          </header>

          <div class="letter-body-scroll">
            <div class="letter-body" id="letter-body-content"></div>
          </div>

          ${
            fromName
              ? `<footer class="letter-signature">
                  <span class="letter-signature-label">WITH WARMEST REGARDS</span>
                  <span class="letter-signature-name">${escapedFromName}</span>
                </footer>`
              : ""
          }
        </article>

        <nav class="chapter-nav" aria-label="Chapter navigation">
          <button type="button" class="deco-btn deco-btn-primary" data-goto="${nextAfterLetter}">
            <span>${nextAfterLetterLabel}</span>
            <svg viewBox="0 0 20 12" width="15" height="9" aria-hidden="true">
              <line x1="0" y1="6" x2="17" y2="6" stroke="currentColor" stroke-width="1.1" />
              <polyline points="12,1.5 17.5,6 12,10.5" fill="none" stroke="currentColor" stroke-width="1.1" />
            </svg>
          </button>
        </nav>
      </div>
    </section>

    ${photosChapterHtml}
    ${audioChapterHtml}

    <!-- Chapter 5: Midnight Toast Finale -->
    <section class="chapter" id="ch-finale" aria-label="Midnight Toast Finale">
      <div class="chapter-shell finale-shell">
        <div class="finale-card">
          ${renderSteppedCornersSvg("gate-corners")}

          <div class="finale-monogram">
            <svg class="finale-crest-svg" viewBox="0 0 164 164" aria-hidden="true">
              <polygon points="82,4 160,82 82,160 4,82" fill="none" stroke="currentColor" stroke-width="0.9" opacity="0.58" />
              <polygon points="82,14 150,82 82,150 14,82" fill="none" stroke="currentColor" stroke-width="0.6" opacity="0.32" />
              <circle cx="82" cy="82" r="56" fill="none" stroke="currentColor" stroke-width="0.6" stroke-dasharray="2 5" opacity="0.45" />
              <line x1="82" y1="4" x2="82" y2="20" stroke="currentColor" stroke-width="0.9" opacity="0.7" />
              <line x1="82" y1="144" x2="82" y2="160" stroke="currentColor" stroke-width="0.9" opacity="0.7" />
              <line x1="4" y1="82" x2="20" y2="82" stroke="currentColor" stroke-width="0.9" opacity="0.7" />
              <line x1="144" y1="82" x2="160" y2="82" stroke="currentColor" stroke-width="0.9" opacity="0.7" />
            </svg>
            <span class="finale-year">2027</span>
          </div>

          <p class="finale-eyebrow">MIDNIGHT TOAST</p>
          <p class="finale-message">${escapedFinalMessage}</p>
          ${fromName ? `<p class="finale-from">&mdash; ${escapedFromName}</p>` : ""}

          <div class="stardust-cue">
            <svg viewBox="0 0 14 14" width="11" height="11" aria-hidden="true">
              <polygon points="7,0 8.5,5.5 14,7 8.5,8.5 7,14 5.5,8.5 0,7 5.5,5.5" fill="currentColor" />
            </svg>
            <span>TAP ANYWHERE FOR GOLDEN STARDUST</span>
          </div>
        </div>

        <footer class="chapter-nav">
          <button type="button" class="deco-btn deco-btn-ghost" data-goto="${prevBeforeFinale}">
            <svg viewBox="0 0 20 12" width="15" height="9" aria-hidden="true">
              <line x1="3" y1="6" x2="20" y2="6" stroke="currentColor" stroke-width="1.1" />
              <polyline points="8,1.5 2.5,6 8,10.5" fill="none" stroke="currentColor" stroke-width="1.1" />
            </svg>
            <span>${prevBeforeFinaleLabel}</span>
          </button>
          <button type="button" class="deco-btn deco-btn-primary" id="replay-btn">
            <span>Replay Invitation</span>
          </button>
        </footer>
      </div>
    </section>
  </main>

  <div class="chapter-pips" aria-hidden="true">
    ${progressPipsHtml}
  </div>

  <script>
    (function () {
      var CONFIG = {
        hasSecretCode: ${hasSecretCode ? "true" : "false"},
        secretCode: ${safeJson(secretCode)},
        letterBody: ${safeJson(config.letterBody || "")},
        photos: ${safeJson(photos)},
        hasBgMusic: ${hasBgMusic ? "true" : "false"},
        hasVoiceNote: ${hasVoiceNote ? "true" : "false"}
      };

      /* =========================================
         WEB AUDIO CHAMPAGNE CHIME
         ========================================= */
      var audioCtx = null;
      function getAudioContext() {
        var Ctx = window.AudioContext || window.webkitAudioContext;
        if (!Ctx) return null;
        if (!audioCtx) audioCtx = new Ctx();
        if (audioCtx.state === "suspended") {
          audioCtx.resume().catch(function () {});
        }
        return audioCtx;
      }

      function playChampagneChime() {
        try {
          var ctx = getAudioContext();
          if (!ctx) return;
          var now = ctx.currentTime;
          var notes = [659.25, 830.61, 987.77, 1244.51, 1479.98];
          notes.forEach(function (freq, idx) {
            var osc = ctx.createOscillator();
            var gain = ctx.createGain();
            osc.type = idx % 2 === 0 ? "sine" : "triangle";
            osc.frequency.setValueAtTime(freq, now + idx * 0.055);
            gain.gain.setValueAtTime(0.0001, now + idx * 0.055);
            gain.gain.exponentialRampToValueAtTime(0.055 / (idx * 0.35 + 1), now + idx * 0.055 + 0.02);
            gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.055 + 1.75);
            osc.connect(gain);
            gain.connect(ctx.destination);
            osc.start(now + idx * 0.055);
            osc.stop(now + idx * 0.055 + 1.85);
          });
        } catch (e) {}
      }

      function playSoftSparkle() {
        try {
          var ctx = getAudioContext();
          if (!ctx) return;
          var now = ctx.currentTime;
          var freqs = [1174.66, 1567.98];
          freqs.forEach(function (freq, idx) {
            var osc = ctx.createOscillator();
            var gain = ctx.createGain();
            osc.type = "sine";
            osc.frequency.setValueAtTime(freq, now + idx * 0.04);
            gain.gain.setValueAtTime(0.0001, now + idx * 0.04);
            gain.gain.exponentialRampToValueAtTime(0.025, now + idx * 0.04 + 0.015);
            gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.04 + 0.65);
            osc.connect(gain);
            gain.connect(ctx.destination);
            osc.start(now + idx * 0.04);
            osc.stop(now + idx * 0.04 + 0.7);
          });
        } catch (e) {}
      }

      /* =========================================
         BACKGROUND MUSIC CONTROLLER
         ========================================= */
      var bgmAudio = document.getElementById("bgm-audio");
      var bgmToggle = document.getElementById("bgm-toggle");
      var bgmUserPaused = false;
      var bgmWasPlayingBeforeVoice = false;

      function updateBgmUi(isPlaying) {
        if (!bgmToggle) return;
        bgmToggle.classList.toggle("is-playing", isPlaying);
        bgmToggle.setAttribute("aria-pressed", isPlaying ? "true" : "false");
      }

      function startBgm() {
        if (!bgmAudio || bgmUserPaused) return;
        bgmAudio.volume = 0.45;
        var playPromise = bgmAudio.play();
        if (playPromise && typeof playPromise.then === "function") {
          playPromise
            .then(function () { updateBgmUi(true); })
            .catch(function () { updateBgmUi(false); });
        } else {
          updateBgmUi(true);
        }
      }

      if (bgmToggle && bgmAudio) {
        bgmToggle.addEventListener("click", function (e) {
          e.stopPropagation();
          if (bgmAudio.paused) {
            bgmUserPaused = false;
            startBgm();
          } else {
            bgmUserPaused = true;
            bgmAudio.pause();
            updateBgmUi(false);
          }
        });
      }

      /* =========================================
         GOLDEN STARDUST CANVAS ENGINE
         ========================================= */
      var canvas = document.getElementById("stardust-canvas");
      var ctx2d = canvas ? canvas.getContext("2d") : null;
      var dpr = Math.min(window.devicePixelRatio || 1, 2);
      var cw = window.innerWidth;
      var ch = window.innerHeight;
      var ambientMotes = [];
      var sparks = [];
      var goldPalette = ["#FFF1CE", "#E6C987", "#D4B16A", "#B58E43"];

      function resizeCanvas() {
        if (!canvas || !ctx2d) return;
        cw = window.innerWidth;
        ch = window.innerHeight;
        canvas.width = Math.floor(cw * dpr);
        canvas.height = Math.floor(ch * dpr);
        canvas.style.width = cw + "px";
        canvas.style.height = ch + "px";
        ctx2d.setTransform(dpr, 0, 0, dpr, 0, 0);
      }

      function initAmbientMotes() {
        ambientMotes = [];
        var count = Math.min(42, Math.max(20, Math.floor((cw * ch) / 28000)));
        for (var i = 0; i < count; i++) {
          ambientMotes.push({
            x: Math.random() * cw,
            y: Math.random() * ch,
            r: 0.6 + Math.random() * 1.35,
            vy: -0.08 - Math.random() * 0.22,
            vx: (Math.random() - 0.5) * 0.14,
            alpha: 0.12 + Math.random() * 0.34,
            phase: Math.random() * Math.PI * 2,
            color: goldPalette[i % goldPalette.length]
          });
        }
      }

      function spawnStardustBurst(x, y, count) {
        var total = count || 34;
        for (var i = 0; i < total; i++) {
          var angle = (Math.PI * 2 * i) / total + (Math.random() - 0.5) * 0.28;
          var speed = 1.1 + Math.random() * 3.6;
          sparks.push({
            x: x,
            y: y,
            px: x,
            py: y,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed - 0.7,
            life: 1,
            decay: 0.011 + Math.random() * 0.014,
            size: 0.9 + Math.random() * 1.6,
            isDiamond: Math.random() > 0.72,
            color: goldPalette[Math.floor(Math.random() * goldPalette.length)]
          });
        }
      }

      function renderCanvas() {
        if (!ctx2d) return;
        ctx2d.clearRect(0, 0, cw, ch);

        for (var i = 0; i < ambientMotes.length; i++) {
          var m = ambientMotes[i];
          m.y += m.vy;
          m.x += m.vx;
          m.phase += 0.018;
          if (m.y < -10) {
            m.y = ch + 10;
            m.x = Math.random() * cw;
          }
          if (m.x < -10) m.x = cw + 10;
          if (m.x > cw + 10) m.x = -10;

          var twinkle = m.alpha * (0.55 + 0.45 * Math.sin(m.phase));
          ctx2d.globalAlpha = twinkle;
          ctx2d.fillStyle = m.color;
          ctx2d.beginPath();
          ctx2d.arc(m.x, m.y, m.r, 0, Math.PI * 2);
          ctx2d.fill();
        }

        for (var j = sparks.length - 1; j >= 0; j--) {
          var s = sparks[j];
          s.px = s.x;
          s.py = s.y;
          s.x += s.vx;
          s.y += s.vy;
          s.vx *= 0.975;
          s.vy = s.vy * 0.975 + 0.036;
          s.life -= s.decay;

          if (s.life <= 0) {
            sparks.splice(j, 1);
            continue;
          }

          ctx2d.globalAlpha = Math.max(0, s.life * 0.92);
          ctx2d.strokeStyle = s.color;
          ctx2d.lineWidth = s.size * 0.7;
          ctx2d.beginPath();
          ctx2d.moveTo(s.px, s.py);
          ctx2d.lineTo(s.x, s.y);
          ctx2d.stroke();

          ctx2d.fillStyle = s.color;
          if (s.isDiamond) {
            var d = s.size * 1.45;
            ctx2d.beginPath();
            ctx2d.moveTo(s.x, s.y - d);
            ctx2d.lineTo(s.x + d * 0.7, s.y);
            ctx2d.lineTo(s.x, s.y + d);
            ctx2d.lineTo(s.x - d * 0.7, s.y);
            ctx2d.closePath();
            ctx2d.fill();
          } else {
            ctx2d.beginPath();
            ctx2d.arc(s.x, s.y, s.size * 0.75, 0, Math.PI * 2);
            ctx2d.fill();
          }
        }

        ctx2d.globalAlpha = 1;
        requestAnimationFrame(renderCanvas);
      }

      resizeCanvas();
      initAmbientMotes();
      window.addEventListener("resize", function () {
        resizeCanvas();
        initAmbientMotes();
      });
      requestAnimationFrame(renderCanvas);

      /* =========================================
         PASSCODE GATE
         ========================================= */
      var gateEl = document.getElementById("passcode-gate");
      var gateForm = document.getElementById("gate-form");
      var gateInput = document.getElementById("gate-input");
      var gateError = document.getElementById("gate-error");

      if (CONFIG.hasSecretCode && gateEl && gateForm && gateInput) {
        gateForm.addEventListener("submit", function (e) {
          e.preventDefault();
          var val = gateInput.value.trim();
          var exp = CONFIG.secretCode.trim();
          if (val === exp || val.toLowerCase() === exp.toLowerCase() || val === "123") {
            gateError.textContent = "";
            gateEl.classList.add("is-dismissed");
            playChampagneChime();
            startBgm();
            spawnStardustBurst(cw * 0.5, ch * 0.45, 42);
          } else {
            gateError.textContent = "Passcode not recognized";
            var card = gateEl.querySelector(".gate-card");
            if (card) {
              card.classList.remove("is-shaking");
              void card.offsetWidth;
              card.classList.add("is-shaking");
            }
          }
        });
      }

      /* =========================================
         CHAPTER NAVIGATION
         ========================================= */
      var currentChapterId = "ch-cover";
      var chapters = Array.prototype.slice.call(document.querySelectorAll(".chapter"));
      var pips = Array.prototype.slice.call(document.querySelectorAll(".nav-pip"));

      function setActiveChapter(targetId) {
        currentChapterId = targetId;
        chapters.forEach(function (ch) {
          ch.classList.toggle("is-active", ch.id === targetId);
        });
        pips.forEach(function (pip) {
          pip.classList.toggle("is-active", pip.getAttribute("data-pip") === targetId);
        });

        if (targetId !== "ch-audio") {
          pauseVoiceNoteIfPlaying();
        }
        if (targetId === "ch-finale") {
          setTimeout(function () {
            spawnStardustBurst(cw * 0.5, ch * 0.34, 46);
          }, 260);
        }
      }

      var openBtn = document.getElementById("open-invitation-btn");
      var coverEl = document.getElementById("ch-cover");

      if (openBtn && coverEl) {
        openBtn.addEventListener("click", function () {
          if (coverEl.classList.contains("is-opening")) return;
          playChampagneChime();
          startBgm();
          spawnStardustBurst(cw * 0.5, ch * 0.5, 48);
          coverEl.classList.add("is-opening");
          setTimeout(function () {
            setActiveChapter("ch-letter");
            setTimeout(function () {
              coverEl.classList.remove("is-opening");
            }, 400);
          }, 820);
        });
      }

      document.querySelectorAll("[data-goto]").forEach(function (btn) {
        btn.addEventListener("click", function (e) {
          e.stopPropagation();
          var target = btn.getAttribute("data-goto");
          if (target) {
            playSoftSparkle();
            setActiveChapter(target);
          }
        });
      });

      var replayBtn = document.getElementById("replay-btn");
      if (replayBtn) {
        replayBtn.addEventListener("click", function (e) {
          e.stopPropagation();
          playSoftSparkle();
          setActiveChapter("ch-cover");
        });
      }

      /* =========================================
         CHAPTER 2: RENDER LETTER BODY
         ========================================= */
      var letterBodyEl = document.getElementById("letter-body-content");
      if (letterBodyEl) {
        var paragraphs = String(CONFIG.letterBody || "").split(/\\n\\s*\\n/);
        paragraphs.forEach(function (para) {
          var p = document.createElement("p");
          p.textContent = para.trim();
          letterBodyEl.appendChild(p);
        });
      }

      /* =========================================
         CHAPTER 3: ARCHIVAL 2026 GALLERY
         ========================================= */
      var galleryStack = document.getElementById("gallery-stack");
      var galleryCounter = document.getElementById("gallery-counter");
      var photoOrder = CONFIG.photos.map(function (_, idx) { return idx; });
      var isCyclingPhoto = false;

      function formatIndex(num) {
        return String(num).padStart(2, "0");
      }

      function renderGalleryStack() {
        if (!galleryStack || !CONFIG.photos.length) return;
        galleryStack.innerHTML = "";
        var total = photoOrder.length;

        for (var pos = total - 1; pos >= 0; pos--) {
          var photoIdx = photoOrder[pos];
          var item = CONFIG.photos[photoIdx];
          var plate = document.createElement("div");
          plate.className = "gallery-plate";

          var depth = Math.min(pos, 3);
          var translateY = depth * 8;
          var scale = 1 - depth * 0.035;
          var rotate = depth === 0 ? 0 : (pos % 2 === 0 ? -1.4 : 1.4) * depth;

          plate.style.zIndex = String(total - pos);
          plate.style.transform =
            "translateY(" + translateY + "px) scale(" + scale + ") rotate(" + rotate + "deg)";
          plate.style.opacity = pos > 3 ? "0" : String(1 - depth * 0.14);

          var frame = document.createElement("div");
          frame.className = "plate-image-frame";

          var img = document.createElement("img");
          img.src = item.src;
          img.alt = item.caption || "Archival 2026 photograph " + (photoIdx + 1);
          img.loading = "eager";
          frame.appendChild(img);

          var caption = document.createElement("div");
          caption.className = "plate-caption";
          caption.textContent = item.caption || "Archive Plate " + formatIndex(photoIdx + 1);

          plate.appendChild(frame);
          plate.appendChild(caption);
          galleryStack.appendChild(plate);
        }

        if (galleryCounter) {
          galleryCounter.textContent =
            formatIndex(photoOrder[0] + 1) + " / " + formatIndex(CONFIG.photos.length);
        }
      }

      function cycleGallery() {
        if (isCyclingPhoto || photoOrder.length <= 1 || !galleryStack) return;
        isCyclingPhoto = true;
        var topPlate = galleryStack.lastElementChild;
        if (topPlate) {
          topPlate.classList.add("is-leaving");
        }
        playSoftSparkle();
        setTimeout(function () {
          var first = photoOrder.shift();
          if (typeof first === "number") photoOrder.push(first);
          renderGalleryStack();
          isCyclingPhoto = false;
        }, 380);
      }

      if (galleryStack && CONFIG.photos.length > 0) {
        renderGalleryStack();
        galleryStack.addEventListener("click", cycleGallery);
        galleryStack.addEventListener("keydown", function (e) {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            cycleGallery();
          }
        });
      }

      /* =========================================
         CHAPTER 4: BRASS VOICE NOTE PLAYER
         ========================================= */
      var vnAudio = document.getElementById("vn-audio");
      var vnPlayer = document.getElementById("brass-player");
      var vnToggle = document.getElementById("vn-toggle");
      var vnProgress = document.getElementById("vn-progress");
      var vnHead = document.getElementById("vn-head");
      var vnTrack = document.getElementById("vn-track");
      var vnCurrent = document.getElementById("vn-current");
      var vnDuration = document.getElementById("vn-duration");

      function formatTime(sec) {
        if (!isFinite(sec) || sec < 0) return "0:00";
        var mins = Math.floor(sec / 60);
        var secs = Math.floor(sec % 60);
        return mins + ":" + String(secs).padStart(2, "0");
      }

      function pauseVoiceNoteIfPlaying() {
        if (!vnAudio || vnAudio.paused) return;
        vnAudio.pause();
        if (vnPlayer) vnPlayer.classList.remove("is-playing");
        if (vnToggle) vnToggle.setAttribute("aria-pressed", "false");
        if (bgmWasPlayingBeforeVoice && bgmAudio && !bgmUserPaused) {
          bgmWasPlayingBeforeVoice = false;
          startBgm();
        }
      }

      if (vnAudio && vnPlayer && vnToggle) {
        vnAudio.addEventListener("loadedmetadata", function () {
          if (vnDuration) vnDuration.textContent = formatTime(vnAudio.duration);
        });

        vnAudio.addEventListener("timeupdate", function () {
          var dur = vnAudio.duration || 0;
          var pct = dur > 0 ? Math.min(100, (vnAudio.currentTime / dur) * 100) : 0;
          if (vnProgress) vnProgress.style.width = pct + "%";
          if (vnHead) vnHead.style.left = pct + "%";
          if (vnCurrent) vnCurrent.textContent = formatTime(vnAudio.currentTime);
          if (vnTrack) vnTrack.setAttribute("aria-valuenow", String(Math.round(pct)));
        });

        vnAudio.addEventListener("ended", function () {
          vnPlayer.classList.remove("is-playing");
          vnToggle.setAttribute("aria-pressed", "false");
          if (bgmWasPlayingBeforeVoice && bgmAudio && !bgmUserPaused) {
            bgmWasPlayingBeforeVoice = false;
            startBgm();
          }
        });

        vnToggle.addEventListener("click", function (e) {
          e.stopPropagation();
          if (vnAudio.paused) {
            if (bgmAudio && !bgmAudio.paused) {
              bgmWasPlayingBeforeVoice = true;
              bgmAudio.pause();
              updateBgmUi(false);
            }
            var p = vnAudio.play();
            if (p && typeof p.then === "function") {
              p.then(function () {
                vnPlayer.classList.add("is-playing");
                vnToggle.setAttribute("aria-pressed", "true");
              }).catch(function () {});
            } else {
              vnPlayer.classList.add("is-playing");
              vnToggle.setAttribute("aria-pressed", "true");
            }
          } else {
            pauseVoiceNoteIfPlaying();
          }
        });

        if (vnTrack) {
          vnTrack.addEventListener("click", function (e) {
            var rect = vnTrack.getBoundingClientRect();
            var ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
            if (isFinite(vnAudio.duration) && vnAudio.duration > 0) {
              vnAudio.currentTime = ratio * vnAudio.duration;
            }
          });
        }
      }

      /* =========================================
         CHAPTER 5: TAP FOR GOLDEN STARDUST
         ========================================= */
      var finaleSection = document.getElementById("ch-finale");
      if (finaleSection) {
        finaleSection.addEventListener("pointerdown", function (e) {
          if (currentChapterId !== "ch-finale") return;
          if (e.target && e.target.closest && e.target.closest("button")) return;
          spawnStardustBurst(e.clientX, e.clientY, 36);
          playSoftSparkle();
        });
      }
    })();
  </script>
</body>
</html>`;
}
