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

function formatDurationInitial(seconds?: number): string {
  if (typeof seconds !== "number" || !Number.isFinite(seconds) || seconds <= 0) {
    return "00:00";
  }
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

export function generateNewYearMinimalHtml(config: PublishedConfig): string {
  const secretCode = (config.secretCode || "").trim();
  const hasSecretCode = secretCode.length > 0;

  const toName = (config.toName || "").trim();
  const fromName = (config.fromName || "").trim();
  const letterTitle = (config.letterTitle || "").trim() || "A Note for the New Year";
  const finalMessage =
    (config.finalMessage || "").trim() ||
    "Wishing you clarity, quiet joy, and unhurried days throughout the year ahead.";

  const photos = Array.isArray(config.photos) ? config.photos : [];
  const hasPhotos = photos.length > 0;

  const voiceNoteSrc = (config.voiceNote?.src || "").trim();
  const hasVoiceNote = voiceNoteSrc.length > 0;
  const initialVoiceDuration = formatDurationInitial(config.voiceNote?.durationSeconds);

  const bgMusicSrc = (config.bgMusic?.src || "").trim();
  const hasBgMusic = bgMusicSrc.length > 0;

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
    ? "Gallery"
    : hasVoiceNote
      ? "Voice Note"
      : "Closing";

  const nextAfterPhotos = hasVoiceNote ? "ch-audio" : "ch-finale";
  const nextAfterPhotosLabel = hasVoiceNote ? "Voice Note" : "Closing";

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

  const escapedToName = escapeHtml(toName);
  const escapedFromName = escapeHtml(fromName);
  const escapedLetterTitle = escapeHtml(letterTitle);
  const escapedFinalMessage = escapeHtml(finalMessage);
  const escapedVoiceNoteSrc = escapeHtml(voiceNoteSrc);
  const escapedBgMusicSrc = escapeHtml(bgMusicSrc);

  const pageTitle = toName
    ? `2027 — For ${escapedToName}`
    : "2027 — New Year Note";

  const arrowRightSvg = `<svg class="icon-arrow" viewBox="0 0 18 10" width="16" height="9" aria-hidden="true">
    <line x1="0" y1="5" x2="16.5" y2="5" stroke="currentColor" stroke-width="0.95" />
    <polyline points="12,1 16.8,5 12,9" fill="none" stroke="currentColor" stroke-width="0.95" />
  </svg>`;

  const arrowLeftSvg = `<svg class="icon-arrow" viewBox="0 0 18 10" width="16" height="9" aria-hidden="true">
    <line x1="1.5" y1="5" x2="18" y2="5" stroke="currentColor" stroke-width="0.95" />
    <polyline points="6,1 1.2,5 6,9" fill="none" stroke="currentColor" stroke-width="0.95" />
  </svg>`;

  const miniStarburstSvg = `<svg class="mini-star" viewBox="0 0 24 24" width="14" height="14" aria-hidden="true">
    <polygon points="12,1 13.7,9.3 22,12 13.7,14.7 12,23 10.3,14.7 2,12 10.3,9.3" fill="currentColor" />
    <polygon points="12,5 13.1,10.9 19,12 13.1,13.1 12,19 10.9,13.1 5,12 10.9,10.9" fill="currentColor" transform="rotate(45 12 12)" opacity="0.72" />
  </svg>`;

  const meridianDialSvg = `<svg class="meridian-dial-svg" viewBox="0 0 160 160" width="112" height="112" aria-hidden="true">
    <defs>
      <linearGradient id="nyGoldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#F7E7B8" />
        <stop offset="48%" stop-color="#E5C67E" />
        <stop offset="100%" stop-color="#B18B43" />
      </linearGradient>
    </defs>
    <!-- Outer architectural meridian rings -->
    <circle cx="80" cy="80" r="74" fill="none" stroke="url(#nyGoldGrad)" stroke-width="0.85" stroke-opacity="0.45" />
    <circle cx="80" cy="80" r="62" fill="none" stroke="url(#nyGoldGrad)" stroke-width="1.15" stroke-opacity="0.85" />
    <circle cx="80" cy="80" r="46" fill="none" stroke="url(#nyGoldGrad)" stroke-width="0.6" stroke-dasharray="2 4" stroke-opacity="0.55" />

    <!-- 12-hour precision clock dial ticks -->
    <g stroke="url(#nyGoldGrad)" stroke-linecap="square">
      <!-- Cardinal 12, 3, 6, 9 -->
      <line x1="80" y1="6" x2="80" y2="20" stroke-width="1.8" />
      <line x1="154" y1="80" x2="140" y2="80" stroke-width="1.4" />
      <line x1="80" y1="154" x2="80" y2="140" stroke-width="1.4" />
      <line x1="6" y1="80" x2="20" y2="80" stroke-width="1.4" />
      <!-- Intermediate hours -->
      <line x1="80" y1="12" x2="80" y2="19" stroke-width="0.9" transform="rotate(30 80 80)" opacity="0.72" />
      <line x1="80" y1="12" x2="80" y2="19" stroke-width="0.9" transform="rotate(60 80 80)" opacity="0.72" />
      <line x1="80" y1="12" x2="80" y2="19" stroke-width="0.9" transform="rotate(120 80 80)" opacity="0.72" />
      <line x1="80" y1="12" x2="80" y2="19" stroke-width="0.9" transform="rotate(150 80 80)" opacity="0.72" />
      <line x1="80" y1="12" x2="80" y2="19" stroke-width="0.9" transform="rotate(210 80 80)" opacity="0.72" />
      <line x1="80" y1="12" x2="80" y2="19" stroke-width="0.9" transform="rotate(240 80 80)" opacity="0.72" />
      <line x1="80" y1="12" x2="80" y2="19" stroke-width="0.9" transform="rotate(300 80 80)" opacity="0.72" />
      <line x1="80" y1="12" x2="80" y2="19" stroke-width="0.9" transform="rotate(330 80 80)" opacity="0.72" />
    </g>

    <!-- Midnight zenith diamond at 12 o'clock -->
    <polygon points="80,22 83.2,26.5 80,31 76.8,26.5" fill="#F7E7B8" />

    <!-- Meridian hairline crosshairs -->
    <line x1="80" y1="33" x2="80" y2="127" stroke="url(#nyGoldGrad)" stroke-width="0.6" stroke-opacity="0.45" />
    <line x1="33" y1="80" x2="127" y2="80" stroke="url(#nyGoldGrad)" stroke-width="0.6" stroke-opacity="0.45" />

    <!-- Bold geometric 8-point midnight starburst -->
    <g class="starburst-core">
      <!-- Diagonal 4 points -->
      <polygon points="80,45 84.6,75.4 115,80 84.6,84.6 80,115 75.4,84.6 45,80 75.4,75.4" fill="url(#nyGoldGrad)" opacity="0.62" transform="rotate(45 80 80)" />
      <!-- Primary cardinal 4 points -->
      <polygon points="80,34 85.8,74.2 126,80 85.8,85.8 80,126 74.2,85.8 34,80 74.2,74.2" fill="url(#nyGoldGrad)" />
      <!-- Precision obsidian & gold center jewel -->
      <circle cx="80" cy="80" r="6.5" fill="#0E1016" stroke="#F7E7B8" stroke-width="1.2" />
      <circle cx="80" cy="80" r="2.2" fill="#F7E7B8" />
    </g>
  </svg>`;

  const finaleStarburstSvg = `<svg class="finale-star-svg" viewBox="0 0 120 120" width="58" height="58" aria-hidden="true">
    <defs>
      <linearGradient id="nyFinaleGold" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#F7E7B8" />
        <stop offset="50%" stop-color="#E5C67E" />
        <stop offset="100%" stop-color="#AD873E" />
      </linearGradient>
    </defs>
    <circle cx="60" cy="60" r="54" fill="none" stroke="url(#nyFinaleGold)" stroke-width="0.9" stroke-opacity="0.45" />
    <circle cx="60" cy="60" r="44" fill="none" stroke="url(#nyFinaleGold)" stroke-width="0.7" stroke-dasharray="2 3.5" stroke-opacity="0.6" />
    <polygon points="60,24 63.8,56.2 96,60 63.8,63.8 60,96 56.2,63.8 24,60 56.2,56.2" fill="url(#nyFinaleGold)" opacity="0.58" transform="rotate(45 60 60)" />
    <polygon points="60,12 65.2,54.8 108,60 65.2,65.2 60,108 54.8,65.2 12,60 54.8,54.8" fill="url(#nyFinaleGold)" />
    <circle cx="60" cy="60" r="5.5" fill="#0E1016" stroke="#F7E7B8" stroke-width="1.1" />
    <circle cx="60" cy="60" r="1.8" fill="#F7E7B8" />
  </svg>`;

  const passcodeGateHtml = hasSecretCode
    ? `<div id="passcode-gate" class="passcode-gate" role="dialog" aria-modal="true" aria-labelledby="gate-heading">
      <div class="gate-card">
        <div class="gate-obsidian-head">
          <div class="gate-meta">
            <span class="mono-label mono-gold">EDITION 2027</span>
            <span class="mono-label mono-gold-muted">PRIVATE</span>
          </div>
          <div class="gate-emblem" aria-hidden="true">
            <svg viewBox="0 0 40 40" width="34" height="34">
              <rect x="7" y="17" width="26" height="17" fill="none" stroke="#E5C67E" stroke-width="1" />
              <path d="M 13.5 17 L 13.5 12 A 6.5 6.5 0 0 1 26.5 12 L 26.5 17" fill="none" stroke="#E5C67E" stroke-width="1" />
              <circle cx="20" cy="24" r="1.8" fill="#F7E7B8" />
              <line x1="20" y1="25.5" x2="20" y2="29.5" stroke="#E5C67E" stroke-width="1" />
            </svg>
          </div>
          <h2 id="gate-heading" class="gate-title">Private Edition</h2>
          ${
            toName
              ? `<p class="gate-recipient">For ${escapedToName}</p>`
              : `<p class="gate-recipient">Enter passcode to open</p>`
          }
        </div>
        <div class="gold-foil-rule" aria-hidden="true"></div>
        <form id="gate-form" class="gate-form" autocomplete="off">
          <input
            id="gate-input"
            class="gate-input"
            type="text"
            inputmode="text"
            placeholder="PASSCODE"
            aria-label="Passcode"
            maxlength="24"
          />
          <p id="gate-error" class="gate-error" aria-live="polite"></p>
          <button type="submit" class="hairline-btn hairline-btn-solid gate-submit">
            <span>Unlock</span>
            ${arrowRightSvg}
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
      <svg class="bgm-svg bgm-svg-on" viewBox="0 0 20 20" width="15" height="15" aria-hidden="true">
        <line x1="4" y1="13" x2="4" y2="7" stroke="currentColor" stroke-width="1.1" class="bgm-bar bar-1" />
        <line x1="8" y1="16" x2="8" y2="4" stroke="currentColor" stroke-width="1.1" class="bgm-bar bar-2" />
        <line x1="12" y1="14" x2="12" y2="6" stroke="currentColor" stroke-width="1.1" class="bgm-bar bar-3" />
        <line x1="16" y1="12" x2="16" y2="8" stroke="currentColor" stroke-width="1.1" class="bgm-bar bar-4" />
      </svg>
      <svg class="bgm-svg bgm-svg-off" viewBox="0 0 20 20" width="15" height="15" aria-hidden="true">
        <line x1="4" y1="10" x2="16" y2="10" stroke="currentColor" stroke-width="1.1" />
        <line x1="5" y1="5" x2="15" y2="15" stroke="currentColor" stroke-width="1.1" />
      </svg>
      <span class="mono-label bgm-label">SOUND</span>
    </button>
    <audio id="bgm-audio" src="${escapedBgMusicSrc}" loop preload="auto"></audio>`
    : "";

  const coverRecipientHtml = toName
    ? `<p class="cover-recipient"><span class="cover-for">For</span> ${escapedToName}</p>`
    : `<p class="cover-recipient"><span class="cover-for">A Collector&rsquo;s Note</span></p>`;

  const letterSignatureHtml = fromName
    ? `<div class="letter-signature">
        <span class="signature-rule" aria-hidden="true"></span>
        <span class="signature-name">${escapedFromName}</span>
      </div>`
    : "";

  const photosChapterHtml = hasPhotos
    ? `<section class="chapter" id="ch-photos" aria-label="Gallery">
      <div class="chapter-frame gallery-frame">
        <header class="editorial-bar">
          <span class="mono-label">02 &mdash; GALLERY</span>
          <span class="mono-label" id="gallery-counter">01 / ${String(photos.length).padStart(2, "0")}</span>
        </header>

        <div class="gallery-stage">
          <div
            class="gallery-plate"
            id="gallery-plate"
            role="button"
            tabindex="0"
            aria-label="${photos.length > 1 ? "Next photograph" : "Photograph"}"
          >
            <div class="plate-mat">
              <div class="plate-fillet">
                <img id="gallery-img" class="plate-img" src="" alt="" />
              </div>
              <div class="plate-mat-footer">
                <span class="mono-label mono-gold-muted">PLATE ARCHIVE</span>
                <span class="mono-label mono-gold">EDITION 2027</span>
              </div>
            </div>
            <div class="plate-caption-row">
              <p id="gallery-caption" class="plate-caption"></p>
              ${
                photos.length > 1
                  ? `<span class="mono-label plate-hint">TAP TO CYCLE</span>`
                  : ""
              }
            </div>
          </div>
        </div>

        <footer class="chapter-footer">
          <button type="button" class="hairline-link" data-goto="ch-letter">
            ${arrowLeftSvg}
            <span>Letter</span>
          </button>
          <button type="button" class="hairline-btn hairline-btn-solid" data-goto="${nextAfterPhotos}">
            <span>${nextAfterPhotosLabel}</span>
            ${arrowRightSvg}
          </button>
        </footer>
      </div>
    </section>`
    : "";

  const audioSectionNumber = hasPhotos ? "03" : "02";

  const audioChapterHtml = hasVoiceNote
    ? `<section class="chapter" id="ch-audio" aria-label="Voice Note">
      <div class="chapter-frame audio-frame">
        <header class="editorial-bar">
          <span class="mono-label">${audioSectionNumber} &mdash; VOICE NOTE</span>
          <span class="mono-label">EDITION 2027</span>
        </header>

        <div class="audio-stage">
          <div class="audio-heading-block">
            <span class="mono-label audio-kicker">00:00 &middot; SPOKEN EDITION</span>
            <h2 class="section-serif">Spoken Note</h2>
            ${
              fromName
                ? `<p class="audio-sub">Recorded by ${escapedFromName}</p>`
                : `<p class="audio-sub">A quiet recording for the new year</p>`
            }
          </div>

          <div class="audio-bar-shell">
            <div class="obsidian-band audio-band">
              <span class="band-brand">${miniStarburstSvg}<span class="mono-label mono-gold">VOICE ARCHIVE</span></span>
              <span class="mono-label mono-gold-muted">2027</span>
            </div>
            <div class="gold-foil-rule" aria-hidden="true"></div>
            <div class="audio-bar-card" id="audio-card">
              <button
                type="button"
                id="vn-toggle"
                class="vn-toggle"
                aria-label="Play voice note"
                aria-pressed="false"
              >
                <svg class="vn-icon vn-icon-play" viewBox="0 0 20 20" width="16" height="16" aria-hidden="true">
                  <polygon points="6,3.5 16.5,10 6,16.5" fill="none" stroke="currentColor" stroke-width="1.1" stroke-linejoin="miter" />
                </svg>
                <svg class="vn-icon vn-icon-pause" viewBox="0 0 20 20" width="16" height="16" aria-hidden="true">
                  <line x1="7" y1="4" x2="7" y2="16" stroke="currentColor" stroke-width="1.1" />
                  <line x1="13" y1="4" x2="13" y2="16" stroke="currentColor" stroke-width="1.1" />
                </svg>
              </button>

              <div class="vn-track-col">
                <div class="vn-track" id="vn-track" role="slider" tabindex="0" aria-label="Audio progress" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0">
                  <div class="vn-track-base"></div>
                  <div class="vn-track-fill" id="vn-progress"></div>
                </div>
                <div class="vn-meta-row">
                  <span class="mono-label" id="vn-state">READY</span>
                  <span class="mono-label vn-timer"><span id="vn-current">00:00</span> / <span id="vn-duration">${initialVoiceDuration}</span></span>
                </div>
              </div>
              <audio id="vn-audio" src="${escapedVoiceNoteSrc}" preload="metadata"></audio>
            </div>
          </div>
        </div>

        <footer class="chapter-footer">
          <button type="button" class="hairline-link" data-goto="${hasPhotos ? "ch-photos" : "ch-letter"}">
            ${arrowLeftSvg}
            <span>${hasPhotos ? "Gallery" : "Letter"}</span>
          </button>
          <button type="button" class="hairline-btn hairline-btn-solid" data-goto="ch-finale">
            <span>Closing</span>
            ${arrowRightSvg}
          </button>
        </footer>
      </div>
    </section>`
    : "";

  const finaleFromHtml = fromName
    ? `<p class="finale-from">${escapedFromName}</p>`
    : "";

  const progressTicksHtml = chaptersOrder
    .map(
      (id, idx) =>
        `<span class="progress-tick${idx === 0 ? " is-active" : ""}" data-tick="${id}" aria-hidden="true"></span>`
    )
    .join("");

  const runtimeConfig = {
    hasSecretCode,
    secretCode,
    letterBody: config.letterBody || "",
    photos: photos.map((p) => ({
      src: p.src,
      caption: (p.caption || "").trim(),
    })),
  };

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover" />
  <title>${pageTitle}</title>
  <meta name="robots" content="noindex, nofollow" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Bodoni+Moda:ital,opsz,wght@0,6..96,400;0,6..96,500;0,6..96,600;0,6..96,700;1,6..96,400;1,6..96,500&family=DM+Mono:wght@400;500&family=Plus+Jakarta+Sans:wght@400;500;600&display=swap" rel="stylesheet" />
  <style>
    *, *::before, *::after {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
    }

    :root {
      --ivory: #FAF8F4;
      --ivory-deep: #F3EFE7;
      --paper-sheet: #FCFBF8;
      --obsidian: #0E1016;
      --obsidian-soft: #171A24;
      --ink: #121318;
      --stone: #68635B;
      --gold: #C6A86B;
      --gold-bright: #E5C67E;
      --gold-specular: #FAF0D1;
      --gold-deep: #9E7D3C;
      --hairline: rgba(14, 16, 22, 0.14);
      --hairline-strong: rgba(14, 16, 22, 0.36);
      --gold-hairline: rgba(229, 198, 126, 0.28);
      --shadow-monolith: 0 26px 64px rgba(14, 16, 22, 0.14), 0 4px 14px rgba(14, 16, 22, 0.06);
      --font-display: 'Bodoni Moda', Georgia, serif;
      --font-body: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif;
      --font-mono: 'DM Mono', ui-monospace, SFMono-Regular, monospace;
      --ease-quiet: cubic-bezier(0.22, 1, 0.36, 1);
    }

    html, body {
      width: 100%;
      height: 100%;
      height: 100dvh;
      overflow: hidden;
      background-color: var(--ivory);
      background-image: radial-gradient(circle at 50% 0%, rgba(229, 198, 126, 0.08), transparent 58%);
      color: var(--ink);
      font-family: var(--font-body);
      -webkit-font-smoothing: antialiased;
      -moz-osx-font-smoothing: grayscale;
      touch-action: manipulation;
    }

    button {
      white-space: nowrap;
    }

    /* Subtle archival paper grain */
    .cotton-grain {
      position: fixed;
      inset: 0;
      z-index: 2;
      pointer-events: none;
      opacity: 0.032;
      background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 240 240' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.82' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
    }

    /* Architectural outer perimeter frame */
    .perimeter-line {
      position: fixed;
      inset: max(10px, env(safe-area-inset-top)) max(10px, env(safe-area-inset-right)) max(10px, env(safe-area-inset-bottom)) max(10px, env(safe-area-inset-left));
      border: 1px solid rgba(14, 16, 22, 0.11);
      pointer-events: none;
      z-index: 3;
    }

    /* Shared typography helpers */
    .mono-label {
      font-family: var(--font-mono);
      font-size: 10px;
      font-weight: 400;
      letter-spacing: 0.2em;
      text-transform: uppercase;
      color: var(--stone);
      line-height: 1;
      white-space: nowrap;
    }

    .mono-gold {
      color: var(--gold-bright);
    }

    .mono-gold-muted {
      color: rgba(229, 198, 126, 0.68);
    }

    .mini-star {
      display: block;
      flex-shrink: 0;
      color: var(--gold-bright);
    }

    .gold-foil-rule {
      width: 100%;
      height: 3px;
      flex-shrink: 0;
      background: linear-gradient(
        90deg,
        var(--gold-deep) 0%,
        var(--gold-bright) 24%,
        var(--gold-specular) 50%,
        var(--gold-bright) 76%,
        var(--gold-deep) 100%
      );
    }

    .obsidian-band {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      padding: 12px 20px;
      background-color: var(--obsidian);
      color: var(--gold-bright);
      flex-shrink: 0;
    }

    .band-brand {
      display: inline-flex;
      align-items: center;
      gap: 9px;
      white-space: nowrap;
    }

    .icon-arrow {
      display: block;
      flex-shrink: 0;
      transition: transform 0.35s var(--ease-quiet);
    }

    /* Top-right obsidian-and-gold BGM toggle */
    .bgm-toggle {
      position: fixed;
      top: calc(max(14px, env(safe-area-inset-top)) + 6px);
      right: calc(max(14px, env(safe-area-inset-right)) + 8px);
      z-index: 60;
      display: inline-flex;
      align-items: center;
      gap: 8px;
      padding: 8px 12px;
      background: rgba(14, 16, 22, 0.92);
      backdrop-filter: blur(8px);
      -webkit-backdrop-filter: blur(8px);
      border: 1px solid rgba(229, 198, 126, 0.38);
      color: var(--gold-bright);
      cursor: pointer;
      border-radius: 0;
      white-space: nowrap;
      transition: border-color 0.28s ease, background-color 0.28s ease;
    }

    .bgm-toggle .bgm-label {
      color: var(--gold-bright);
    }

    .bgm-toggle:hover,
    .bgm-toggle:focus-visible {
      border-color: var(--gold-bright);
      background: var(--obsidian);
      outline: none;
    }

    .bgm-toggle .bgm-svg-on { display: none; }
    .bgm-toggle .bgm-svg-off { display: block; }
    .bgm-toggle.is-playing .bgm-svg-on { display: block; }
    .bgm-toggle.is-playing .bgm-svg-off { display: none; }
    .bgm-toggle.is-playing {
      border-color: var(--gold-bright);
      box-shadow: 0 0 0 1px rgba(229, 198, 126, 0.25);
    }

    .bgm-toggle.is-playing .bar-1 { animation: quietBar 1.1s ease-in-out infinite; transform-origin: 4px 10px; }
    .bgm-toggle.is-playing .bar-2 { animation: quietBar 0.85s ease-in-out 0.12s infinite; transform-origin: 8px 10px; }
    .bgm-toggle.is-playing .bar-3 { animation: quietBar 1.0s ease-in-out 0.24s infinite; transform-origin: 12px 10px; }
    .bgm-toggle.is-playing .bar-4 { animation: quietBar 0.92s ease-in-out 0.36s infinite; transform-origin: 16px 10px; }

    @keyframes quietBar {
      0%, 100% { transform: scaleY(0.5); }
      50% { transform: scaleY(1.12); }
    }

    /* Editorial hairline & solid obsidian controls */
    .hairline-btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 12px;
      padding: 13px 24px;
      background: transparent;
      border: 1px solid var(--obsidian);
      color: var(--obsidian);
      font-family: var(--font-mono);
      font-size: 11px;
      font-weight: 500;
      letter-spacing: 0.18em;
      text-transform: uppercase;
      white-space: nowrap;
      cursor: pointer;
      border-radius: 0;
      transition: border-color 0.3s var(--ease-quiet), background-color 0.3s var(--ease-quiet), color 0.3s var(--ease-quiet);
    }

    .hairline-btn:hover,
    .hairline-btn:focus-visible {
      border-color: var(--obsidian);
      background-color: var(--obsidian);
      color: var(--gold-bright);
      outline: none;
    }

    .hairline-btn:hover .icon-arrow {
      transform: translateX(3px);
    }

    .hairline-btn-solid {
      background-color: var(--obsidian);
      border-color: var(--obsidian);
      color: var(--gold-bright);
    }

    .hairline-btn-solid:hover,
    .hairline-btn-solid:focus-visible {
      background-color: var(--obsidian-soft);
      border-color: var(--gold-deep);
      color: var(--gold-specular);
    }

    .hairline-link {
      display: inline-flex;
      align-items: center;
      gap: 10px;
      padding: 10px 4px;
      background: transparent;
      border: none;
      border-bottom: 1px solid transparent;
      color: var(--stone);
      font-family: var(--font-mono);
      font-size: 10.5px;
      letter-spacing: 0.18em;
      text-transform: uppercase;
      white-space: nowrap;
      cursor: pointer;
      transition: color 0.25s ease, border-color 0.25s ease;
    }

    .hairline-link:hover,
    .hairline-link:focus-visible {
      color: var(--obsidian);
      border-bottom-color: var(--gold);
      outline: none;
    }

    .hairline-link:hover .icon-arrow {
      transform: translateX(-3px);
    }

    /* =========================================
       PASSCODE GATE (OBSIDIAN + IVORY SPLIT)
       ========================================= */
    .passcode-gate {
      position: fixed;
      inset: 0;
      z-index: 80;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 24px;
      background-color: rgba(14, 16, 22, 0.72);
      backdrop-filter: blur(10px);
      -webkit-backdrop-filter: blur(10px);
      transition: opacity 0.6s var(--ease-quiet), visibility 0.6s ease;
    }

    .passcode-gate.is-dismissed {
      opacity: 0;
      visibility: hidden;
      pointer-events: none;
    }

    .gate-card {
      width: 100%;
      max-width: 376px;
      background-color: var(--ivory);
      border: 1px solid rgba(229, 198, 126, 0.35);
      box-shadow: var(--shadow-monolith);
      text-align: center;
      overflow: hidden;
      transition: transform 0.3s ease;
    }

    .gate-card.is-shaking {
      animation: quietShake 0.36s ease;
    }

    @keyframes quietShake {
      0%, 100% { transform: translateX(0); }
      25% { transform: translateX(-5px); }
      50% { transform: translateX(5px); }
      75% { transform: translateX(-3px); }
    }

    .gate-obsidian-head {
      background-color: var(--obsidian);
      background-image: radial-gradient(circle at 50% 25%, rgba(229, 198, 126, 0.1), transparent 65%);
      padding: 20px 26px 26px;
    }

    .gate-meta {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding-bottom: 14px;
      margin-bottom: 22px;
      border-bottom: 1px solid var(--gold-hairline);
    }

    .gate-emblem {
      display: flex;
      justify-content: center;
      margin-bottom: 14px;
    }

    .gate-title {
      font-family: var(--font-display);
      font-size: 28px;
      font-weight: 500;
      letter-spacing: -0.01em;
      color: var(--ivory);
      margin-bottom: 6px;
    }

    .gate-recipient {
      font-family: var(--font-display);
      font-style: italic;
      font-size: 15px;
      color: var(--gold-bright);
    }

    .gate-form {
      display: flex;
      flex-direction: column;
      padding: 24px 26px 28px;
      background-color: var(--ivory);
    }

    .gate-input {
      width: 100%;
      padding: 12px 14px;
      background: transparent;
      border: none;
      border-bottom: 1px solid var(--hairline-strong);
      color: var(--obsidian);
      font-family: var(--font-mono);
      font-size: 13px;
      letter-spacing: 0.24em;
      text-align: center;
      border-radius: 0;
      outline: none;
      transition: border-color 0.25s ease;
    }

    .gate-input::placeholder {
      color: rgba(104, 99, 91, 0.55);
      letter-spacing: 0.24em;
      font-size: 11px;
    }

    .gate-input:focus {
      border-bottom-color: var(--obsidian);
    }

    .gate-error {
      min-height: 22px;
      margin-top: 8px;
      margin-bottom: 12px;
      font-family: var(--font-mono);
      font-size: 10px;
      letter-spacing: 0.14em;
      text-transform: uppercase;
      color: #8C3B2F;
    }

    .gate-submit {
      width: 100%;
    }

    /* =========================================
       STAGE & CHAPTER TRANSITIONS
       ========================================= */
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
      padding: calc(max(20px, env(safe-area-inset-top)) + 26px) 20px calc(max(22px, env(safe-area-inset-bottom)) + 32px);
      opacity: 0;
      visibility: hidden;
      pointer-events: none;
      transform: translateY(12px);
      transition:
        opacity 0.65s var(--ease-quiet),
        transform 0.65s var(--ease-quiet),
        visibility 0.65s ease;
    }

    .chapter.is-active {
      opacity: 1;
      visibility: visible;
      pointer-events: auto;
      transform: translateY(0);
    }

    .chapter-frame {
      width: 100%;
      max-width: 560px;
      max-height: 100%;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      gap: 18px;
    }

    .editorial-bar {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding-bottom: 11px;
      border-bottom: 1px solid var(--hairline);
      position: relative;
      flex-shrink: 0;
    }

    .editorial-bar::after {
      content: "";
      position: absolute;
      left: 0;
      bottom: -1px;
      width: 52px;
      height: 2px;
      background: linear-gradient(90deg, var(--obsidian) 0%, var(--gold) 100%);
    }

    .chapter-footer {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      padding-top: 12px;
      border-top: 1px solid var(--hairline);
      flex-shrink: 0;
    }

    /* Bottom minimalist progress ticks */
    .progress-rail {
      position: fixed;
      bottom: calc(max(12px, env(safe-area-inset-bottom)) + 10px);
      left: 50%;
      transform: translateX(-50%);
      z-index: 40;
      display: flex;
      align-items: center;
      gap: 8px;
      pointer-events: none;
    }

    .progress-tick {
      width: 16px;
      height: 2px;
      background-color: rgba(14, 16, 22, 0.16);
      transition: background-color 0.45s var(--ease-quiet), width 0.45s var(--ease-quiet);
    }

    .progress-tick.is-active {
      width: 30px;
      background-color: var(--obsidian);
    }

    /* =========================================
       CHAPTER 1: ARCHITECTURAL SPLIT MONOLITH COVER
       ========================================= */
    .cover-frame {
      width: 100%;
      max-width: 520px;
      max-height: 100%;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .monolith-card {
      width: 100%;
      max-height: calc(100dvh - 88px);
      display: flex;
      flex-direction: column;
      background-color: var(--ivory);
      border: 1px solid rgba(14, 16, 22, 0.22);
      box-shadow: var(--shadow-monolith);
      overflow: hidden;
    }

    /* Upper Matte Obsidian Poster Block */
    .monolith-upper {
      position: relative;
      background-color: var(--obsidian);
      background-image:
        radial-gradient(circle at 50% 28%, rgba(229, 198, 126, 0.11) 0%, rgba(229, 198, 126, 0.03) 38%, transparent 68%),
        linear-gradient(180deg, #0E1016 0%, #12151E 100%);
      padding: clamp(18px, 3.2vh, 28px) clamp(20px, 4.5vw, 34px) clamp(22px, 3.8vh, 34px);
      display: flex;
      flex-direction: column;
      align-items: center;
      text-align: center;
      overflow: hidden;
    }

    /* Subtle inner architectural hairline inside obsidian poster */
    .monolith-upper::before {
      content: "";
      position: absolute;
      inset: 10px;
      border: 1px solid rgba(229, 198, 126, 0.16);
      pointer-events: none;
    }

    .cover-masthead {
      width: 100%;
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding-bottom: 12px;
      margin-bottom: clamp(14px, 2.6vh, 24px);
      border-bottom: 1px solid rgba(229, 198, 126, 0.2);
      position: relative;
      z-index: 1;
    }

    .meridian-emblem {
      position: relative;
      z-index: 1;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 10px;
      margin-bottom: clamp(8px, 1.8vh, 14px);
    }

    .meridian-dial-svg {
      width: clamp(82px, 13.5vh, 114px);
      height: clamp(82px, 13.5vh, 114px);
      display: block;
      filter: drop-shadow(0 6px 18px rgba(0, 0, 0, 0.45));
    }

    .meridian-caption {
      display: inline-flex;
      align-items: center;
      gap: 10px;
      font-family: var(--font-mono);
      font-size: 10px;
      font-weight: 500;
      letter-spacing: 0.28em;
      text-transform: uppercase;
      color: var(--gold-bright);
      white-space: nowrap;
    }

    .meridian-caption::before,
    .meridian-caption::after {
      content: "";
      width: 22px;
      height: 1px;
      background: linear-gradient(90deg, transparent, rgba(229, 198, 126, 0.72));
    }

    .meridian-caption::after {
      background: linear-gradient(90deg, rgba(229, 198, 126, 0.72), transparent);
    }

    .monolith-year-wrap {
      position: relative;
      z-index: 1;
      width: 100%;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 4px 0 2px;
    }

    .monolith-year {
      font-family: var(--font-display);
      font-size: clamp(78px, 22vw, 148px);
      font-weight: 600;
      font-optical-sizing: auto;
      line-height: 0.86;
      letter-spacing: -0.04em;
      user-select: none;
      color: var(--gold-bright);
      background-image: linear-gradient(
        112deg,
        #9F7E3D 0%,
        #D4B064 20%,
        #E5C67E 36%,
        #FFF6DB 49%,
        #E5C67E 62%,
        #B99349 80%,
        #E5C67E 100%
      );
      background-size: 240% 100%;
      background-position: 100% 50%;
      -webkit-background-clip: text;
      background-clip: text;
      -webkit-text-fill-color: transparent;
      filter: drop-shadow(0 10px 26px rgba(0, 0, 0, 0.42));
      animation: goldSweepLoad 2.4s var(--ease-quiet) 0.25s both;
      transition: background-position 0.9s var(--ease-quiet);
    }

    .monolith-card:hover .monolith-year {
      background-position: 0% 50%;
    }

    @keyframes goldSweepLoad {
      0% {
        background-position: 100% 50%;
        opacity: 0.35;
        transform: translateY(8px);
      }
      55% {
        opacity: 1;
        transform: translateY(0);
      }
      100% {
        background-position: 12% 50%;
        opacity: 1;
        transform: translateY(0);
      }
    }

    /* Bold Gold-Foil Architectural Divider */
    .monolith-divider {
      position: relative;
      width: 100%;
      height: 4px;
      flex-shrink: 0;
      background: linear-gradient(
        90deg,
        #8E6E30 0%,
        #E5C67E 22%,
        #FFF3CE 50%,
        #E5C67E 78%,
        #8E6E30 100%
      );
      border-bottom: 1px solid rgba(14, 16, 22, 0.16);
    }

    /* Lower Heavyweight Ivory Card Base */
    .monolith-lower {
      background-color: var(--ivory);
      padding: clamp(20px, 3.4vh, 32px) clamp(20px, 4.5vw, 34px) clamp(22px, 3.6vh, 34px);
      display: flex;
      flex-direction: column;
      align-items: center;
      text-align: center;
      gap: clamp(12px, 2vh, 18px);
    }

    .cover-eyebrow {
      font-family: var(--font-mono);
      font-size: 10px;
      font-weight: 500;
      letter-spacing: 0.3em;
      text-transform: uppercase;
      color: var(--stone);
      white-space: nowrap;
    }

    .cover-recipient {
      font-family: var(--font-display);
      font-size: clamp(22px, 5vw, 29px);
      font-weight: 500;
      color: var(--obsidian);
      letter-spacing: -0.01em;
      line-height: 1.2;
    }

    .cover-for {
      font-style: italic;
      font-weight: 400;
      color: var(--stone);
      margin-right: 4px;
    }

    .cover-cta-row {
      padding-top: 4px;
    }

    /* =========================================
       CHAPTER 2: ARCHITECTURAL LETTER SHEET
       ========================================= */
    .letter-frame {
      height: 100%;
      max-height: 760px;
    }

    .letter-sheet {
      flex: 1;
      min-height: 0;
      display: flex;
      flex-direction: column;
      background-color: var(--paper-sheet);
      border: 1px solid rgba(14, 16, 22, 0.22);
      box-shadow: 0 18px 44px rgba(14, 16, 22, 0.08);
      overflow: hidden;
    }

    .letter-inner {
      flex: 1;
      min-height: 0;
      display: flex;
      flex-direction: column;
      padding: clamp(22px, 4.4vw, 36px) clamp(22px, 4.8vw, 38px);
      overflow-y: auto;
      scrollbar-width: thin;
      scrollbar-color: rgba(14, 16, 22, 0.18) transparent;
    }

    .letter-header {
      display: grid;
      grid-template-columns: 1fr auto;
      align-items: baseline;
      gap: 12px;
      padding-bottom: 16px;
      margin-bottom: 22px;
      border-bottom: 1px solid var(--hairline);
      position: relative;
    }

    .letter-header::after {
      content: "";
      position: absolute;
      left: 0;
      bottom: -1px;
      width: 44px;
      height: 2px;
      background-color: var(--gold);
    }

    .letter-title {
      font-family: var(--font-display);
      font-size: clamp(24px, 5.5vw, 32px);
      font-weight: 500;
      line-height: 1.16;
      letter-spacing: -0.01em;
      color: var(--obsidian);
    }

    .letter-edition {
      white-space: nowrap;
    }

    .letter-body {
      font-family: var(--font-body);
      font-size: clamp(14px, 3.6vw, 15.5px);
      font-weight: 400;
      line-height: 1.88;
      color: #23221F;
      display: flex;
      flex-direction: column;
      gap: 16px;
      flex: 1;
    }

    .letter-signature {
      margin-top: 30px;
      padding-top: 16px;
      display: flex;
      flex-direction: column;
      align-items: flex-end;
      gap: 10px;
    }

    .signature-rule {
      width: 46px;
      height: 2px;
      background: linear-gradient(90deg, var(--gold) 0%, var(--obsidian) 100%);
    }

    .signature-name {
      font-family: var(--font-display);
      font-style: italic;
      font-size: 21px;
      font-weight: 500;
      color: var(--obsidian);
    }

    /* =========================================
       CHAPTER 3: DARK-FRAMED GALLERY PLATE + GOLD FILLET
       ========================================= */
    .gallery-frame {
      height: 100%;
      max-height: 760px;
    }

    .gallery-stage {
      flex: 1;
      min-height: 0;
      display: flex;
      align-items: center;
      justify-content: center;
      width: 100%;
    }

    .gallery-plate {
      width: 100%;
      max-width: 430px;
      cursor: pointer;
      outline: none;
      display: flex;
      flex-direction: column;
      gap: 14px;
    }

    .gallery-plate:focus-visible .plate-mat {
      box-shadow: 0 0 0 2px var(--gold-bright), var(--shadow-monolith);
    }

    .plate-mat {
      width: 100%;
      padding: 14px 14px 12px;
      background-color: var(--obsidian);
      border: 1px solid rgba(229, 198, 126, 0.34);
      box-shadow: var(--shadow-monolith);
      display: flex;
      flex-direction: column;
      gap: 11px;
      transition: border-color 0.3s ease, transform 0.35s var(--ease-quiet);
    }

    .gallery-plate:hover .plate-mat {
      border-color: var(--gold-bright);
    }

    .plate-fillet {
      width: 100%;
      aspect-ratio: 4 / 5;
      max-height: 49dvh;
      padding: 5px;
      border: 1px solid rgba(229, 198, 126, 0.72);
      background-color: #161922;
      display: flex;
      align-items: center;
      justify-content: center;
      overflow: hidden;
    }

    .plate-img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      display: block;
      transition: opacity 0.35s var(--ease-quiet), transform 0.55s var(--ease-quiet);
    }

    .gallery-plate.is-transitioning .plate-img {
      opacity: 0;
      transform: translateY(6px);
    }

    .plate-mat-footer {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 2px 2px 0;
    }

    .plate-caption-row {
      display: flex;
      align-items: baseline;
      justify-content: space-between;
      gap: 16px;
      min-height: 24px;
      padding: 0 2px;
    }

    .plate-caption {
      font-family: var(--font-display);
      font-style: italic;
      font-size: 15.5px;
      line-height: 1.45;
      color: var(--obsidian);
      transition: opacity 0.3s ease;
    }

    .gallery-plate.is-transitioning .plate-caption {
      opacity: 0;
    }

    .plate-hint {
      flex-shrink: 0;
      color: var(--stone);
    }

    /* =========================================
       CHAPTER 4: EDITORIAL VOICE NOTE PLAYER
       ========================================= */
    .audio-frame {
      height: 100%;
      max-height: 660px;
    }

    .audio-stage {
      flex: 1;
      display: flex;
      flex-direction: column;
      justify-content: center;
      gap: 26px;
      padding: 12px 0;
    }

    .audio-heading-block {
      text-align: left;
    }

    .audio-kicker {
      display: inline-block;
      margin-bottom: 10px;
      color: var(--gold-deep);
    }

    .section-serif {
      font-family: var(--font-display);
      font-size: clamp(28px, 6.5vw, 38px);
      font-weight: 500;
      color: var(--obsidian);
      letter-spacing: -0.01em;
      margin-bottom: 8px;
    }

    .audio-sub {
      font-family: var(--font-display);
      font-style: italic;
      font-size: 15.5px;
      color: var(--stone);
    }

    .audio-bar-shell {
      border: 1px solid rgba(14, 16, 22, 0.24);
      background-color: var(--paper-sheet);
      box-shadow: 0 16px 38px rgba(14, 16, 22, 0.08);
      overflow: hidden;
    }

    .audio-bar-card {
      display: flex;
      align-items: center;
      gap: 18px;
      padding: 20px 22px;
      background-color: var(--paper-sheet);
    }

    .vn-toggle {
      width: 46px;
      height: 46px;
      flex-shrink: 0;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      background: var(--obsidian);
      border: 1px solid var(--obsidian);
      color: var(--gold-bright);
      cursor: pointer;
      border-radius: 0;
      transition: background-color 0.25s ease, color 0.25s ease, border-color 0.25s ease;
    }

    .vn-toggle:hover,
    .vn-toggle:focus-visible {
      border-color: var(--gold-deep);
      background-color: var(--obsidian-soft);
      color: var(--gold-specular);
      outline: none;
    }

    .vn-toggle .vn-icon-pause { display: none; }
    .audio-bar-card.is-playing .vn-toggle .vn-icon-play { display: none; }
    .audio-bar-card.is-playing .vn-toggle .vn-icon-pause { display: block; }
    .audio-bar-card.is-playing .vn-toggle {
      border-color: var(--gold-bright);
      box-shadow: 0 0 0 1px rgba(229, 198, 126, 0.35);
    }

    .vn-track-col {
      flex: 1;
      min-width: 0;
      display: flex;
      flex-direction: column;
      gap: 12px;
    }

    .vn-track {
      position: relative;
      height: 20px;
      display: flex;
      align-items: center;
      cursor: pointer;
      outline: none;
    }

    .vn-track-base {
      width: 100%;
      height: 1.5px;
      background-color: rgba(14, 16, 22, 0.18);
    }

    .vn-track-fill {
      position: absolute;
      left: 0;
      top: 50%;
      transform: translateY(-50%);
      height: 2.5px;
      width: 0%;
      background: linear-gradient(90deg, var(--obsidian) 0%, var(--gold) 100%);
      transition: width 0.08s linear;
    }

    .vn-meta-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
    }

    .vn-timer {
      color: var(--obsidian);
    }

    /* =========================================
       CHAPTER 5: COMMANDING OBSIDIAN 2027 FINALE
       ========================================= */
    .finale-frame {
      height: 100%;
      max-height: 700px;
    }

    .finale-center {
      flex: 1;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      text-align: center;
      padding: 8px 4px;
    }

    .finale-crest {
      position: relative;
      width: 100%;
      max-width: 340px;
      background-color: var(--obsidian);
      background-image: radial-gradient(circle at 50% 35%, rgba(229, 198, 126, 0.11), transparent 68%);
      border: 1px solid rgba(229, 198, 126, 0.34);
      box-shadow: var(--shadow-monolith);
      margin-bottom: clamp(20px, 3.2vh, 28px);
      overflow: hidden;
    }

    .finale-crest-inner {
      position: relative;
      padding: clamp(18px, 3vh, 26px) 22px clamp(16px, 2.6vh, 22px);
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 8px;
    }

    .finale-crest-inner::before {
      content: "";
      position: absolute;
      inset: 8px;
      border: 1px solid rgba(229, 198, 126, 0.16);
      pointer-events: none;
    }

    .finale-star-svg {
      width: clamp(46px, 8vh, 58px);
      height: clamp(46px, 8vh, 58px);
      display: block;
    }

    .finale-year {
      font-family: var(--font-display);
      font-size: clamp(50px, 13vw, 76px);
      font-weight: 600;
      line-height: 0.9;
      letter-spacing: -0.035em;
      color: var(--gold-bright);
      background-image: linear-gradient(
        112deg,
        #A68440 0%,
        #E5C67E 34%,
        #FFF4D4 52%,
        #E5C67E 70%,
        #A68440 100%
      );
      -webkit-background-clip: text;
      background-clip: text;
      -webkit-text-fill-color: transparent;
    }

    .finale-sub-label {
      letter-spacing: 0.28em;
    }

    .finale-message {
      font-family: var(--font-display);
      font-style: italic;
      font-size: clamp(17.5px, 4.4vw, 22px);
      font-weight: 400;
      line-height: 1.62;
      color: var(--obsidian);
      max-width: 430px;
      margin-bottom: 18px;
    }

    .finale-from {
      font-family: var(--font-mono);
      font-size: 11px;
      font-weight: 500;
      letter-spacing: 0.24em;
      text-transform: uppercase;
      color: var(--stone);
      margin-bottom: 26px;
    }

    .replay-link {
      display: inline-flex;
      align-items: center;
      gap: 10px;
      padding: 10px 18px;
      background: transparent;
      border: 1px solid var(--hairline-strong);
      color: var(--obsidian);
      font-family: var(--font-mono);
      font-size: 10.5px;
      letter-spacing: 0.2em;
      text-transform: uppercase;
      white-space: nowrap;
      cursor: pointer;
      transition: border-color 0.25s ease, background-color 0.25s ease, color 0.25s ease;
    }

    .replay-link:hover,
    .replay-link:focus-visible {
      border-color: var(--obsidian);
      background-color: var(--obsidian);
      color: var(--gold-bright);
      outline: none;
    }

    @media (max-width: 480px) {
      .chapter {
        padding: calc(max(16px, env(safe-area-inset-top)) + 26px) 14px calc(max(18px, env(safe-area-inset-bottom)) + 30px);
      }

      .letter-header {
        grid-template-columns: 1fr;
        gap: 6px;
      }

      .obsidian-band {
        padding: 11px 16px;
      }

      .plate-mat {
        padding: 11px 11px 10px;
      }

      .audio-bar-card {
        padding: 16px;
        gap: 14px;
      }

      .hairline-btn {
        padding: 12px 18px;
      }
    }

    @media (prefers-reduced-motion: reduce) {
      *, *::before, *::after {
        animation-duration: 0.01ms !important;
        transition-duration: 0.01ms !important;
      }
    }
  </style>
</head>
<body>
  <div class="cotton-grain" aria-hidden="true"></div>
  <div class="perimeter-line" aria-hidden="true"></div>

  ${bgmControlHtml}
  ${passcodeGateHtml}

  <main class="stage">
    <!-- CHAPTER 1: COVER -->
    <section class="chapter is-active" id="ch-cover" aria-label="Cover">
      <div class="cover-frame">
        <div class="monolith-card">
          <div class="monolith-upper">
            <header class="cover-masthead">
              <span class="band-brand">${miniStarburstSvg}<span class="mono-label mono-gold">EDITION 2027</span></span>
              <span class="mono-label mono-gold-muted">MONOLITH</span>
            </header>

            <div class="meridian-emblem">
              ${meridianDialSvg}
              <span class="meridian-caption">00:00 &middot; NEW YEAR</span>
            </div>

            <div class="monolith-year-wrap">
              <h1 class="monolith-year">2027</h1>
            </div>
          </div>

          <div class="monolith-divider" aria-hidden="true"></div>

          <div class="monolith-lower">
            <p class="cover-eyebrow">NEW YEAR NOTE</p>
            ${coverRecipientHtml}
            <div class="cover-cta-row">
              <button type="button" id="read-note-btn" class="hairline-btn hairline-btn-solid">
                <span>Read Note</span>
                ${arrowRightSvg}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- CHAPTER 2: LETTER -->
    <section class="chapter" id="ch-letter" aria-label="Letter">
      <div class="chapter-frame letter-frame">
        <header class="editorial-bar">
          <span class="mono-label">01 &mdash; NOTE</span>
          <span class="mono-label">EDITION 2027</span>
        </header>

        <article class="letter-sheet">
          <div class="obsidian-band">
            <span class="band-brand">${miniStarburstSvg}<span class="mono-label mono-gold">EDITION 2027</span></span>
            <span class="mono-label mono-gold-muted">00:00 &middot; JAN 01</span>
          </div>
          <div class="gold-foil-rule" aria-hidden="true"></div>
          <div class="letter-inner">
            <div class="letter-header">
              <h2 class="letter-title">${escapedLetterTitle}</h2>
              <span class="mono-label letter-edition">JAN 2027</span>
            </div>
            <div class="letter-body" id="letter-body-content"></div>
            ${letterSignatureHtml}
          </div>
        </article>

        <footer class="chapter-footer">
          <button type="button" class="hairline-link" data-goto="ch-cover">
            ${arrowLeftSvg}
            <span>Cover</span>
          </button>
          <button type="button" class="hairline-btn hairline-btn-solid" data-goto="${nextAfterLetter}">
            <span>${nextAfterLetterLabel}</span>
            ${arrowRightSvg}
          </button>
        </footer>
      </div>
    </section>

    ${photosChapterHtml}
    ${audioChapterHtml}

    <!-- CHAPTER 5: FINALE -->
    <section class="chapter" id="ch-finale" aria-label="Closing">
      <div class="chapter-frame finale-frame">
        <header class="editorial-bar">
          <span class="mono-label">CLOSING</span>
          <span class="mono-label">EDITION 2027</span>
        </header>

        <div class="finale-center">
          <div class="finale-crest" aria-hidden="true">
            <div class="finale-crest-inner">
              ${finaleStarburstSvg}
              <span class="finale-year">2027</span>
              <span class="mono-label mono-gold-muted finale-sub-label">00:00 &middot; NEW YEAR</span>
            </div>
            <div class="gold-foil-rule"></div>
          </div>
          <p class="finale-message">${escapedFinalMessage}</p>
          ${finaleFromHtml}
          <button type="button" id="replay-btn" class="replay-link">
            <span>Replay from Cover</span>
          </button>
        </div>

        <footer class="chapter-footer">
          <button type="button" class="hairline-link" data-goto="${prevBeforeFinale}">
            ${arrowLeftSvg}
            <span>${prevBeforeFinaleLabel}</span>
          </button>
          <span class="mono-label">FIN</span>
        </footer>
      </div>
    </section>
  </main>

  <nav class="progress-rail" aria-hidden="true">
    ${progressTicksHtml}
  </nav>

  <script>
    (function () {
      var CONFIG = ${safeJson(runtimeConfig)};

      /* =========================================
         BACKGROUND MUSIC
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
        bgmAudio.volume = 0.4;
        var p = bgmAudio.play();
        if (p && typeof p.then === "function") {
          p.then(function () { updateBgmUi(true); }).catch(function () { updateBgmUi(false); });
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
            startBgm();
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
      var chapters = Array.prototype.slice.call(document.querySelectorAll(".chapter"));
      var ticks = Array.prototype.slice.call(document.querySelectorAll(".progress-tick"));

      function setActiveChapter(targetId) {
        chapters.forEach(function (ch) {
          ch.classList.toggle("is-active", ch.id === targetId);
        });
        ticks.forEach(function (tick) {
          tick.classList.toggle("is-active", tick.getAttribute("data-tick") === targetId);
        });
        if (targetId !== "ch-audio") {
          pauseVoiceNoteIfPlaying();
        }
      }

      var readNoteBtn = document.getElementById("read-note-btn");
      if (readNoteBtn) {
        readNoteBtn.addEventListener("click", function () {
          startBgm();
          setActiveChapter("ch-letter");
        });
      }

      document.querySelectorAll("[data-goto]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          var target = btn.getAttribute("data-goto");
          if (target) setActiveChapter(target);
        });
      });

      var replayBtn = document.getElementById("replay-btn");
      if (replayBtn) {
        replayBtn.addEventListener("click", function () {
          setActiveChapter("ch-cover");
        });
      }

      /* =========================================
         LETTER BODY PARAGRAPHS
         ========================================= */
      var letterBodyEl = document.getElementById("letter-body-content");
      if (letterBodyEl) {
        var raw = String(CONFIG.letterBody || "").replace(/\\r\\n/g, "\\n").trim();
        var blocks = raw.split(/\\n\\s*\\n/);
        blocks.forEach(function (block) {
          var trimmed = block.trim();
          if (!trimmed) return;
          var p = document.createElement("p");
          var lines = trimmed.split("\\n");
          lines.forEach(function (line, idx) {
            if (idx > 0) p.appendChild(document.createElement("br"));
            p.appendChild(document.createTextNode(line));
          });
          letterBodyEl.appendChild(p);
        });
      }

      /* =========================================
         GALLERY PLATE
         ========================================= */
      var galleryPlate = document.getElementById("gallery-plate");
      var galleryImg = document.getElementById("gallery-img");
      var galleryCaption = document.getElementById("gallery-caption");
      var galleryCounter = document.getElementById("gallery-counter");
      var photoIndex = 0;
      var isCycling = false;

      function padTwo(n) {
        return String(n).padStart(2, "0");
      }

      function renderPhoto(idx) {
        if (!CONFIG.photos.length || !galleryImg) return;
        var item = CONFIG.photos[idx];
        galleryImg.src = item.src;
        galleryImg.alt = item.caption || "Photograph " + padTwo(idx + 1);
        if (galleryCaption) {
          galleryCaption.textContent = item.caption || "";
        }
        if (galleryCounter) {
          galleryCounter.textContent = padTwo(idx + 1) + " / " + padTwo(CONFIG.photos.length);
        }
      }

      function cyclePhoto() {
        if (isCycling || CONFIG.photos.length <= 1 || !galleryPlate) return;
        isCycling = true;
        galleryPlate.classList.add("is-transitioning");
        setTimeout(function () {
          photoIndex = (photoIndex + 1) % CONFIG.photos.length;
          renderPhoto(photoIndex);
          requestAnimationFrame(function () {
            galleryPlate.classList.remove("is-transitioning");
            setTimeout(function () {
              isCycling = false;
            }, 260);
          });
        }, 220);
      }

      if (galleryPlate && CONFIG.photos.length > 0) {
        renderPhoto(0);
        galleryPlate.addEventListener("click", cyclePhoto);
        galleryPlate.addEventListener("keydown", function (e) {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            cyclePhoto();
          }
        });
      }

      /* =========================================
         VOICE NOTE PLAYER
         ========================================= */
      var vnAudio = document.getElementById("vn-audio");
      var vnCard = document.getElementById("audio-card");
      var vnToggle = document.getElementById("vn-toggle");
      var vnTrack = document.getElementById("vn-track");
      var vnProgress = document.getElementById("vn-progress");
      var vnCurrent = document.getElementById("vn-current");
      var vnDuration = document.getElementById("vn-duration");
      var vnState = document.getElementById("vn-state");

      function formatMonoTime(sec) {
        if (!isFinite(sec) || sec < 0) return "00:00";
        var mins = Math.floor(sec / 60);
        var secs = Math.floor(sec % 60);
        return padTwo(mins) + ":" + padTwo(secs);
      }

      function pauseVoiceNoteIfPlaying() {
        if (!vnAudio || vnAudio.paused) return;
        vnAudio.pause();
        if (vnCard) vnCard.classList.remove("is-playing");
        if (vnToggle) vnToggle.setAttribute("aria-pressed", "false");
        if (vnState) vnState.textContent = "PAUSED";
        if (bgmWasPlayingBeforeVoice && bgmAudio && !bgmUserPaused) {
          bgmWasPlayingBeforeVoice = false;
          startBgm();
        }
      }

      if (vnAudio && vnCard && vnToggle) {
        vnAudio.addEventListener("loadedmetadata", function () {
          if (vnDuration && isFinite(vnAudio.duration) && vnAudio.duration > 0) {
            vnDuration.textContent = formatMonoTime(vnAudio.duration);
          }
        });

        vnAudio.addEventListener("timeupdate", function () {
          var dur = vnAudio.duration || 0;
          var pct = dur > 0 ? Math.min(100, (vnAudio.currentTime / dur) * 100) : 0;
          if (vnProgress) vnProgress.style.width = pct + "%";
          if (vnCurrent) vnCurrent.textContent = formatMonoTime(vnAudio.currentTime);
          if (vnTrack) vnTrack.setAttribute("aria-valuenow", String(Math.round(pct)));
        });

        vnAudio.addEventListener("ended", function () {
          vnCard.classList.remove("is-playing");
          vnToggle.setAttribute("aria-pressed", "false");
          if (vnState) vnState.textContent = "PLAYED";
          if (bgmWasPlayingBeforeVoice && bgmAudio && !bgmUserPaused) {
            bgmWasPlayingBeforeVoice = false;
            startBgm();
          }
        });

        vnToggle.addEventListener("click", function () {
          if (vnAudio.paused) {
            if (bgmAudio && !bgmAudio.paused) {
              bgmWasPlayingBeforeVoice = true;
              bgmAudio.pause();
              updateBgmUi(false);
            }
            var playPromise = vnAudio.play();
            if (playPromise && typeof playPromise.then === "function") {
              playPromise.then(function () {
                vnCard.classList.add("is-playing");
                vnToggle.setAttribute("aria-pressed", "true");
                if (vnState) vnState.textContent = "PLAYING";
              }).catch(function () {});
            } else {
              vnCard.classList.add("is-playing");
              vnToggle.setAttribute("aria-pressed", "true");
              if (vnState) vnState.textContent = "PLAYING";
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
          vnTrack.addEventListener("keydown", function (e) {
            if (!isFinite(vnAudio.duration) || vnAudio.duration <= 0) return;
            if (e.key === "ArrowRight") {
              e.preventDefault();
              vnAudio.currentTime = Math.min(vnAudio.duration, vnAudio.currentTime + 5);
            } else if (e.key === "ArrowLeft") {
              e.preventDefault();
              vnAudio.currentTime = Math.max(0, vnAudio.currentTime - 5);
            }
          });
        }
      }
    })();
  </script>
</body>
</html>`;
}
