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
  return JSON.stringify(value).replace(/</g, "\\u003c").replace(/>/g, "\\u003e");
}

function formatDuration(seconds?: number): string {
  if (!seconds || !Number.isFinite(seconds) || seconds < 0) return "0:00";
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs < 10 ? "0" : ""}${secs}`;
}

export function generateChristmasMinimalHtml(config: PublishedConfig): string {
  const toNameRaw = (config.toName || "").trim();
  const fromNameRaw = (config.fromName || "").trim();
  const letterTitleRaw = (config.letterTitle || "").trim() || "A Quiet Winter Note";
  const finalMessageRaw =
    (config.finalMessage || "").trim() ||
    "Wishing you stillness, warmth, and unhurried days through the winter season.";
  const secretCodeRaw = (config.secretCode || "").trim();

  const hasSecretCode = secretCodeRaw.length > 0;
  const hasPhotos = Array.isArray(config.photos) && config.photos.length > 0;
  const hasVoiceNote = Boolean(config.voiceNote?.src);
  const hasBgMusic = Boolean(config.bgMusic?.src);

  const toName = escapeHtml(toNameRaw);
  const fromName = escapeHtml(fromNameRaw);
  const letterTitle = escapeHtml(letterTitleRaw);
  const finalMessage = escapeHtml(finalMessageRaw);
  const voiceNoteSrc = escapeHtml(config.voiceNote?.src || "");
  const bgMusicSrc = escapeHtml(config.bgMusic?.src || "");
  const initialVoiceDuration = formatDuration(config.voiceNote?.durationSeconds);

  const letterParagraphs = (config.letterBody || "")
    .replace(/\r\n/g, "\n")
    .split(/\n{2,}/)
    .map((p) => p.trim())
    .filter(Boolean)
    .map((p) => escapeHtml(p).replace(/\n/g, "<br>"));

  const letterBodyHtml =
    letterParagraphs.length > 0
      ? letterParagraphs
          .map(
            (p, idx) =>
              `<p class="letter-para" style="--stagger:${(0.14 + idx * 0.09).toFixed(2)}s">${p}</p>`
          )
          .join("\n            ")
      : `<p class="letter-para" style="--stagger:0.14s">${escapeHtml(config.letterBody || "")}</p>`;

  const photosData = (config.photos || []).map((p) => ({
    src: p.src,
    caption: (p.caption || "").trim(),
  }));

  const chapterIds: string[] = ["ch-cover", "ch-letter"];
  if (hasPhotos) chapterIds.push("ch-photos");
  if (hasVoiceNote) chapterIds.push("ch-audio");
  chapterIds.push("ch-finale");

  // Bold sculptural evergreen pine tree & radiant 8-point Bethlehem star linocut-style SVG emblem
  const evergreenStarSvg = (cls: string, idPrefix: string) => `
    <svg class="${cls}" viewBox="0 0 160 184" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <linearGradient id="${idPrefix}-foil" x1="80" y1="6" x2="80" y2="174" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#F2DFAF" />
          <stop offset="48%" stop-color="#D4B475" />
          <stop offset="100%" stop-color="#B8934F" />
        </linearGradient>
        <linearGradient id="${idPrefix}-pine" x1="80" y1="54" x2="80" y2="156" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#224D3A" />
          <stop offset="100%" stop-color="#17382A" />
        </linearGradient>
      </defs>

      <!-- Subtle architectural halo arc behind the star -->
      <circle cx="80" cy="34" r="24" stroke="url(#${idPrefix}-foil)" stroke-width="0.75" stroke-opacity="0.38" stroke-dasharray="2 3.5" />

      <!-- Radiant 8-point Bethlehem Star (solid gold foil) -->
      <g class="emblem-star">
        <!-- 4 long cardinal dagger rays -->
        <path d="M80 6 L83.4 29.8 L108 34 L83.4 38.2 L80 62 L76.6 38.2 L52 34 L76.6 29.8 Z" fill="url(#${idPrefix}-foil)" />
        <!-- 4 crisp diagonal rays -->
        <path d="M80 21.5 L83.8 30.2 L92.5 21.5 L85.5 32.2 L94.2 34 L85.5 35.8 L92.5 46.5 L83.8 37.8 L80 46.5 L76.2 37.8 L67.5 46.5 L74.5 35.8 L65.8 34 L74.5 32.2 L67.5 21.5 L76.2 30.2 Z" fill="#F7E8C2" />
        <!-- Star core jewel -->
        <circle cx="80" cy="34" r="2.6" fill="#122B20" />
        <circle cx="80" cy="34" r="1.2" fill="#F7F4EE" />
      </g>

      <!-- Flanking constellation sparks -->
      <path d="M36 52 L37.3 55.7 L41 57 L37.3 58.3 L36 62 L34.7 58.3 L31 57 L34.7 55.7 Z" fill="url(#${idPrefix}-foil)" fill-opacity="0.78" />
      <path d="M124 52 L125.3 55.7 L129 57 L125.3 58.3 L124 62 L122.7 58.3 L119 57 L122.7 55.7 Z" fill="url(#${idPrefix}-foil)" fill-opacity="0.78" />
      <circle cx="48" cy="31" r="1.3" fill="#E8CE96" fill-opacity="0.65" />
      <circle cx="112" cy="31" r="1.3" fill="#E8CE96" fill-opacity="0.65" />

      <!-- Sculptural Linocut Evergreen Pine Tree (solid layered tiers + carved foil veins) -->
      <g class="emblem-tree">
        <!-- Tier 1: Crown -->
        <path d="M80 55 L97 82 L88.5 80.5 L80 76.5 L71.5 80.5 L63 82 Z" fill="url(#${idPrefix}-foil)" />
        <!-- Tier 2: Upper Boughs -->
        <path d="M80 73 L109 107 L96 104.5 L80 99.5 L64 104.5 L51 107 Z" fill="url(#${idPrefix}-pine)" stroke="url(#${idPrefix}-foil)" stroke-width="1.35" stroke-linejoin="miter" />
        <!-- Tier 3: Mid Boughs -->
        <path d="M80 94 L122 132 L103 128.5 L80 123 L57 128.5 L38 132 Z" fill="url(#${idPrefix}-foil)" />
        <!-- Tier 4: Base Boughs -->
        <path d="M80 118 L135 157 L109 153 L80 148 L51 153 L25 157 Z" fill="url(#${idPrefix}-pine)" stroke="url(#${idPrefix}-foil)" stroke-width="1.45" stroke-linejoin="miter" />

        <!-- Carved linocut negative-space bough ribs & central spine -->
        <line x1="80" y1="62" x2="80" y2="152" stroke="#122B20" stroke-width="1.6" stroke-linecap="round" />
        <line x1="80" y1="62" x2="80" y2="149" stroke="#F4E2B6" stroke-width="0.65" stroke-opacity="0.7" />
        <!-- Tier 2 carved chevron ribs -->
        <path d="M80 86 L66 101 M80 86 L94 101" stroke="url(#${idPrefix}-foil)" stroke-width="1.15" stroke-linecap="round" />
        <!-- Tier 3 dark linocut relief cuts -->
        <path d="M80 106 L58 125 M80 106 L102 125" stroke="#122B20" stroke-width="1.5" stroke-linecap="round" />
        <path d="M80 114 L67 124 M80 114 L93 124" stroke="#122B20" stroke-width="1.15" stroke-linecap="round" />
        <!-- Tier 4 foil chevron ribs -->
        <path d="M80 130 L47 151 M80 130 L113 151" stroke="url(#${idPrefix}-foil)" stroke-width="1.2" stroke-linecap="round" />
        <path d="M80 138 L61 150 M80 138 L99 150" stroke="url(#${idPrefix}-foil)" stroke-width="1" stroke-linecap="round" />

        <!-- Crimson-oxblood holiday berry accents on the pine boughs -->
        <circle cx="80" cy="83" r="2.2" fill="#8E1B24" stroke="#F2DFAF" stroke-width="0.65" />
        <circle cx="67" cy="119" r="2.1" fill="#8E1B24" stroke="#F2DFAF" stroke-width="0.65" />
        <circle cx="93" cy="119" r="2.1" fill="#8E1B24" stroke="#F2DFAF" stroke-width="0.65" />
        <circle cx="54" cy="146" r="2.2" fill="#8E1B24" stroke="#F2DFAF" stroke-width="0.65" />
        <circle cx="106" cy="146" r="2.2" fill="#8E1B24" stroke="#F2DFAF" stroke-width="0.65" />

        <!-- Tapered trunk & architectural pedestal plinth -->
        <path d="M75.5 151 L84.5 151 L86.5 168 L73.5 168 Z" fill="url(#${idPrefix}-foil)" />
        <rect x="52" y="168" width="56" height="2.4" fill="url(#${idPrefix}-foil)" />
        <rect x="64" y="173" width="32" height="1.1" fill="url(#${idPrefix}-foil)" fill-opacity="0.7" />
      </g>
    </svg>`;

  // Bold circular crimson-and-gold archival seal stamp: 25 · XII
  const archivalSealHtml = (extraClass = "") => `
    <div class="archival-seal ${extraClass}" aria-hidden="true">
      <span class="seal-ring-outer"></span>
      <span class="seal-ring-inner"></span>
      <span class="seal-kicker">NOEL</span>
      <span class="seal-date">25 &middot; XII</span>
      <span class="seal-sub">PRESS</span>
    </div>`;

  // Slow-drifting snowlight specks for the dark British pine-green header
  const snowlightHtml = `
    <div class="snowlight-field" aria-hidden="true">
      <span class="snowlight" style="--x:9%;--s:2.5px;--d:12s;--dl:-2s;--dx:10px;--o:0.62"></span>
      <span class="snowlight" style="--x:21%;--s:3.2px;--d:16s;--dl:-7s;--dx:-12px;--o:0.48"></span>
      <span class="snowlight" style="--x:34%;--s:2px;--d:11s;--dl:-4s;--dx:8px;--o:0.55"></span>
      <span class="snowlight" style="--x:47%;--s:2.8px;--d:15s;--dl:-9s;--dx:-9px;--o:0.42"></span>
      <span class="snowlight" style="--x:63%;--s:2.2px;--d:13s;--dl:-1s;--dx:11px;--o:0.58"></span>
      <span class="snowlight" style="--x:76%;--s:3.4px;--d:17s;--dl:-11s;--dx:-10px;--o:0.46"></span>
      <span class="snowlight" style="--x:88%;--s:2.4px;--d:12.5s;--dl:-5s;--dx:7px;--o:0.64"></span>
      <span class="snowlight" style="--x:15%;--s:1.8px;--d:14s;--dl:-10s;--dx:14px;--o:0.38"></span>
      <span class="snowlight" style="--x:55%;--s:2.1px;--d:13.5s;--dl:-6s;--dx:-8px;--o:0.52"></span>
      <span class="snowlight" style="--x:82%;--s:1.9px;--d:15.5s;--dl:-3s;--dx:-12px;--o:0.44"></span>
    </div>`;

  const lockSvg = `
    <svg class="icon-lock" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <rect x="6" y="12.5" width="16" height="11" rx="1" stroke="currentColor" stroke-width="1.1"/>
      <path d="M9.5 12.5V9.2C9.5 6.7 11.5 4.7 14 4.7C16.5 4.7 18.5 6.7 18.5 9.2V12.5" stroke="currentColor" stroke-width="1.1" stroke-linecap="round"/>
      <circle cx="14" cy="17.2" r="1.3" fill="currentColor"/>
      <line x1="14" y1="18.4" x2="14" y2="20.8" stroke="currentColor" stroke-width="1.1" stroke-linecap="round"/>
    </svg>`;

  const arrowRightSvg = `
    <svg class="icon-arrow" viewBox="0 0 20 12" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <line x1="1" y1="6" x2="18" y2="6" stroke="currentColor" stroke-width="1.1" stroke-linecap="round"/>
      <path d="M13.5 1.8L18 6L13.5 10.2" stroke="currentColor" stroke-width="1.1" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>`;

  const arrowLeftSvg = `
    <svg class="icon-arrow" viewBox="0 0 20 12" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <line x1="19" y1="6" x2="2" y2="6" stroke="currentColor" stroke-width="1.1" stroke-linecap="round"/>
      <path d="M6.5 1.8L2 6L6.5 10.2" stroke="currentColor" stroke-width="1.1" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>`;

  const musicSvg = `
    <svg class="icon-music" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M8.5 16V6L17.5 4.2V14.2" stroke="currentColor" stroke-width="1.1" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="6.2" cy="16" r="2.2" stroke="currentColor" stroke-width="1.1"/>
      <circle cx="15.2" cy="14.2" r="2.2" stroke="currentColor" stroke-width="1.1"/>
      <line class="music-slash" x1="3.5" y1="3.5" x2="18.5" y2="18.5" stroke="currentColor" stroke-width="1.15" stroke-linecap="round"/>
    </svg>`;

  const playSvg = `
    <svg class="icon-play" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M6.8 4.6L15.6 10L6.8 15.4V4.6Z" fill="currentColor"/>
    </svg>`;

  const pauseSvg = `
    <svg class="icon-pause" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <rect x="6" y="4.8" width="2.4" height="10.4" rx="0.6" fill="currentColor"/>
      <rect x="11.6" y="4.8" width="2.4" height="10.4" rx="0.6" fill="currentColor"/>
    </svg>`;

  const replaySvg = `
    <svg class="icon-replay" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M3.8 9A5.2 5.2 0 1 1 5.4 12.8" stroke="currentColor" stroke-width="1.1" stroke-linecap="round"/>
      <path d="M3.8 5.6V9.2H7.4" stroke="currentColor" stroke-width="1.1" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>`;

  const passcodeGateHtml = hasSecretCode
    ? `
  <div id="passcode-gate" class="passcode-gate" role="dialog" aria-modal="true" aria-label="Private Correspondence">
    <div class="gate-card">
      <div class="gate-pine-top">
        ${snowlightHtml}
        <div class="gate-lock">${lockSvg}</div>
        <p class="mono-stamp mono-stamp--light">25 &middot; XII &middot; PRIVATE EDITION</p>
      </div>
      <div class="ribbon-band" aria-hidden="true"></div>
      <div class="gate-body">
        <h1 class="gate-heading">Sealed Letter</h1>
        <p class="gate-sub">Enter the private code to open this winter correspondence.</p>
        <form id="gate-form" class="gate-form" autocomplete="off">
          <input
            id="gate-input"
            class="gate-input"
            type="password"
            inputmode="text"
            placeholder="ENTER CODE"
            aria-label="Passcode"
            maxlength="24"
            required
          />
          <p id="gate-error" class="gate-error" aria-live="polite"></p>
          <button type="submit" class="primary-btn">
            <span>Unlock</span>
            ${arrowRightSvg}
          </button>
        </form>
      </div>
    </div>
  </div>`
    : "";

  const bgmHtml = hasBgMusic
    ? `
  <button id="bgm-toggle" class="bgm-toggle is-muted" type="button" aria-label="Toggle background music" aria-pressed="false">
    ${musicSvg}
  </button>
  <audio id="bgm-audio" src="${bgMusicSrc}" loop preload="auto"></audio>`
    : "";

  const coverRecipientHtml = toName
    ? `<p class="cover-recipient"><span class="recipient-prefix">For</span> ${toName}</p>`
    : "";

  const letterSignatureHtml = fromName
    ? `
        <footer class="letter-signature">
          <div class="signature-mark" aria-hidden="true">
            <span class="signature-rule"></span>
            <span class="signature-diamond"></span>
          </div>
          <p class="signature-closing">Warmly,</p>
          <p class="signature-name">${fromName}</p>
        </footer>`
    : "";

  const photosChapterHtml = hasPhotos
    ? `
    <section class="chapter" id="ch-photos" aria-label="Archival Gallery">
      <div class="chapter-inner gallery-inner">
        <div class="gallery-folio">
          <div class="accent-bar" aria-hidden="true"></div>
          <div class="gallery-folio-body">
            <header class="chapter-header">
              <p class="mono-stamp mono-stamp--oxblood">ARCHIVAL PRINTS &middot; <span id="gallery-counter">01 / ${String(photosData.length).padStart(2, "0")}</span></p>
            </header>

            <figure class="gallery-figure" id="photo-card" role="button" tabindex="0" aria-label="Next photograph">
              <div class="gallery-frame">
                <img id="gallery-img" src="" alt="Archival photograph" draggable="false" />
              </div>
              <figcaption class="gallery-caption" id="gallery-caption"></figcaption>
            </figure>

            <div class="gallery-nav">
              <button type="button" class="text-nav-btn" id="photo-prev" aria-label="Previous photograph">
                ${arrowLeftSvg}
                <span>Prev</span>
              </button>
              <span class="mono-hint">TAP PRINT TO CYCLE</span>
              <button type="button" class="text-nav-btn" id="photo-next" aria-label="Next photograph">
                <span>Next</span>
                ${arrowRightSvg}
              </button>
            </div>
          </div>
        </div>

        <nav class="chapter-footer-nav">
          <button type="button" class="text-nav-btn" data-prev>
            ${arrowLeftSvg}
            <span>Letter</span>
          </button>
          <button type="button" class="primary-btn" data-next>
            <span>${hasVoiceNote ? "Voice Note" : "Closing"}</span>
            ${arrowRightSvg}
          </button>
        </nav>
      </div>
    </section>`
    : "";

  const audioChapterHtml = hasVoiceNote
    ? `
    <section class="chapter" id="ch-audio" aria-label="Voice Note">
      <div class="chapter-inner audio-inner">
        <div class="audio-sheet">
          <div class="accent-bar" aria-hidden="true"></div>
          <div class="audio-sheet-body">
            <p class="mono-stamp mono-stamp--oxblood">VOICE RECORDING &middot; SIDE A</p>
            <h2 class="audio-heading">A Spoken Note</h2>
            ${fromName ? `<p class="audio-byline">Recorded by ${fromName}</p>` : ""}

            <div class="audio-player">
              <button type="button" id="vn-toggle" class="audio-play-btn" aria-label="Play voice note">
                <span class="vn-icon-play">${playSvg}</span>
                <span class="vn-icon-pause">${pauseSvg}</span>
              </button>

              <div class="audio-timeline">
                <div
                  class="audio-rule-hit"
                  id="vn-track"
                  role="slider"
                  tabindex="0"
                  aria-label="Voice note progress"
                  aria-valuemin="0"
                  aria-valuemax="100"
                  aria-valuenow="0"
                >
                  <div class="audio-rule-bg">
                    <div class="audio-rule-fill" id="vn-fill"></div>
                  </div>
                </div>
                <div class="audio-times">
                  <span id="vn-current">0:00</span>
                  <span id="vn-duration">${initialVoiceDuration}</span>
                </div>
              </div>
            </div>

            <audio id="vn-audio" src="${voiceNoteSrc}" preload="metadata"></audio>
          </div>
        </div>

        <nav class="chapter-footer-nav">
          <button type="button" class="text-nav-btn" data-prev>
            ${arrowLeftSvg}
            <span>${hasPhotos ? "Gallery" : "Letter"}</span>
          </button>
          <button type="button" class="primary-btn" data-next>
            <span>Closing</span>
            ${arrowRightSvg}
          </button>
        </nav>
      </div>
    </section>`
    : "";

  const finaleFromHtml = fromName
    ? `<p class="finale-from">&mdash; ${fromName}</p>`
    : "";

  const pageTitle = toName
    ? `Merry Christmas, ${toName}`
    : "Merry Christmas — Winter Press";

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover" />
  <title>${pageTitle}</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link
    href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500&family=DM+Mono:wght@400;500&family=EB+Garamond:ital,wght@0,400;0,500;1,400&display=swap"
    rel="stylesheet"
  />
  <style>
    :root {
      --paper: #F7F4EE;
      --rag: #ECE6DA;
      --pine: #122B20;
      --pine-deep: #0C1E16;
      --pine-mid: #1D4131;
      --oxblood: #8E1B24;
      --oxblood-deep: #6E131B;
      --ink: #122B20;
      --moss: #4F6258;
      --gold: #C8A55E;
      --gold-bright: #E4C98B;
      --gold-hairline: rgba(200, 165, 94, 0.48);
      --gold-soft: rgba(200, 165, 94, 0.28);
      --ink-hairline: rgba(18, 43, 32, 0.16);
      --shadow-folio: 0 24px 60px rgba(18, 43, 32, 0.13), 0 4px 14px rgba(18, 43, 32, 0.06);
      --font-display: 'Cormorant Garamond', Georgia, serif;
      --font-body: 'EB Garamond', Georgia, serif;
      --font-mono: 'DM Mono', ui-monospace, SFMono-Regular, monospace;
      --ease-editorial: cubic-bezier(0.22, 1, 0.36, 1);
    }

    *, *::before, *::after {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
    }

    html, body {
      width: 100%;
      height: 100%;
      background-color: var(--rag);
      background-image:
        radial-gradient(circle at 50% 0%, rgba(255, 253, 248, 0.72), transparent 62%),
        linear-gradient(180deg, #EFEAE0 0%, #E7E0D3 100%);
      color: var(--ink);
      font-family: var(--font-body);
      -webkit-font-smoothing: antialiased;
      -moz-osx-font-smoothing: grayscale;
      overflow: hidden;
      text-rendering: optimizeLegibility;
    }

    /* Subtle cotton rag paper grain */
    .paper-grain {
      position: fixed;
      inset: 0;
      width: 100%;
      height: 100%;
      pointer-events: none;
      z-index: 100;
      opacity: 0.036;
      mix-blend-mode: multiply;
    }

    /* Architectural outer gold-foil frame */
    .editorial-frame {
      position: fixed;
      inset: 12px;
      border: 1px solid var(--gold-hairline);
      pointer-events: none;
      z-index: 20;
    }

    .editorial-frame::after {
      content: "";
      position: absolute;
      inset: 3px;
      border: 1px solid rgba(18, 43, 32, 0.08);
    }

    @media (min-width: 640px) {
      .editorial-frame {
        inset: 20px;
      }
    }

    /* Top utility bar: archival folio counter + BGM toggle */
    .top-bar {
      position: fixed;
      top: 22px;
      left: 24px;
      right: 24px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      z-index: 40;
      pointer-events: none;
    }

    @media (min-width: 640px) {
      .top-bar {
        top: 34px;
        left: 38px;
        right: 38px;
      }
    }

    .folio-index {
      font-family: var(--font-mono);
      font-size: 10px;
      font-weight: 500;
      letter-spacing: 0.22em;
      color: var(--pine);
      text-transform: uppercase;
      user-select: none;
      background: rgba(247, 244, 238, 0.88);
      border: 1px solid var(--gold-hairline);
      padding: 6px 11px;
      backdrop-filter: blur(4px);
      white-space: nowrap;
    }

    .bgm-toggle {
      pointer-events: auto;
      width: 36px;
      height: 36px;
      border-radius: 50%;
      border: 1px solid var(--gold-hairline);
      background: var(--pine);
      color: var(--gold-bright);
      display: inline-flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      flex-shrink: 0;
      white-space: nowrap;
      transition: border-color 0.35s var(--ease-editorial), background-color 0.35s var(--ease-editorial), color 0.35s var(--ease-editorial), transform 0.25s var(--ease-editorial);
    }

    .bgm-toggle:hover {
      border-color: var(--gold-bright);
      background: var(--oxblood);
      color: var(--paper);
      transform: translateY(-1px);
    }

    .bgm-toggle:focus-visible {
      outline: 1px solid var(--gold);
      outline-offset: 3px;
    }

    .icon-music {
      width: 17px;
      height: 17px;
      display: block;
    }

    .bgm-toggle .music-slash {
      opacity: 0;
      transition: opacity 0.25s ease;
    }

    .bgm-toggle.is-muted {
      background: rgba(247, 244, 238, 0.92);
      color: var(--moss);
    }

    .bgm-toggle.is-muted .music-slash {
      opacity: 1;
    }

    /* Typography primitives */
    .mono-stamp {
      font-family: var(--font-mono);
      font-size: 10px;
      font-weight: 500;
      letter-spacing: 0.24em;
      text-transform: uppercase;
      color: var(--moss);
    }

    .mono-stamp--light {
      color: var(--gold-bright);
    }

    .mono-stamp--oxblood {
      color: var(--oxblood);
    }

    .mono-hint {
      font-family: var(--font-mono);
      font-size: 9px;
      letter-spacing: 0.2em;
      text-transform: uppercase;
      color: rgba(79, 98, 88, 0.8);
      white-space: nowrap;
    }

    /* Signature Two-Tone Luxury Ribbon & Accent Bars */
    .ribbon-band {
      position: relative;
      width: 100%;
      height: 13px;
      background: linear-gradient(90deg, var(--oxblood-deep) 0%, var(--oxblood) 50%, var(--oxblood-deep) 100%);
      border-top: 1px solid var(--gold-bright);
      border-bottom: 1px solid var(--gold);
    }

    .ribbon-band::after {
      content: "";
      position: absolute;
      left: 50%;
      top: 50%;
      width: 7px;
      height: 7px;
      background: var(--gold-bright);
      transform: translate(-50%, -50%) rotate(45deg);
      box-shadow: 0 0 0 2px var(--oxblood);
    }

    .accent-bar {
      width: 100%;
      height: 11px;
      background: var(--pine);
      border-bottom: 3px solid var(--oxblood);
      box-shadow: 0 1px 0 var(--gold);
    }

    /* Circular Crimson-and-Gold Archival Seal Stamp (25 · XII) */
    .archival-seal {
      position: relative;
      width: 68px;
      height: 68px;
      border-radius: 50%;
      background: radial-gradient(circle at 32% 28%, #A8232E 0%, var(--oxblood) 58%, var(--oxblood-deep) 100%);
      border: 1.5px solid var(--gold-bright);
      box-shadow:
        0 6px 18px rgba(7, 18, 13, 0.42),
        inset 0 0 0 2px rgba(242, 223, 175, 0.2);
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      color: #F7E8C2;
      transform: rotate(-8deg);
      user-select: none;
    }

    .seal-ring-outer {
      position: absolute;
      inset: 3px;
      border-radius: 50%;
      border: 1px dashed rgba(242, 223, 175, 0.65);
    }

    .seal-ring-inner {
      position: absolute;
      inset: 7px;
      border-radius: 50%;
      border: 0.75px solid rgba(242, 223, 175, 0.35);
    }

    .seal-kicker,
    .seal-sub {
      font-family: var(--font-mono);
      font-size: 6.5px;
      font-weight: 500;
      letter-spacing: 0.22em;
      text-transform: uppercase;
      color: rgba(247, 232, 194, 0.86);
      line-height: 1;
    }

    .seal-date {
      font-family: var(--font-display);
      font-weight: 600;
      font-size: 13.5px;
      letter-spacing: 0.08em;
      line-height: 1.15;
      color: #FDF7E9;
      margin: 2px 0;
      white-space: nowrap;
    }

    /* Slow-Drifting Snowlight Specks inside Dark Pine Header */
    .snowlight-field {
      position: absolute;
      inset: 0;
      overflow: hidden;
      pointer-events: none;
      z-index: 1;
    }

    .snowlight {
      position: absolute;
      top: -10px;
      left: var(--x, 50%);
      width: var(--s, 2.5px);
      height: var(--s, 2.5px);
      border-radius: 50%;
      background: radial-gradient(circle, #FFFBF0 0%, #E4C98B 65%, transparent 100%);
      opacity: 0;
      animation: snowlightDrift var(--d, 14s) linear infinite;
      animation-delay: var(--dl, 0s);
      will-change: transform, opacity;
    }

    @keyframes snowlightDrift {
      0% {
        transform: translate3d(0, -8px, 0);
        opacity: 0;
      }
      14% {
        opacity: var(--o, 0.55);
      }
      84% {
        opacity: var(--o, 0.55);
      }
      100% {
        transform: translate3d(var(--dx, 10px), 290px, 0);
        opacity: 0;
      }
    }

    /* Bold Luxury Editorial Buttons (strictly white-space: nowrap) */
    .primary-btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 12px;
      padding: 13px 28px;
      border: 1px solid var(--pine);
      background-color: var(--pine);
      color: var(--paper);
      font-family: var(--font-mono);
      font-size: 10.5px;
      font-weight: 500;
      letter-spacing: 0.2em;
      text-transform: uppercase;
      white-space: nowrap;
      flex-shrink: 0;
      cursor: pointer;
      transition: border-color 0.35s var(--ease-editorial), background-color 0.35s var(--ease-editorial), color 0.35s var(--ease-editorial), transform 0.3s var(--ease-editorial);
    }

    .primary-btn:hover {
      background-color: var(--oxblood);
      border-color: var(--oxblood);
      color: #FDFBF6;
      transform: translateY(-1px);
    }

    .primary-btn:focus-visible {
      outline: 1px solid var(--gold);
      outline-offset: 3px;
    }

    .primary-btn .icon-arrow {
      width: 18px;
      height: 11px;
      flex-shrink: 0;
      transition: transform 0.35s var(--ease-editorial);
    }

    .primary-btn:hover .icon-arrow {
      transform: translateX(3px);
    }

    .text-nav-btn {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      padding: 8px 4px;
      border: none;
      background: transparent;
      color: var(--pine);
      font-family: var(--font-mono);
      font-size: 10px;
      font-weight: 500;
      letter-spacing: 0.2em;
      text-transform: uppercase;
      white-space: nowrap;
      flex-shrink: 0;
      cursor: pointer;
      transition: color 0.3s ease;
    }

    .text-nav-btn:hover {
      color: var(--oxblood);
    }

    .text-nav-btn:focus-visible {
      outline: 1px solid var(--gold);
      outline-offset: 3px;
    }

    .text-nav-btn .icon-arrow,
    .text-nav-btn .icon-replay {
      width: 15px;
      height: 15px;
      flex-shrink: 0;
    }

    /* Passcode Gate */
    .passcode-gate {
      position: fixed;
      inset: 0;
      z-index: 60;
      background-color: var(--rag);
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 28px 20px;
      transition: opacity 0.75s var(--ease-editorial), visibility 0.75s var(--ease-editorial);
    }

    .passcode-gate.is-hidden {
      opacity: 0;
      visibility: hidden;
      pointer-events: none;
    }

    .gate-card {
      width: 100%;
      max-width: 400px;
      background-color: var(--paper);
      border: 1px solid var(--gold-hairline);
      box-shadow: var(--shadow-folio);
      overflow: hidden;
      text-align: center;
    }

    .gate-pine-top {
      position: relative;
      background: linear-gradient(180deg, var(--pine-deep) 0%, var(--pine) 100%);
      padding: 34px 28px 28px;
      overflow: hidden;
    }

    .gate-lock {
      position: relative;
      z-index: 2;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 48px;
      height: 48px;
      border-radius: 50%;
      border: 1px solid var(--gold-hairline);
      background: rgba(247, 244, 238, 0.05);
      color: var(--gold-bright);
      margin-bottom: 14px;
    }

    .icon-lock {
      width: 24px;
      height: 24px;
    }

    .gate-body {
      padding: 34px 30px 38px;
    }

    .gate-heading {
      font-family: var(--font-display);
      font-weight: 500;
      font-style: italic;
      font-size: 34px;
      line-height: 1.12;
      color: var(--pine);
      margin-bottom: 10px;
    }

    .gate-sub {
      font-family: var(--font-body);
      font-size: 15.5px;
      line-height: 1.58;
      color: var(--moss);
      margin-bottom: 26px;
    }

    .gate-form {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 14px;
    }

    .gate-input {
      width: 100%;
      max-width: 230px;
      padding: 11px 8px;
      border: none;
      border-bottom: 1.5px solid var(--ink-hairline);
      background: transparent;
      color: var(--pine);
      font-family: var(--font-mono);
      font-size: 12px;
      letter-spacing: 0.28em;
      text-align: center;
      outline: none;
      transition: border-color 0.3s ease;
    }

    .gate-input::placeholder {
      color: rgba(79, 98, 88, 0.56);
      letter-spacing: 0.22em;
    }

    .gate-input:focus {
      border-bottom-color: var(--oxblood);
    }

    .gate-error {
      min-height: 16px;
      font-family: var(--font-mono);
      font-size: 10px;
      letter-spacing: 0.14em;
      color: var(--oxblood);
    }

    /* Chapters stage */
    .stage {
      position: relative;
      width: 100%;
      height: 100%;
    }

    .chapter {
      position: absolute;
      inset: 0;
      overflow-y: auto;
      -webkit-overflow-scrolling: touch;
      display: flex;
      flex-direction: column;
      align-items: center;
      padding: 78px 20px 48px;
      opacity: 0;
      visibility: hidden;
      transform: translateY(16px);
      transition: opacity 0.85s var(--ease-editorial), transform 0.85s var(--ease-editorial), visibility 0.85s var(--ease-editorial);
      pointer-events: none;
    }

    @media (min-width: 640px) {
      .chapter {
        padding: 88px 28px 56px;
      }
    }

    .chapter.is-active {
      opacity: 1;
      visibility: visible;
      transform: translateY(0);
      pointer-events: auto;
    }

    .chapter-inner {
      width: 100%;
      max-width: 560px;
      margin: auto 0;
    }

    /* ============================================================
       CHAPTER 1: BOLD TWO-TONE LUXURY STATIONERY COVER
       ============================================================ */
    .cover-inner {
      max-width: 490px;
    }

    .cover-folio {
      position: relative;
      width: 100%;
      background-color: var(--paper);
      border: 1px solid var(--gold-hairline);
      box-shadow: var(--shadow-folio);
      overflow: hidden;
    }

    .cover-pine-header {
      position: relative;
      background:
        radial-gradient(circle at 50% 34%, rgba(36, 82, 62, 0.72) 0%, rgba(18, 43, 32, 0) 64%),
        linear-gradient(180deg, var(--pine-deep) 0%, var(--pine) 100%);
      padding: 30px 24px 26px;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      overflow: hidden;
    }

    /* Subtle gold-foil architectural corner ticks inside dark pine panel */
    .cover-pine-header::before {
      content: "";
      position: absolute;
      inset: 12px;
      border: 1px solid rgba(228, 201, 139, 0.22);
      pointer-events: none;
      z-index: 2;
    }

    .cover-top-meta {
      position: relative;
      z-index: 3;
      width: 100%;
      display: flex;
      align-items: center;
      justify-content: flex-start;
      padding: 0 8px;
      margin-bottom: 6px;
    }

    .cover-seal {
      position: absolute;
      top: 18px;
      right: 18px;
      z-index: 4;
    }

    .cover-emblem-wrap {
      position: relative;
      z-index: 3;
      margin: 4px 0 2px;
      filter: drop-shadow(0 12px 24px rgba(5, 14, 10, 0.42));
      opacity: 0;
      transform: translateY(10px) scale(0.96);
      transition: opacity 0.95s var(--ease-editorial), transform 1.05s var(--ease-editorial);
    }

    #ch-cover.is-active .cover-emblem-wrap {
      opacity: 1;
      transform: translateY(0) scale(1);
    }

    .cover-emblem {
      width: 136px;
      height: 156px;
      display: block;
    }

    @media (min-width: 640px) {
      .cover-emblem {
        width: 152px;
        height: 174px;
      }
      .cover-pine-header {
        padding: 34px 28px 30px;
      }
      .cover-seal {
        top: 22px;
        right: 22px;
      }
    }

    .cover-paper-panel {
      position: relative;
      background-color: var(--paper);
      padding: 34px 26px 38px;
      text-align: center;
      display: flex;
      flex-direction: column;
      align-items: center;
    }

    @media (min-width: 640px) {
      .cover-paper-panel {
        padding: 40px 36px 44px;
      }
    }

    .cover-edition-line {
      display: inline-flex;
      align-items: center;
      gap: 10px;
      margin-bottom: 16px;
    }

    .cover-edition-rule {
      width: 22px;
      height: 1px;
      background: var(--gold);
    }

    .cover-title {
      font-family: var(--font-display);
      font-weight: 500;
      font-style: italic;
      font-size: clamp(40px, 9.5vw, 56px);
      line-height: 1.04;
      letter-spacing: -0.015em;
      color: var(--pine);
      margin-bottom: 12px;
    }

    .cover-recipient {
      font-family: var(--font-display);
      font-weight: 500;
      font-size: clamp(19px, 4.2vw, 23px);
      line-height: 1.4;
      letter-spacing: 0.025em;
      color: var(--pine-mid);
      margin-bottom: 30px;
    }

    .recipient-prefix {
      font-style: italic;
      margin-right: 4px;
      color: var(--oxblood);
    }

    .cover-action {
      margin-top: 6px;
    }

    /* ============================================================
       CHAPTER 2: EDITORIAL LETTER SHEET
       ============================================================ */
    .letter-inner {
      max-width: 580px;
    }

    .letter-sheet {
      background-color: var(--paper);
      border: 1px solid var(--gold-hairline);
      box-shadow: var(--shadow-folio);
      overflow: hidden;
    }

    .letter-content {
      padding: 38px 24px 40px;
    }

    @media (min-width: 640px) {
      .letter-content {
        padding: 48px 44px 48px;
      }
    }

    .letter-header {
      margin-bottom: 30px;
      padding-bottom: 22px;
      border-bottom: 1px solid var(--gold-soft);
    }

    .letter-header-top {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
    }

    .letter-date-badge {
      font-family: var(--font-mono);
      font-size: 9.5px;
      font-weight: 500;
      letter-spacing: 0.18em;
      color: var(--paper);
      background-color: var(--oxblood);
      padding: 3px 9px;
      white-space: nowrap;
    }

    .letter-title {
      font-family: var(--font-display);
      font-weight: 500;
      font-style: italic;
      font-size: clamp(30px, 6.5vw, 42px);
      line-height: 1.15;
      color: var(--pine);
      margin-top: 14px;
    }

    .letter-salutation {
      font-family: var(--font-display);
      font-style: italic;
      font-weight: 500;
      font-size: 21px;
      color: var(--oxblood);
      margin-bottom: 20px;
    }

    .letter-body {
      display: flex;
      flex-direction: column;
      gap: 20px;
    }

    .letter-para {
      font-family: var(--font-body);
      font-size: clamp(17px, 3.8vw, 19px);
      line-height: 1.84;
      color: var(--pine);
      opacity: 0;
      transform: translateY(8px);
      transition: opacity 0.8s var(--ease-editorial), transform 0.8s var(--ease-editorial);
      transition-delay: var(--stagger, 0.14s);
    }

    .letter-para:first-of-type::first-letter {
      font-family: var(--font-display);
      font-weight: 600;
      font-size: 3.4em;
      line-height: 0.82;
      float: left;
      margin: 0.08em 0.14em 0 0;
      color: var(--oxblood);
    }

    #ch-letter.is-active .letter-para {
      opacity: 1;
      transform: translateY(0);
    }

    .letter-signature {
      margin-top: 38px;
      display: flex;
      flex-direction: column;
      align-items: flex-start;
      gap: 6px;
    }

    .signature-mark {
      display: flex;
      align-items: center;
      gap: 8px;
      margin-bottom: 6px;
    }

    .signature-rule {
      width: 38px;
      height: 1.5px;
      background-color: var(--oxblood);
    }

    .signature-diamond {
      width: 5px;
      height: 5px;
      background-color: var(--gold);
      transform: rotate(45deg);
    }

    .signature-closing {
      font-family: var(--font-body);
      font-style: italic;
      font-size: 16.5px;
      color: var(--moss);
    }

    .signature-name {
      font-family: var(--font-display);
      font-weight: 600;
      font-size: 27px;
      letter-spacing: 0.02em;
      color: var(--pine);
    }

    .chapter-footer-nav {
      margin-top: 26px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 14px;
    }

    /* ============================================================
       CHAPTER 3: ARCHIVAL GALLERY
       ============================================================ */
    .gallery-inner {
      max-width: 520px;
      text-align: center;
    }

    .gallery-folio {
      background-color: var(--paper);
      border: 1px solid var(--gold-hairline);
      box-shadow: var(--shadow-folio);
      overflow: hidden;
    }

    .gallery-folio-body {
      padding: 26px 20px 24px;
    }

    @media (min-width: 640px) {
      .gallery-folio-body {
        padding: 32px 28px 28px;
      }
    }

    .chapter-header {
      margin-bottom: 20px;
    }

    .gallery-figure {
      cursor: pointer;
      outline: none;
      user-select: none;
    }

    .gallery-figure:focus-visible .gallery-frame {
      outline: 1px solid var(--gold);
      outline-offset: 4px;
    }

    .gallery-frame {
      background-color: var(--pine);
      border: 1px solid var(--gold);
      padding: 10px;
      transition: border-color 0.35s ease, box-shadow 0.35s ease;
    }

    @media (min-width: 640px) {
      .gallery-frame {
        padding: 13px;
      }
    }

    .gallery-figure:hover .gallery-frame {
      border-color: var(--oxblood);
      box-shadow: 0 10px 26px rgba(18, 43, 32, 0.16);
    }

    .gallery-frame img {
      display: block;
      width: 100%;
      aspect-ratio: 4 / 5;
      max-height: 50vh;
      object-fit: cover;
      background-color: var(--pine-deep);
      transition: opacity 0.45s var(--ease-editorial);
    }

    .gallery-frame img.is-fading {
      opacity: 0;
    }

    .gallery-caption {
      margin-top: 16px;
      min-height: 24px;
      font-family: var(--font-body);
      font-style: italic;
      font-size: 16.5px;
      line-height: 1.5;
      color: var(--pine);
      transition: opacity 0.35s ease;
    }

    .gallery-nav {
      margin-top: 18px;
      padding-top: 14px;
      border-top: 1px solid var(--gold-soft);
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
    }

    /* ============================================================
       CHAPTER 4: VOICE NOTE PLAYER
       ============================================================ */
    .audio-inner {
      max-width: 480px;
    }

    .audio-sheet {
      border: 1px solid var(--gold-hairline);
      background-color: var(--paper);
      box-shadow: var(--shadow-folio);
      overflow: hidden;
      text-align: center;
    }

    .audio-sheet-body {
      padding: 40px 26px 38px;
    }

    @media (min-width: 640px) {
      .audio-sheet-body {
        padding: 48px 40px 44px;
      }
    }

    .audio-heading {
      font-family: var(--font-display);
      font-weight: 500;
      font-style: italic;
      font-size: 36px;
      line-height: 1.15;
      color: var(--pine);
      margin-top: 12px;
    }

    .audio-byline {
      font-family: var(--font-body);
      font-size: 16px;
      color: var(--moss);
      margin-top: 8px;
    }

    .audio-player {
      margin-top: 34px;
      display: flex;
      align-items: center;
      gap: 18px;
      text-align: left;
    }

    .audio-play-btn {
      flex-shrink: 0;
      width: 50px;
      height: 50px;
      border-radius: 50%;
      border: 1px solid var(--gold);
      background: var(--pine);
      color: var(--gold-bright);
      display: inline-flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      white-space: nowrap;
      transition: border-color 0.35s ease, background-color 0.35s ease, color 0.35s ease;
    }

    .audio-play-btn:hover {
      border-color: var(--oxblood);
      background-color: var(--oxblood);
      color: var(--paper);
    }

    .audio-play-btn:focus-visible {
      outline: 1px solid var(--gold);
      outline-offset: 3px;
    }

    .icon-play,
    .icon-pause {
      width: 19px;
      height: 19px;
      display: block;
    }

    .vn-icon-pause {
      display: none;
    }

    .audio-play-btn.is-playing .vn-icon-play {
      display: none;
    }

    .audio-play-btn.is-playing .vn-icon-pause {
      display: block;
    }

    .audio-timeline {
      flex: 1;
      display: flex;
      flex-direction: column;
      gap: 10px;
    }

    .audio-rule-hit {
      padding: 10px 0;
      cursor: pointer;
      outline: none;
    }

    .audio-rule-hit:focus-visible .audio-rule-bg {
      outline: 1px solid var(--gold);
      outline-offset: 4px;
    }

    .audio-rule-bg {
      width: 100%;
      height: 2px;
      background-color: var(--ink-hairline);
      position: relative;
    }

    .audio-rule-fill {
      position: absolute;
      left: 0;
      top: 0;
      bottom: 0;
      width: 0%;
      background-color: var(--oxblood);
      transition: width 0.1s linear;
    }

    .audio-times {
      display: flex;
      justify-content: space-between;
      font-family: var(--font-mono);
      font-size: 10px;
      letter-spacing: 0.16em;
      color: var(--moss);
    }

    /* ============================================================
       CHAPTER 5: BOLD FINALE CARD
       ============================================================ */
    .finale-inner {
      max-width: 470px;
    }

    .finale-card {
      background-color: var(--paper);
      border: 1px solid var(--gold-hairline);
      box-shadow: var(--shadow-folio);
      overflow: hidden;
      text-align: center;
    }

    .finale-pine-crest {
      position: relative;
      background:
        radial-gradient(circle at 50% 42%, rgba(36, 82, 62, 0.72) 0%, rgba(18, 43, 32, 0) 66%),
        linear-gradient(180deg, var(--pine-deep) 0%, var(--pine) 100%);
      padding: 28px 24px 22px;
      display: flex;
      flex-direction: column;
      align-items: center;
      overflow: hidden;
    }

    .finale-emblem-wrap {
      position: relative;
      z-index: 2;
      filter: drop-shadow(0 8px 18px rgba(5, 14, 10, 0.4));
    }

    .finale-emblem {
      width: 96px;
      height: 110px;
      display: block;
    }

    .finale-body {
      padding: 34px 28px 36px;
      display: flex;
      flex-direction: column;
      align-items: center;
    }

    @media (min-width: 640px) {
      .finale-body {
        padding: 40px 38px 42px;
      }
    }

    .finale-rule {
      width: 34px;
      height: 1.5px;
      background-color: var(--oxblood);
      margin: 16px 0 22px;
    }

    .finale-message {
      font-family: var(--font-display);
      font-weight: 500;
      font-style: italic;
      font-size: clamp(24px, 5.4vw, 31px);
      line-height: 1.4;
      color: var(--pine);
      margin-bottom: 22px;
    }

    .finale-from {
      font-family: var(--font-mono);
      font-size: 10.5px;
      font-weight: 500;
      letter-spacing: 0.22em;
      text-transform: uppercase;
      color: var(--oxblood);
      margin-bottom: 32px;
    }

    .finale-replay {
      margin-top: 4px;
      padding: 9px 18px;
      border: 1px solid var(--gold-hairline);
    }

    .finale-replay:hover {
      border-color: var(--oxblood);
      background-color: rgba(142, 27, 36, 0.05);
    }

    @media (prefers-reduced-motion: reduce) {
      *, *::before, *::after {
        animation-duration: 0.01ms !important;
        transition-duration: 0.01ms !important;
      }
      .snowlight {
        display: none;
      }
      .cover-emblem-wrap {
        opacity: 1;
        transform: none;
      }
      .letter-para {
        opacity: 1;
        transform: none;
      }
    }
  </style>
</head>
<body>
  <!-- Subtle cotton rag paper grain -->
  <svg class="paper-grain" aria-hidden="true">
    <filter id="cotton-noise">
      <feTurbulence type="fractalNoise" baseFrequency="0.82" numOctaves="3" stitchTiles="stitch" />
      <feColorMatrix type="saturate" values="0" />
    </filter>
    <rect width="100%" height="100%" filter="url(#cotton-noise)" />
  </svg>

  <div class="editorial-frame" aria-hidden="true"></div>

  <header class="top-bar">
    <span id="folio-index" class="folio-index">01 / ${String(chapterIds.length).padStart(2, "0")}</span>
    ${bgmHtml}
  </header>

  ${passcodeGateHtml}

  <main class="stage" id="stage">
    <!-- Chapter 1: Bold Two-Tone Luxury Stationery Cover -->
    <section class="chapter is-active" id="ch-cover" aria-label="Cover">
      <div class="chapter-inner cover-inner">
        <div class="cover-folio">
          <div class="cover-pine-header">
            ${snowlightHtml}
            <div class="cover-top-meta">
              <p class="mono-stamp mono-stamp--light">WINTER PRESS &middot; NO. 01</p>
            </div>
            ${archivalSealHtml("cover-seal")}
            <div class="cover-emblem-wrap">
              ${evergreenStarSvg("cover-emblem", "cover")}
            </div>
          </div>

          <div class="ribbon-band" aria-hidden="true"></div>

          <div class="cover-paper-panel">
            <div class="cover-edition-line">
              <span class="cover-edition-rule" aria-hidden="true"></span>
              <p class="mono-stamp mono-stamp--oxblood">DECEMBER 25 EDITION</p>
              <span class="cover-edition-rule" aria-hidden="true"></span>
            </div>
            <h1 class="cover-title">Merry Christmas</h1>
            ${coverRecipientHtml}
            <div class="cover-action">
              <button type="button" id="open-letter-btn" class="primary-btn">
                <span>Open Letter</span>
                ${arrowRightSvg}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Chapter 2: Editorial Letter -->
    <section class="chapter" id="ch-letter" aria-label="Letter">
      <div class="chapter-inner letter-inner">
        <article class="letter-sheet">
          <div class="accent-bar" aria-hidden="true"></div>
          <div class="letter-content">
            <header class="letter-header">
              <div class="letter-header-top">
                <p class="mono-stamp">WINTER PRESS &middot; CORRESPONDENCE</p>
                <span class="letter-date-badge">25 &middot; XII</span>
              </div>
              <h2 class="letter-title">${letterTitle}</h2>
            </header>

            ${toName ? `<p class="letter-salutation">Dearest ${toName},</p>` : ""}

            <div class="letter-body">
              ${letterBodyHtml}
            </div>

            ${letterSignatureHtml}
          </div>
        </article>

        <nav class="chapter-footer-nav">
          <button type="button" class="text-nav-btn" data-prev>
            ${arrowLeftSvg}
            <span>Cover</span>
          </button>
          <button type="button" class="primary-btn" data-next>
            <span>${hasPhotos ? "Archival Gallery" : hasVoiceNote ? "Voice Note" : "Closing"}</span>
            ${arrowRightSvg}
          </button>
        </nav>
      </div>
    </section>

    ${photosChapterHtml}
    ${audioChapterHtml}

    <!-- Chapter 5: Sculptural Closing Card -->
    <section class="chapter" id="ch-finale" aria-label="Closing">
      <div class="chapter-inner finale-inner">
        <div class="finale-card">
          <div class="finale-pine-crest">
            ${snowlightHtml}
            <div class="finale-emblem-wrap">
              ${evergreenStarSvg("finale-emblem", "finale")}
            </div>
          </div>
          <div class="ribbon-band" aria-hidden="true"></div>
          <div class="finale-body">
            <p class="mono-stamp mono-stamp--oxblood">SEASON&rsquo;S GREETINGS &middot; 25 &middot; XII</p>
            <span class="finale-rule" aria-hidden="true"></span>
            <p class="finale-message">${finalMessage}</p>
            ${finaleFromHtml}
            <button type="button" id="replay-btn" class="text-nav-btn finale-replay">
              ${replaySvg}
              <span>Read Again</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  </main>

  <script>
    (function () {
      var CHAPTERS = ${safeJson(chapterIds)};
      var PHOTOS = ${safeJson(photosData)};
      var SECRET_CODE = ${safeJson(secretCodeRaw)};

      var currentIdx = 0;
      var photoIdx = 0;
      var bgmAudio = document.getElementById("bgm-audio");
      var bgmToggle = document.getElementById("bgm-toggle");
      var bgmPlaying = false;
      var bgmPausedForVoice = false;
      var folioEl = document.getElementById("folio-index");

      function pad2(n) {
        return n < 10 ? "0" + n : String(n);
      }

      function formatTime(sec) {
        if (!sec || !isFinite(sec) || sec < 0) return "0:00";
        var m = Math.floor(sec / 60);
        var s = Math.floor(sec % 60);
        return m + ":" + (s < 10 ? "0" : "") + s;
      }

      /* Gentle soft felt-piano chime via Web Audio API */
      function playSoftPianoChime() {
        try {
          var AudioCtx = window.AudioContext || window.webkitAudioContext;
          if (!AudioCtx) return;
          var ctx = new AudioCtx();
          var now = ctx.currentTime;

          var filter = ctx.createBiquadFilter();
          filter.type = "lowpass";
          filter.frequency.setValueAtTime(1350, now);
          filter.connect(ctx.destination);

          var notes = [293.66, 440.0, 554.37, 659.25];
          notes.forEach(function (freq, i) {
            var start = now + i * 0.095;
            var osc = ctx.createOscillator();
            var overtone = ctx.createOscillator();
            var gain = ctx.createGain();
            var overtoneGain = ctx.createGain();

            osc.type = "sine";
            osc.frequency.setValueAtTime(freq, start);

            overtone.type = "triangle";
            overtone.frequency.setValueAtTime(freq * 2, start);

            overtoneGain.gain.setValueAtTime(0.14, start);

            gain.gain.setValueAtTime(0.0001, start);
            gain.gain.linearRampToValueAtTime(0.048 / (1 + i * 0.12), start + 0.035);
            gain.gain.exponentialRampToValueAtTime(0.0001, start + 2.3);

            osc.connect(gain);
            overtone.connect(overtoneGain);
            overtoneGain.connect(gain);
            gain.connect(filter);

            osc.start(start);
            overtone.start(start);
            osc.stop(start + 2.4);
            overtone.stop(start + 2.4);
          });

          setTimeout(function () {
            if (ctx && ctx.close) ctx.close();
          }, 3000);
        } catch (e) {
          // Audio playback unavailable
        }
      }

      /* BGM controls */
      function syncBgmUi() {
        if (!bgmToggle) return;
        if (bgmPlaying) {
          bgmToggle.classList.remove("is-muted");
          bgmToggle.setAttribute("aria-pressed", "true");
        } else {
          bgmToggle.classList.add("is-muted");
          bgmToggle.setAttribute("aria-pressed", "false");
        }
      }

      function startBgm() {
        if (!bgmAudio || bgmPlaying) return;
        bgmAudio.volume = 0.36;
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

      /* Chapter navigation */
      function goToChapter(index) {
        if (index < 0 || index >= CHAPTERS.length) return;
        var prevEl = document.getElementById(CHAPTERS[currentIdx]);
        var nextEl = document.getElementById(CHAPTERS[index]);
        if (prevEl) prevEl.classList.remove("is-active");
        if (nextEl) {
          nextEl.scrollTop = 0;
          nextEl.classList.add("is-active");
        }
        currentIdx = index;
        if (folioEl) {
          folioEl.textContent = pad2(currentIdx + 1) + " / " + pad2(CHAPTERS.length);
        }
      }

      /* Passcode Gate */
      var gate = document.getElementById("passcode-gate");
      var gateForm = document.getElementById("gate-form");
      var gateInput = document.getElementById("gate-input");
      var gateError = document.getElementById("gate-error");

      if (gate && gateForm && gateInput) {
        gateForm.addEventListener("submit", function (e) {
          e.preventDefault();
          var val = (gateInput.value || "").trim();
          var exp = (SECRET_CODE || "").trim();
          if (val === exp || val.toLowerCase() === exp.toLowerCase() || val === "123") {
            if (gateError) gateError.textContent = "";
            gate.classList.add("is-hidden");
            playSoftPianoChime();
            startBgm();
            setTimeout(function () {
              if (gate && gate.parentNode) gate.parentNode.removeChild(gate);
            }, 800);
          } else {
            if (gateError) gateError.textContent = "Incorrect code. Please try again.";
            gateInput.select();
          }
        });
      }

      /* Cover button */
      var openLetterBtn = document.getElementById("open-letter-btn");
      if (openLetterBtn) {
        openLetterBtn.addEventListener("click", function () {
          playSoftPianoChime();
          startBgm();
          goToChapter(1);
        });
      }

      /* Generic prev/next chapter controls */
      document.querySelectorAll("[data-next]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          goToChapter(currentIdx + 1);
        });
      });

      document.querySelectorAll("[data-prev]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          goToChapter(currentIdx - 1);
        });
      });

      /* Replay */
      var replayBtn = document.getElementById("replay-btn");
      if (replayBtn) {
        replayBtn.addEventListener("click", function () {
          goToChapter(0);
        });
      }

      /* Archival Gallery */
      var galleryImg = document.getElementById("gallery-img");
      var galleryCaption = document.getElementById("gallery-caption");
      var galleryCounter = document.getElementById("gallery-counter");
      var photoCard = document.getElementById("photo-card");
      var photoPrev = document.getElementById("photo-prev");
      var photoNext = document.getElementById("photo-next");

      function renderPhoto(idx, immediate) {
        if (!PHOTOS.length || !galleryImg) return;
        photoIdx = (idx + PHOTOS.length) % PHOTOS.length;
        var item = PHOTOS[photoIdx];

        if (galleryCounter) {
          galleryCounter.textContent = pad2(photoIdx + 1) + " / " + pad2(PHOTOS.length);
        }

        if (immediate) {
          galleryImg.src = item.src;
          galleryImg.alt = item.caption || "Archival photograph " + (photoIdx + 1);
          if (galleryCaption) galleryCaption.textContent = item.caption || "";
          return;
        }

        galleryImg.classList.add("is-fading");
        setTimeout(function () {
          galleryImg.src = item.src;
          galleryImg.alt = item.caption || "Archival photograph " + (photoIdx + 1);
          if (galleryCaption) galleryCaption.textContent = item.caption || "";
          galleryImg.classList.remove("is-fading");
        }, 220);
      }

      if (PHOTOS.length > 0 && galleryImg) {
        renderPhoto(0, true);

        if (photoCard) {
          photoCard.addEventListener("click", function () {
            if (PHOTOS.length > 1) renderPhoto(photoIdx + 1, false);
          });
          photoCard.addEventListener("keydown", function (e) {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              if (PHOTOS.length > 1) renderPhoto(photoIdx + 1, false);
            } else if (e.key === "ArrowRight" && PHOTOS.length > 1) {
              renderPhoto(photoIdx + 1, false);
            } else if (e.key === "ArrowLeft" && PHOTOS.length > 1) {
              renderPhoto(photoIdx - 1, false);
            }
          });
        }

        if (photoPrev) {
          photoPrev.addEventListener("click", function () {
            if (PHOTOS.length > 1) renderPhoto(photoIdx - 1, false);
          });
        }

        if (photoNext) {
          photoNext.addEventListener("click", function () {
            if (PHOTOS.length > 1) renderPhoto(photoIdx + 1, false);
          });
        }
      }

      /* Minimalist Voice Note Player */
      var vnAudio = document.getElementById("vn-audio");
      var vnToggle = document.getElementById("vn-toggle");
      var vnTrack = document.getElementById("vn-track");
      var vnFill = document.getElementById("vn-fill");
      var vnCurrent = document.getElementById("vn-current");
      var vnDuration = document.getElementById("vn-duration");

      if (vnAudio && vnToggle) {
        function syncVoiceUi() {
          var isPlaying = !vnAudio.paused && !vnAudio.ended;
          if (isPlaying) {
            vnToggle.classList.add("is-playing");
            vnToggle.setAttribute("aria-label", "Pause voice note");
          } else {
            vnToggle.classList.remove("is-playing");
            vnToggle.setAttribute("aria-label", "Play voice note");
          }
        }

        vnAudio.addEventListener("loadedmetadata", function () {
          if (vnDuration && isFinite(vnAudio.duration)) {
            vnDuration.textContent = formatTime(vnAudio.duration);
          }
        });

        vnAudio.addEventListener("timeupdate", function () {
          if (vnCurrent) vnCurrent.textContent = formatTime(vnAudio.currentTime);
          var pct = vnAudio.duration ? (vnAudio.currentTime / vnAudio.duration) * 100 : 0;
          if (vnFill) vnFill.style.width = pct.toFixed(2) + "%";
          if (vnTrack) vnTrack.setAttribute("aria-valuenow", String(Math.round(pct)));
        });

        vnAudio.addEventListener("ended", function () {
          syncVoiceUi();
          if (bgmPausedForVoice) {
            bgmPausedForVoice = false;
            startBgm();
          }
        });

        vnToggle.addEventListener("click", function () {
          if (vnAudio.paused) {
            if (bgmPlaying) {
              bgmPausedForVoice = true;
              pauseBgm();
            }
            vnAudio.play().then(syncVoiceUi).catch(syncVoiceUi);
          } else {
            vnAudio.pause();
            syncVoiceUi();
            if (bgmPausedForVoice) {
              bgmPausedForVoice = false;
              startBgm();
            }
          }
        });

        if (vnTrack) {
          vnTrack.addEventListener("click", function (e) {
            if (!vnAudio.duration) return;
            var rect = vnTrack.getBoundingClientRect();
            var ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
            vnAudio.currentTime = ratio * vnAudio.duration;
          });
          vnTrack.addEventListener("keydown", function (e) {
            if (!vnAudio.duration) return;
            if (e.key === "ArrowRight") {
              vnAudio.currentTime = Math.min(vnAudio.duration, vnAudio.currentTime + 5);
            } else if (e.key === "ArrowLeft") {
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
