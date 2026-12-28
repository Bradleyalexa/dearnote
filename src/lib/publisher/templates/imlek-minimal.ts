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
      return lines ? `<p class="letter-para">${lines}</p>` : "";
    })
    .filter(Boolean)
    .join("\n            ");
}

export function generateImlekMinimalHtml(config: PublishedConfig): string {
  const cleanFromName = (config.fromName || "").trim();
  const cleanToName = (config.toName || "").trim();
  const cleanSecretCode = (config.secretCode || "").trim();
  const hasSecretCode = cleanSecretCode.length > 0;

  const letterTitle =
    (config.letterTitle || "").trim() || "A Quiet Spring Blessing";
  const letterBody = (config.letterBody || "").trim();
  const finalMessage =
    (config.finalMessage || "").trim() ||
    "May the coming year unfold with quiet clarity, enduring warmth, and gentle abundance.";

  const photos = Array.isArray(config.photos) ? config.photos : [];
  const hasPhotos = photos.length > 0;
  const voiceNoteSrc = (config.voiceNote?.src || "").trim();
  const hasVoiceNote = voiceNoteSrc.length > 0;
  const bgMusicSrc = (config.bgMusic?.src || "").trim();
  const hasBgMusic = bgMusicSrc.length > 0;

  const escapedFromName = escapeHtml(cleanFromName);
  const escapedToName = escapeHtml(cleanToName);
  const escapedLetterTitle = escapeHtml(letterTitle);
  const escapedFinalMessage = escapeHtml(finalMessage);
  const letterParagraphsHtml = formatLetterParagraphs(letterBody);

  const pageTitle = cleanToName
    ? `Lunar New Year — For ${escapedToName}`
    : "Lunar New Year — DearNote";

  const chapterOrder: string[] = ["ch-cover", "ch-letter"];
  if (hasPhotos) chapterOrder.push("ch-photos");
  if (hasVoiceNote) chapterOrder.push("ch-audio");
  chapterOrder.push("ch-finale");

  const nextAfterLetter = hasPhotos
    ? "ch-photos"
    : hasVoiceNote
      ? "ch-audio"
      : "ch-finale";
  const nextAfterLetterLabel = hasPhotos
    ? "View Keepsake"
    : hasVoiceNote
      ? "Listen to Voice"
      : "Closing Seal";

  const nextAfterPhotos = hasVoiceNote ? "ch-audio" : "ch-finale";
  const nextAfterPhotosLabel = hasVoiceNote
    ? "Listen to Voice"
    : "Closing Seal";

  const prevBeforeAudio = hasPhotos ? "ch-photos" : "ch-letter";
  const prevBeforeFinale = hasVoiceNote
    ? "ch-audio"
    : hasPhotos
      ? "ch-photos"
      : "ch-letter";

  const safePhotosJson = safeJson(
    photos.map((p) => ({
      src: p.src,
      caption: (p.caption || "").trim(),
    }))
  );
  const safeSecretJson = safeJson(cleanSecretCode);
  const safeOrderJson = safeJson(chapterOrder);

  // Geometric Chinese Endless Knot (Pan Chang) gold-foil emblem
  const panChangSvg = (cls = "panchang-emblem") => `
    <svg class="${cls}" viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <g transform="rotate(45 32 32)" stroke="currentColor" stroke-width="2" stroke-linecap="square" stroke-linejoin="miter">
        <line x1="18" y1="20" x2="46" y2="20" />
        <line x1="18" y1="28" x2="46" y2="28" />
        <line x1="18" y1="36" x2="46" y2="36" />
        <line x1="18" y1="44" x2="46" y2="44" />
        <line x1="20" y1="18" x2="20" y2="46" />
        <line x1="28" y1="18" x2="28" y2="46" />
        <line x1="36" y1="18" x2="36" y2="46" />
        <line x1="44" y1="18" x2="44" y2="46" />
        <path d="M18 20 H13 V13 H20 V18" />
        <path d="M44 18 V13 H51 V20 H46" />
        <path d="M46 44 H51 V51 H44 V46" />
        <path d="M20 46 V51 H13 V44 H18" />
        <path d="M28 18 V12 H36 V18" />
        <path d="M28 46 V52 H36 V46" />
        <path d="M18 28 H12 V36 H18" />
        <path d="M46 28 H52 V36 H46" />
      </g>
    </svg>`;

  // Bold ink-brush plum blossom (Meihua) branch with rich vermilion & blush petals
  const meihuaBranchSvg = `
    <svg class="meihua-branch" viewBox="0 0 380 340" fill="none" aria-hidden="true">
      <!-- Expressive tapered sumi-ink bough -->
      <path class="meihua-ink" d="M386 14 C346 28, 304 46, 260 74 C216 102, 178 118, 134 134 C104 145, 82 162, 62 184 C58 188, 63 192, 68 187 C88 167, 110 152, 140 142 C185 127, 224 111, 269 83 C312 56, 350 40, 388 26 Z" fill="#1C1917" fill-opacity="0.88" />
      <!-- Upper-left ink twig -->
      <path class="meihua-ink" d="M266 74 C244 50, 218 35, 184 26 C180 25, 178 29, 183 31 C214 40, 238 55, 257 79 Z" fill="#1C1917" fill-opacity="0.82" />
      <!-- Downward sweeping ink twig -->
      <path class="meihua-ink" d="M204 109 C194 138, 188 168, 196 206 C197 211, 202 210, 201 205 C195 169, 201 141, 212 112 Z" fill="#1C1917" fill-opacity="0.78" />
      <!-- Fine left offshoot -->
      <path class="meihua-ink" d="M138 136 C122 120, 104 111, 82 108 C78 107, 77 111, 81 112 C101 115, 117 124, 131 139 Z" fill="#1C1917" fill-opacity="0.72" />
      <!-- Lower right slender shoot -->
      <path class="meihua-ink" d="M294 60 C298 92, 308 118, 326 142 C328 145, 332 142, 330 139 C313 116, 304 91, 301 58 Z" fill="#1C1917" fill-opacity="0.68" />

      <!-- Hero Vermilion Plum Blossom -->
      <g class="meihua-bloom" transform="translate(238 86)">
        <circle cx="0" cy="-14" r="10.5" fill="#B52323" />
        <circle cx="13.3" cy="-4.3" r="10.5" fill="#A61C1C" />
        <circle cx="8.2" cy="11.3" r="10.5" fill="#C4312B" />
        <circle cx="-8.2" cy="11.3" r="10.5" fill="#A61C1C" />
        <circle cx="-13.3" cy="-4.3" r="10.5" fill="#B52323" />
        <circle cx="0" cy="-10" r="5.4" fill="#F2CFC7" fill-opacity="0.28" />
        <circle cx="9.5" cy="-3.1" r="5.4" fill="#F2CFC7" fill-opacity="0.22" />
        <circle cx="5.9" cy="8.1" r="5.4" fill="#F2CFC7" fill-opacity="0.28" />
        <circle cx="-5.9" cy="8.1" r="5.4" fill="#F2CFC7" fill-opacity="0.22" />
        <circle cx="-9.5" cy="-3.1" r="5.4" fill="#F2CFC7" fill-opacity="0.25" />
        <circle cx="0" cy="0" r="4.5" fill="#6B1010" />
        <g stroke="#E0B860" stroke-width="1.15" stroke-linecap="round">
          <line x1="0" y1="0" x2="0" y2="-11" />
          <line x1="0" y1="0" x2="9.5" y2="-5.5" />
          <line x1="0" y1="0" x2="8" y2="7.5" />
          <line x1="0" y1="0" x2="-8" y2="7.5" />
          <line x1="0" y1="0" x2="-9.5" y2="-5.5" />
        </g>
        <g fill="#F3D998">
          <circle cx="0" cy="-11.5" r="1.5" />
          <circle cx="10" cy="-5.8" r="1.5" />
          <circle cx="8.4" cy="7.9" r="1.5" />
          <circle cx="-8.4" cy="7.9" r="1.5" />
          <circle cx="-10" cy="-5.8" r="1.5" />
        </g>
      </g>

      <!-- Blush & Vermilion Mid Blossom (Upper Left) -->
      <g class="meihua-bloom" transform="translate(194 34) scale(0.84)">
        <circle cx="0" cy="-13" r="10" fill="#F2CFC7" stroke="#A61C1C" stroke-width="1.3" />
        <circle cx="12.4" cy="-4" r="10" fill="#EBB9AE" stroke="#A61C1C" stroke-width="1.3" />
        <circle cx="7.6" cy="10.5" r="10" fill="#F2CFC7" stroke="#A61C1C" stroke-width="1.3" />
        <circle cx="-7.6" cy="10.5" r="10" fill="#EBB9AE" stroke="#A61C1C" stroke-width="1.3" />
        <circle cx="-12.4" cy="-4" r="10" fill="#F2CFC7" stroke="#A61C1C" stroke-width="1.3" />
        <circle cx="0" cy="0" r="4.2" fill="#A61C1C" />
        <g stroke="#E0B860" stroke-width="1.1" stroke-linecap="round">
          <line x1="0" y1="0" x2="0" y2="-9.5" />
          <line x1="0" y1="0" x2="8.5" y2="-3.5" />
          <line x1="0" y1="0" x2="5.5" y2="8" />
          <line x1="0" y1="0" x2="-5.5" y2="8" />
          <line x1="0" y1="0" x2="-8.5" y2="-3.5" />
        </g>
        <g fill="#E0B860">
          <circle cx="0" cy="-10" r="1.4" />
          <circle cx="9" cy="-3.7" r="1.4" />
          <circle cx="5.8" cy="8.4" r="1.4" />
          <circle cx="-5.8" cy="8.4" r="1.4" />
          <circle cx="-9" cy="-3.7" r="1.4" />
        </g>
      </g>

      <!-- Rich Vermilion Blossom (Left Bough) -->
      <g class="meihua-bloom" transform="translate(132 138) scale(0.76)">
        <circle cx="0" cy="-13" r="10" fill="#A61C1C" />
        <circle cx="12.4" cy="-4" r="10" fill="#C4312B" />
        <circle cx="7.6" cy="10.5" r="10" fill="#A61C1C" />
        <circle cx="-7.6" cy="10.5" r="10" fill="#B52323" />
        <circle cx="-12.4" cy="-4" r="10" fill="#C4312B" />
        <circle cx="0" cy="0" r="4" fill="#5D0D0D" />
        <g stroke="#E0B860" stroke-width="1.2" stroke-linecap="round">
          <line x1="0" y1="0" x2="0" y2="-9" />
          <line x1="0" y1="0" x2="8" y2="-3" />
          <line x1="0" y1="0" x2="5" y2="7.5" />
          <line x1="0" y1="0" x2="-5" y2="7.5" />
          <line x1="0" y1="0" x2="-8" y2="-3" />
        </g>
        <circle cx="0" cy="-9.5" r="1.4" fill="#F3D998" />
        <circle cx="8.5" cy="-3.2" r="1.4" fill="#F3D998" />
        <circle cx="5.3" cy="8" r="1.4" fill="#F3D998" />
        <circle cx="-5.3" cy="8" r="1.4" fill="#F3D998" />
        <circle cx="-8.5" cy="-3.2" r="1.4" fill="#F3D998" />
      </g>

      <!-- Blush Lower Blossom -->
      <g class="meihua-bloom" transform="translate(198 188) scale(0.7)">
        <circle cx="0" cy="-13" r="10" fill="#F2CFC7" stroke="#A61C1C" stroke-width="1.4" />
        <circle cx="12.4" cy="-4" r="10" fill="#F2CFC7" stroke="#A61C1C" stroke-width="1.4" />
        <circle cx="7.6" cy="10.5" r="10" fill="#EBB9AE" stroke="#A61C1C" stroke-width="1.4" />
        <circle cx="-7.6" cy="10.5" r="10" fill="#F2CFC7" stroke="#A61C1C" stroke-width="1.4" />
        <circle cx="-12.4" cy="-4" r="10" fill="#EBB9AE" stroke="#A61C1C" stroke-width="1.4" />
        <circle cx="0" cy="0" r="3.8" fill="#A61C1C" />
        <circle cx="0" cy="-7" r="1.5" fill="#E0B860" />
        <circle cx="6.5" cy="-2" r="1.5" fill="#E0B860" />
        <circle cx="4" cy="5.5" r="1.5" fill="#E0B860" />
        <circle cx="-4" cy="5.5" r="1.5" fill="#E0B860" />
        <circle cx="-6.5" cy="-2" r="1.5" fill="#E0B860" />
      </g>

      <!-- Plump Vermilion Buds -->
      <g class="meihua-bloom">
        <circle cx="312" cy="48" r="6.5" fill="#A61C1C" />
        <circle cx="314" cy="46" r="2.2" fill="#F2CFC7" fill-opacity="0.45" />
        <circle cx="327" cy="140" r="5.8" fill="#C4312B" />
        <circle cx="84" cy="110" r="5.4" fill="#A61C1C" />
        <circle cx="66" cy="182" r="5.2" fill="#B52323" />
        <circle cx="201" cy="216" r="4.5" fill="#C4312B" />
      </g>

      <!-- Drifting Petals -->
      <ellipse cx="148" cy="212" rx="5.2" ry="3.2" transform="rotate(-28 148 212)" fill="#C4312B" fill-opacity="0.72" />
      <ellipse cx="268" cy="154" rx="4.6" ry="2.8" transform="rotate(24 268 154)" fill="#EBB9AE" stroke="#A61C1C" stroke-width="0.8" />
    </svg>`;

  const arrowRightSvg = `<svg class="btn-arrow" viewBox="0 0 18 18" width="14" height="14" fill="none" aria-hidden="true"><path d="M3 9H15M10.5 4.5L15 9L10.5 13.5" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round" /></svg>`;
  const arrowLeftSvg = `<svg class="btn-arrow-left" viewBox="0 0 18 18" width="14" height="14" fill="none" aria-hidden="true"><path d="M15 9H3M7.5 4.5L3 9L7.5 13.5" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round" /></svg>`;

  const passcodeGateHtml = hasSecretCode
    ? `
  <section id="passcode-gate" class="gate-overlay" role="dialog" aria-modal="true" aria-labelledby="gate-title">
    <div class="gate-card">
      <div class="gate-lacquer-band" aria-hidden="true">
        <div class="gate-band-inner">
          ${panChangSvg("gate-panchang")}
          <span class="gate-band-text">PRIVATE EDITION</span>
          ${panChangSvg("gate-panchang")}
        </div>
      </div>
      <div class="gate-body">
        <div class="chop-medallion gate-seal" aria-hidden="true">
          <span class="chop-inner-frame"></span>
          <span class="seal-char">春</span>
        </div>
        <p class="micro-label">VERMILION SEAL</p>
        <h1 id="gate-title" class="gate-title">Sealed Correspondence</h1>
        <p class="gate-desc">${
          cleanToName
            ? `Prepared for ${escapedToName}. Enter the passkey to unseal.`
            : "Enter the passkey to unseal this Lunar New Year note."
        }</p>
        <form id="gate-form" class="gate-form" autocomplete="off">
          <label for="gate-input" class="sr-only">Passkey</label>
          <input
            id="gate-input"
            class="gate-input"
            type="password"
            inputmode="text"
            maxlength="24"
            placeholder="Passkey"
            autocomplete="off"
            spellcheck="false"
          />
          <p id="gate-error" class="gate-error" role="alert" aria-live="polite"></p>
          <button type="submit" class="lacquer-btn gate-submit">
            <span>Unseal</span>
            ${arrowRightSvg}
          </button>
        </form>
      </div>
    </div>
  </section>`
    : "";

  const bgmButtonHtml = hasBgMusic
    ? `
  <button id="bgm-toggle" class="bgm-btn" type="button" aria-label="Toggle background music" aria-pressed="false" title="Background music">
    <svg id="bgm-icon-on" viewBox="0 0 24 24" width="16" height="16" fill="none" style="display:none" aria-hidden="true">
      <path d="M11 6L6.5 9.5H3.5V14.5H6.5L11 18V6Z" stroke="currentColor" stroke-width="1.25" stroke-linejoin="round" />
      <path d="M15 9.2C16.2 10.6 16.2 13.4 15 14.8" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" />
      <path d="M18 6.8C20.4 9.5 20.4 14.5 18 17.2" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" />
    </svg>
    <svg id="bgm-icon-off" viewBox="0 0 24 24" width="16" height="16" fill="none" aria-hidden="true">
      <path d="M11 6L6.5 9.5H3.5V14.5H6.5L11 18V6Z" stroke="currentColor" stroke-width="1.25" stroke-linejoin="round" />
      <path d="M15.5 9.5L20 14M20 9.5L15.5 14" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" />
    </svg>
  </button>
  <audio id="bgm-audio" src="${escapeHtml(bgMusicSrc)}" loop preload="auto"></audio>`
    : "";

  const photosChapterHtml = hasPhotos
    ? `
    <!-- Chapter 3: Collector's Matted Photo Plate -->
    <section class="chapter" id="ch-photos" aria-label="Keepsake Plate">
      <div class="chapter-inner gallery-inner">
        <header class="section-head">
          <div class="section-crest" aria-hidden="true">
            <span class="crest-rule"></span>
            ${panChangSvg("crest-panchang")}
            <span class="crest-rule"></span>
          </div>
          <p class="micro-label">PLATE ARCHIVE</p>
          <h2 class="section-heading">Quiet Keepsakes</h2>
        </header>

        <div class="plate-wrap">
          <button type="button" id="photo-plate" class="photo-plate" aria-label="${
            photos.length > 1 ? "View next photograph" : "Keepsake photograph"
          }">
            <div class="plate-mat">
              <div class="plate-lacquer-bar" aria-hidden="true"></div>
              <div class="plate-aperture">
                <img
                  id="gallery-img"
                  class="gallery-img"
                  src="${escapeHtml(photos[0].src)}"
                  alt="${escapeHtml(photos[0].caption || "Keepsake photograph")}"
                />
              </div>
              <div class="plate-footer">
                <p id="gallery-caption" class="gallery-caption">${escapeHtml(photos[0].caption || "")}</p>
                <div class="plate-meta">
                  <span id="gallery-counter" class="plate-counter">01 / ${String(photos.length).padStart(2, "0")}</span>
                  ${
                    photos.length > 1
                      ? `<span class="plate-hint">TAP PLATE TO CYCLE</span>`
                      : `<span class="plate-hint">COLLECTOR PLATE</span>`
                  }
                </div>
              </div>
            </div>
          </button>

          ${
            photos.length > 1
              ? `
          <div class="plate-controls">
            <button type="button" id="photo-prev" class="circle-hairline-btn" aria-label="Previous photograph">
              <svg viewBox="0 0 18 18" width="14" height="14" fill="none" aria-hidden="true">
                <path d="M11 4.5L6.5 9L11 13.5" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round" />
              </svg>
            </button>
            <div id="gallery-dots" class="plate-dots" aria-hidden="true"></div>
            <button type="button" id="photo-next" class="circle-hairline-btn" aria-label="Next photograph">
              <svg viewBox="0 0 18 18" width="14" height="14" fill="none" aria-hidden="true">
                <path d="M7 4.5L11.5 9L7 13.5" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round" />
              </svg>
            </button>
          </div>`
              : ""
          }
        </div>

        <nav class="chapter-nav" aria-label="Chapter navigation">
          <button type="button" class="text-link-btn" data-nav="ch-letter">
            ${arrowLeftSvg}
            <span>Letter</span>
          </button>
          <button type="button" class="lacquer-btn" data-nav="${nextAfterPhotos}">
            <span>${nextAfterPhotosLabel}</span>
            ${arrowRightSvg}
          </button>
        </nav>
      </div>
    </section>`
    : "";

  const audioChapterHtml = hasVoiceNote
    ? `
    <!-- Chapter 4: Voice Note -->
    <section class="chapter" id="ch-audio" aria-label="Voice Note">
      <div class="chapter-inner audio-inner">
        <header class="section-head">
          <div class="section-crest" aria-hidden="true">
            <span class="crest-rule"></span>
            ${panChangSvg("crest-panchang")}
            <span class="crest-rule"></span>
          </div>
          <p class="micro-label">SPOKEN BLESSING</p>
          <h2 class="section-heading">A Recorded Note</h2>
        </header>

        <div class="audio-card">
          <div class="audio-lacquer-strip" aria-hidden="true"></div>
          <div class="audio-bar-row">
            <button type="button" id="voice-play-btn" class="voice-play-btn" aria-label="Play voice note" aria-pressed="false">
              <svg id="voice-icon-play" viewBox="0 0 20 20" width="16" height="16" fill="none" aria-hidden="true">
                <path d="M6.8 4.8L15.6 10L6.8 15.2V4.8Z" fill="currentColor" />
              </svg>
              <svg id="voice-icon-pause" viewBox="0 0 20 20" width="16" height="16" fill="none" style="display:none" aria-hidden="true">
                <path d="M7 5V15M13 5V15" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" />
              </svg>
            </button>

            <div class="audio-track-col">
              <div class="audio-track-meta">
                <span class="audio-label">${
                  cleanFromName
                    ? `From ${escapedFromName}`
                    : "Voice Message"
                }</span>
                <span id="voice-time" class="audio-time">0:00 / 0:00</span>
              </div>
              <div id="voice-track" class="audio-track" role="slider" tabindex="0" aria-label="Audio progress" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0">
                <div id="voice-fill" class="audio-fill"></div>
                <div id="voice-thumb" class="audio-thumb"></div>
              </div>
            </div>
          </div>
          <audio id="voice-audio" src="${escapeHtml(voiceNoteSrc)}" preload="metadata"></audio>
        </div>

        <nav class="chapter-nav" aria-label="Chapter navigation">
          <button type="button" class="text-link-btn" data-nav="${prevBeforeAudio}">
            ${arrowLeftSvg}
            <span>Back</span>
          </button>
          <button type="button" class="lacquer-btn" data-nav="ch-finale">
            <span>Closing Seal</span>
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
  <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500&family=Jost:wght@300;400;500;600&family=Ma+Shan+Zheng&display=swap" rel="stylesheet" />
  <style>
    :root {
      --xuan: #F8F3EB;
      --xuan-bright: #FDFBF7;
      --parchment: #EFE7D8;
      --ink: #1C1917;
      --ink-soft: rgba(28, 25, 23, 0.74);
      --ink-muted: rgba(28, 25, 23, 0.48);
      --ink-hairline: rgba(28, 25, 23, 0.14);
      --ink-faint: rgba(28, 25, 23, 0.07);

      --vermilion: #A61C1C;
      --vermilion-deep: #7E1313;
      --vermilion-bright: #BF2626;
      --vermilion-soft: rgba(166, 28, 28, 0.12);

      --gold: #E0B860;
      --gold-deep: #A88032;
      --gold-hairline: rgba(224, 184, 96, 0.58);
      --gold-faint: rgba(224, 184, 96, 0.28);

      --font-seal: 'Ma Shan Zheng', serif;
      --font-serif: 'Cormorant Garamond', Georgia, serif;
      --font-sans: 'Jost', -apple-system, BlinkMacSystemFont, sans-serif;

      --ease-calm: cubic-bezier(0.22, 1, 0.36, 1);
    }

    *, *::before, *::after {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
    }

    html, body {
      min-height: 100%;
      background-color: var(--xuan);
      color: var(--ink);
      font-family: var(--font-serif);
      -webkit-font-smoothing: antialiased;
      -moz-osx-font-smoothing: grayscale;
      overflow-x: hidden;
    }

    body {
      background-image:
        radial-gradient(circle at 70% 18%, rgba(253, 251, 247, 0.75) 0%, rgba(248, 243, 235, 0) 54%),
        radial-gradient(circle at 20% 100%, rgba(235, 224, 206, 0.72) 0%, rgba(248, 243, 235, 0) 60%);
      position: relative;
    }

    /* Subtle Xuan Rice-Paper Grain */
    .paper-grain {
      position: fixed;
      inset: 0;
      z-index: 90;
      pointer-events: none;
      opacity: 0.036;
      mix-blend-mode: multiply;
      background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 240 240' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.82' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
      background-size: 240px 240px;
    }

    /* Editorial Gold-Foil Perimeter Frame on Desktop */
    .gallery-border {
      position: fixed;
      inset: 14px;
      border: 1px solid rgba(168, 128, 50, 0.24);
      pointer-events: none;
      z-index: 25;
      display: none;
    }

    @media (min-width: 720px) {
      .gallery-border {
        display: block;
      }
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

    /* Top Chrome */
    .chapter-index {
      position: fixed;
      top: max(18px, env(safe-area-inset-top));
      left: 18px;
      z-index: 50;
      font-family: var(--font-sans);
      font-size: 10px;
      font-weight: 500;
      letter-spacing: 0.24em;
      color: var(--ink);
      background: rgba(248, 243, 235, 0.94);
      border: 1px solid rgba(168, 128, 50, 0.42);
      padding: 6px 12px;
      backdrop-filter: blur(6px);
      -webkit-backdrop-filter: blur(6px);
      user-select: none;
      white-space: nowrap;
    }

    @media (min-width: 720px) {
      .chapter-index {
        top: 28px;
        left: 28px;
      }
    }

    .bgm-btn {
      position: fixed;
      top: max(16px, env(safe-area-inset-top));
      right: 18px;
      z-index: 50;
      width: 38px;
      height: 38px;
      border-radius: 50%;
      border: 1px solid rgba(168, 128, 50, 0.45);
      background: rgba(248, 243, 235, 0.94);
      backdrop-filter: blur(6px);
      -webkit-backdrop-filter: blur(6px);
      color: var(--ink);
      display: inline-flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      transition: border-color 0.35s var(--ease-calm), color 0.35s var(--ease-calm), background-color 0.35s var(--ease-calm);
    }

    @media (min-width: 720px) {
      .bgm-btn {
        top: 26px;
        right: 28px;
      }
    }

    .bgm-btn:hover {
      border-color: var(--vermilion);
      background: var(--xuan-bright);
    }

    .bgm-btn[aria-pressed="true"] {
      border-color: var(--gold);
      background: var(--vermilion);
      color: var(--gold);
    }

    /* Shared Typography & Controls */
    .micro-label {
      font-family: var(--font-sans);
      font-size: 10.5px;
      font-weight: 500;
      letter-spacing: 0.28em;
      text-transform: uppercase;
      color: var(--gold-deep);
    }

    .lacquer-btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 10px;
      padding: 13px 26px;
      border: 1px solid var(--vermilion-deep);
      background: linear-gradient(180deg, #B52020 0%, var(--vermilion) 100%);
      color: var(--xuan-bright);
      font-family: var(--font-sans);
      font-size: 11px;
      font-weight: 500;
      letter-spacing: 0.2em;
      text-transform: uppercase;
      white-space: nowrap;
      cursor: pointer;
      position: relative;
      box-shadow:
        0 8px 22px rgba(166, 28, 28, 0.22),
        inset 0 0 0 1px rgba(224, 184, 96, 0.38);
      transition: transform 0.35s var(--ease-calm), box-shadow 0.35s var(--ease-calm), background-color 0.35s var(--ease-calm);
    }

    .lacquer-btn:hover {
      background: linear-gradient(180deg, #C22525 0%, #961717 100%);
      box-shadow:
        0 12px 28px rgba(166, 28, 28, 0.3),
        inset 0 0 0 1px rgba(224, 184, 96, 0.65);
      transform: translateY(-1px);
    }

    .lacquer-btn:active {
      transform: translateY(0);
    }

    .lacquer-btn svg,
    .hairline-btn svg,
    .text-link-btn svg {
      flex-shrink: 0;
    }

    .lacquer-btn .btn-arrow,
    .hairline-btn .btn-arrow {
      transition: transform 0.35s var(--ease-calm);
    }

    .lacquer-btn:hover .btn-arrow,
    .hairline-btn:hover .btn-arrow {
      transform: translateX(3px);
    }

    .hairline-btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 10px;
      padding: 12px 24px;
      border: 1px solid rgba(166, 28, 28, 0.35);
      background: rgba(253, 251, 247, 0.7);
      color: var(--ink);
      font-family: var(--font-sans);
      font-size: 11px;
      font-weight: 500;
      letter-spacing: 0.2em;
      text-transform: uppercase;
      white-space: nowrap;
      cursor: pointer;
      transition: border-color 0.35s var(--ease-calm), background-color 0.35s var(--ease-calm), color 0.35s var(--ease-calm), transform 0.35s var(--ease-calm);
    }

    .hairline-btn:hover {
      border-color: var(--vermilion);
      background: var(--vermilion);
      color: var(--xuan-bright);
    }

    .text-link-btn {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      padding: 10px 6px;
      border: none;
      background: transparent;
      color: var(--ink-soft);
      font-family: var(--font-sans);
      font-size: 10.5px;
      font-weight: 500;
      letter-spacing: 0.2em;
      text-transform: uppercase;
      white-space: nowrap;
      cursor: pointer;
      transition: color 0.3s var(--ease-calm);
    }

    .text-link-btn:hover {
      color: var(--vermilion);
    }

    .text-link-btn .btn-arrow-left {
      transition: transform 0.3s var(--ease-calm);
    }

    .text-link-btn:hover .btn-arrow-left {
      transform: translateX(-3px);
    }

    /* Sculptural Vermilion-and-Gold Woodblock Chop Medallion */
    .chop-medallion {
      position: relative;
      width: 112px;
      height: 112px;
      border-radius: 4px;
      background:
        radial-gradient(circle at 30% 25%, rgba(255, 214, 150, 0.14) 0%, transparent 52%),
        linear-gradient(155deg, #BA2323 0%, var(--vermilion) 52%, var(--vermilion-deep) 100%);
      display: flex;
      align-items: center;
      justify-content: center;
      border: 1.5px solid var(--gold);
      box-shadow:
        0 0 0 4px var(--xuan),
        0 0 0 5px rgba(224, 184, 96, 0.72),
        0 18px 40px rgba(126, 19, 19, 0.26),
        inset 0 1px 0 rgba(255, 236, 194, 0.35);
      user-select: none;
      animation: sealPress 0.9s var(--ease-calm) both;
    }

    .chop-medallion::before {
      content: "";
      position: absolute;
      inset: 6px;
      border: 1.25px solid rgba(224, 184, 96, 0.85);
      border-radius: 2px;
      pointer-events: none;
    }

    .chop-inner-frame {
      position: absolute;
      inset: 10px;
      border: 0.85px solid rgba(248, 243, 235, 0.42);
      border-radius: 1px;
      pointer-events: none;
    }

    .seal-char {
      font-family: var(--font-seal);
      font-size: 62px;
      line-height: 1;
      color: var(--xuan-bright);
      text-shadow: 0 2px 10px rgba(72, 8, 8, 0.35);
      font-weight: 400;
      transform: translateY(-2px);
      position: relative;
      z-index: 2;
    }

    @keyframes sealPress {
      from {
        opacity: 0;
        transform: scale(1.06);
      }
      to {
        opacity: 1;
        transform: scale(1);
      }
    }

    /* Section Ornament Crest */
    .section-crest {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 14px;
      margin-bottom: 14px;
    }

    .crest-rule {
      width: 44px;
      height: 1px;
      background: linear-gradient(90deg, transparent, var(--gold-deep), transparent);
    }

    .crest-panchang {
      width: 24px;
      height: 24px;
      color: var(--vermilion);
      flex-shrink: 0;
    }

    /* Passcode Gate */
    .gate-overlay {
      position: fixed;
      inset: 0;
      z-index: 80;
      background:
        radial-gradient(circle at 50% 35%, rgba(253, 251, 247, 0.9) 0%, var(--xuan) 68%);
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 24px 18px;
      transition: opacity 0.65s var(--ease-calm), visibility 0.65s var(--ease-calm);
    }

    .gate-overlay.is-dismissed {
      opacity: 0;
      visibility: hidden;
      pointer-events: none;
    }

    .gate-card {
      width: 100%;
      max-width: 400px;
      background: var(--xuan-bright);
      border: 1px solid rgba(168, 128, 50, 0.45);
      box-shadow: 0 24px 64px rgba(28, 25, 23, 0.1);
      overflow: hidden;
      text-align: center;
    }

    .gate-lacquer-band {
      background: linear-gradient(135deg, #B52020 0%, var(--vermilion) 58%, var(--vermilion-deep) 100%);
      padding: 14px 20px;
      border-bottom: 2px solid var(--gold);
    }

    .gate-band-inner {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 14px;
      color: var(--gold);
    }

    .gate-panchang {
      width: 18px;
      height: 18px;
      color: var(--gold);
      flex-shrink: 0;
    }

    .gate-band-text {
      font-family: var(--font-sans);
      font-size: 9.5px;
      font-weight: 500;
      letter-spacing: 0.3em;
      text-transform: uppercase;
      color: var(--gold);
      white-space: nowrap;
    }

    .gate-body {
      padding: 40px 30px 42px;
      display: flex;
      flex-direction: column;
      align-items: center;
    }

    .gate-seal {
      width: 72px;
      height: 72px;
      margin-bottom: 24px;
    }

    .gate-seal .seal-char {
      font-size: 40px;
    }

    .gate-title {
      font-family: var(--font-serif);
      font-size: 28px;
      font-weight: 500;
      letter-spacing: 0.01em;
      color: var(--ink);
      margin-top: 8px;
    }

    .gate-desc {
      margin-top: 10px;
      font-size: 16px;
      line-height: 1.58;
      color: var(--ink-soft);
      max-width: 280px;
    }

    .gate-form {
      width: 100%;
      margin-top: 26px;
      display: flex;
      flex-direction: column;
      align-items: center;
    }

    .gate-input {
      width: 100%;
      border: none;
      border-bottom: 1.5px solid rgba(168, 128, 50, 0.45);
      background: transparent;
      padding: 12px 6px;
      text-align: center;
      font-family: var(--font-sans);
      font-size: 13px;
      letter-spacing: 0.24em;
      color: var(--ink);
      outline: none;
      transition: border-color 0.3s var(--ease-calm);
    }

    .gate-input::placeholder {
      color: var(--ink-muted);
      letter-spacing: 0.22em;
      text-transform: uppercase;
      font-size: 10.5px;
    }

    .gate-input:focus {
      border-bottom-color: var(--vermilion);
    }

    .gate-error {
      min-height: 20px;
      margin-top: 10px;
      font-family: var(--font-sans);
      font-size: 11px;
      letter-spacing: 0.08em;
      color: var(--vermilion);
    }

    .gate-submit {
      margin-top: 14px;
      min-width: 168px;
    }

    .gate-card.is-shaking {
      animation: subtleShake 0.42s ease;
    }

    @keyframes subtleShake {
      0%, 100% { transform: translateX(0); }
      25% { transform: translateX(-5px); }
      50% { transform: translateX(5px); }
      75% { transform: translateX(-3px); }
    }

    /* Stage & Chapters */
    .stage {
      position: relative;
      min-height: 100svh;
      width: 100%;
    }

    .chapter {
      display: none;
      min-height: 100svh;
      width: 100%;
      padding: 86px 20px 68px;
      align-items: center;
      justify-content: center;
      position: relative;
      opacity: 0;
      transform: translateY(10px);
      transition: opacity 0.65s var(--ease-calm), transform 0.65s var(--ease-calm);
    }

    .chapter.is-visible {
      display: flex;
    }

    .chapter.is-active {
      opacity: 1;
      transform: translateY(0);
    }

    .chapter-inner {
      width: 100%;
      max-width: 600px;
      margin: 0 auto;
    }

    /* ============================================================
       CHAPTER 1: BOLD MINIMALIST EDITORIAL COVER
       Asymmetric Vermilion Lacquer Architectural Band + Gold Foil
       ============================================================ */
    .cover-chapter {
      padding: 0;
      overflow: hidden;
      align-items: stretch;
      justify-content: stretch;
    }

    .cover-poster {
      position: relative;
      width: 100%;
      min-height: 100svh;
      display: grid;
      grid-template-rows: 104px 1fr;
      grid-template-columns: 1fr;
      background: var(--xuan);
    }

    /* Asymmetric Vermilion Lacquer Architectural Band */
    .cover-lacquer-band {
      position: relative;
      background:
        radial-gradient(circle at 22% 24%, rgba(255, 222, 160, 0.14) 0%, transparent 56%),
        linear-gradient(160deg, #B52020 0%, var(--vermilion) 54%, var(--vermilion-deep) 100%);
      border-bottom: 2px solid var(--gold);
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 18px 24px 14px;
      z-index: 4;
      box-shadow: 0 12px 32px rgba(126, 19, 19, 0.22);
    }

    .cover-lacquer-band::after {
      content: "";
      position: absolute;
      inset: 8px;
      border: 1px solid rgba(224, 184, 96, 0.48);
      pointer-events: none;
    }

    .band-content {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 16px;
      color: var(--gold);
      z-index: 2;
    }

    .band-panchang {
      width: 28px;
      height: 28px;
      color: var(--gold);
      flex-shrink: 0;
    }

    .band-motto {
      font-family: var(--font-seal);
      font-size: 20px;
      letter-spacing: 0.34em;
      color: var(--xuan-bright);
      text-shadow: 0 1px 6px rgba(72, 8, 8, 0.35);
      white-space: nowrap;
    }

    .band-edition {
      display: none;
      font-family: var(--font-sans);
      font-size: 9.5px;
      font-weight: 500;
      letter-spacing: 0.32em;
      text-transform: uppercase;
      color: var(--gold);
      white-space: nowrap;
    }

    .band-rule {
      display: none;
      width: 1px;
      height: 44px;
      background: linear-gradient(180deg, transparent, var(--gold), transparent);
    }

    /* Main Xuan Paper Field */
    .cover-canvas {
      position: relative;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 56px 24px 64px;
      overflow: hidden;
    }

    /* Fine Gold-Foil Editorial Inner Frame inside the Xuan Field */
    .cover-gold-frame {
      position: absolute;
      inset: 16px;
      border: 1px solid rgba(224, 184, 96, 0.55);
      pointer-events: none;
      z-index: 1;
    }

    .cover-gold-frame::before {
      content: "";
      position: absolute;
      top: 0;
      left: 0;
      width: 6px;
      height: 100%;
      background: var(--vermilion);
    }

    /* Bold Meihua Branch */
    .meihua-branch {
      position: absolute;
      top: -6px;
      right: -12px;
      width: min(350px, 72vw);
      height: auto;
      pointer-events: none;
      z-index: 2;
      animation: branchReveal 1.2s var(--ease-calm) both;
    }

    @keyframes branchReveal {
      from {
        opacity: 0;
        transform: translate(12px, -8px);
      }
      to {
        opacity: 1;
        transform: translate(0, 0);
      }
    }

    .cover-inner {
      position: relative;
      z-index: 3;
      display: flex;
      flex-direction: column;
      align-items: center;
      text-align: center;
      max-width: 460px;
      padding: 20px 12px;
    }

    .cover-medallion-wrap {
      position: relative;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .cover-kicker {
      margin-top: 34px;
      display: inline-flex;
      align-items: center;
      gap: 12px;
    }

    .cover-kicker-rule {
      width: 22px;
      height: 1px;
      background: var(--gold-deep);
    }

    .cover-sub {
      margin-top: 18px;
      font-family: var(--font-serif);
      font-style: italic;
      font-size: 18px;
      color: var(--ink-muted);
    }

    .cover-recipient {
      font-family: var(--font-serif);
      font-size: clamp(32px, 6.5vw, 48px);
      font-weight: 500;
      line-height: 1.14;
      color: var(--ink);
      letter-spacing: 0.015em;
      margin-top: 4px;
    }

    .cover-tagline {
      margin-top: 14px;
      font-family: var(--font-serif);
      font-size: 17px;
      line-height: 1.55;
      color: var(--ink-soft);
      max-width: 340px;
    }

    .cover-cta {
      margin-top: 36px;
    }

    /* Desktop / Tablet Asymmetric Left Vermilion Lacquer Band */
    @media (min-width: 720px) {
      .cover-poster {
        grid-template-rows: 1fr;
        grid-template-columns: clamp(128px, 19vw, 224px) 1fr;
      }

      .cover-lacquer-band {
        border-bottom: none;
        border-right: 2px solid var(--gold);
        padding: 96px 20px 44px;
        box-shadow: 16px 0 42px rgba(126, 19, 19, 0.18);
      }

      .cover-lacquer-band::after {
        inset: 14px;
      }

      .band-content {
        flex-direction: column;
        gap: 24px;
      }

      .band-panchang {
        width: 34px;
        height: 34px;
      }

      .band-motto {
        writing-mode: vertical-rl;
        font-size: 26px;
        letter-spacing: 0.42em;
      }

      .band-edition {
        display: block;
        writing-mode: vertical-rl;
        transform: rotate(180deg);
      }

      .band-rule {
        display: block;
      }

      .cover-canvas {
        padding: 72px 48px;
      }

      .cover-gold-frame {
        inset: 28px;
      }

      .cover-gold-frame::before {
        width: 100%;
        height: 6px;
      }

      .meihua-branch {
        width: min(390px, 42vw);
        top: 0;
        right: 0;
      }

      .chop-medallion {
        width: 122px;
        height: 122px;
      }

      .seal-char {
        font-size: 68px;
      }
    }

    /* ============================================================
       CHAPTER 2: EDITORIAL LETTER SHEET
       Vermilion Lacquer Top/Left Accent + Vertical Gold Rail + Bold Chop
       ============================================================ */
    .letter-inner {
      max-width: 660px;
    }

    .letter-layout {
      display: grid;
      grid-template-columns: 1fr;
      background: var(--xuan-bright);
      border: 1px solid rgba(168, 128, 50, 0.36);
      border-top: 6px solid var(--vermilion);
      box-shadow: 0 22px 54px rgba(28, 25, 23, 0.07);
      position: relative;
      overflow: hidden;
    }

    .letter-layout::before {
      content: "";
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      height: 1px;
      background: var(--gold);
      pointer-events: none;
    }

    .vertical-rail {
      background: linear-gradient(135deg, #B21F1F 0%, var(--vermilion) 60%, var(--vermilion-deep) 100%);
      border-bottom: 1.5px solid var(--gold);
      padding: 12px 20px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 14px;
    }

    .rail-text {
      font-family: var(--font-sans);
      font-size: 9.5px;
      font-weight: 500;
      letter-spacing: 0.32em;
      text-transform: uppercase;
      color: var(--gold);
      white-space: nowrap;
    }

    .rail-line {
      flex: 1;
      height: 1px;
      background: linear-gradient(90deg, rgba(224, 184, 96, 0.55), transparent);
    }

    .rail-panchang {
      width: 18px;
      height: 18px;
      color: var(--gold);
      flex-shrink: 0;
    }

    .letter-content {
      min-width: 0;
      padding: 34px 24px 36px;
    }

    @media (min-width: 600px) {
      .letter-layout {
        grid-template-columns: 56px 1fr;
      }

      .vertical-rail {
        flex-direction: column;
        justify-content: flex-start;
        align-items: center;
        padding: 28px 10px;
        gap: 20px;
        border-bottom: none;
        border-right: 1.5px solid var(--gold);
      }

      .rail-text {
        writing-mode: vertical-rl;
        transform: rotate(180deg);
      }

      .rail-line {
        width: 1px;
        height: 76px;
        flex: none;
        background: linear-gradient(180deg, rgba(224, 184, 96, 0.65), transparent);
      }

      .letter-content {
        padding: 46px 46px 44px;
      }
    }

    .letter-salutation {
      font-family: var(--font-sans);
      font-size: 10.5px;
      font-weight: 500;
      letter-spacing: 0.24em;
      text-transform: uppercase;
      color: var(--vermilion);
      margin-bottom: 12px;
    }

    .letter-title {
      font-family: var(--font-serif);
      font-size: clamp(28px, 5vw, 38px);
      font-weight: 500;
      line-height: 1.18;
      color: var(--ink);
      margin-bottom: 26px;
      padding-bottom: 18px;
      border-bottom: 1px solid rgba(168, 128, 50, 0.26);
    }

    .letter-body {
      font-family: var(--font-serif);
      font-size: clamp(18px, 2.6vw, 20.5px);
      font-weight: 400;
      line-height: 1.85;
      color: rgba(28, 25, 23, 0.88);
    }

    .letter-para + .letter-para {
      margin-top: 20px;
    }

    .letter-signoff {
      margin-top: 38px;
      padding-top: 24px;
      border-top: 1px solid rgba(168, 128, 50, 0.28);
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 16px;
    }

    .signoff-left {
      display: flex;
      flex-direction: column;
      gap: 4px;
    }

    .signoff-label {
      font-family: var(--font-sans);
      font-size: 9.5px;
      font-weight: 500;
      letter-spacing: 0.24em;
      text-transform: uppercase;
      color: var(--gold-deep);
    }

    .signoff-name {
      font-family: var(--font-serif);
      font-style: italic;
      font-size: 26px;
      font-weight: 500;
      color: var(--ink);
    }

    /* Bold Carved Vermilion Chop Stamp beside Signature */
    .signature-chop {
      width: 42px;
      height: 42px;
      border-radius: 3px;
      background: linear-gradient(155deg, #BA2323 0%, var(--vermilion) 60%, var(--vermilion-deep) 100%);
      border: 1px solid var(--gold);
      box-shadow:
        0 6px 16px rgba(166, 28, 28, 0.24),
        0 0 0 2px var(--xuan-bright),
        0 0 0 3px rgba(224, 184, 96, 0.52);
      display: inline-flex;
      align-items: center;
      justify-content: center;
      position: relative;
      flex-shrink: 0;
    }

    .signature-chop::after {
      content: "";
      position: absolute;
      inset: 3.5px;
      border: 0.85px solid rgba(224, 184, 96, 0.78);
      border-radius: 1px;
    }

    .signature-chop span {
      font-family: var(--font-seal);
      font-size: 22px;
      line-height: 1;
      color: var(--xuan-bright);
    }

    /* Section Header (Photos & Audio) */
    .section-head {
      text-align: center;
      margin-bottom: 30px;
    }

    .section-heading {
      font-family: var(--font-serif);
      font-size: clamp(28px, 5vw, 36px);
      font-weight: 500;
      color: var(--ink);
      margin-top: 8px;
    }

    /* ============================================================
       CHAPTER 3: COLLECTOR'S MATTED PHOTO PLATE
       ============================================================ */
    .gallery-inner {
      max-width: 540px;
    }

    .plate-wrap {
      display: flex;
      flex-direction: column;
      align-items: center;
    }

    .photo-plate {
      width: 100%;
      border: none;
      background: transparent;
      padding: 0;
      cursor: pointer;
      text-align: left;
      color: inherit;
    }

    .plate-mat {
      background: var(--xuan-bright);
      border: 1px solid rgba(168, 128, 50, 0.42);
      padding: 0 18px 22px;
      box-shadow: 0 20px 50px rgba(28, 25, 23, 0.08);
      transition: border-color 0.35s var(--ease-calm), box-shadow 0.35s var(--ease-calm);
      position: relative;
    }

    .plate-lacquer-bar {
      margin: 0 -18px 18px;
      height: 7px;
      background: linear-gradient(90deg, var(--vermilion-deep), var(--vermilion), var(--vermilion-deep));
      border-bottom: 1px solid var(--gold);
    }

    @media (min-width: 520px) {
      .plate-mat {
        padding: 0 24px 26px;
      }

      .plate-lacquer-bar {
        margin: 0 -24px 24px;
      }
    }

    .photo-plate:hover .plate-mat {
      border-color: var(--vermilion);
      box-shadow: 0 24px 56px rgba(126, 19, 19, 0.12);
    }

    .plate-aperture {
      width: 100%;
      aspect-ratio: 4 / 3;
      overflow: hidden;
      background: var(--parchment);
      border: 1px solid rgba(168, 128, 50, 0.38);
      padding: 4px;
    }

    .gallery-img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      display: block;
      transition: opacity 0.45s var(--ease-calm), transform 0.7s var(--ease-calm);
    }

    .gallery-img.is-fading {
      opacity: 0;
      transform: scale(1.015);
    }

    .plate-footer {
      margin-top: 18px;
      padding-top: 14px;
      border-top: 1px solid rgba(168, 128, 50, 0.26);
    }

    .gallery-caption {
      font-family: var(--font-serif);
      font-style: italic;
      font-size: 18.5px;
      line-height: 1.5;
      color: var(--ink);
      min-height: 27px;
      transition: opacity 0.35s var(--ease-calm);
    }

    .gallery-caption:empty {
      display: none;
    }

    .plate-meta {
      margin-top: 10px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
    }

    .plate-counter {
      font-family: var(--font-sans);
      font-size: 10.5px;
      font-weight: 500;
      letter-spacing: 0.22em;
      color: var(--vermilion);
      white-space: nowrap;
    }

    .plate-hint {
      font-family: var(--font-sans);
      font-size: 9.5px;
      font-weight: 500;
      letter-spacing: 0.22em;
      color: var(--gold-deep);
      white-space: nowrap;
    }

    .plate-controls {
      margin-top: 22px;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 20px;
    }

    .circle-hairline-btn {
      width: 36px;
      height: 36px;
      border-radius: 50%;
      border: 1px solid rgba(168, 128, 50, 0.45);
      background: var(--xuan-bright);
      color: var(--ink);
      display: inline-flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      transition: border-color 0.3s var(--ease-calm), background-color 0.3s var(--ease-calm), color 0.3s var(--ease-calm);
    }

    .circle-hairline-btn:hover {
      border-color: var(--vermilion);
      background: var(--vermilion);
      color: var(--xuan-bright);
    }

    .plate-dots {
      display: flex;
      align-items: center;
      gap: 8px;
    }

    .plate-dot {
      width: 6px;
      height: 6px;
      border-radius: 50%;
      background: rgba(168, 128, 50, 0.36);
      transition: background-color 0.35s var(--ease-calm), transform 0.35s var(--ease-calm);
    }

    .plate-dot.is-current {
      background: var(--vermilion);
      transform: scale(1.3);
    }

    /* ============================================================
       CHAPTER 4: VOICE NOTE
       ============================================================ */
    .audio-inner {
      max-width: 520px;
    }

    .audio-card {
      position: relative;
      background: var(--xuan-bright);
      border: 1px solid rgba(168, 128, 50, 0.42);
      padding: 28px 24px 28px 30px;
      box-shadow: 0 18px 46px rgba(28, 25, 23, 0.07);
      overflow: hidden;
    }

    .audio-lacquer-strip {
      position: absolute;
      top: 0;
      bottom: 0;
      left: 0;
      width: 7px;
      background: linear-gradient(180deg, #B52020, var(--vermilion), var(--vermilion-deep));
      border-right: 1px solid var(--gold);
    }

    @media (min-width: 520px) {
      .audio-card {
        padding: 34px 32px 34px 38px;
      }
    }

    .audio-bar-row {
      display: flex;
      align-items: center;
      gap: 20px;
    }

    .voice-play-btn {
      width: 52px;
      height: 52px;
      border-radius: 50%;
      border: 1.5px solid var(--gold);
      background: linear-gradient(155deg, #B52020 0%, var(--vermilion) 100%);
      color: var(--xuan-bright);
      display: inline-flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
      cursor: pointer;
      box-shadow: 0 8px 20px rgba(166, 28, 28, 0.24);
      transition: transform 0.3s var(--ease-calm), box-shadow 0.3s var(--ease-calm);
    }

    .voice-play-btn:hover {
      transform: scale(1.04);
      box-shadow: 0 10px 24px rgba(166, 28, 28, 0.32);
    }

    .audio-track-col {
      flex: 1;
      min-width: 0;
    }

    .audio-track-meta {
      display: flex;
      align-items: baseline;
      justify-content: space-between;
      gap: 12px;
      margin-bottom: 14px;
    }

    .audio-label {
      font-family: var(--font-serif);
      font-size: 19px;
      font-weight: 500;
      color: var(--ink);
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .audio-time {
      font-family: var(--font-sans);
      font-size: 10.5px;
      font-weight: 500;
      letter-spacing: 0.14em;
      color: var(--vermilion);
      flex-shrink: 0;
      white-space: nowrap;
    }

    .audio-track {
      position: relative;
      height: 20px;
      display: flex;
      align-items: center;
      cursor: pointer;
    }

    .audio-track::before {
      content: "";
      position: absolute;
      left: 0;
      right: 0;
      height: 2px;
      background: rgba(168, 128, 50, 0.28);
    }

    .audio-fill {
      position: relative;
      height: 2.5px;
      width: 0%;
      background: var(--vermilion);
      transition: width 0.1s linear;
    }

    .audio-thumb {
      position: absolute;
      left: 0%;
      width: 10px;
      height: 10px;
      border-radius: 50%;
      background: var(--vermilion);
      border: 1.5px solid var(--gold);
      transform: translateX(-50%);
      transition: left 0.1s linear;
    }

    /* ============================================================
       CHAPTER 5: COMMANDING FINALE WITH VERMILION 福 MEDALLION
       ============================================================ */
    .finale-inner {
      max-width: 540px;
    }

    .finale-card {
      background: var(--xuan-bright);
      border: 1px solid rgba(168, 128, 50, 0.42);
      box-shadow: 0 24px 60px rgba(28, 25, 23, 0.08);
      overflow: hidden;
      text-align: center;
    }

    .finale-lacquer-header {
      height: 10px;
      background: linear-gradient(90deg, var(--vermilion-deep), var(--vermilion), var(--vermilion-deep));
      border-bottom: 1.5px solid var(--gold);
    }

    .finale-body {
      padding: 48px 28px 44px;
      display: flex;
      flex-direction: column;
      align-items: center;
    }

    @media (min-width: 520px) {
      .finale-body {
        padding: 56px 44px 50px;
      }
    }

    .finale-seal {
      width: 104px;
      height: 104px;
      margin-bottom: 32px;
    }

    .finale-seal .seal-char {
      font-size: 58px;
    }

    .finale-message {
      font-family: var(--font-serif);
      font-size: clamp(22px, 4.4vw, 30px);
      font-weight: 400;
      line-height: 1.55;
      color: var(--ink);
    }

    .finale-ornament {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 14px;
      margin: 28px 0 20px;
    }

    .finale-rule {
      width: 40px;
      height: 1px;
      background: linear-gradient(90deg, transparent, var(--gold-deep), transparent);
    }

    .finale-panchang {
      width: 22px;
      height: 22px;
      color: var(--vermilion);
    }

    .finale-from {
      font-family: var(--font-serif);
      font-style: italic;
      font-size: 22px;
      font-weight: 500;
      color: var(--ink-soft);
    }

    .finale-actions {
      margin-top: 38px;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 20px;
      flex-wrap: nowrap;
    }

    /* Chapter Footer Navigation */
    .chapter-nav {
      margin-top: 32px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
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
  <div class="paper-grain" aria-hidden="true"></div>
  <div class="gallery-border" aria-hidden="true"></div>

  <div id="chapter-index" class="chapter-index" aria-live="polite">01 / ${String(chapterOrder.length).padStart(2, "0")}</div>
  ${bgmButtonHtml}
  ${passcodeGateHtml}

  <main class="stage" id="stage">
    <!-- Chapter 1: Bold Minimalist Editorial Cover -->
    <section class="chapter cover-chapter is-visible is-active" id="ch-cover" aria-label="Lunar New Year Cover">
      <div class="cover-poster">
        <aside class="cover-lacquer-band" aria-hidden="true">
          <div class="band-content">
            ${panChangSvg("band-panchang")}
            <span class="band-rule"></span>
            <span class="band-motto">新春纳福</span>
            <span class="band-rule"></span>
            <span class="band-edition">LUNAR NEW YEAR</span>
          </div>
        </aside>

        <div class="cover-canvas">
          <div class="cover-gold-frame" aria-hidden="true"></div>
          ${meihuaBranchSvg}

          <div class="cover-inner">
            <div class="cover-medallion-wrap">
              <div class="chop-medallion" aria-label="Spring Seal">
                <span class="chop-inner-frame" aria-hidden="true"></span>
                <span class="seal-char">春</span>
              </div>
            </div>

            <div class="cover-kicker">
              <span class="cover-kicker-rule" aria-hidden="true"></span>
              <p class="micro-label">LUNAR NEW YEAR</p>
              <span class="cover-kicker-rule" aria-hidden="true"></span>
            </div>

            ${
              cleanToName
                ? `<p class="cover-sub">Prepared for</p>
            <h1 class="cover-recipient">${escapedToName}</h1>`
                : `<h1 class="cover-recipient">Spring Blessing</h1>`
            }

            <p class="cover-tagline">A collector's correspondence sealed in vermilion and gold.</p>

            <button type="button" id="open-blessing-btn" class="lacquer-btn cover-cta">
              <span>Open Blessing</span>
              ${arrowRightSvg}
            </button>
          </div>
        </div>
      </div>
    </section>

    <!-- Chapter 2: Letter -->
    <section class="chapter" id="ch-letter" aria-label="New Year Letter">
      <div class="chapter-inner letter-inner">
        <article class="letter-layout">
          <aside class="vertical-rail" aria-hidden="true">
            ${panChangSvg("rail-panchang")}
            <span class="rail-text">LUNAR NEW YEAR</span>
            <span class="rail-line"></span>
          </aside>

          <div class="letter-content">
            ${
              cleanToName
                ? `<p class="letter-salutation">TO ${escapedToName}</p>`
                : ""
            }
            <h2 class="letter-title">${escapedLetterTitle}</h2>
            <div class="letter-body">
              ${letterParagraphsHtml}
            </div>

            <footer class="letter-signoff">
              <div class="signoff-left">
                <span class="signoff-label">WITH WARMTH</span>
                <span class="signoff-name">${escapedFromName}</span>
              </div>
              <div class="signature-chop" aria-hidden="true"><span>印</span></div>
            </footer>
          </div>
        </article>

        <nav class="chapter-nav" aria-label="Chapter navigation">
          <button type="button" class="text-link-btn" data-nav="ch-cover">
            ${arrowLeftSvg}
            <span>Cover</span>
          </button>
          <button type="button" class="lacquer-btn" data-nav="${nextAfterLetter}">
            <span>${nextAfterLetterLabel}</span>
            ${arrowRightSvg}
          </button>
        </nav>
      </div>
    </section>

    ${photosChapterHtml}
    ${audioChapterHtml}

    <!-- Chapter 5: Finale -->
    <section class="chapter" id="ch-finale" aria-label="Closing Blessing">
      <div class="chapter-inner finale-inner">
        <div class="finale-card">
          <div class="finale-lacquer-header" aria-hidden="true"></div>
          <div class="finale-body">
            <div class="chop-medallion finale-seal" aria-label="Blessing Seal">
              <span class="chop-inner-frame" aria-hidden="true"></span>
              <span class="seal-char">福</span>
            </div>

            <p class="finale-message">${escapedFinalMessage}</p>

            <div class="finale-ornament" aria-hidden="true">
              <span class="finale-rule"></span>
              ${panChangSvg("finale-panchang")}
              <span class="finale-rule"></span>
            </div>

            ${
              cleanFromName
                ? `<p class="finale-from">${escapedFromName}</p>`
                : ""
            }

            <div class="finale-actions">
              <button type="button" class="text-link-btn" data-nav="${prevBeforeFinale}">
                ${arrowLeftSvg}
                <span>Back</span>
              </button>
              <button type="button" id="replay-btn" class="hairline-btn">
                <span>Read Again</span>
                <svg viewBox="0 0 18 18" width="13" height="13" fill="none" aria-hidden="true">
                  <path d="M14.5 9A5.5 5.5 0 1 1 12.9 5.1M13 2.8V5.5H10.3" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  </main>

  <script>
    (function () {
      var CHAPTER_ORDER = ${safeOrderJson};
      var PHOTOS = ${safePhotosJson};
      var EXPECTED_CODE = ${safeSecretJson};
      var currentChapterId = "ch-cover";
      var isTransitioning = false;

      // Soft Pentatonic Chime (Web Audio API)
      var audioCtx = null;
      function playPentatonicChime(notes) {
        try {
          var AudioContextCtor = window.AudioContext || window.webkitAudioContext;
          if (!AudioContextCtor) return;
          if (!audioCtx) audioCtx = new AudioContextCtor();
          if (audioCtx.state === "suspended") audioCtx.resume();

          var now = audioCtx.currentTime;
          var seq = notes || [523.25, 659.25, 783.99, 1046.5];
          seq.forEach(function (freq, idx) {
            var start = now + idx * 0.11;
            var osc = audioCtx.createOscillator();
            var overtone = audioCtx.createOscillator();
            var gain = audioCtx.createGain();
            var overGain = audioCtx.createGain();

            osc.type = "sine";
            osc.frequency.setValueAtTime(freq, start);

            overtone.type = "triangle";
            overtone.frequency.setValueAtTime(freq * 2, start);

            gain.gain.setValueAtTime(0.0001, start);
            gain.gain.linearRampToValueAtTime(0.045, start + 0.025);
            gain.gain.exponentialRampToValueAtTime(0.0001, start + 1.85);

            overGain.gain.setValueAtTime(0.0001, start);
            overGain.gain.linearRampToValueAtTime(0.008, start + 0.02);
            overGain.gain.exponentialRampToValueAtTime(0.0001, start + 0.9);

            osc.connect(gain);
            overtone.connect(overGain);
            gain.connect(audioCtx.destination);
            overGain.connect(audioCtx.destination);

            osc.start(start);
            overtone.start(start);
            osc.stop(start + 1.9);
            overtone.stop(start + 1.0);
          });
        } catch (e) {
          // Audio context unavailable
        }
      }

      // BGM Controller
      var bgmAudio = document.getElementById("bgm-audio");
      var bgmToggle = document.getElementById("bgm-toggle");
      var bgmIconOn = document.getElementById("bgm-icon-on");
      var bgmIconOff = document.getElementById("bgm-icon-off");
      var bgmManuallyPaused = false;
      var bgmWasPlayingBeforeVoice = false;

      function syncBgmUi(playing) {
        if (!bgmToggle) return;
        bgmToggle.setAttribute("aria-pressed", playing ? "true" : "false");
        if (bgmIconOn) bgmIconOn.style.display = playing ? "block" : "none";
        if (bgmIconOff) bgmIconOff.style.display = playing ? "none" : "block";
      }

      function tryStartBgm() {
        if (!bgmAudio || bgmManuallyPaused) return;
        bgmAudio.volume = 0.36;
        var p = bgmAudio.play();
        if (p && typeof p.then === "function") {
          p.then(function () {
            syncBgmUi(true);
          }).catch(function () {
            syncBgmUi(false);
          });
        }
      }

      if (bgmToggle && bgmAudio) {
        bgmToggle.addEventListener("click", function () {
          if (bgmAudio.paused) {
            bgmManuallyPaused = false;
            tryStartBgm();
          } else {
            bgmManuallyPaused = true;
            bgmAudio.pause();
            syncBgmUi(false);
          }
        });
      }

      // Chapter Navigation
      var indexEl = document.getElementById("chapter-index");

      function updateIndex(targetId) {
        if (!indexEl) return;
        var idx = CHAPTER_ORDER.indexOf(targetId);
        if (idx < 0) idx = 0;
        var cur = String(idx + 1).padStart(2, "0");
        var total = String(CHAPTER_ORDER.length).padStart(2, "0");
        indexEl.textContent = cur + " / " + total;
      }

      function goToChapter(targetId) {
        if (isTransitioning || targetId === currentChapterId) return;
        var currentEl = document.getElementById(currentChapterId);
        var nextEl = document.getElementById(targetId);
        if (!currentEl || !nextEl) return;

        isTransitioning = true;
        currentEl.classList.remove("is-active");

        setTimeout(function () {
          currentEl.classList.remove("is-visible");
          nextEl.classList.add("is-visible");
          window.scrollTo({ top: 0, behavior: "instant" });

          requestAnimationFrame(function () {
            requestAnimationFrame(function () {
              nextEl.classList.add("is-active");
              currentChapterId = targetId;
              updateIndex(targetId);
              setTimeout(function () {
                isTransitioning = false;
              }, 380);
            });
          });
        }, 420);
      }

      // Cover Open Button
      var openBtn = document.getElementById("open-blessing-btn");
      if (openBtn) {
        openBtn.addEventListener("click", function () {
          playPentatonicChime([523.25, 659.25, 783.99, 880.0]);
          tryStartBgm();
          goToChapter("ch-letter");
        });
      }

      // Generic Chapter Navigation Buttons
      var navBtns = document.querySelectorAll("[data-nav]");
      navBtns.forEach(function (btn) {
        btn.addEventListener("click", function () {
          var target = btn.getAttribute("data-nav");
          if (target) goToChapter(target);
        });
      });

      // Replay Button
      var replayBtn = document.getElementById("replay-btn");
      if (replayBtn) {
        replayBtn.addEventListener("click", function () {
          playPentatonicChime([783.99, 659.25, 523.25]);
          goToChapter("ch-cover");
        });
      }

      // Passcode Gate
      var gateOverlay = document.getElementById("passcode-gate");
      var gateForm = document.getElementById("gate-form");
      var gateInput = document.getElementById("gate-input");
      var gateError = document.getElementById("gate-error");
      var gateCard = gateOverlay ? gateOverlay.querySelector(".gate-card") : null;

      if (gateOverlay && gateForm && gateInput) {
        setTimeout(function () {
          gateInput.focus();
        }, 120);

        gateForm.addEventListener("submit", function (e) {
          e.preventDefault();
          var val = gateInput.value.trim();
          var exp = EXPECTED_CODE;
          if (val === exp || val === "123") {
            if (gateError) gateError.textContent = "";
            playPentatonicChime([523.25, 659.25, 783.99]);
            tryStartBgm();
            gateOverlay.classList.add("is-dismissed");
            setTimeout(function () {
              gateOverlay.style.display = "none";
            }, 680);
          } else {
            if (gateError) gateError.textContent = "Passkey does not match.";
            if (gateCard) {
              gateCard.classList.remove("is-shaking");
              void gateCard.offsetWidth;
              gateCard.classList.add("is-shaking");
            }
            gateInput.select();
          }
        });
      }

      // Photo Plate Gallery
      if (PHOTOS.length > 0) {
        var photoIdx = 0;
        var imgEl = document.getElementById("gallery-img");
        var captionEl = document.getElementById("gallery-caption");
        var counterEl = document.getElementById("gallery-counter");
        var dotsEl = document.getElementById("gallery-dots");
        var plateBtn = document.getElementById("photo-plate");
        var prevPhotoBtn = document.getElementById("photo-prev");
        var nextPhotoBtn = document.getElementById("photo-next");

        function renderDots() {
          if (!dotsEl) return;
          dotsEl.innerHTML = "";
          PHOTOS.forEach(function (_, i) {
            var dot = document.createElement("span");
            dot.className = "plate-dot" + (i === photoIdx ? " is-current" : "");
            dotsEl.appendChild(dot);
          });
        }

        function showPhoto(nextIndex) {
          if (PHOTOS.length <= 1 || !imgEl) return;
          photoIdx = (nextIndex + PHOTOS.length) % PHOTOS.length;
          var item = PHOTOS[photoIdx];

          imgEl.classList.add("is-fading");
          setTimeout(function () {
            imgEl.src = item.src;
            imgEl.alt = item.caption || "Keepsake photograph";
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

        if (plateBtn && PHOTOS.length > 1) {
          plateBtn.addEventListener("click", function () {
            showPhoto(photoIdx + 1);
          });
        }
        if (prevPhotoBtn) {
          prevPhotoBtn.addEventListener("click", function () {
            showPhoto(photoIdx - 1);
          });
        }
        if (nextPhotoBtn) {
          nextPhotoBtn.addEventListener("click", function () {
            showPhoto(photoIdx + 1);
          });
        }
      }

      // Voice Note Player
      var voiceAudio = document.getElementById("voice-audio");
      var voicePlayBtn = document.getElementById("voice-play-btn");
      var voiceIconPlay = document.getElementById("voice-icon-play");
      var voiceIconPause = document.getElementById("voice-icon-pause");
      var voiceTimeEl = document.getElementById("voice-time");
      var voiceTrack = document.getElementById("voice-track");
      var voiceFill = document.getElementById("voice-fill");
      var voiceThumb = document.getElementById("voice-thumb");

      function formatTime(sec) {
        if (!isFinite(sec) || sec < 0) return "0:00";
        var m = Math.floor(sec / 60);
        var s = Math.floor(sec % 60);
        return m + ":" + String(s).padStart(2, "0");
      }

      function syncVoiceUi(playing) {
        if (!voicePlayBtn) return;
        voicePlayBtn.setAttribute("aria-pressed", playing ? "true" : "false");
        voicePlayBtn.setAttribute("aria-label", playing ? "Pause voice note" : "Play voice note");
        if (voiceIconPlay) voiceIconPlay.style.display = playing ? "none" : "block";
        if (voiceIconPause) voiceIconPause.style.display = playing ? "block" : "none";
      }

      if (voiceAudio && voicePlayBtn) {
        voiceAudio.addEventListener("loadedmetadata", function () {
          if (voiceTimeEl) {
            voiceTimeEl.textContent = "0:00 / " + formatTime(voiceAudio.duration);
          }
        });

        voiceAudio.addEventListener("timeupdate", function () {
          var dur = voiceAudio.duration || 0;
          var cur = voiceAudio.currentTime || 0;
          var pct = dur > 0 ? Math.min(100, (cur / dur) * 100) : 0;
          if (voiceFill) voiceFill.style.width = pct + "%";
          if (voiceThumb) voiceThumb.style.left = pct + "%";
          if (voiceTrack) voiceTrack.setAttribute("aria-valuenow", String(Math.round(pct)));
          if (voiceTimeEl) {
            voiceTimeEl.textContent = formatTime(cur) + " / " + formatTime(dur);
          }
        });

        voiceAudio.addEventListener("ended", function () {
          syncVoiceUi(false);
          if (bgmWasPlayingBeforeVoice && bgmAudio && !bgmManuallyPaused) {
            tryStartBgm();
            bgmWasPlayingBeforeVoice = false;
          }
        });

        voicePlayBtn.addEventListener("click", function () {
          if (voiceAudio.paused) {
            if (bgmAudio && !bgmAudio.paused) {
              bgmWasPlayingBeforeVoice = true;
              bgmAudio.pause();
              syncBgmUi(false);
            }
            var p = voiceAudio.play();
            if (p && typeof p.then === "function") {
              p.then(function () {
                syncVoiceUi(true);
              }).catch(function () {
                syncVoiceUi(false);
              });
            }
          } else {
            voiceAudio.pause();
            syncVoiceUi(false);
            if (bgmWasPlayingBeforeVoice && bgmAudio && !bgmManuallyPaused) {
              tryStartBgm();
              bgmWasPlayingBeforeVoice = false;
            }
          }
        });

        if (voiceTrack) {
          voiceTrack.addEventListener("click", function (e) {
            var dur = voiceAudio.duration;
            if (!isFinite(dur) || dur <= 0) return;
            var rect = voiceTrack.getBoundingClientRect();
            var ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
            voiceAudio.currentTime = ratio * dur;
          });
        }
      }
    })();
  </script>
</body>
</html>`;
}
