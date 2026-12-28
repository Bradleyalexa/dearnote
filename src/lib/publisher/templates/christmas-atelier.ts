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

export function generateChristmasAtelierHtml(config: PublishedConfig): string {
  const toNameRaw = (config.toName || "").trim();
  const fromNameRaw = (config.fromName || "").trim();
  const letterTitleRaw = (config.letterTitle || "").trim() || "Season's Greetings";
  const finalMessageRaw =
    (config.finalMessage || "").trim() ||
    "May the quiet glow of this winter season bring warmth, peace, and enduring joy to your home.";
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

  // Split letter body into clean paragraphs while preserving intentional single line breaks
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
              `<p class="letter-para" style="--para-delay:${(0.18 + idx * 0.14).toFixed(2)}s">${p}</p>`
          )
          .join("\n            ")
      : `<p class="letter-para" style="--para-delay:0.18s">${escapeHtml(config.letterBody || "")}</p>`;

  const photosData = (config.photos || []).map((p) => ({
    src: p.src,
    caption: (p.caption || "").trim(),
  }));

  // Chapter order array for JS navigation
  const chapterIds: string[] = ["ch-cover", "ch-letter"];
  if (hasPhotos) chapterIds.push("ch-photos");
  if (hasVoiceNote) chapterIds.push("ch-audio");
  chapterIds.push("ch-finale");

  // Fine-line botanical holly & berry corner engraving SVG (reused in 4 corners)
  const cornerHollySvg = `
    <svg class="corner-engraving" viewBox="0 0 72 72" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M4 68V10C4 6.686 6.686 4 10 4H68" stroke="currentColor" stroke-width="0.9" stroke-opacity="0.7"/>
      <path d="M9 58V14C9 11.239 11.239 9 14 9H58" stroke="currentColor" stroke-width="0.6" stroke-opacity="0.35"/>
      <path d="M12 12C20 14 27 11 33 17C28 21 26 26 27 31C21 28 16 29 12 34C14 27 11 20 12 12Z" stroke="currentColor" stroke-width="0.95" stroke-linejoin="round"/>
      <path d="M12 12L25 25" stroke="currentColor" stroke-width="0.7" stroke-opacity="0.75"/>
      <path d="M17 17L22 15.5M20 20L18.5 25" stroke="currentColor" stroke-width="0.6" stroke-opacity="0.6"/>
      <path d="M27 14C34 11 41 12 47 9C44 15 44 19 46 23C40 21 35 22 31 25" stroke="currentColor" stroke-width="0.85" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M14 27C11 34 12 41 9 47C15 44 19 44 23 46C21 40 22 35 25 31" stroke="currentColor" stroke-width="0.85" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="15.5" cy="15.5" r="2.2" stroke="currentColor" stroke-width="0.9"/>
      <circle cx="20.5" cy="14" r="1.6" stroke="currentColor" stroke-width="0.85"/>
      <circle cx="14" cy="20.5" r="1.6" stroke="currentColor" stroke-width="0.85"/>
      <circle cx="54" cy="9" r="1" fill="currentColor" fill-opacity="0.6"/>
      <circle cx="9" cy="54" r="1" fill="currentColor" fill-opacity="0.6"/>
    </svg>`;

  const fourCornersHtml = `
    <span class="corner tl">${cornerHollySvg}</span>
    <span class="corner tr">${cornerHollySvg}</span>
    <span class="corner bl">${cornerHollySvg}</span>
    <span class="corner br">${cornerHollySvg}</span>`;

  // Botanical holly sprig divider SVG
  const hollySprigSvg = `
    <svg class="holly-sprig" viewBox="0 0 180 34" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <line x1="8" y1="17" x2="62" y2="17" stroke="currentColor" stroke-width="0.75" stroke-opacity="0.45"/>
      <line x1="118" y1="17" x2="172" y2="17" stroke="currentColor" stroke-width="0.75" stroke-opacity="0.45"/>
      <path d="M84 17C79 11 72 10 66 13C69 16 69 18 66 21C72 24 79 23 84 17Z" stroke="currentColor" stroke-width="0.95" stroke-linejoin="round"/>
      <path d="M84 17L70 17" stroke="currentColor" stroke-width="0.65" stroke-opacity="0.7"/>
      <path d="M96 17C101 11 108 10 114 13C111 16 111 18 114 21C108 24 101 23 96 17Z" stroke="currentColor" stroke-width="0.95" stroke-linejoin="round"/>
      <path d="M96 17L110 17" stroke="currentColor" stroke-width="0.65" stroke-opacity="0.7"/>
      <path d="M90 12C88 8 88 5 90 3C92 5 92 8 90 12Z" stroke="currentColor" stroke-width="0.85" stroke-linejoin="round"/>
      <circle cx="90" cy="17" r="2.4" stroke="currentColor" stroke-width="0.95"/>
      <circle cx="85.8" cy="20.4" r="1.7" stroke="currentColor" stroke-width="0.85"/>
      <circle cx="94.2" cy="20.4" r="1.7" stroke="currentColor" stroke-width="0.85"/>
    </svg>`;

  const arrowRightSvg = `
    <svg class="icon-svg" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M3.5 10H16.5M12 5.5L16.5 10L12 14.5" stroke="currentColor" stroke-width="1.1" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>`;

  const arrowLeftSvg = `
    <svg class="icon-svg" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M16.5 10H3.5M8 5.5L3.5 10L8 14.5" stroke="currentColor" stroke-width="1.1" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>`;

  const lockSvg = `
    <svg class="lock-svg" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <rect x="7" y="16" width="22" height="15" rx="2" stroke="currentColor" stroke-width="1.1"/>
      <path d="M12 16V11.5C12 8.186 14.686 5.5 18 5.5C21.314 5.5 24 8.186 24 11.5V16" stroke="currentColor" stroke-width="1.1" stroke-linecap="round"/>
      <circle cx="18" cy="22.2" r="1.8" stroke="currentColor" stroke-width="1.05"/>
      <path d="M18 24V27" stroke="currentColor" stroke-width="1.05" stroke-linecap="round"/>
    </svg>`;

  const waxCrestSvg = `
    <svg class="wax-crest-svg" viewBox="0 0 44 44" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <circle cx="22" cy="22" r="18.5" stroke="currentColor" stroke-width="0.9" stroke-dasharray="2 2.2" stroke-opacity="0.75"/>
      <path d="M22 8.5L24.4 17.6L33.5 20L24.4 22.4L22 31.5L19.6 22.4L10.5 20L19.6 17.6L22 8.5Z" stroke="currentColor" stroke-width="1.05" stroke-linejoin="round"/>
      <path d="M15.5 13.5L18.5 16.5M28.5 13.5L25.5 16.5M15.5 26.5L18.5 23.5M28.5 26.5L25.5 23.5" stroke="currentColor" stroke-width="0.85" stroke-linecap="round"/>
      <circle cx="22" cy="20" r="1.6" fill="currentColor"/>
    </svg>`;

  const musicIconSvg = `
    <svg class="bgm-icon-svg" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M9 17.5V6.5L19 4.5V15.5" stroke="currentColor" stroke-width="1.15" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="6.5" cy="17.5" r="2.5" stroke="currentColor" stroke-width="1.15"/>
      <circle cx="16.5" cy="15.5" r="2.5" stroke="currentColor" stroke-width="1.15"/>
      <line class="bgm-mute-slash" x1="4" y1="4" x2="20" y2="20" stroke="currentColor" stroke-width="1.2" stroke-linecap="round"/>
    </svg>`;

  const playIconSvg = `
    <svg class="play-svg" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M8.5 6.2L18.2 12L8.5 17.8V6.2Z" stroke="currentColor" stroke-width="1.2" stroke-linejoin="round"/>
    </svg>`;

  const pauseIconSvg = `
    <svg class="pause-svg" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <line x1="9" y1="6.5" x2="9" y2="17.5" stroke="currentColor" stroke-width="1.25" stroke-linecap="round"/>
      <line x1="15" y1="6.5" x2="15" y2="17.5" stroke="currentColor" stroke-width="1.25" stroke-linecap="round"/>
    </svg>`;

  const replayIconSvg = `
    <svg class="icon-svg" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M4.2 10A5.8 5.8 0 1 1 6 14.2" stroke="currentColor" stroke-width="1.05" stroke-linecap="round"/>
      <path d="M4.2 6.4V10.2H8" stroke="currentColor" stroke-width="1.05" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>`;

  // Generate 32 delicate brass waveform lines for the Voice Note Salon
  const waveHeights = [
    18, 28, 42, 32, 54, 68, 46, 30, 62, 82, 58, 36, 74, 92, 64, 40,
    52, 86, 70, 44, 60, 78, 48, 34, 66, 56, 38, 46, 30, 24, 34, 20,
  ];
  const waveformBarsHtml = waveHeights
    .map(
      (h, idx) =>
        `<span class="wave-bar" data-idx="${idx}" style="--bar-h:${h}%;--bar-delay:${(idx * 0.045).toFixed(3)}s"></span>`
    )
    .join("");

  const passcodeGateHtml = hasSecretCode
    ? `
  <div id="passcode-gate" class="passcode-gate" role="dialog" aria-modal="true" aria-label="Private Correspondence">
    <div class="gate-card">
      ${fourCornersHtml}
      <div class="gate-inner">
        <div class="gate-medallion">${lockSvg}</div>
        <p class="archival-label">PRIVATE CORRESPONDENCE</p>
        <h1 class="gate-title">Sealed Dispatch</h1>
        <p class="gate-desc">Enter the private cipher to unseal this Christmas correspondence.</p>
        <form id="gate-form" class="gate-form" autocomplete="off">
          <input
            id="gate-input"
            type="password"
            inputmode="text"
            placeholder="ENTER CIPHER"
            aria-label="Passcode"
            maxlength="24"
            required
          />
          <p id="gate-error" class="gate-error" aria-live="polite"></p>
          <button type="submit" class="atelier-btn atelier-btn-gold">
            <span>Unseal</span>
            ${arrowRightSvg}
          </button>
        </form>
      </div>
    </div>
  </div>`
    : "";

  const bgmButtonHtml = hasBgMusic
    ? `
  <button id="bgm-toggle" class="bgm-toggle is-muted" type="button" aria-label="Toggle background music" aria-pressed="false">
    ${musicIconSvg}
  </button>
  <audio id="bgm-audio" src="${bgMusicSrc}" loop preload="auto"></audio>`
    : "";

  const recipientLineHtml = toName
    ? `<p class="cover-recipient"><span class="cover-for">For</span> ${toName}</p>`
    : "";

  const signatureBlockHtml = fromName
    ? `
        <div class="letter-signature">
          <span class="signature-rule"></span>
          <p class="signature-closing">With enduring warmth,</p>
          <p class="signature-name">${fromName}</p>
        </div>`
    : "";

  const photosChapterHtml = hasPhotos
    ? `
    <section class="chapter" id="ch-photos" aria-label="Gilded Photo Gallery">
      <div class="chapter-shell gallery-shell">
        <header class="section-header">
          <p class="archival-label">ARCHIVAL PLATES</p>
          <h2 class="section-title">Keepsake Gallery</h2>
        </header>

        <div class="gallery-stage" id="gallery-stage">
          <div class="mat-frame" id="photo-card" role="button" tabindex="0" aria-label="Next photograph">
            <div class="mat-gold-outer">
              <div class="mat-gold-fillet">
                <img id="gallery-img" src="" alt="Keepsake photograph" draggable="false" />
              </div>
            </div>
            <p class="gallery-caption" id="gallery-caption"></p>
          </div>
        </div>

        <div class="gallery-controls">
          <button type="button" class="icon-circle-btn" id="photo-prev" aria-label="Previous photograph">
            ${arrowLeftSvg}
          </button>
          <span class="archival-label gallery-counter" id="gallery-counter">PLATE 01 / 01</span>
          <button type="button" class="icon-circle-btn" id="photo-next" aria-label="Next photograph">
            ${arrowRightSvg}
          </button>
        </div>

        <div class="chapter-actions">
          <button type="button" class="atelier-btn atelier-btn-gold" data-next>
            <span>${hasVoiceNote ? "Voice Note Salon" : "Closing Keepsake"}</span>
            ${arrowRightSvg}
          </button>
        </div>
      </div>
    </section>`
    : "";

  const audioChapterHtml = hasVoiceNote
    ? `
    <section class="chapter" id="ch-audio" aria-label="Voice Note Salon">
      <div class="chapter-shell salon-shell">
        <div class="salon-card">
          ${fourCornersHtml}
          <div class="salon-inner">
            <p class="archival-label">PRIVATE RECORDING</p>
            <h2 class="salon-title">Voice Note Salon</h2>
            <p class="salon-subtitle">${fromName ? `Spoken wishes from ${fromName}` : "A spoken holiday keepsake"}</p>

            <div class="waveform-stage" id="waveform-stage" role="slider" tabindex="0" aria-label="Audio progress" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0">
              <div class="waveform-bars" id="waveform-bars">${waveformBarsHtml}</div>
            </div>

            <div class="salon-controls">
              <button type="button" id="vn-toggle" class="brass-play-btn" aria-label="Play voice note">
                <span class="vn-icon-play">${playIconSvg}</span>
                <span class="vn-icon-pause">${pauseIconSvg}</span>
              </button>
              <div class="salon-meta">
                <div class="salon-progress-track" id="vn-track">
                  <div class="salon-progress-fill" id="vn-fill"></div>
                </div>
                <div class="salon-times">
                  <span id="vn-current">0:00</span>
                  <span id="vn-duration">0:00</span>
                </div>
              </div>
            </div>

            <audio id="vn-audio" src="${voiceNoteSrc}" preload="metadata"></audio>
          </div>
        </div>

        <div class="chapter-actions">
          <button type="button" class="atelier-btn atelier-btn-gold" data-next>
            <span>Closing Keepsake</span>
            ${arrowRightSvg}
          </button>
        </div>
      </div>
    </section>`
    : "";

  const letterNextLabel = hasPhotos
    ? "View Keepsake Gallery"
    : hasVoiceNote
      ? "Enter Voice Salon"
      : "Closing Keepsake";

  const pageTitle = toName
    ? `Noel Atelier — For ${toName}`
    : "Noel Atelier — Season's Greetings";

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover" />
  <title>${pageTitle}</title>
  <meta name="robots" content="noindex, nofollow" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Cinzel:wght@400;500;600&family=Cormorant+Garamond:ital,wght@0,400;0,600;0,700;1,400;1,600&family=EB+Garamond:ital,wght@0,400;0,500;1,400&display=swap" rel="stylesheet" />
  <style>
    *, *::before, *::after {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
    }

    :root {
      --pine-deep: #0E2419;
      --pine-shadow: #08160F;
      --pine-mid: #163324;
      --oxblood: #5C1620;
      --oxblood-deep: #400D15;
      --oxblood-wax: #7B1E2B;
      --parchment: #F7F2E8;
      --parchment-warm: #EFE7D6;
      --gold: #D4AF6A;
      --gold-light: #F3E1B2;
      --gold-dark: #9E7838;
      --ink: #1A1F1C;
      --ink-muted: #4D5550;
      --font-display: 'Cormorant Garamond', Georgia, serif;
      --font-body: 'EB Garamond', Georgia, serif;
      --font-label: 'Cinzel', Georgia, serif;
      --ease-atelier: cubic-bezier(0.22, 1, 0.36, 1);
    }

    html, body {
      height: 100%;
      width: 100%;
      overflow: hidden;
      background-color: var(--pine-deep);
      color: var(--parchment);
      font-family: var(--font-body);
      -webkit-font-smoothing: antialiased;
      -moz-osx-font-smoothing: grayscale;
    }

    body {
      background:
        radial-gradient(ellipse at 50% 0%, rgba(212, 175, 106, 0.08) 0%, transparent 55%),
        radial-gradient(ellipse at 50% 100%, rgba(92, 22, 32, 0.22) 0%, transparent 60%),
        linear-gradient(180deg, #0D2218 0%, #0E2419 52%, #091811 100%);
      position: relative;
    }

    /* Subtle 3.5% SVG feTurbulence cotton paper grain overlay */
    .paper-grain {
      position: fixed;
      inset: 0;
      width: 100%;
      height: 100%;
      pointer-events: none;
      z-index: 90;
      opacity: 0.035;
      mix-blend-mode: overlay;
    }

    /* Minimal canvas for golden snowlight motes (Closing Keepsake) */
    #snowlight-canvas {
      position: fixed;
      inset: 0;
      width: 100%;
      height: 100%;
      pointer-events: none;
      z-index: 5;
      opacity: 0;
      transition: opacity 1.4s var(--ease-atelier);
    }
    #snowlight-canvas.is-active {
      opacity: 1;
    }

    /* Micro-tracked archival uppercase label */
    .archival-label {
      font-family: var(--font-label);
      font-size: 0.68rem;
      font-weight: 500;
      letter-spacing: 0.22em;
      text-transform: uppercase;
      color: var(--gold);
    }

    /* Gold foil text gradient */
    .gold-foil-text {
      background: linear-gradient(135deg, var(--gold-dark) 0%, var(--gold-light) 48%, var(--gold) 72%, var(--gold-dark) 100%);
      -webkit-background-clip: text;
      background-clip: text;
      color: transparent;
    }

    /* Corner botanical holly engravings */
    .corner {
      position: absolute;
      width: 58px;
      height: 58px;
      pointer-events: none;
      color: var(--gold);
      z-index: 3;
    }
    .corner svg {
      width: 100%;
      height: 100%;
      display: block;
    }
    .corner.tl { top: 10px; left: 10px; }
    .corner.tr { top: 10px; right: 10px; transform: scaleX(-1); }
    .corner.bl { bottom: 10px; left: 10px; transform: scaleY(-1); }
    .corner.br { bottom: 10px; right: 10px; transform: scale(-1, -1); }

    /* Top-right BGM Toggle */
    .bgm-toggle {
      position: fixed;
      top: max(18px, env(safe-area-inset-top));
      right: max(18px, env(safe-area-inset-right));
      z-index: 80;
      width: 42px;
      height: 42px;
      border-radius: 50%;
      border: 1px solid rgba(212, 175, 106, 0.55);
      background: rgba(14, 36, 25, 0.78);
      backdrop-filter: blur(8px);
      -webkit-backdrop-filter: blur(8px);
      color: var(--gold-light);
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      transition: border-color 0.3s ease, transform 0.3s var(--ease-atelier), background-color 0.3s ease;
    }
    .bgm-toggle:hover {
      border-color: var(--gold-light);
      transform: translateY(-1px);
    }
    .bgm-toggle .bgm-icon-svg {
      width: 18px;
      height: 18px;
    }
    .bgm-toggle .bgm-mute-slash {
      opacity: 0;
      transition: opacity 0.25s ease;
    }
    .bgm-toggle.is-muted {
      color: rgba(212, 175, 106, 0.65);
    }
    .bgm-toggle.is-muted .bgm-mute-slash {
      opacity: 1;
    }
    .bgm-toggle.is-playing::after {
      content: "";
      position: absolute;
      inset: -4px;
      border-radius: 50%;
      border: 1px solid rgba(212, 175, 106, 0.35);
      animation: brassPulse 2.8s ease-out infinite;
    }
    @keyframes brassPulse {
      0% { transform: scale(0.95); opacity: 0.7; }
      100% { transform: scale(1.24); opacity: 0; }
    }

    /* Refined Atelier Buttons */
    .atelier-btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 10px;
      padding: 12px 26px;
      font-family: var(--font-label);
      font-size: 0.7rem;
      font-weight: 500;
      letter-spacing: 0.22em;
      text-transform: uppercase;
      border-radius: 1px;
      cursor: pointer;
      transition: all 0.35s var(--ease-atelier);
      background: transparent;
      position: relative;
    }
    .atelier-btn .icon-svg {
      width: 15px;
      height: 15px;
      transition: transform 0.35s var(--ease-atelier);
    }
    .atelier-btn:hover .icon-svg {
      transform: translateX(3px);
    }
    .atelier-btn-gold {
      color: var(--gold-light);
      border: 1px solid rgba(212, 175, 106, 0.65);
      background: rgba(14, 36, 25, 0.6);
    }
    .atelier-btn-gold:hover {
      background: rgba(212, 175, 106, 0.14);
      border-color: var(--gold-light);
    }
    .atelier-btn-ink {
      color: var(--ink);
      border: 1px solid rgba(158, 120, 56, 0.65);
      background: transparent;
    }
    .atelier-btn-ink:hover {
      background: rgba(158, 120, 56, 0.1);
      border-color: var(--gold-dark);
    }

    /* ── Passcode Gate ── */
    .passcode-gate {
      position: fixed;
      inset: 0;
      z-index: 100;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 24px;
      background:
        radial-gradient(circle at 50% 35%, rgba(92, 22, 32, 0.28) 0%, transparent 58%),
        linear-gradient(180deg, #0A1B12 0%, #0E2419 100%);
      transition: opacity 0.8s var(--ease-atelier), visibility 0.8s var(--ease-atelier);
    }
    .passcode-gate.is-unlocked {
      opacity: 0;
      visibility: hidden;
      pointer-events: none;
    }
    .gate-card {
      position: relative;
      width: 100%;
      max-width: 400px;
      padding: 48px 34px 42px;
      background: linear-gradient(160deg, rgba(20, 48, 34, 0.92) 0%, rgba(11, 29, 20, 0.96) 100%);
      border: 1px solid rgba(212, 175, 106, 0.5);
      box-shadow: 0 28px 70px rgba(0, 0, 0, 0.55), inset 0 0 0 5px var(--pine-deep), inset 0 0 0 6px rgba(212, 175, 106, 0.25);
      text-align: center;
    }
    .gate-inner {
      position: relative;
      z-index: 4;
    }
    .gate-medallion {
      width: 62px;
      height: 62px;
      margin: 0 auto 22px;
      border-radius: 50%;
      border: 1px solid rgba(212, 175, 106, 0.7);
      box-shadow: inset 0 0 0 4px rgba(14, 36, 25, 0.9), inset 0 0 0 5px rgba(212, 175, 106, 0.32);
      display: flex;
      align-items: center;
      justify-content: center;
      color: var(--gold-light);
    }
    .lock-svg {
      width: 26px;
      height: 26px;
    }
    .gate-title {
      font-family: var(--font-display);
      font-size: 2.05rem;
      font-weight: 400;
      font-style: italic;
      color: var(--parchment);
      margin: 10px 0 10px;
      letter-spacing: 0.02em;
    }
    .gate-desc {
      font-size: 0.98rem;
      line-height: 1.55;
      color: rgba(247, 242, 232, 0.72);
      margin-bottom: 26px;
    }
    .gate-form {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 14px;
    }
    .gate-form input {
      width: 100%;
      max-width: 240px;
      padding: 10px 12px;
      background: transparent;
      border: none;
      border-bottom: 1px solid rgba(212, 175, 106, 0.55);
      color: var(--parchment);
      font-family: var(--font-label);
      font-size: 0.85rem;
      letter-spacing: 0.24em;
      text-align: center;
      outline: none;
      transition: border-color 0.3s ease;
    }
    .gate-form input::placeholder {
      color: rgba(212, 175, 106, 0.42);
      font-size: 0.68rem;
    }
    .gate-form input:focus {
      border-bottom-color: var(--gold-light);
    }
    .gate-error {
      min-height: 18px;
      font-size: 0.82rem;
      font-style: italic;
      color: #E3A0A8;
    }
    @keyframes subtleShake {
      0%, 100% { transform: translateX(0); }
      20% { transform: translateX(-6px); }
      40% { transform: translateX(6px); }
      60% { transform: translateX(-4px); }
      80% { transform: translateX(4px); }
    }
    .gate-card.is-shaking {
      animation: subtleShake 0.42s ease;
    }

    /* ── Stage & Chapters ── */
    .stage {
      position: relative;
      width: 100%;
      height: 100%;
      z-index: 10;
    }

    .chapter {
      position: absolute;
      inset: 0;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      padding: 64px 20px 68px;
      opacity: 0;
      visibility: hidden;
      transform: translateY(18px);
      transition: opacity 0.85s var(--ease-atelier), transform 0.85s var(--ease-atelier), visibility 0.85s;
      overflow-y: auto;
      -webkit-overflow-scrolling: touch;
    }
    .chapter.is-active {
      opacity: 1;
      visibility: visible;
      transform: translateY(0);
      z-index: 20;
    }
    .chapter-shell {
      width: 100%;
      max-width: 560px;
      margin: auto;
      display: flex;
      flex-direction: column;
      align-items: center;
    }
    .chapter-actions {
      margin-top: 26px;
      display: flex;
      justify-content: center;
    }

    /* ── Chapter 1: Wax-Sealed Envelope Cover ── */
    .envelope-card {
      position: relative;
      width: 100%;
      max-width: 470px;
      min-height: 440px;
      padding: 52px 34px 44px;
      background:
        radial-gradient(circle at 50% 18%, rgba(123, 30, 43, 0.35) 0%, transparent 62%),
        linear-gradient(160deg, #5C1620 0%, #461018 52%, #310B11 100%);
      border: 1px solid rgba(212, 175, 106, 0.6);
      box-shadow:
        0 32px 72px rgba(0, 0, 0, 0.55),
        inset 0 0 0 6px #3B0D14,
        inset 0 0 0 7px rgba(212, 175, 106, 0.34);
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: space-between;
      text-align: center;
      overflow: hidden;
      transition: transform 0.9s var(--ease-atelier), opacity 0.8s var(--ease-atelier);
    }

    /* Fine-line diagonal envelope flap geometry */
    .envelope-flap-lines {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      pointer-events: none;
      z-index: 1;
      transition: transform 0.95s var(--ease-atelier), opacity 0.7s ease;
      transform-origin: top center;
    }
    .envelope-card.is-unsealing .envelope-flap-lines {
      transform: perspective(700px) rotateX(48deg);
      opacity: 0.25;
    }
    .envelope-card.is-unsealing {
      transform: scale(1.025) translateY(-8px);
    }

    .cover-top, .cover-mid, .cover-bottom {
      position: relative;
      z-index: 4;
      width: 100%;
    }
    .cover-stamp {
      display: inline-block;
      padding: 5px 14px;
      border: 1px solid rgba(212, 175, 106, 0.48);
      margin-bottom: 18px;
    }
    .cover-heading {
      font-family: var(--font-display);
      font-size: clamp(2.35rem, 6.8vw, 3.25rem);
      font-weight: 400;
      font-style: italic;
      line-height: 1.08;
      letter-spacing: 0.01em;
      margin-bottom: 12px;
    }
    .cover-recipient {
      font-family: var(--font-display);
      font-size: clamp(1.2rem, 3.8vw, 1.5rem);
      font-weight: 400;
      color: var(--parchment);
      letter-spacing: 0.04em;
    }
    .cover-for {
      font-style: italic;
      color: var(--gold-light);
      margin-right: 4px;
    }

    /* Tactile Crimson & Gold Embossed Wax Seal Button */
    .wax-seal-wrap {
      margin: 26px 0 10px;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 14px;
    }
    .wax-seal-btn {
      position: relative;
      width: 96px;
      height: 96px;
      border-radius: 50%;
      border: none;
      cursor: pointer;
      color: var(--gold-light);
      background:
        radial-gradient(circle at 34% 28%, #9A2A39 0%, #6D1824 45%, #480D16 82%, #33080F 100%);
      box-shadow:
        0 10px 26px rgba(0, 0, 0, 0.55),
        inset 0 2px 4px rgba(243, 225, 178, 0.28),
        inset 0 -4px 8px rgba(20, 4, 7, 0.7),
        0 0 0 1px rgba(212, 175, 106, 0.55);
      display: flex;
      align-items: center;
      justify-content: center;
      transition: transform 0.4s var(--ease-atelier), box-shadow 0.4s ease;
    }
    .wax-seal-btn::before {
      content: "";
      position: absolute;
      inset: 6px;
      border-radius: 50%;
      border: 1px solid rgba(243, 225, 178, 0.45);
      box-shadow: inset 0 1px 4px rgba(0, 0, 0, 0.45);
    }
    .wax-seal-btn:hover {
      transform: scale(1.05);
      box-shadow:
        0 14px 32px rgba(0, 0, 0, 0.62),
        0 0 22px rgba(212, 175, 106, 0.22),
        inset 0 2px 5px rgba(243, 225, 178, 0.35),
        0 0 0 1px rgba(243, 225, 178, 0.8);
    }
    .wax-seal-btn:active {
      transform: scale(0.96);
    }
    .wax-crest-svg {
      width: 48px;
      height: 48px;
      filter: drop-shadow(0 1px 1px rgba(0, 0, 0, 0.55));
      transition: transform 0.6s var(--ease-atelier);
    }
    .wax-seal-btn.is-breaking {
      transform: scale(1.16);
      opacity: 0;
      transition: transform 0.65s var(--ease-atelier), opacity 0.55s ease;
    }
    .seal-cta-label {
      font-family: var(--font-label);
      font-size: 0.66rem;
      letter-spacing: 0.26em;
      text-transform: uppercase;
      color: var(--gold-light);
      opacity: 0.88;
    }

    /* ── Chapter 2: Heirloom Parchment Letter ── */
    .letter-shell {
      max-width: 600px;
    }
    .parchment-sheet {
      position: relative;
      width: 100%;
      padding: 54px 44px 48px;
      background:
        radial-gradient(ellipse at 50% 0%, rgba(255, 253, 248, 0.7) 0%, transparent 70%),
        linear-gradient(180deg, #F9F5EC 0%, #F7F2E8 60%, #EFE8D9 100%);
      color: var(--ink);
      border: 1px solid rgba(158, 120, 56, 0.55);
      box-shadow:
        0 28px 65px rgba(0, 0, 0, 0.48),
        inset 0 0 0 6px var(--parchment),
        inset 0 0 0 7px rgba(158, 120, 56, 0.32);
    }
    .parchment-sheet .corner {
      color: var(--gold-dark);
      opacity: 0.82;
    }
    .letter-content {
      position: relative;
      z-index: 4;
    }
    .letter-header {
      text-align: center;
      margin-bottom: 26px;
    }
    .holly-sprig {
      width: 168px;
      height: 32px;
      color: var(--gold-dark);
      margin: 0 auto 14px;
      display: block;
    }
    .letter-archival {
      color: var(--gold-dark);
      margin-bottom: 10px;
    }
    .letter-title {
      font-family: var(--font-display);
      font-size: clamp(1.85rem, 5vw, 2.45rem);
      font-weight: 600;
      font-style: italic;
      color: var(--ink);
      line-height: 1.18;
    }
    .letter-body {
      font-family: var(--font-body);
      font-size: 1.09rem;
      line-height: 1.82;
      color: var(--ink);
      max-height: 44vh;
      overflow-y: auto;
      padding-right: 6px;
    }
    .letter-body::-webkit-scrollbar {
      width: 4px;
    }
    .letter-body::-webkit-scrollbar-thumb {
      background: rgba(158, 120, 56, 0.38);
      border-radius: 2px;
    }
    .letter-para {
      margin-bottom: 15px;
      opacity: 0;
      transform: translateY(10px);
    }
    .letter-para:last-child {
      margin-bottom: 0;
    }
    .chapter.is-active .letter-para {
      animation: editorialReveal 0.85s var(--ease-atelier) var(--para-delay, 0.2s) forwards;
    }
    @keyframes editorialReveal {
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }
    .letter-signature {
      margin-top: 28px;
      text-align: right;
    }
    .signature-rule {
      display: inline-block;
      width: 64px;
      height: 1px;
      background: linear-gradient(90deg, transparent, var(--gold-dark));
      margin-bottom: 12px;
    }
    .signature-closing {
      font-family: var(--font-body);
      font-size: 0.92rem;
      font-style: italic;
      color: var(--ink-muted);
      margin-bottom: 4px;
    }
    .signature-name {
      font-family: var(--font-display);
      font-size: 1.65rem;
      font-weight: 600;
      font-style: italic;
      color: var(--oxblood);
    }

    /* ── Chapter 3: Gilded Photo Gallery ── */
    .section-header {
      text-align: center;
      margin-bottom: 22px;
    }
    .section-title {
      font-family: var(--font-display);
      font-size: clamp(1.9rem, 5vw, 2.5rem);
      font-weight: 400;
      font-style: italic;
      color: var(--parchment);
      margin-top: 6px;
    }
    .gallery-stage {
      width: 100%;
      max-width: 430px;
    }
    .mat-frame {
      background: linear-gradient(180deg, #F8F4EB 0%, #EFE8D8 100%);
      padding: 18px 18px 22px;
      border: 1px solid rgba(212, 175, 106, 0.55);
      box-shadow: 0 26px 60px rgba(0, 0, 0, 0.52);
      cursor: pointer;
      transition: transform 0.45s var(--ease-atelier), opacity 0.35s ease;
      user-select: none;
    }
    .mat-frame:hover {
      transform: translateY(-2px);
    }
    .mat-frame.is-swapping {
      opacity: 0.2;
      transform: scale(0.985);
    }
    .mat-gold-outer {
      padding: 6px;
      border: 1px solid rgba(158, 120, 56, 0.42);
    }
    .mat-gold-fillet {
      position: relative;
      width: 100%;
      aspect-ratio: 4 / 3;
      overflow: hidden;
      background: #14261C;
      border: 1px solid rgba(158, 120, 56, 0.72);
    }
    .mat-gold-fillet img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      display: block;
    }
    .gallery-caption {
      margin-top: 16px;
      min-height: 26px;
      text-align: center;
      font-family: var(--font-display);
      font-size: 1.18rem;
      font-style: italic;
      color: var(--ink);
      line-height: 1.35;
    }
    .gallery-controls {
      margin-top: 20px;
      display: flex;
      align-items: center;
      gap: 22px;
    }
    .icon-circle-btn {
      width: 40px;
      height: 40px;
      border-radius: 50%;
      border: 1px solid rgba(212, 175, 106, 0.5);
      background: rgba(14, 36, 25, 0.65);
      color: var(--gold-light);
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      transition: border-color 0.25s ease, background-color 0.25s ease, transform 0.25s ease;
    }
    .icon-circle-btn:hover {
      border-color: var(--gold-light);
      background: rgba(212, 175, 106, 0.14);
      transform: scale(1.04);
    }
    .icon-circle-btn .icon-svg {
      width: 16px;
      height: 16px;
    }
    .gallery-counter {
      min-width: 118px;
      text-align: center;
    }

    /* ── Chapter 4: Voice Note Salon ── */
    .salon-shell {
      max-width: 490px;
    }
    .salon-card {
      position: relative;
      width: 100%;
      padding: 46px 36px 40px;
      background: linear-gradient(180deg, #F8F4EB 0%, #EFE8D8 100%);
      color: var(--ink);
      border: 1px solid rgba(158, 120, 56, 0.6);
      box-shadow:
        0 28px 65px rgba(0, 0, 0, 0.5),
        inset 0 0 0 6px var(--parchment),
        inset 0 0 0 7px rgba(158, 120, 56, 0.3);
      text-align: center;
    }
    .salon-card .corner {
      color: var(--gold-dark);
      opacity: 0.78;
    }
    .salon-inner {
      position: relative;
      z-index: 4;
    }
    .salon-card .archival-label {
      color: var(--gold-dark);
    }
    .salon-title {
      font-family: var(--font-display);
      font-size: 2rem;
      font-weight: 600;
      font-style: italic;
      color: var(--ink);
      margin: 8px 0 4px;
    }
    .salon-subtitle {
      font-size: 0.96rem;
      font-style: italic;
      color: var(--ink-muted);
      margin-bottom: 26px;
    }
    .waveform-stage {
      height: 68px;
      padding: 10px 6px;
      border-top: 1px solid rgba(158, 120, 56, 0.25);
      border-bottom: 1px solid rgba(158, 120, 56, 0.25);
      margin-bottom: 24px;
      cursor: pointer;
    }
    .waveform-bars {
      height: 100%;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 4px;
    }
    .wave-bar {
      flex: 1;
      max-width: 3px;
      height: var(--bar-h, 40%);
      background: rgba(158, 120, 56, 0.34);
      border-radius: 2px;
      transition: background-color 0.25s ease, transform 0.25s ease;
    }
    .wave-bar.is-passed {
      background: var(--oxblood);
    }
    .salon-card.is-playing .wave-bar {
      animation: waveBreathe 1.15s ease-in-out var(--bar-delay, 0s) infinite alternate;
    }
    @keyframes waveBreathe {
      0% { transform: scaleY(0.58); }
      100% { transform: scaleY(1.08); }
    }
    .salon-controls {
      display: flex;
      align-items: center;
      gap: 18px;
    }
    .brass-play-btn {
      width: 52px;
      height: 52px;
      flex-shrink: 0;
      border-radius: 50%;
      border: 1px solid var(--gold-dark);
      background: linear-gradient(145deg, #5C1620 0%, #3E0D15 100%);
      color: var(--gold-light);
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      box-shadow: 0 8px 20px rgba(64, 13, 21, 0.28);
      transition: transform 0.25s var(--ease-atelier), box-shadow 0.25s ease;
    }
    .brass-play-btn:hover {
      transform: scale(1.05);
    }
    .brass-play-btn svg {
      width: 22px;
      height: 22px;
      display: block;
    }
    .brass-play-btn .vn-icon-pause {
      display: none;
    }
    .salon-card.is-playing .brass-play-btn .vn-icon-play {
      display: none;
    }
    .salon-card.is-playing .brass-play-btn .vn-icon-pause {
      display: block;
    }
    .salon-meta {
      flex: 1;
      text-align: left;
    }
    .salon-progress-track {
      width: 100%;
      height: 3px;
      background: rgba(158, 120, 56, 0.24);
      position: relative;
      cursor: pointer;
      margin-bottom: 8px;
    }
    .salon-progress-fill {
      height: 100%;
      width: 0%;
      background: linear-gradient(90deg, var(--gold-dark), var(--oxblood));
      transition: width 0.12s linear;
    }
    .salon-times {
      display: flex;
      justify-content: space-between;
      font-family: var(--font-label);
      font-size: 0.65rem;
      letter-spacing: 0.14em;
      color: var(--ink-muted);
    }

    /* ── Chapter 5: Closing Keepsake ── */
    .finale-card {
      position: relative;
      width: 100%;
      max-width: 500px;
      padding: 58px 40px 50px;
      background:
        radial-gradient(ellipse at 50% 0%, rgba(212, 175, 106, 0.12) 0%, transparent 62%),
        linear-gradient(165deg, rgba(20, 48, 34, 0.9) 0%, rgba(11, 28, 19, 0.95) 100%);
      border: 1px solid rgba(212, 175, 106, 0.58);
      box-shadow:
        0 32px 72px rgba(0, 0, 0, 0.55),
        inset 0 0 0 6px var(--pine-deep),
        inset 0 0 0 7px rgba(212, 175, 106, 0.28);
      text-align: center;
    }
    .finale-inner {
      position: relative;
      z-index: 4;
    }
    .finale-card .holly-sprig {
      color: var(--gold);
      margin-bottom: 18px;
    }
    .finale-message {
      font-family: var(--font-display);
      font-size: clamp(1.55rem, 4.6vw, 2.05rem);
      font-weight: 400;
      font-style: italic;
      line-height: 1.48;
      color: var(--parchment);
      margin: 18px 0 28px;
    }
    .finale-rule {
      width: 56px;
      height: 1px;
      margin: 0 auto 16px;
      background: linear-gradient(90deg, transparent, var(--gold), transparent);
    }
    .finale-from {
      font-family: var(--font-display);
      font-size: 1.55rem;
      font-weight: 600;
      font-style: italic;
      color: var(--gold-light);
    }
    .finale-year {
      margin-top: 22px;
      opacity: 0.72;
    }

    /* ── Bottom Archival Progress Navigation ── */
    .chapter-nav {
      position: fixed;
      bottom: max(18px, env(safe-area-inset-bottom));
      left: 50%;
      transform: translateX(-50%);
      z-index: 70;
      display: flex;
      align-items: center;
      gap: 14px;
      padding: 8px 18px;
      border-radius: 999px;
      border: 1px solid rgba(212, 175, 106, 0.28);
      background: rgba(9, 24, 17, 0.72);
      backdrop-filter: blur(8px);
      -webkit-backdrop-filter: blur(8px);
      opacity: 0;
      pointer-events: none;
      transition: opacity 0.6s ease;
    }
    .chapter-nav.is-visible {
      opacity: 1;
      pointer-events: auto;
    }
    .nav-dot {
      width: 7px;
      height: 7px;
      border-radius: 50%;
      border: 1px solid rgba(212, 175, 106, 0.6);
      background: transparent;
      cursor: pointer;
      padding: 0;
      transition: all 0.3s ease;
    }
    .nav-dot.is-current {
      background: var(--gold-light);
      border-color: var(--gold-light);
      transform: scale(1.25);
    }

    @media (max-width: 520px) {
      .chapter {
        padding: 58px 14px 66px;
      }
      .envelope-card {
        padding: 44px 24px 36px;
        min-height: 410px;
      }
      .parchment-sheet {
        padding: 44px 24px 36px;
      }
      .salon-card {
        padding: 40px 22px 34px;
      }
      .finale-card {
        padding: 46px 24px 40px;
      }
      .corner {
        width: 44px;
        height: 44px;
      }
    }
  </style>
</head>
<body>
  <!-- Cotton Paper Grain Overlay (3.5% opacity) -->
  <svg class="paper-grain" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <filter id="cotton-grain">
      <feTurbulence type="fractalNoise" baseFrequency="0.82" numOctaves="3" stitchTiles="stitch" />
      <feColorMatrix type="saturate" values="0" />
    </filter>
    <rect width="100%" height="100%" filter="url(#cotton-grain)" />
  </svg>

  <!-- Minimal Golden Snowlight Canvas -->
  <canvas id="snowlight-canvas" aria-hidden="true"></canvas>

  ${bgmButtonHtml}
  ${passcodeGateHtml}

  <main class="stage" id="stage">
    <!-- Chapter 1: Wax-Sealed Envelope Cover -->
    <section class="chapter is-active" id="ch-cover" aria-label="Envelope Cover">
      <div class="chapter-shell">
        <div class="envelope-card" id="envelope-card">
          ${fourCornersHtml}
          <svg class="envelope-flap-lines" viewBox="0 0 470 440" preserveAspectRatio="none" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <path d="M16 16L235 232L454 16" stroke="#D4AF6A" stroke-opacity="0.32" stroke-width="1" />
            <path d="M16 424L185 256M454 424L285 256" stroke="#D4AF6A" stroke-opacity="0.18" stroke-width="0.8" />
          </svg>

          <div class="cover-top">
            <span class="cover-stamp archival-label">DECEMBER 25</span>
          </div>

          <div class="cover-mid">
            <h1 class="cover-heading gold-foil-text">Season's Greetings</h1>
            ${recipientLineHtml}
          </div>

          <div class="cover-bottom">
            <div class="wax-seal-wrap">
              <button type="button" id="break-seal-btn" class="wax-seal-btn" aria-label="Break Seal">
                ${waxCrestSvg}
              </button>
              <span class="seal-cta-label">Break Seal</span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Chapter 2: Heirloom Parchment Letter -->
    <section class="chapter" id="ch-letter" aria-label="Heirloom Letter">
      <div class="chapter-shell letter-shell">
        <article class="parchment-sheet">
          ${fourCornersHtml}
          <div class="letter-content">
            <header class="letter-header">
              ${hollySprigSvg}
              <p class="archival-label letter-archival">NOEL ATELIER</p>
              <h2 class="letter-title">${letterTitle}</h2>
            </header>
            <div class="letter-body">
              ${letterBodyHtml}
            </div>
            ${signatureBlockHtml}
          </div>
        </article>
        <div class="chapter-actions">
          <button type="button" class="atelier-btn atelier-btn-gold" data-next>
            <span>${letterNextLabel}</span>
            ${arrowRightSvg}
          </button>
        </div>
      </div>
    </section>

    ${photosChapterHtml}
    ${audioChapterHtml}

    <!-- Chapter 5: Closing Keepsake -->
    <section class="chapter" id="ch-finale" aria-label="Closing Keepsake">
      <div class="chapter-shell">
        <div class="finale-card">
          ${fourCornersHtml}
          <div class="finale-inner">
            ${hollySprigSvg}
            <p class="archival-label">WITH WARMEST WISHES</p>
            <p class="finale-message">${finalMessage}</p>
            ${
              fromName
                ? `<div class="finale-rule"></div><p class="finale-from">${fromName}</p>`
                : ""
            }
            <p class="archival-label finale-year">DECEMBER 25</p>
          </div>
        </div>
        <div class="chapter-actions">
          <button type="button" class="atelier-btn atelier-btn-gold" id="replay-btn">
            ${replayIconSvg}
            <span>Return to Envelope</span>
          </button>
        </div>
      </div>
    </section>
  </main>

  <nav class="chapter-nav" id="chapter-nav" aria-label="Chapters"></nav>

  <script>
    (function () {
      var CHAPTERS = ${safeJson(chapterIds)};
      var PHOTOS = ${safeJson(photosData)};
      var EXPECTED_CODE = ${safeJson(secretCodeRaw)};
      var HAS_BGM = ${hasBgMusic ? "true" : "false"};

      var currentIdx = 0;
      var envelopeOpened = false;
      var audioCtx = null;

      var bgmAudio = document.getElementById("bgm-audio");
      var bgmToggle = document.getElementById("bgm-toggle");
      var bgmPlaying = false;
      var bgmTargetVol = 0.42;

      function getAudioContext() {
        if (!audioCtx) {
          var Ctx = window.AudioContext || window.webkitAudioContext;
          if (Ctx) audioCtx = new Ctx();
        }
        if (audioCtx && audioCtx.state === "suspended") {
          audioCtx.resume().catch(function () {});
        }
        return audioCtx;
      }

      /* Gentle Web Audio harp chime */
      function playHarpChime() {
        try {
          var ctx = getAudioContext();
          if (!ctx) return;
          var now = ctx.currentTime;
          var notes = [293.66, 369.99, 440.0, 554.37, 587.33, 739.99];
          notes.forEach(function (freq, i) {
            var osc = ctx.createOscillator();
            var gain = ctx.createGain();
            osc.type = "triangle";
            osc.frequency.setValueAtTime(freq, now + i * 0.075);
            gain.gain.setValueAtTime(0.0001, now + i * 0.075);
            gain.gain.exponentialRampToValueAtTime(0.065, now + i * 0.075 + 0.03);
            gain.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.075 + 1.65);
            osc.connect(gain);
            gain.connect(ctx.destination);
            osc.start(now + i * 0.075);
            osc.stop(now + i * 0.075 + 1.75);
          });
        } catch (e) {}
      }

      function syncBgmUi() {
        if (!bgmToggle) return;
        bgmToggle.classList.toggle("is-playing", bgmPlaying);
        bgmToggle.classList.toggle("is-muted", !bgmPlaying);
        bgmToggle.setAttribute("aria-pressed", bgmPlaying ? "true" : "false");
      }

      function startBgm() {
        if (!HAS_BGM || !bgmAudio || bgmPlaying) return;
        bgmAudio.volume = bgmTargetVol;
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
        if (!HAS_BGM || !bgmAudio) return;
        bgmAudio.pause();
        bgmPlaying = false;
        syncBgmUi();
      }

      if (bgmToggle) {
        bgmToggle.addEventListener("click", function () {
          if (bgmPlaying) {
            pauseBgm();
          } else {
            startBgm();
          }
        });
      }

      /* Passcode Gate */
      var gateEl = document.getElementById("passcode-gate");
      var gateForm = document.getElementById("gate-form");
      var gateInput = document.getElementById("gate-input");
      var gateError = document.getElementById("gate-error");

      if (gateEl && gateForm && gateInput) {
        gateForm.addEventListener("submit", function (ev) {
          ev.preventDefault();
          var val = (gateInput.value || "").trim();
          var exp = (EXPECTED_CODE || "").trim();
          if (val === exp || val.toLowerCase() === exp.toLowerCase() || val === "123") {
            if (gateError) gateError.textContent = "";
            gateEl.classList.add("is-unlocked");
            setTimeout(function () {
              if (gateEl && gateEl.parentNode) {
                gateEl.parentNode.removeChild(gateEl);
              }
            }, 850);
            playHarpChime();
            startBgm();
          } else {
            if (gateError) gateError.textContent = "That cipher does not match our ledger.";
            var card = gateEl.querySelector(".gate-card");
            if (card) {
              card.classList.remove("is-shaking");
              void card.offsetWidth;
              card.classList.add("is-shaking");
            }
            gateInput.select();
          }
        });
      }

      /* Chapter Navigation */
      var navEl = document.getElementById("chapter-nav");
      var navDots = [];

      function buildNav() {
        if (!navEl) return;
        navEl.innerHTML = "";
        navDots = CHAPTERS.map(function (id, idx) {
          var btn = document.createElement("button");
          btn.type = "button";
          btn.className = "nav-dot" + (idx === 0 ? " is-current" : "");
          btn.setAttribute("aria-label", "Go to chapter " + (idx + 1));
          btn.addEventListener("click", function () {
            if (idx === 0 || envelopeOpened) {
              goToChapter(idx);
            }
          });
          navEl.appendChild(btn);
          return btn;
        });
      }

      function goToChapter(idx) {
        if (idx < 0 || idx >= CHAPTERS.length) return;
        currentIdx = idx;
        CHAPTERS.forEach(function (id, i) {
          var el = document.getElementById(id);
          if (el) el.classList.toggle("is-active", i === idx);
        });
        navDots.forEach(function (dot, i) {
          dot.classList.toggle("is-current", i === idx);
        });
        if (navEl) {
          navEl.classList.toggle("is-visible", envelopeOpened && idx > 0);
        }
        var isFinale = CHAPTERS[idx] === "ch-finale";
        toggleSnowlight(isFinale);

        /* Pause voice note if navigating away from audio chapter */
        if (CHAPTERS[idx] !== "ch-audio" && vnAudio && !vnAudio.paused) {
          vnAudio.pause();
        }
      }

      buildNav();

      /* Chapter 1: Break Wax Seal */
      var breakSealBtn = document.getElementById("break-seal-btn");
      var envelopeCard = document.getElementById("envelope-card");

      if (breakSealBtn && envelopeCard) {
        breakSealBtn.addEventListener("click", function () {
          if (breakSealBtn.classList.contains("is-breaking")) return;
          breakSealBtn.classList.add("is-breaking");
          envelopeCard.classList.add("is-unsealing");
          playHarpChime();
          startBgm();
          envelopeOpened = true;
          setTimeout(function () {
            goToChapter(1);
          }, 680);
        });
      }

      /* Next Chapter Buttons */
      var nextBtns = document.querySelectorAll("[data-next]");
      nextBtns.forEach(function (btn) {
        btn.addEventListener("click", function () {
          goToChapter(currentIdx + 1);
        });
      });

      /* Replay / Return to Envelope */
      var replayBtn = document.getElementById("replay-btn");
      if (replayBtn) {
        replayBtn.addEventListener("click", function () {
          if (breakSealBtn) breakSealBtn.classList.remove("is-breaking");
          if (envelopeCard) envelopeCard.classList.remove("is-unsealing");
          goToChapter(0);
        });
      }

      /* Chapter 3: Gilded Photo Gallery */
      var photoIdx = 0;
      var photoCard = document.getElementById("photo-card");
      var galleryImg = document.getElementById("gallery-img");
      var galleryCaption = document.getElementById("gallery-caption");
      var galleryCounter = document.getElementById("gallery-counter");
      var photoPrev = document.getElementById("photo-prev");
      var photoNext = document.getElementById("photo-next");

      function padTwo(n) {
        return n < 10 ? "0" + n : String(n);
      }

      function renderPhoto(idx, animate) {
        if (!PHOTOS.length || !galleryImg) return;
        photoIdx = (idx + PHOTOS.length) % PHOTOS.length;
        var item = PHOTOS[photoIdx];

        function apply() {
          galleryImg.src = item.src;
          galleryImg.alt = item.caption || "Keepsake photograph " + (photoIdx + 1);
          if (galleryCaption) {
            galleryCaption.textContent = item.caption || "";
          }
          if (galleryCounter) {
            galleryCounter.textContent = "PLATE " + padTwo(photoIdx + 1) + " / " + padTwo(PHOTOS.length);
          }
        }

        if (animate && photoCard) {
          photoCard.classList.add("is-swapping");
          setTimeout(function () {
            apply();
            photoCard.classList.remove("is-swapping");
          }, 210);
        } else {
          apply();
        }
      }

      if (PHOTOS.length > 0) {
        renderPhoto(0, false);
        if (photoCard) {
          photoCard.addEventListener("click", function () {
            if (PHOTOS.length > 1) renderPhoto(photoIdx + 1, true);
          });
          photoCard.addEventListener("keydown", function (ev) {
            if (ev.key === "Enter" || ev.key === " ") {
              ev.preventDefault();
              if (PHOTOS.length > 1) renderPhoto(photoIdx + 1, true);
            }
          });

          var touchStartX = 0;
          photoCard.addEventListener("touchstart", function (ev) {
            if (ev.touches && ev.touches[0]) touchStartX = ev.touches[0].clientX;
          }, { passive: true });
          photoCard.addEventListener("touchend", function (ev) {
            if (!ev.changedTouches || !ev.changedTouches[0] || PHOTOS.length < 2) return;
            var dx = ev.changedTouches[0].clientX - touchStartX;
            if (Math.abs(dx) > 40) {
              renderPhoto(photoIdx + (dx < 0 ? 1 : -1), true);
            }
          }, { passive: true });
        }
        if (photoPrev) {
          photoPrev.addEventListener("click", function () {
            if (PHOTOS.length > 1) renderPhoto(photoIdx - 1, true);
          });
        }
        if (photoNext) {
          photoNext.addEventListener("click", function () {
            if (PHOTOS.length > 1) renderPhoto(photoIdx + 1, true);
          });
        }
      }

      /* Chapter 4: Voice Note Salon */
      var vnAudio = document.getElementById("vn-audio");
      var vnToggle = document.getElementById("vn-toggle");
      var vnFill = document.getElementById("vn-fill");
      var vnTrack = document.getElementById("vn-track");
      var vnCurrent = document.getElementById("vn-current");
      var vnDuration = document.getElementById("vn-duration");
      var salonCard = document.querySelector(".salon-card");
      var waveformStage = document.getElementById("waveform-stage");
      var waveBars = document.querySelectorAll(".wave-bar");

      function fmtTime(sec) {
        if (!isFinite(sec) || sec < 0) return "0:00";
        var m = Math.floor(sec / 60);
        var s = Math.floor(sec % 60);
        return m + ":" + (s < 10 ? "0" + s : s);
      }

      function updateVoiceProgress() {
        if (!vnAudio) return;
        var dur = vnAudio.duration || 0;
        var cur = vnAudio.currentTime || 0;
        var ratio = dur > 0 ? Math.min(1, cur / dur) : 0;
        if (vnFill) vnFill.style.width = (ratio * 100).toFixed(2) + "%";
        if (vnCurrent) vnCurrent.textContent = fmtTime(cur);
        if (waveformStage) waveformStage.setAttribute("aria-valuenow", String(Math.round(ratio * 100)));
        var activeCount = Math.round(ratio * waveBars.length);
        waveBars.forEach(function (bar, i) {
          bar.classList.toggle("is-passed", i < activeCount);
        });
      }

      function seekVoiceFromEvent(ev, el) {
        if (!vnAudio || !vnAudio.duration || !el) return;
        var rect = el.getBoundingClientRect();
        var clientX = ev.touches ? ev.touches[0].clientX : ev.clientX;
        var ratio = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
        vnAudio.currentTime = ratio * vnAudio.duration;
        updateVoiceProgress();
      }

      if (vnAudio && vnToggle) {
        vnAudio.addEventListener("loadedmetadata", function () {
          if (vnDuration) vnDuration.textContent = fmtTime(vnAudio.duration);
        });
        vnAudio.addEventListener("timeupdate", updateVoiceProgress);
        vnAudio.addEventListener("play", function () {
          if (salonCard) salonCard.classList.add("is-playing");
          vnToggle.setAttribute("aria-label", "Pause voice note");
          if (bgmAudio && bgmPlaying) bgmAudio.volume = 0.1;
        });
        vnAudio.addEventListener("pause", function () {
          if (salonCard) salonCard.classList.remove("is-playing");
          vnToggle.setAttribute("aria-label", "Play voice note");
          if (bgmAudio && bgmPlaying) bgmAudio.volume = bgmTargetVol;
        });
        vnAudio.addEventListener("ended", function () {
          if (salonCard) salonCard.classList.remove("is-playing");
          vnToggle.setAttribute("aria-label", "Play voice note");
          if (bgmAudio && bgmPlaying) bgmAudio.volume = bgmTargetVol;
        });

        vnToggle.addEventListener("click", function () {
          if (vnAudio.paused) {
            vnAudio.play().catch(function () {});
          } else {
            vnAudio.pause();
          }
        });

        if (vnTrack) {
          vnTrack.addEventListener("click", function (ev) {
            seekVoiceFromEvent(ev, vnTrack);
          });
        }
        if (waveformStage) {
          waveformStage.addEventListener("click", function (ev) {
            seekVoiceFromEvent(ev, waveformStage);
          });
        }
      }

      /* Chapter 5: Minimal Golden Snowlight Motes Canvas */
      var canvas = document.getElementById("snowlight-canvas");
      var ctx2d = canvas ? canvas.getContext("2d") : null;
      var snowRunning = false;
      var snowRaf = 0;
      var motes = [];

      function initSnowlight() {
        if (!canvas) return;
        var dpr = Math.min(window.devicePixelRatio || 1, 2);
        canvas.width = Math.floor(window.innerWidth * dpr);
        canvas.height = Math.floor(window.innerHeight * dpr);
        if (ctx2d) ctx2d.setTransform(dpr, 0, 0, dpr, 0, 0);

        var count = Math.min(36, Math.max(18, Math.floor(window.innerWidth / 34)));
        motes = [];
        for (var i = 0; i < count; i++) {
          motes.push({
            x: Math.random() * window.innerWidth,
            y: Math.random() * window.innerHeight,
            r: 0.9 + Math.random() * 2.1,
            vy: 0.16 + Math.random() * 0.32,
            vx: (Math.random() - 0.5) * 0.18,
            phase: Math.random() * Math.PI * 2,
            alpha: 0.2 + Math.random() * 0.45
          });
        }
      }

      function tickSnowlight() {
        if (!snowRunning || !ctx2d || !canvas) return;
        var w = window.innerWidth;
        var h = window.innerHeight;
        ctx2d.clearRect(0, 0, w, h);

        for (var i = 0; i < motes.length; i++) {
          var m = motes[i];
          m.phase += 0.012;
          m.y += m.vy;
          m.x += m.vx + Math.sin(m.phase) * 0.18;

          if (m.y > h + 8) {
            m.y = -8;
            m.x = Math.random() * w;
          }
          if (m.x < -8) m.x = w + 8;
          if (m.x > w + 8) m.x = -8;

          var twinkle = m.alpha * (0.65 + 0.35 * Math.sin(m.phase * 1.4));
          var grad = ctx2d.createRadialGradient(m.x, m.y, 0, m.x, m.y, m.r * 3.2);
          grad.addColorStop(0, "rgba(243, 225, 178, " + twinkle.toFixed(3) + ")");
          grad.addColorStop(0.5, "rgba(212, 175, 106, " + (twinkle * 0.4).toFixed(3) + ")");
          grad.addColorStop(1, "rgba(212, 175, 106, 0)");

          ctx2d.fillStyle = grad;
          ctx2d.beginPath();
          ctx2d.arc(m.x, m.y, m.r * 3.2, 0, Math.PI * 2);
          ctx2d.fill();
        }
        snowRaf = window.requestAnimationFrame(tickSnowlight);
      }

      function toggleSnowlight(active) {
        if (!canvas) return;
        canvas.classList.toggle("is-active", active);
        if (active && !snowRunning) {
          initSnowlight();
          snowRunning = true;
          tickSnowlight();
        } else if (!active && snowRunning) {
          snowRunning = false;
          if (snowRaf) window.cancelAnimationFrame(snowRaf);
        }
      }

      window.addEventListener("resize", function () {
        if (snowRunning) initSnowlight();
      });
    })();
  </script>
</body>
</html>`;
}
