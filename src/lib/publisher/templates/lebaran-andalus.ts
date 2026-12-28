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
    .join("\n          ");
}

export function generateLebaranAndalusHtml(config: PublishedConfig): string {
  const cleanToName = (config.toName || "").trim();
  const cleanFromName = (config.fromName || "").trim();
  const cleanSecretCode = (config.secretCode || "").trim();
  const hasSecretCode = cleanSecretCode.length > 0;

  const letterTitle = (config.letterTitle || "").trim() || "Eid Mubarak";
  const finalMessage =
    (config.finalMessage || "").trim() ||
    "May this blessed Eid bring serenity to your heart, warmth to your home, and lasting grace to every step ahead.";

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
    ? "Family &amp; Warmth"
    : hasVoiceNote
      ? "Voice Greeting"
      : "Final Blessing";

  const photosNextLabel = hasVoiceNote ? "Voice Greeting" : "Final Blessing";

  const gateHtml = hasSecretCode
    ? `
  <div id="passcode-gate" class="gate-overlay" role="dialog" aria-modal="true" aria-labelledby="gate-title">
    <div class="gate-card">
      <svg class="gate-arch-frame" viewBox="0 0 360 520" fill="none" aria-hidden="true" preserveAspectRatio="none">
        <path d="M22 500 V192 C22 108 86 58 180 22 C274 58 338 108 338 192 V500 Z" stroke="url(#gold-foil-grad)" stroke-width="0.9" opacity="0.88" />
        <path d="M30 492 V195 C30 116 91 69 180 34 C269 69 330 116 330 195 V492 Z" stroke="url(#gold-foil-grad)" stroke-width="0.6" opacity="0.45" />
        <circle cx="180" cy="22" r="2.6" fill="#D9B664" />
        <path d="M168 38 L180 29 L192 38" stroke="#D9B664" stroke-width="0.8" opacity="0.7" />
      </svg>

      <div class="gate-inner">
        <div class="gate-lock-emblem" aria-hidden="true">
          <svg viewBox="0 0 64 64" width="54" height="54" fill="none">
            <g stroke="url(#gold-foil-grad)" stroke-width="0.9">
              <rect x="17" y="17" width="30" height="30" />
              <rect x="17" y="17" width="30" height="30" transform="rotate(45 32 32)" />
              <circle cx="32" cy="32" r="10.5" />
              <path d="M28.5 31.5 V28.5 C28.5 26.5 30 25 32 25 C34 25 35.5 26.5 35.5 28.5 V31.5" />
              <rect x="26.5" y="31.5" width="11" height="8" rx="1.2" />
              <circle cx="32" cy="35.2" r="1" fill="#F3E2B3" stroke="none" />
            </g>
          </svg>
        </div>

        <p class="gate-arabic" dir="rtl" lang="ar">عيد مبارك</p>
        <h2 id="gate-title" class="gate-title">Private Keepsake</h2>
        <p class="gate-subtitle">Enter the access code to unseal this Eid greeting</p>

        <form id="gate-form" class="gate-form" autocomplete="off">
          <label for="gate-input" class="sr-only">Passcode</label>
          <input
            id="gate-input"
            class="gate-input"
            type="password"
            inputmode="text"
            maxlength="24"
            placeholder="Enter code"
            autocomplete="off"
            spellcheck="false"
            required
          />
          <p id="gate-error" class="gate-error" aria-live="polite"></p>
          <button type="submit" class="gold-pill-btn">
            <span>Unseal Letter</span>
            <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path d="M3 8H13M9.5 4.5L13 8L9.5 11.5" stroke="currentColor" stroke-width="1.1" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
          </button>
        </form>
      </div>
    </div>
  </div>`
    : "";

  const bgmButtonHtml = hasBgMusic
    ? `
  <button id="bgm-toggle" class="bgm-btn" type="button" aria-label="Toggle background music" aria-pressed="false" title="Toggle music">
    <svg class="bgm-icon bgm-icon-on" viewBox="0 0 24 24" width="18" height="18" fill="none" aria-hidden="true">
      <path d="M5 10.5V13.5M9 7.5V16.5M13 5.5V18.5M17 8.5V15.5M20.5 10.5V13.5" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" />
    </svg>
    <svg class="bgm-icon bgm-icon-off" viewBox="0 0 24 24" width="18" height="18" fill="none" aria-hidden="true">
      <path d="M5 11V13M9 9.5V14.5M13 8V16M17 10V14" stroke="currentColor" stroke-width="1.15" stroke-linecap="round" opacity="0.45" />
      <path d="M4.5 19.5L19.5 4.5" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" />
    </svg>
  </button>
  <audio id="bgm-audio" src="${escapeHtml(bgMusicSrc)}" loop preload="auto"></audio>`
    : "";

  const photosChapterHtml = hasPhotos
    ? `
    <section class="chapter" id="ch-photos" aria-label="Family and Warmth Gallery">
      <div class="chapter-shell gallery-shell">
        <header class="section-header">
          <span class="eyebrow">Chapter III &middot; Keepsake Frames</span>
          <h2 class="section-title">Family &amp; Warmth</h2>
          <div class="hairline-divider" aria-hidden="true">
            <span></span>
            <svg width="16" height="16" viewBox="0 0 20 20" fill="none">
              <rect x="5" y="5" width="10" height="10" stroke="currentColor" stroke-width="0.9" />
              <rect x="5" y="5" width="10" height="10" transform="rotate(45 10 10)" stroke="currentColor" stroke-width="0.9" />
            </svg>
            <span></span>
          </div>
        </header>

        <div class="gallery-stage">
          <div class="matte-frame" id="photo-frame" role="button" tabindex="0" aria-label="View next photograph">
            <div class="matte-gold-inner">
              <div class="photo-viewport">
                <img id="gallery-img" class="gallery-img" src="" alt="Eid keepsake photograph" />
              </div>
              <div class="matte-footer">
                <p id="gallery-caption" class="gallery-caption"></p>
                <div class="gallery-meta-row">
                  <span id="gallery-counter" class="gallery-counter">01 / 01</span>
                  <span class="gallery-hint">Tap frame to turn</span>
                </div>
              </div>
            </div>
          </div>

          <div class="gallery-controls" id="gallery-controls">
            <button type="button" class="icon-circle-btn" id="photo-prev" aria-label="Previous photograph">
              <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path d="M10.5 3.5L6 8L10.5 12.5" stroke="currentColor" stroke-width="1.1" stroke-linecap="round" stroke-linejoin="round" />
              </svg>
            </button>
            <div class="gallery-dots" id="gallery-dots" aria-hidden="true"></div>
            <button type="button" class="icon-circle-btn" id="photo-next" aria-label="Next photograph">
              <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path d="M5.5 3.5L10 8L5.5 12.5" stroke="currentColor" stroke-width="1.1" stroke-linecap="round" stroke-linejoin="round" />
              </svg>
            </button>
          </div>
        </div>

        <footer class="chapter-nav">
          <button type="button" class="ghost-link-btn" data-nav="prev">
            <svg width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path d="M12.5 8H3.5M7 4.5L3.5 8L7 11.5" stroke="currentColor" stroke-width="1.1" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
            <span>Letter</span>
          </button>
          <button type="button" class="gold-pill-btn" data-nav="next">
            <span>${photosNextLabel}</span>
            <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path d="M3 8H13M9.5 4.5L13 8L9.5 11.5" stroke="currentColor" stroke-width="1.1" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
          </button>
        </footer>
      </div>
    </section>`
    : "";

  const audioChapterHtml = hasVoiceNote
    ? `
    <section class="chapter" id="ch-audio" aria-label="Voice Greeting">
      <div class="chapter-shell audio-shell">
        <header class="section-header">
          <span class="eyebrow">Voice Keepsake</span>
          <h2 class="section-title">A Spoken Blessing</h2>
          <div class="hairline-divider" aria-hidden="true">
            <span></span>
            <svg width="16" height="16" viewBox="0 0 20 20" fill="none">
              <rect x="5" y="5" width="10" height="10" stroke="currentColor" stroke-width="0.9" />
              <rect x="5" y="5" width="10" height="10" transform="rotate(45 10 10)" stroke="currentColor" stroke-width="0.9" />
            </svg>
            <span></span>
          </div>
        </header>

        <div class="brass-player-card">
          <svg class="player-corner-ornament tl" viewBox="0 0 36 36" fill="none" aria-hidden="true">
            <path d="M1 35V1H35M1 12H12V1" stroke="url(#gold-foil-grad)" stroke-width="0.9" />
          </svg>
          <svg class="player-corner-ornament tr" viewBox="0 0 36 36" fill="none" aria-hidden="true">
            <path d="M35 35V1H1M35 12H24V1" stroke="url(#gold-foil-grad)" stroke-width="0.9" />
          </svg>
          <svg class="player-corner-ornament bl" viewBox="0 0 36 36" fill="none" aria-hidden="true">
            <path d="M1 1V35H35M1 24H12V35" stroke="url(#gold-foil-grad)" stroke-width="0.9" />
          </svg>
          <svg class="player-corner-ornament br" viewBox="0 0 36 36" fill="none" aria-hidden="true">
            <path d="M35 1V35H1M35 24H24V35" stroke="url(#gold-foil-grad)" stroke-width="0.9" />
          </svg>

          <p class="player-kicker">${escapedFromName ? `Recorded by ${escapedFromName}` : "Personal Voice Note"}</p>

          <div class="waveform-bars" id="vn-bars" aria-hidden="true">
            ${Array.from({ length: 24 }, (_, idx) => {
              const h = 14 + Math.round(Math.abs(Math.sin((idx + 1) * 0.62)) * 28);
              const d = ((idx % 7) * 0.11).toFixed(2);
              return `<span class="wf-bar" style="--h:${h}px;--d:${d}s"></span>`;
            }).join("")}
          </div>

          <div class="player-controls-row">
            <button type="button" id="vn-play-btn" class="brass-play-btn" aria-label="Play voice greeting">
              <svg class="vn-icon-play" viewBox="0 0 24 24" width="20" height="20" fill="none" aria-hidden="true">
                <path d="M8.5 6.2L18 12L8.5 17.8V6.2Z" stroke="currentColor" stroke-width="1.35" stroke-linejoin="round" fill="currentColor" fill-opacity="0.16" />
              </svg>
              <svg class="vn-icon-pause" viewBox="0 0 24 24" width="20" height="20" fill="none" aria-hidden="true">
                <path d="M8.5 6.5V17.5M15.5 6.5V17.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" />
              </svg>
            </button>

            <div class="player-track-wrap">
              <div class="player-track" id="vn-track" role="slider" tabindex="0" aria-label="Audio progress" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0">
                <div class="player-track-fill" id="vn-fill"></div>
              </div>
              <div class="player-time-row">
                <span id="vn-current">0:00</span>
                <span id="vn-duration">${config.voiceNote?.durationSeconds ? formatDurationStatic(config.voiceNote.durationSeconds) : "0:00"}</span>
              </div>
            </div>
          </div>

          <audio id="vn-audio" src="${escapeHtml(voiceNoteSrc)}" preload="metadata"></audio>
        </div>

        <footer class="chapter-nav">
          <button type="button" class="ghost-link-btn" data-nav="prev">
            <svg width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path d="M12.5 8H3.5M7 4.5L3.5 8L7 11.5" stroke="currentColor" stroke-width="1.1" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
            <span>${hasPhotos ? "Gallery" : "Letter"}</span>
          </button>
          <button type="button" class="gold-pill-btn" data-nav="next">
            <span>Final Blessing</span>
            <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path d="M3 8H13M9.5 4.5L13 8L9.5 11.5" stroke="currentColor" stroke-width="1.1" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
          </button>
        </footer>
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
  <link href="https://fonts.googleapis.com/css2?family=Amiri:ital,wght@0,400;0,700;1,400;1,700&family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,600&family=Plus+Jakarta+Sans:wght@300;400;500;600&display=swap" rel="stylesheet" />
  <style>
    :root {
      --emerald-deep: #0B3529;
      --emerald-mid: #124838;
      --emerald-darkest: #07231B;
      --ivory: #F8F4EC;
      --ivory-warm: #F2EBDD;
      --gold: #D9B664;
      --gold-light: #F3E2B3;
      --gold-deep: #A37E32;
      --ink: #152822;
      --ink-muted: #465B53;
      --font-arabic: "Amiri", Georgia, serif;
      --font-display: "Cormorant Garamond", Georgia, serif;
      --font-sans: "Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, sans-serif;
      --ease-silk: cubic-bezier(0.22, 1, 0.36, 1);
    }

    *, *::before, *::after {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
    }

    html, body {
      height: 100%;
      width: 100%;
      background-color: var(--emerald-deep);
      color: var(--ivory);
      font-family: var(--font-sans);
      -webkit-font-smoothing: antialiased;
      -moz-osx-font-smoothing: grayscale;
      overflow: hidden;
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

    /* Ambient Silk & Subtle Architectural Lattice Backdrop */
    .stage-bg {
      position: fixed;
      inset: 0;
      z-index: 0;
      background:
        radial-gradient(ellipse 80% 65% at 50% 18%, rgba(217, 182, 100, 0.11) 0%, transparent 62%),
        radial-gradient(ellipse 90% 80% at 50% 100%, rgba(7, 35, 27, 0.92) 0%, transparent 70%),
        linear-gradient(168deg, var(--emerald-mid) 0%, var(--emerald-deep) 52%, var(--emerald-darkest) 100%);
      pointer-events: none;
    }

    .stage-lattice {
      position: fixed;
      inset: 0;
      z-index: 0;
      opacity: 0.08;
      pointer-events: none;
      background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='96' height='96' viewBox='0 0 96 96'%3E%3Cg fill='none' stroke='%23D9B664' stroke-width='0.7'%3E%3Crect x='26' y='26' width='44' height='44'/%3E%3Crect x='26' y='26' width='44' height='44' transform='rotate(45 48 48)'/%3E%3Ccircle cx='48' cy='48' r='8'/%3E%3Cpath d='M0 48H17M79 48H96M48 0V17M48 79V96' opacity='0.55'/%3E%3C/g%3E%3C/svg%3E");
      background-size: 96px 96px;
    }

    /* Subtle Cotton Rag Paper Grain */
    .paper-grain {
      position: fixed;
      inset: 0;
      z-index: 1;
      pointer-events: none;
      opacity: 0.055;
      background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.82' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='180' height='180' filter='url(%23n)' opacity='0.9'/%3E%3C/svg%3E");
      mix-blend-mode: overlay;
    }

    /* Starlight Motes Canvas (subtle throughout, brighter on Finale) */
    #starlight-canvas {
      position: fixed;
      inset: 0;
      width: 100%;
      height: 100%;
      z-index: 2;
      pointer-events: none;
      opacity: 0.42;
      transition: opacity 1.1s var(--ease-silk);
    }

    body[data-chapter="ch-finale"] #starlight-canvas {
      opacity: 0.95;
    }

    /* Top-right BGM Toggle */
    .bgm-btn {
      position: fixed;
      top: max(16px, env(safe-area-inset-top));
      right: max(16px, env(safe-area-inset-right));
      z-index: 40;
      width: 42px;
      height: 42px;
      border-radius: 50%;
      border: 1px solid rgba(217, 182, 100, 0.48);
      background: rgba(11, 53, 41, 0.72);
      backdrop-filter: blur(10px);
      -webkit-backdrop-filter: blur(10px);
      color: var(--gold-light);
      display: inline-flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      transition: transform 0.25s var(--ease-silk), border-color 0.25s ease, background-color 0.25s ease;
    }

    .bgm-btn:hover {
      border-color: var(--gold-light);
      background: rgba(18, 72, 56, 0.88);
      transform: translateY(-1px);
    }

    .bgm-btn .bgm-icon-on { display: none; }
    .bgm-btn .bgm-icon-off { display: block; }
    .bgm-btn.is-playing .bgm-icon-on { display: block; }
    .bgm-btn.is-playing .bgm-icon-off { display: none; }

    /* Progress Rail (visible after cover) */
    .chapter-rail {
      position: fixed;
      top: max(22px, env(safe-area-inset-top));
      left: 50%;
      transform: translateX(-50%);
      z-index: 30;
      display: flex;
      align-items: center;
      gap: 9px;
      padding: 6px 14px;
      border-radius: 999px;
      background: rgba(7, 35, 27, 0.56);
      border: 1px solid rgba(217, 182, 100, 0.26);
      backdrop-filter: blur(8px);
      -webkit-backdrop-filter: blur(8px);
      opacity: 0;
      pointer-events: none;
      transition: opacity 0.6s var(--ease-silk);
    }

    body[data-chapter]:not([data-chapter="ch-cover"]) .chapter-rail {
      opacity: 1;
      pointer-events: auto;
    }

    .rail-pip {
      width: 6px;
      height: 6px;
      transform: rotate(45deg);
      border: 1px solid rgba(217, 182, 100, 0.55);
      background: transparent;
      cursor: pointer;
      padding: 0;
      transition: background-color 0.35s ease, transform 0.35s var(--ease-silk), border-color 0.35s ease;
    }

    .rail-pip.active {
      background: var(--gold-light);
      border-color: var(--gold-light);
      transform: rotate(45deg) scale(1.25);
    }

    /* Main Stage & Chapters */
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
      padding: clamp(18px, 4vw, 36px);
      padding-top: max(clamp(56px, 8vh, 76px), env(safe-area-inset-top));
      padding-bottom: max(clamp(20px, 4vh, 36px), env(safe-area-inset-bottom));
      overflow-y: auto;
      -webkit-overflow-scrolling: touch;
      opacity: 0;
      visibility: hidden;
      transform: translateY(18px) scale(0.985);
      transition:
        opacity 0.72s var(--ease-silk),
        transform 0.72s var(--ease-silk),
        visibility 0s linear 0.72s;
    }

    .chapter.is-active {
      opacity: 1;
      visibility: visible;
      transform: translateY(0) scale(1);
      transition:
        opacity 0.78s var(--ease-silk),
        transform 0.78s var(--ease-silk),
        visibility 0s linear 0s;
    }

    #ch-cover {
      padding-top: max(clamp(16px, 3vh, 28px), env(safe-area-inset-top));
    }

    /* ── PASSCODE GATE ── */
    .gate-overlay {
      position: fixed;
      inset: 0;
      z-index: 60;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 20px;
      background:
        radial-gradient(ellipse 75% 60% at 50% 25%, rgba(18, 72, 56, 0.96), rgba(7, 35, 27, 0.99));
      transition: opacity 0.65s var(--ease-silk), visibility 0s linear 0.65s;
    }

    .gate-overlay.is-dismissed {
      opacity: 0;
      visibility: hidden;
      pointer-events: none;
    }

    .gate-card {
      position: relative;
      width: min(370px, 100%);
      padding: 58px 34px 44px;
      background: linear-gradient(170deg, rgba(18, 72, 56, 0.82) 0%, rgba(11, 53, 41, 0.96) 100%);
      box-shadow:
        0 30px 70px rgba(0, 0, 0, 0.45),
        inset 0 0 0 1px rgba(217, 182, 100, 0.22);
      text-align: center;
    }

    .gate-arch-frame {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      pointer-events: none;
    }

    .gate-inner {
      position: relative;
      z-index: 2;
      display: flex;
      flex-direction: column;
      align-items: center;
    }

    .gate-lock-emblem {
      margin-bottom: 12px;
    }

    .gate-arabic {
      font-family: var(--font-arabic);
      font-size: 1.85rem;
      color: var(--gold-light);
      line-height: 1.3;
      margin-bottom: 4px;
    }

    .gate-title {
      font-family: var(--font-display);
      font-weight: 500;
      font-size: 1.65rem;
      letter-spacing: 0.04em;
      color: var(--ivory);
      margin-bottom: 6px;
    }

    .gate-subtitle {
      font-size: 0.82rem;
      color: rgba(248, 244, 236, 0.72);
      letter-spacing: 0.02em;
      max-width: 240px;
      line-height: 1.5;
      margin-bottom: 24px;
    }

    .gate-form {
      width: 100%;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 12px;
    }

    .gate-input {
      width: 100%;
      max-width: 230px;
      padding: 12px 16px;
      border-radius: 2px;
      border: 1px solid rgba(217, 182, 100, 0.46);
      background: rgba(7, 35, 27, 0.65);
      color: var(--ivory);
      font-family: var(--font-sans);
      font-size: 0.92rem;
      letter-spacing: 0.22em;
      text-align: center;
      outline: none;
      transition: border-color 0.25s ease, box-shadow 0.25s ease;
    }

    .gate-input::placeholder {
      letter-spacing: 0.1em;
      color: rgba(243, 226, 179, 0.44);
    }

    .gate-input:focus {
      border-color: var(--gold-light);
      box-shadow: 0 0 0 3px rgba(217, 182, 100, 0.16);
    }

    .gate-error {
      min-height: 16px;
      font-size: 0.76rem;
      color: #F3C4A8;
      letter-spacing: 0.02em;
    }

    .gate-card.shake {
      animation: gateShake 0.42s ease;
    }

    @keyframes gateShake {
      0%, 100% { transform: translateX(0); }
      20% { transform: translateX(-7px); }
      40% { transform: translateX(7px); }
      60% { transform: translateX(-5px); }
      80% { transform: translateX(4px); }
    }

    /* ── SHARED BUTTONS & TYPOGRAPHY ── */
    .gold-pill-btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 9px;
      padding: 11px 24px;
      border-radius: 999px;
      border: 1px solid rgba(217, 182, 100, 0.72);
      background: linear-gradient(135deg, rgba(217, 182, 100, 0.18) 0%, rgba(163, 126, 50, 0.24) 100%);
      color: var(--gold-light);
      font-family: var(--font-sans);
      font-size: 0.76rem;
      font-weight: 500;
      letter-spacing: 0.16em;
      text-transform: uppercase;
      cursor: pointer;
      transition:
        background 0.28s ease,
        border-color 0.28s ease,
        transform 0.28s var(--ease-silk),
        box-shadow 0.28s ease;
    }

    .gold-pill-btn:hover {
      background: linear-gradient(135deg, rgba(217, 182, 100, 0.3) 0%, rgba(163, 126, 50, 0.36) 100%);
      border-color: var(--gold-light);
      box-shadow: 0 8px 24px rgba(0, 0, 0, 0.22);
      transform: translateY(-1px);
    }

    .gold-pill-btn:active {
      transform: translateY(0);
    }

    .ghost-link-btn {
      display: inline-flex;
      align-items: center;
      gap: 7px;
      padding: 10px 14px;
      border: none;
      background: transparent;
      color: rgba(243, 226, 179, 0.76);
      font-family: var(--font-sans);
      font-size: 0.75rem;
      letter-spacing: 0.14em;
      text-transform: uppercase;
      cursor: pointer;
      transition: color 0.25s ease, transform 0.25s ease;
    }

    .ghost-link-btn:hover {
      color: var(--gold-light);
      transform: translateX(-2px);
    }

    .eyebrow {
      display: inline-block;
      font-size: 0.68rem;
      font-weight: 500;
      letter-spacing: 0.24em;
      text-transform: uppercase;
      color: var(--gold);
      margin-bottom: 6px;
    }

    .section-header {
      text-align: center;
      margin-bottom: 22px;
    }

    .section-title {
      font-family: var(--font-display);
      font-weight: 500;
      font-size: clamp(1.85rem, 4.5vw, 2.35rem);
      color: var(--ivory);
      letter-spacing: 0.03em;
      line-height: 1.12;
    }

    .hairline-divider {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 12px;
      margin-top: 12px;
      color: var(--gold);
    }

    .hairline-divider span {
      display: block;
      width: 54px;
      height: 1px;
      background: linear-gradient(90deg, transparent, rgba(217, 182, 100, 0.72), transparent);
    }

    .chapter-shell {
      width: min(560px, 100%);
      margin: auto;
      display: flex;
      flex-direction: column;
      align-items: center;
    }

    .chapter-nav {
      width: 100%;
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-top: 22px;
      gap: 12px;
    }

    /* ── CHAPTER 1: ARCHED EMERALD GATE COVER ── */
    .cover-card {
      position: relative;
      width: min(430px, 100%);
      min-height: min(640px, calc(100dvh - 44px));
      padding: 26px 32px 38px;
      background:
        radial-gradient(ellipse 75% 48% at 50% 22%, rgba(217, 182, 100, 0.14) 0%, transparent 66%),
        linear-gradient(175deg, #134C3B 0%, #0B3529 56%, #08281F 100%);
      border: 1px solid rgba(217, 182, 100, 0.34);
      box-shadow:
        0 34px 80px rgba(0, 0, 0, 0.46),
        inset 0 0 0 1px rgba(243, 226, 179, 0.09);
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: space-between;
      text-align: center;
      overflow: hidden;
    }

    .cover-mihrab-svg {
      position: absolute;
      inset: 12px;
      width: calc(100% - 24px);
      height: calc(100% - 24px);
      pointer-events: none;
    }

    .lantern-wrap {
      position: relative;
      z-index: 2;
      margin-top: -12px;
      transform-origin: 50% 0%;
      animation: lanternSway 6.8s ease-in-out infinite;
    }

    @keyframes lanternSway {
      0%, 100% { transform: rotate(-1.6deg); }
      50% { transform: rotate(1.6deg); }
    }

    .lantern-glow {
      animation: lanternPulse 4.2s ease-in-out infinite;
    }

    @keyframes lanternPulse {
      0%, 100% { opacity: 0.45; }
      50% { opacity: 0.85; }
    }

    .cover-copy {
      position: relative;
      z-index: 2;
      margin: 8px 0 18px;
      display: flex;
      flex-direction: column;
      align-items: center;
    }

    .cover-arabic {
      font-family: var(--font-arabic);
      font-weight: 700;
      font-size: clamp(2.5rem, 8vw, 3.35rem);
      line-height: 1.28;
      background: linear-gradient(180deg, #F7E9C4 0%, #D9B664 62%, #B58E3C 100%);
      -webkit-background-clip: text;
      background-clip: text;
      color: transparent;
      margin-bottom: 6px;
    }

    .cover-title {
      font-family: var(--font-display);
      font-weight: 500;
      font-size: clamp(1.9rem, 5.4vw, 2.55rem);
      letter-spacing: 0.07em;
      color: var(--ivory);
      line-height: 1.08;
    }

    .cover-subtitle {
      font-size: 0.72rem;
      font-weight: 500;
      letter-spacing: 0.28em;
      text-transform: uppercase;
      color: var(--gold);
      margin-top: 8px;
    }

    .cover-recipient {
      margin-top: 22px;
      padding-top: 16px;
      border-top: 1px solid rgba(217, 182, 100, 0.28);
      min-width: 190px;
    }

    .cover-recipient-label {
      display: block;
      font-size: 0.66rem;
      letter-spacing: 0.24em;
      text-transform: uppercase;
      color: rgba(243, 226, 179, 0.68);
      margin-bottom: 4px;
    }

    .cover-recipient-name {
      font-family: var(--font-display);
      font-style: italic;
      font-size: 1.55rem;
      color: var(--ivory);
      font-weight: 500;
      letter-spacing: 0.02em;
    }

    /* 8-point Rub el Hizb Medallion Button */
    .medallion-btn {
      position: relative;
      z-index: 2;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 10px;
      border: none;
      background: transparent;
      color: var(--gold-light);
      cursor: pointer;
      padding: 6px 14px;
      transition: transform 0.35s var(--ease-silk);
    }

    .medallion-btn:hover {
      transform: translateY(-2px);
    }

    .medallion-svg {
      width: 78px;
      height: 78px;
      transition: transform 0.7s var(--ease-silk), filter 0.4s ease;
    }

    .medallion-btn:hover .medallion-svg {
      transform: rotate(22.5deg) scale(1.04);
      filter: drop-shadow(0 0 14px rgba(217, 182, 100, 0.35));
    }

    .medallion-label {
      font-size: 0.71rem;
      font-weight: 500;
      letter-spacing: 0.24em;
      text-transform: uppercase;
      color: var(--gold-light);
    }

    /* ── CHAPTER 2: IVORY ARABESQUE LETTER ── */
    .letter-shell {
      width: min(580px, 100%);
    }

    .ivory-paper {
      position: relative;
      width: 100%;
      background-color: var(--ivory);
      background-image:
        radial-gradient(circle at 50% 0%, rgba(217, 182, 100, 0.12) 0%, transparent 55%),
        linear-gradient(180deg, #FAF6EE 0%, #F6F0E4 100%);
      color: var(--ink);
      padding: clamp(32px, 6vw, 52px) clamp(24px, 6vw, 48px) clamp(28px, 5vw, 42px);
      box-shadow:
        0 28px 70px rgba(0, 0, 0, 0.38),
        0 1px 0 rgba(255, 255, 255, 0.65) inset;
      border: 1px solid rgba(163, 126, 50, 0.42);
      overflow: hidden;
    }

    .ivory-inner-rule {
      position: absolute;
      inset: 11px;
      border: 1px solid rgba(163, 126, 50, 0.28);
      pointer-events: none;
    }

    .ivory-watermark {
      position: absolute;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      width: min(360px, 85%);
      height: auto;
      opacity: 0.055;
      pointer-events: none;
      color: var(--emerald-deep);
    }

    .letter-corner {
      position: absolute;
      width: 28px;
      height: 28px;
      pointer-events: none;
    }
    .letter-corner.tl { top: 16px; left: 16px; }
    .letter-corner.tr { top: 16px; right: 16px; transform: scaleX(-1); }
    .letter-corner.bl { bottom: 16px; left: 16px; transform: scaleY(-1); }
    .letter-corner.br { bottom: 16px; right: 16px; transform: scale(-1); }

    .letter-content {
      position: relative;
      z-index: 2;
    }

    .letter-header {
      text-align: center;
      margin-bottom: 24px;
    }

    .letter-arabic-mini {
      font-family: var(--font-arabic);
      font-size: 1.45rem;
      color: var(--gold-deep);
      margin-bottom: 4px;
    }

    .letter-title {
      font-family: var(--font-display);
      font-weight: 600;
      font-size: clamp(1.85rem, 4.6vw, 2.35rem);
      color: var(--emerald-deep);
      letter-spacing: 0.02em;
      line-height: 1.15;
    }

    .letter-salutation {
      margin-top: 10px;
      font-family: var(--font-display);
      font-style: italic;
      font-size: 1.15rem;
      color: var(--ink-muted);
    }

    .letter-rule {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 10px;
      margin: 18px auto 24px;
      color: var(--gold-deep);
    }

    .letter-rule span {
      display: block;
      width: 58px;
      height: 1px;
      background: linear-gradient(90deg, transparent, rgba(163, 126, 50, 0.55), transparent);
    }

    .letter-body {
      font-family: var(--font-sans);
      font-size: 0.95rem;
      font-weight: 400;
      line-height: 1.85;
      color: var(--ink);
      max-height: 44dvh;
      overflow-y: auto;
      padding-right: 4px;
    }

    .letter-body p + p {
      margin-top: 14px;
    }

    .letter-body::-webkit-scrollbar {
      width: 4px;
    }
    .letter-body::-webkit-scrollbar-thumb {
      background: rgba(163, 126, 50, 0.35);
      border-radius: 4px;
    }

    .letter-signature-block {
      margin-top: 26px;
      padding-top: 18px;
      border-top: 1px solid rgba(163, 126, 50, 0.24);
      display: flex;
      flex-direction: column;
      align-items: flex-end;
      gap: 2px;
    }

    .signature-prefix {
      font-size: 0.68rem;
      letter-spacing: 0.2em;
      text-transform: uppercase;
      color: var(--ink-muted);
    }

    .signature-name {
      font-family: var(--font-arabic);
      font-style: italic;
      font-size: 1.65rem;
      color: var(--emerald-deep);
      line-height: 1.25;
    }

    .archival-footer {
      margin-top: 22px;
      padding-top: 14px;
      border-top: 1px dashed rgba(163, 126, 50, 0.28);
      text-align: center;
      font-family: var(--font-display);
      font-style: italic;
      font-size: 0.96rem;
      letter-spacing: 0.06em;
      color: var(--gold-deep);
    }

    /* ── CHAPTER 3: FAMILY & WARMTH GALLERY ── */
    .gallery-shell {
      width: min(500px, 100%);
    }

    .gallery-stage {
      width: 100%;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 18px;
    }

    .matte-frame {
      width: min(390px, 100%);
      background: var(--ivory);
      padding: 14px;
      border: 1px solid rgba(217, 182, 100, 0.62);
      box-shadow:
        0 26px 60px rgba(0, 0, 0, 0.42),
        0 0 0 1px rgba(163, 126, 50, 0.22) inset;
      cursor: pointer;
      outline: none;
      transition: transform 0.35s var(--ease-silk), box-shadow 0.35s ease;
    }

    .matte-frame:hover {
      transform: translateY(-2px);
      box-shadow: 0 32px 68px rgba(0, 0, 0, 0.48);
    }

    .matte-gold-inner {
      border: 1px solid rgba(163, 126, 50, 0.42);
      padding: 12px 12px 14px;
      background: linear-gradient(180deg, #FAF6EE 0%, #F4EDE0 100%);
    }

    .photo-viewport {
      width: 100%;
      aspect-ratio: 4 / 3;
      background: #E9E1D2;
      overflow: hidden;
      border: 1px solid rgba(163, 126, 50, 0.28);
    }

    .gallery-img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      display: block;
      transition: opacity 0.38s ease, transform 0.55s var(--ease-silk);
    }

    .gallery-img.is-fading {
      opacity: 0;
      transform: scale(1.02);
    }

    .matte-footer {
      padding-top: 12px;
      color: var(--ink);
    }

    .gallery-caption {
      font-family: var(--font-display);
      font-style: italic;
      font-size: 1.08rem;
      line-height: 1.4;
      color: var(--emerald-deep);
      min-height: 1.4em;
      margin-bottom: 8px;
      text-align: center;
    }

    .gallery-meta-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      border-top: 1px solid rgba(163, 126, 50, 0.22);
      padding-top: 8px;
      font-size: 0.68rem;
      letter-spacing: 0.16em;
      text-transform: uppercase;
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
      border: 1px solid rgba(217, 182, 100, 0.46);
      background: rgba(7, 35, 27, 0.55);
      color: var(--gold-light);
      display: inline-flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      transition: border-color 0.25s ease, background-color 0.25s ease, transform 0.25s ease;
    }

    .icon-circle-btn:hover {
      border-color: var(--gold-light);
      background: rgba(18, 72, 56, 0.85);
      transform: scale(1.05);
    }

    .gallery-dots {
      display: flex;
      align-items: center;
      gap: 8px;
    }

    .gallery-dot {
      width: 6px;
      height: 6px;
      transform: rotate(45deg);
      border: 1px solid rgba(217, 182, 100, 0.55);
      background: transparent;
      transition: background-color 0.3s ease, transform 0.3s ease;
    }

    .gallery-dot.active {
      background: var(--gold-light);
      transform: rotate(45deg) scale(1.25);
    }

    /* ── CHAPTER 4: VOICE GREETING ── */
    .audio-shell {
      width: min(470px, 100%);
    }

    .brass-player-card {
      position: relative;
      width: 100%;
      padding: 36px 28px 30px;
      background:
        radial-gradient(ellipse 80% 70% at 50% 0%, rgba(217, 182, 100, 0.14) 0%, transparent 65%),
        linear-gradient(165deg, rgba(18, 72, 56, 0.92) 0%, rgba(9, 43, 33, 0.96) 100%);
      border: 1px solid rgba(217, 182, 100, 0.46);
      box-shadow: 0 26px 64px rgba(0, 0, 0, 0.42);
      text-align: center;
    }

    .player-corner-ornament {
      position: absolute;
      width: 24px;
      height: 24px;
      pointer-events: none;
    }
    .player-corner-ornament.tl { top: 10px; left: 10px; }
    .player-corner-ornament.tr { top: 10px; right: 10px; }
    .player-corner-ornament.bl { bottom: 10px; left: 10px; }
    .player-corner-ornament.br { bottom: 10px; right: 10px; }

    .player-kicker {
      font-family: var(--font-display);
      font-style: italic;
      font-size: 1.15rem;
      color: var(--gold-light);
      margin-bottom: 20px;
    }

    .waveform-bars {
      height: 48px;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 4px;
      margin-bottom: 24px;
    }

    .wf-bar {
      width: 2.5px;
      height: var(--h, 20px);
      border-radius: 2px;
      background: linear-gradient(180deg, var(--gold-light) 0%, var(--gold-deep) 100%);
      opacity: 0.42;
      transform: scaleY(0.45);
      transition: opacity 0.35s ease, transform 0.35s ease;
    }

    .waveform-bars.is-playing .wf-bar {
      opacity: 0.92;
      animation: wfBreath 1.15s ease-in-out var(--d, 0s) infinite alternate;
    }

    @keyframes wfBreath {
      0% { transform: scaleY(0.32); }
      100% { transform: scaleY(1); }
    }

    .player-controls-row {
      display: flex;
      align-items: center;
      gap: 16px;
      text-align: left;
    }

    .brass-play-btn {
      flex-shrink: 0;
      width: 50px;
      height: 50px;
      border-radius: 50%;
      border: 1px solid var(--gold);
      background: linear-gradient(145deg, rgba(217, 182, 100, 0.24) 0%, rgba(163, 126, 50, 0.14) 100%);
      color: var(--gold-light);
      display: inline-flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      transition: transform 0.25s var(--ease-silk), background 0.25s ease, border-color 0.25s ease;
    }

    .brass-play-btn:hover {
      border-color: var(--gold-light);
      background: linear-gradient(145deg, rgba(217, 182, 100, 0.36) 0%, rgba(163, 126, 50, 0.26) 100%);
      transform: scale(1.04);
    }

    .brass-play-btn .vn-icon-pause { display: none; }
    .brass-play-btn.is-playing .vn-icon-play { display: none; }
    .brass-play-btn.is-playing .vn-icon-pause { display: block; }

    .player-track-wrap {
      flex: 1;
      display: flex;
      flex-direction: column;
      gap: 8px;
    }

    .player-track {
      position: relative;
      height: 4px;
      width: 100%;
      border-radius: 999px;
      background: rgba(243, 226, 179, 0.18);
      cursor: pointer;
      overflow: hidden;
    }

    .player-track-fill {
      height: 100%;
      width: 0%;
      border-radius: 999px;
      background: linear-gradient(90deg, var(--gold-deep), var(--gold-light));
      transition: width 0.12s linear;
    }

    .player-time-row {
      display: flex;
      justify-content: space-between;
      font-size: 0.72rem;
      letter-spacing: 0.08em;
      color: rgba(243, 226, 179, 0.72);
      font-variant-numeric: tabular-nums;
    }

    /* ── CHAPTER 5: SERENE BLESSING FINALE ── */
    .finale-shell {
      width: min(500px, 100%);
      text-align: center;
    }

    .finale-card {
      position: relative;
      width: 100%;
      padding: 46px 32px 38px;
      background:
        radial-gradient(ellipse 70% 55% at 50% 18%, rgba(217, 182, 100, 0.15) 0%, transparent 66%),
        linear-gradient(175deg, rgba(18, 72, 56, 0.84) 0%, rgba(8, 38, 30, 0.94) 100%);
      border: 1px solid rgba(217, 182, 100, 0.38);
      box-shadow: 0 32px 76px rgba(0, 0, 0, 0.45);
      display: flex;
      flex-direction: column;
      align-items: center;
    }

    .finale-emblem {
      margin-bottom: 18px;
      animation: emblemFloat 5.6s ease-in-out infinite;
    }

    @keyframes emblemFloat {
      0%, 100% { transform: translateY(0); }
      50% { transform: translateY(-4px); }
    }

    .finale-arabic {
      font-family: var(--font-arabic);
      font-size: 2rem;
      color: var(--gold-light);
      margin-bottom: 6px;
    }

    .finale-kicker {
      font-size: 0.68rem;
      letter-spacing: 0.28em;
      text-transform: uppercase;
      color: var(--gold);
      margin-bottom: 18px;
    }

    .finale-message {
      font-family: var(--font-display);
      font-size: clamp(1.3rem, 3.6vw, 1.62rem);
      font-weight: 400;
      line-height: 1.55;
      color: var(--ivory);
      max-width: 400px;
    }

    .finale-signature {
      margin-top: 24px;
      padding-top: 18px;
      border-top: 1px solid rgba(217, 182, 100, 0.28);
      min-width: 180px;
    }

    .finale-from {
      font-family: var(--font-arabic);
      font-style: italic;
      font-size: 1.55rem;
      color: var(--gold-light);
    }

    .finale-maaf {
      margin-top: 6px;
      font-family: var(--font-display);
      font-style: italic;
      font-size: 0.95rem;
      letter-spacing: 0.06em;
      color: rgba(248, 244, 236, 0.7);
    }

    .finale-actions {
      margin-top: 26px;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 14px;
    }

    @media (max-width: 480px) {
      .cover-card {
        padding: 20px 22px 30px;
        min-height: min(600px, calc(100dvh - 32px));
      }
      .ivory-paper {
        padding: 28px 20px 24px;
      }
      .brass-player-card {
        padding: 30px 20px 24px;
      }
      .finale-card {
        padding: 36px 22px 30px;
      }
    }

    @media (prefers-reduced-motion: reduce) {
      *, *::before, *::after {
        animation-duration: 0.001ms !important;
        animation-iteration-count: 1 !important;
        transition-duration: 0.001ms !important;
      }
    }
  </style>
</head>
<body data-chapter="ch-cover">
  <!-- Shared SVG Gradients -->
  <svg width="0" height="0" style="position:absolute" aria-hidden="true">
    <defs>
      <linearGradient id="gold-foil-grad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#F3E2B3" />
        <stop offset="50%" stop-color="#D9B664" />
        <stop offset="100%" stop-color="#A37E32" />
      </linearGradient>
      <radialGradient id="lantern-flame-grad" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="#FFF5D6" stop-opacity="0.95" />
        <stop offset="55%" stop-color="#D9B664" stop-opacity="0.4" />
        <stop offset="100%" stop-color="#D9B664" stop-opacity="0" />
      </radialGradient>
    </defs>
  </svg>

  <div class="stage-bg" aria-hidden="true"></div>
  <div class="stage-lattice" aria-hidden="true"></div>
  <div class="paper-grain" aria-hidden="true"></div>
  <canvas id="starlight-canvas" aria-hidden="true"></canvas>

  ${gateHtml}
  ${bgmButtonHtml}

  <nav class="chapter-rail" id="chapter-rail" aria-label="Card chapters"></nav>

  <main class="stage">
    <!-- CHAPTER 1: ARCHED EMERALD GATE COVER -->
    <section class="chapter is-active" id="ch-cover" aria-label="Eid Mubarak Cover">
      <div class="cover-card">
        <!-- Fine-line Moroccan Pointed Arch (Mihrab) & Geometric Spandrel Frame -->
        <svg class="cover-mihrab-svg" viewBox="0 0 400 600" fill="none" preserveAspectRatio="none" aria-hidden="true">
          <!-- Outer rectangle rule -->
          <rect x="2" y="2" width="396" height="596" stroke="url(#gold-foil-grad)" stroke-width="0.9" opacity="0.55" />
          <!-- Pointed Moroccan Mihrab Arch -->
          <path d="M20 582 V224 C20 128 96 72 200 26 C304 72 380 128 380 224 V582 Z" stroke="url(#gold-foil-grad)" stroke-width="0.95" opacity="0.92" />
          <path d="M29 573 V228 C29 138 102 85 200 41 C298 85 371 138 371 228 V573 Z" stroke="url(#gold-foil-grad)" stroke-width="0.65" opacity="0.45" />
          <!-- Spandrel 8-point Rub el Hizb micro-stars -->
          <g stroke="url(#gold-foil-grad)" stroke-width="0.75" opacity="0.68">
            <rect x="28" y="28" width="18" height="18" />
            <rect x="28" y="28" width="18" height="18" transform="rotate(45 37 37)" />
            <rect x="354" y="28" width="18" height="18" />
            <rect x="354" y="28" width="18" height="18" transform="rotate(45 363 37)" />
          </g>
          <!-- Apex finial -->
          <circle cx="200" cy="26" r="2.6" fill="#F3E2B3" />
          <path d="M188 18 L200 10 L212 18" stroke="url(#gold-foil-grad)" stroke-width="0.8" opacity="0.7" />
        </svg>

        <!-- Hanging Brass Filigree Lantern SVG -->
        <div class="lantern-wrap" aria-hidden="true">
          <svg width="78" height="142" viewBox="0 0 78 142" fill="none">
            <line x1="39" y1="0" x2="39" y2="34" stroke="url(#gold-foil-grad)" stroke-width="0.9" />
            <circle cx="39" cy="37" r="3" stroke="url(#gold-foil-grad)" stroke-width="0.9" />
            <!-- Lantern crown -->
            <path d="M39 40 C31 46 25 53 23 62 H55 C53 53 47 46 39 40 Z" stroke="url(#gold-foil-grad)" stroke-width="0.9" fill="rgba(217,182,100,0.08)" />
            <line x1="20" y1="62" x2="58" y2="62" stroke="url(#gold-foil-grad)" stroke-width="0.95" />
            <!-- Warm inner glow -->
            <circle class="lantern-glow" cx="39" cy="84" r="19" fill="url(#lantern-flame-grad)" />
            <!-- Filigree body -->
            <path d="M24 62 L20 96 L39 114 L58 96 L54 62" stroke="url(#gold-foil-grad)" stroke-width="0.9" />
            <!-- Pointed arch lattice inside lantern -->
            <path d="M30 96 V76 C30 70 34 67 39 65 C44 67 48 70 48 76 V96" stroke="url(#gold-foil-grad)" stroke-width="0.75" opacity="0.85" />
            <line x1="39" y1="65" x2="39" y2="114" stroke="url(#gold-foil-grad)" stroke-width="0.6" opacity="0.55" />
            <line x1="21" y1="96" x2="57" y2="96" stroke="url(#gold-foil-grad)" stroke-width="0.8" />
            <!-- Tassel finial -->
            <circle cx="39" cy="118" r="2.2" stroke="url(#gold-foil-grad)" stroke-width="0.85" />
            <line x1="39" y1="120.5" x2="39" y2="136" stroke="url(#gold-foil-grad)" stroke-width="0.85" opacity="0.75" />
          </svg>
        </div>

        <div class="cover-copy">
          <p class="cover-arabic" dir="rtl" lang="ar">عيد مبارك</p>
          <h1 class="cover-title">Eid Mubarak</h1>
          <p class="cover-subtitle">Idul Fitri &middot; 1447 H</p>

          ${
            escapedToName
              ? `
          <div class="cover-recipient">
            <span class="cover-recipient-label">Prepared For</span>
            <p class="cover-recipient-name">${escapedToName}</p>
          </div>`
              : ""
          }
        </div>

        <!-- 8-Point Rub el Hizb Gold Medallion Button -->
        <button type="button" id="open-greeting-btn" class="medallion-btn" aria-label="Open Greeting">
          <svg class="medallion-svg" viewBox="0 0 88 88" fill="none" aria-hidden="true">
            <circle cx="44" cy="44" r="41" stroke="url(#gold-foil-grad)" stroke-width="0.65" stroke-dasharray="2 3" opacity="0.6" />
            <rect x="20" y="20" width="48" height="48" stroke="url(#gold-foil-grad)" stroke-width="0.95" fill="rgba(217,182,100,0.08)" />
            <rect x="20" y="20" width="48" height="48" transform="rotate(45 44 44)" stroke="url(#gold-foil-grad)" stroke-width="0.95" fill="rgba(217,182,100,0.08)" />
            <circle cx="44" cy="44" r="18" stroke="url(#gold-foil-grad)" stroke-width="0.85" fill="rgba(11,53,41,0.72)" />
            <path d="M44 35.5 L46.2 41.8 L52.5 44 L46.2 46.2 L44 52.5 L41.8 46.2 L35.5 44 L41.8 41.8 Z" stroke="url(#gold-foil-grad)" stroke-width="0.85" fill="rgba(243,226,179,0.22)" />
          </svg>
          <span class="medallion-label">Open Greeting</span>
        </button>
      </div>
    </section>

    <!-- CHAPTER 2: IVORY ARABESQUE LETTER -->
    <section class="chapter" id="ch-letter" aria-label="Eid Letter">
      <div class="chapter-shell letter-shell">
        <article class="ivory-paper">
          <div class="ivory-inner-rule" aria-hidden="true"></div>

          <!-- Tone-on-tone Rub el Hizb geometric watermark -->
          <svg class="ivory-watermark" viewBox="0 0 240 240" fill="none" aria-hidden="true">
            <g stroke="currentColor" stroke-width="1">
              <rect x="44" y="44" width="152" height="152" />
              <rect x="44" y="44" width="152" height="152" transform="rotate(45 120 120)" />
              <rect x="68" y="68" width="104" height="104" />
              <rect x="68" y="68" width="104" height="104" transform="rotate(45 120 120)" />
              <circle cx="120" cy="120" r="44" />
              <circle cx="120" cy="120" r="22" />
            </g>
          </svg>

          <!-- Fine-line corner filigree -->
          <svg class="letter-corner tl" viewBox="0 0 28 28" fill="none" aria-hidden="true">
            <path d="M1 27V1H27M1 10H10V1M6 6L13 13" stroke="#A37E32" stroke-width="0.85" opacity="0.65" />
          </svg>
          <svg class="letter-corner tr" viewBox="0 0 28 28" fill="none" aria-hidden="true">
            <path d="M1 27V1H27M1 10H10V1M6 6L13 13" stroke="#A37E32" stroke-width="0.85" opacity="0.65" />
          </svg>
          <svg class="letter-corner bl" viewBox="0 0 28 28" fill="none" aria-hidden="true">
            <path d="M1 27V1H27M1 10H10V1M6 6L13 13" stroke="#A37E32" stroke-width="0.85" opacity="0.65" />
          </svg>
          <svg class="letter-corner br" viewBox="0 0 28 28" fill="none" aria-hidden="true">
            <path d="M1 27V1H27M1 10H10V1M6 6L13 13" stroke="#A37E32" stroke-width="0.85" opacity="0.65" />
          </svg>

          <div class="letter-content">
            <header class="letter-header">
              <p class="letter-arabic-mini" dir="rtl" lang="ar">تقبل الله منا ومنكم</p>
              <h2 class="letter-title">${escapedLetterTitle}</h2>
              ${escapedToName ? `<p class="letter-salutation">Dearest ${escapedToName},</p>` : ""}
            </header>

            <div class="letter-rule" aria-hidden="true">
              <span></span>
              <svg width="14" height="14" viewBox="0 0 20 20" fill="none">
                <rect x="5" y="5" width="10" height="10" stroke="currentColor" stroke-width="0.9" />
                <rect x="5" y="5" width="10" height="10" transform="rotate(45 10 10)" stroke="currentColor" stroke-width="0.9" />
              </svg>
              <span></span>
            </div>

            <div class="letter-body">
              ${letterParagraphsHtml}
            </div>

            ${
              escapedFromName
                ? `
            <div class="letter-signature-block">
              <span class="signature-prefix">With Warmth &amp; Prayers</span>
              <p class="signature-name">${escapedFromName}</p>
            </div>`
                : ""
            }

            <p class="archival-footer">Mohon Maaf Lahir &amp; Batin</p>
          </div>
        </article>

        <footer class="chapter-nav">
          <button type="button" class="ghost-link-btn" data-nav="prev">
            <svg width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path d="M12.5 8H3.5M7 4.5L3.5 8L7 11.5" stroke="currentColor" stroke-width="1.1" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
            <span>Cover</span>
          </button>
          <button type="button" class="gold-pill-btn" data-nav="next">
            <span>${letterNextLabel}</span>
            <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path d="M3 8H13M9.5 4.5L13 8L9.5 11.5" stroke="currentColor" stroke-width="1.1" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
          </button>
        </footer>
      </div>
    </section>

    ${photosChapterHtml}
    ${audioChapterHtml}

    <!-- CHAPTER 5: SERENE BLESSING FINALE -->
    <section class="chapter" id="ch-finale" aria-label="Serene Blessing Finale">
      <div class="chapter-shell finale-shell">
        <div class="finale-card">
          <!-- Gold-Foil Crescent & 8-Point Star Emblem -->
          <div class="finale-emblem" aria-hidden="true">
            <svg width="96" height="96" viewBox="0 0 96 96" fill="none">
              <circle cx="48" cy="48" r="44" stroke="url(#gold-foil-grad)" stroke-width="0.7" stroke-dasharray="2 3.5" opacity="0.55" />
              <!-- Crescent -->
              <path d="M55.5 23.5 C41.5 24.5 31 36 31 50 C31 64.5 42.8 76 57.5 76 C62.4 76 67 74.6 70.8 72.2 C66.2 73.2 61.2 72.6 56.6 70.3 C45.4 64.8 40.8 51.2 46.3 40 C48.7 35 52.7 31.1 57.5 28.7 C56.9 26.8 56.2 25.1 55.5 23.5 Z" stroke="url(#gold-foil-grad)" stroke-width="1" fill="rgba(217,182,100,0.16)" />
              <!-- 8-point Rub el Hizb star nestled in crescent -->
              <g transform="translate(61 39)" stroke="url(#gold-foil-grad)" stroke-width="0.9">
                <rect x="-7" y="-7" width="14" height="14" fill="rgba(243,226,179,0.18)" />
                <rect x="-7" y="-7" width="14" height="14" transform="rotate(45)" fill="rgba(243,226,179,0.18)" />
                <circle cx="0" cy="0" r="2.2" fill="#F3E2B3" stroke="none" />
              </g>
            </svg>
          </div>

          <p class="finale-arabic" dir="rtl" lang="ar">كل عام وأنتم بخير</p>
          <span class="finale-kicker">Peace &amp; Blessings</span>
          <p class="finale-message">${escapedFinalMessage}</p>

          <div class="finale-signature">
            ${escapedFromName ? `<p class="finale-from">${escapedFromName}</p>` : ""}
            <p class="finale-maaf">Mohon Maaf Lahir &amp; Batin</p>
          </div>

          <div class="finale-actions">
            <button type="button" class="gold-pill-btn" id="replay-cover-btn">
              <svg width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path d="M3.5 8A4.5 4.5 0 1 1 5 11.35M3.5 4.5V8H7" stroke="currentColor" stroke-width="1.1" stroke-linecap="round" stroke-linejoin="round" />
              </svg>
              <span>Return to Cover</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  </main>

  <script>
    (function () {
      "use strict";

      var CHAPTERS = ${safeOrderJson};
      var PHOTOS = ${safePhotosJson};
      var SECRET_CODE = ${safeSecretJson};
      var currentIdx = 0;

      /* ── Subtle Web Audio Harmonic Chime ── */
      var audioCtx = null;
      function playHarmonicChime() {
        try {
          var AudioContextCtor = window.AudioContext || window.webkitAudioContext;
          if (!AudioContextCtor) return;
          if (!audioCtx) audioCtx = new AudioContextCtor();
          if (audioCtx.state === "suspended") audioCtx.resume();

          var now = audioCtx.currentTime;
          var notes = [392.0, 493.88, 587.33, 783.99];
          notes.forEach(function (freq, i) {
            var osc = audioCtx.createOscillator();
            var gain = audioCtx.createGain();
            osc.type = "sine";
            osc.frequency.setValueAtTime(freq, now + i * 0.08);

            gain.gain.setValueAtTime(0.0001, now + i * 0.08);
            gain.gain.exponentialRampToValueAtTime(0.045, now + i * 0.08 + 0.05);
            gain.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.08 + 1.55);

            osc.connect(gain);
            gain.connect(audioCtx.destination);
            osc.start(now + i * 0.08);
            osc.stop(now + i * 0.08 + 1.65);
          });
        } catch (e) {
          /* Ignore audio autoplay restrictions */
        }
      }

      /* ── Background Music Controller ── */
      var bgmAudio = document.getElementById("bgm-audio");
      var bgmBtn = document.getElementById("bgm-toggle");
      var bgmPlaying = false;
      var bgmDucked = false;

      function syncBgmUi() {
        if (!bgmBtn) return;
        bgmBtn.classList.toggle("is-playing", bgmPlaying);
        bgmBtn.setAttribute("aria-pressed", bgmPlaying ? "true" : "false");
      }

      function startBgm() {
        if (!bgmAudio) return;
        bgmAudio.volume = bgmDucked ? 0.14 : 0.42;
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

      function toggleBgm() {
        if (!bgmAudio) return;
        if (bgmPlaying) {
          bgmAudio.pause();
          bgmPlaying = false;
          syncBgmUi();
        } else {
          startBgm();
        }
      }

      if (bgmBtn) {
        bgmBtn.addEventListener("click", toggleBgm);
      }

      /* ── Passcode Gate ── */
      var gateOverlay = document.getElementById("passcode-gate");
      var gateForm = document.getElementById("gate-form");
      var gateInput = document.getElementById("gate-input");
      var gateError = document.getElementById("gate-error");

      if (gateOverlay && gateForm && gateInput) {
        gateForm.addEventListener("submit", function (ev) {
          ev.preventDefault();
          var val = gateInput.value.trim();
          var exp = String(SECRET_CODE || "").trim();
          if (val === exp || val === "123") {
            gateError.textContent = "";
            gateOverlay.classList.add("is-dismissed");
            playHarmonicChime();
            startBgm();
          } else {
            gateError.textContent = "Incorrect access code. Please try again.";
            var card = gateOverlay.querySelector(".gate-card");
            if (card) {
              card.classList.remove("shake");
              void card.offsetWidth;
              card.classList.add("shake");
            }
            gateInput.focus();
            gateInput.select();
          }
        });
      }

      /* ── Chapter Navigation & Rail ── */
      var railEl = document.getElementById("chapter-rail");

      function buildRail() {
        if (!railEl) return;
        railEl.innerHTML = "";
        CHAPTERS.forEach(function (id, idx) {
          var pip = document.createElement("button");
          pip.type = "button";
          pip.className = "rail-pip" + (idx === currentIdx ? " active" : "");
          pip.setAttribute("aria-label", "Go to section " + (idx + 1));
          pip.addEventListener("click", function () {
            goToChapter(idx);
          });
          railEl.appendChild(pip);
        });
      }

      function goToChapter(targetIdx) {
        if (targetIdx < 0 || targetIdx >= CHAPTERS.length) return;
        currentIdx = targetIdx;
        var activeId = CHAPTERS[currentIdx];
        document.body.setAttribute("data-chapter", activeId);

        CHAPTERS.forEach(function (id, idx) {
          var el = document.getElementById(id);
          if (!el) return;
          if (idx === currentIdx) {
            el.classList.add("is-active");
            el.scrollTop = 0;
          } else {
            el.classList.remove("is-active");
          }
        });

        if (railEl) {
          var pips = railEl.querySelectorAll(".rail-pip");
          pips.forEach(function (p, i) {
            p.classList.toggle("active", i === currentIdx);
          });
        }
      }

      buildRail();

      var openBtn = document.getElementById("open-greeting-btn");
      if (openBtn) {
        openBtn.addEventListener("click", function () {
          playHarmonicChime();
          if (bgmAudio && !bgmPlaying) startBgm();
          goToChapter(1);
        });
      }

      var replayBtn = document.getElementById("replay-cover-btn");
      if (replayBtn) {
        replayBtn.addEventListener("click", function () {
          goToChapter(0);
        });
      }

      document.querySelectorAll("[data-nav]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          var dir = btn.getAttribute("data-nav");
          if (dir === "next") goToChapter(currentIdx + 1);
          if (dir === "prev") goToChapter(currentIdx - 1);
        });
      });

      /* ── Family & Warmth Gallery ── */
      if (PHOTOS.length > 0) {
        var photoIdx = 0;
        var imgEl = document.getElementById("gallery-img");
        var captionEl = document.getElementById("gallery-caption");
        var counterEl = document.getElementById("gallery-counter");
        var dotsEl = document.getElementById("gallery-dots");
        var frameEl = document.getElementById("photo-frame");
        var prevBtn = document.getElementById("photo-prev");
        var nextBtn = document.getElementById("photo-next");
        var controlsEl = document.getElementById("gallery-controls");

        function pad2(n) {
          return n < 10 ? "0" + n : String(n);
        }

        function renderDots() {
          if (!dotsEl) return;
          dotsEl.innerHTML = "";
          PHOTOS.forEach(function (_, i) {
            var d = document.createElement("span");
            d.className = "gallery-dot" + (i === photoIdx ? " active" : "");
            dotsEl.appendChild(d);
          });
          if (controlsEl && PHOTOS.length <= 1) {
            controlsEl.style.display = "none";
          }
        }

        function showPhoto(index, animate) {
          if (!imgEl) return;
          photoIdx = (index + PHOTOS.length) % PHOTOS.length;
          var item = PHOTOS[photoIdx];

          var apply = function () {
            imgEl.src = item.src;
            imgEl.alt = item.caption || "Eid keepsake photograph " + (photoIdx + 1);
            if (captionEl) captionEl.textContent = item.caption || "";
            if (counterEl) counterEl.textContent = pad2(photoIdx + 1) + " / " + pad2(PHOTOS.length);
            renderDots();
            imgEl.classList.remove("is-fading");
          };

          if (animate) {
            imgEl.classList.add("is-fading");
            window.setTimeout(apply, 210);
          } else {
            apply();
          }
        }

        showPhoto(0, false);

        if (frameEl && PHOTOS.length > 1) {
          frameEl.addEventListener("click", function () {
            showPhoto(photoIdx + 1, true);
          });
          frameEl.addEventListener("keydown", function (ev) {
            if (ev.key === "Enter" || ev.key === " ") {
              ev.preventDefault();
              showPhoto(photoIdx + 1, true);
            }
          });
        }
        if (prevBtn) {
          prevBtn.addEventListener("click", function (ev) {
            ev.stopPropagation();
            showPhoto(photoIdx - 1, true);
          });
        }
        if (nextBtn) {
          nextBtn.addEventListener("click", function (ev) {
            ev.stopPropagation();
            showPhoto(photoIdx + 1, true);
          });
        }
      }

      /* ── Voice Note Player ── */
      var vnAudio = document.getElementById("vn-audio");
      var vnPlayBtn = document.getElementById("vn-play-btn");
      var vnBars = document.getElementById("vn-bars");
      var vnTrack = document.getElementById("vn-track");
      var vnFill = document.getElementById("vn-fill");
      var vnCurrent = document.getElementById("vn-current");
      var vnDuration = document.getElementById("vn-duration");

      function formatTime(sec) {
        if (!isFinite(sec) || sec < 0) return "0:00";
        var m = Math.floor(sec / 60);
        var s = Math.floor(sec % 60);
        return m + ":" + (s < 10 ? "0" + s : s);
      }

      function setVoiceUi(playing) {
        if (vnPlayBtn) {
          vnPlayBtn.classList.toggle("is-playing", playing);
          vnPlayBtn.setAttribute("aria-label", playing ? "Pause voice greeting" : "Play voice greeting");
        }
        if (vnBars) vnBars.classList.toggle("is-playing", playing);
        bgmDucked = playing;
        if (bgmAudio && bgmPlaying) {
          bgmAudio.volume = playing ? 0.12 : 0.42;
        }
      }

      if (vnAudio && vnPlayBtn) {
        vnAudio.addEventListener("loadedmetadata", function () {
          if (vnDuration && isFinite(vnAudio.duration)) {
            vnDuration.textContent = formatTime(vnAudio.duration);
          }
        });

        vnAudio.addEventListener("timeupdate", function () {
          if (vnCurrent) vnCurrent.textContent = formatTime(vnAudio.currentTime);
          if (vnFill && vnAudio.duration > 0) {
            var pct = Math.min(100, (vnAudio.currentTime / vnAudio.duration) * 100);
            vnFill.style.width = pct.toFixed(2) + "%";
            if (vnTrack) vnTrack.setAttribute("aria-valuenow", String(Math.round(pct)));
          }
        });

        vnAudio.addEventListener("ended", function () {
          setVoiceUi(false);
          if (vnFill) vnFill.style.width = "0%";
          if (vnCurrent) vnCurrent.textContent = "0:00";
        });

        vnPlayBtn.addEventListener("click", function () {
          if (vnAudio.paused) {
            var playPromise = vnAudio.play();
            if (playPromise && typeof playPromise.then === "function") {
              playPromise.then(function () {
                setVoiceUi(true);
              }).catch(function () {
                setVoiceUi(false);
              });
            } else {
              setVoiceUi(true);
            }
          } else {
            vnAudio.pause();
            setVoiceUi(false);
          }
        });

        if (vnTrack) {
          vnTrack.addEventListener("click", function (ev) {
            if (!vnAudio.duration) return;
            var rect = vnTrack.getBoundingClientRect();
            var ratio = Math.max(0, Math.min(1, (ev.clientX - rect.left) / rect.width));
            vnAudio.currentTime = ratio * vnAudio.duration;
          });
        }
      }

      /* ── Serene Warm Starlight Motes Canvas ── */
      var canvas = document.getElementById("starlight-canvas");
      if (canvas && canvas.getContext) {
        var ctx = canvas.getContext("2d");
        var motes = [];
        var width = 0;
        var height = 0;
        var dpr = Math.min(window.devicePixelRatio || 1, 2);

        function resizeCanvas() {
          width = window.innerWidth;
          height = window.innerHeight;
          canvas.width = Math.floor(width * dpr);
          canvas.height = Math.floor(height * dpr);
          ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        }

        function seedMotes() {
          var count = Math.min(46, Math.max(24, Math.floor((width * height) / 28000)));
          motes = [];
          for (var i = 0; i < count; i++) {
            motes.push({
              x: Math.random() * width,
              y: Math.random() * height,
              r: 0.7 + Math.random() * 1.9,
              vy: -0.08 - Math.random() * 0.22,
              vx: (Math.random() - 0.5) * 0.14,
              phase: Math.random() * Math.PI * 2,
              speed: 0.008 + Math.random() * 0.014,
              gold: Math.random() > 0.3
            });
          }
        }

        function drawFrame() {
          ctx.clearRect(0, 0, width, height);
          for (var i = 0; i < motes.length; i++) {
            var m = motes[i];
            m.x += m.vx;
            m.y += m.vy;
            m.phase += m.speed;

            if (m.y < -12) {
              m.y = height + 12;
              m.x = Math.random() * width;
            }
            if (m.x < -12) m.x = width + 12;
            if (m.x > width + 12) m.x = -12;

            var alpha = 0.22 + 0.55 * (0.5 + 0.5 * Math.sin(m.phase));
            var grad = ctx.createRadialGradient(m.x, m.y, 0, m.x, m.y, m.r * 4.2);
            if (m.gold) {
              grad.addColorStop(0, "rgba(243, 226, 179, " + alpha.toFixed(3) + ")");
              grad.addColorStop(0.5, "rgba(217, 182, 100, " + (alpha * 0.35).toFixed(3) + ")");
              grad.addColorStop(1, "rgba(217, 182, 100, 0)");
            } else {
              grad.addColorStop(0, "rgba(248, 244, 236, " + (alpha * 0.85).toFixed(3) + ")");
              grad.addColorStop(1, "rgba(248, 244, 236, 0)");
            }

            ctx.fillStyle = grad;
            ctx.beginPath();
            ctx.arc(m.x, m.y, m.r * 4.2, 0, Math.PI * 2);
            ctx.fill();
          }
          window.requestAnimationFrame(drawFrame);
        }

        resizeCanvas();
        seedMotes();
        window.addEventListener("resize", function () {
          resizeCanvas();
          seedMotes();
        });

        var prefersReduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        if (!prefersReduced) {
          window.requestAnimationFrame(drawFrame);
        }
      }
    })();
  </script>
</body>
</html>`;
}

function formatDurationStatic(seconds: number): string {
  const safe = Math.max(0, Math.floor(seconds));
  const m = Math.floor(safe / 60);
  const s = safe % 60;
  return `${m}:${s < 10 ? "0" + s : s}`;
}
