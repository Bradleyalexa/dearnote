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

function renderDelftCornerSvg(positionClass: string): string {
  return `<svg class="delft-corner ${positionClass}" viewBox="0 0 56 56" fill="none" aria-hidden="true">
    <path d="M2 52V10C2 5.6 5.6 2 10 2H52" stroke="#163A70" stroke-width="1.25"/>
    <path d="M7 46V12C7 9.2 9.2 7 12 7H46" stroke="#94A4B8" stroke-width="0.85"/>
    <path d="M12 12C18 12 22 15.5 22 21C16.5 21 12 17.5 12 12Z" fill="#163A70" fill-opacity="0.14" stroke="#163A70" stroke-width="0.95"/>
    <path d="M12 12C12 19 15.5 24 21 24" stroke="#163A70" stroke-width="0.85" stroke-linecap="round"/>
    <path d="M12 12C19 12 24 15.5 24 21" stroke="#163A70" stroke-width="0.85" stroke-linecap="round"/>
    <path d="M26 7C29 7 31 9 31 11.5C28.5 11.5 26 9.8 26 7Z" fill="#163A70" fill-opacity="0.22"/>
    <path d="M7 26C7 29 9 31 11.5 31C11.5 28.5 9.8 26 7 26Z" fill="#163A70" fill-opacity="0.22"/>
    <circle cx="12" cy="12" r="2.1" fill="#163A70"/>
    <circle cx="22.5" cy="22.5" r="1.4" fill="#94A4B8"/>
    <circle cx="36" cy="7" r="1.15" fill="#163A70" fill-opacity="0.65"/>
    <circle cx="7" cy="36" r="1.15" fill="#163A70" fill-opacity="0.65"/>
  </svg>`;
}

function renderTileBracketSvg(positionClass: string): string {
  return `<svg class="tile-bracket ${positionClass}" viewBox="0 0 32 32" fill="none" aria-hidden="true">
    <path d="M2 28V6C2 3.8 3.8 2 6 2H28" stroke="#163A70" stroke-width="1.2"/>
    <path d="M6 22V8C6 6.9 6.9 6 8 6H22" stroke="#94A4B8" stroke-width="0.8"/>
    <polygon points="8,8 12.5,9.5 9.5,12.5" fill="#163A70" fill-opacity="0.7"/>
    <circle cx="15" cy="6" r="1" fill="#163A70" fill-opacity="0.6"/>
    <circle cx="6" cy="15" r="1" fill="#163A70" fill-opacity="0.6"/>
  </svg>`;
}

function renderCobaltDividerSvg(): string {
  return `<svg class="cobalt-divider" viewBox="0 0 240 20" fill="none" aria-hidden="true">
    <line x1="4" y1="10" x2="86" y2="10" stroke="#94A4B8" stroke-width="0.9"/>
    <line x1="154" y1="10" x2="236" y2="10" stroke="#94A4B8" stroke-width="0.9"/>
    <path d="M92 10C96 6 102 6 106 10C102 14 96 14 92 10Z" stroke="#163A70" stroke-width="0.9" fill="#163A70" fill-opacity="0.1"/>
    <path d="M134 10C138 6 144 6 148 10C144 14 138 14 134 10Z" stroke="#163A70" stroke-width="0.9" fill="#163A70" fill-opacity="0.1"/>
    <polygon points="120,2.5 126.5,10 120,17.5 113.5,10" stroke="#163A70" stroke-width="1" fill="#F8FAFD"/>
    <polygon points="120,6 123.5,10 120,14 116.5,10" fill="#163A70"/>
    <circle cx="88" cy="10" r="1.4" fill="#163A70"/>
    <circle cx="152" cy="10" r="1.4" fill="#163A70"/>
  </svg>`;
}

function renderPorcelainPlateSvg(): string {
  const rays: string[] = [];
  const totalPlumes = 16;
  for (let i = 0; i < totalPlumes; i++) {
    const angle = (i * 360) / totalPlumes;
    const rad = (angle * Math.PI) / 180;
    const isMajor = i % 2 === 0;
    const rStart = 76;
    const rMid = isMajor ? 124 : 112;
    const rEnd = isMajor ? 150 : 134;
    const x1 = (180 + Math.cos(rad) * rStart).toFixed(2);
    const y1 = (180 + Math.sin(rad) * rStart).toFixed(2);
    const xm = (180 + Math.cos(rad) * rMid).toFixed(2);
    const ym = (180 + Math.sin(rad) * rMid).toFixed(2);
    const x2 = (180 + Math.cos(rad) * rEnd).toFixed(2);
    const y2 = (180 + Math.sin(rad) * rEnd).toFixed(2);

    const perp = rad + Math.PI / 2;
    const spread = isMajor ? 7.5 : 4.5;
    const lx = (180 + Math.cos(rad) * (rMid - 6) + Math.cos(perp) * spread).toFixed(2);
    const ly = (180 + Math.sin(rad) * (rMid - 6) + Math.sin(perp) * spread).toFixed(2);
    const rx = (180 + Math.cos(rad) * (rMid - 6) - Math.cos(perp) * spread).toFixed(2);
    const ry = (180 + Math.sin(rad) * (rMid - 6) - Math.sin(perp) * spread).toFixed(2);

    if (isMajor) {
      rays.push(`
        <line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#163A70" stroke-width="1" stroke-linecap="round" opacity="0.72"/>
        <path d="M ${xm} ${ym} Q ${lx} ${ly} ${x2} ${y2} Q ${rx} ${ry} ${xm} ${ym} Z" fill="#163A70" fill-opacity="0.14" stroke="#163A70" stroke-width="0.8"/>
        <circle cx="${x2}" cy="${y2}" r="2.1" fill="#163A70"/>
      `);
    } else {
      rays.push(`
        <line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#94A4B8" stroke-width="0.85" stroke-dasharray="2.5 3" stroke-linecap="round" opacity="0.9"/>
        <circle cx="${x2}" cy="${y2}" r="1.7" fill="#94A4B8"/>
      `);
    }
  }

  const rimBeads: string[] = [];
  for (let i = 0; i < 48; i++) {
    const rad = ((i * 360) / 48) * (Math.PI / 180);
    const cx = (180 + Math.cos(rad) * 164).toFixed(2);
    const cy = (180 + Math.sin(rad) * 164).toFixed(2);
    rimBeads.push(
      `<circle cx="${cx}" cy="${cy}" r="${i % 2 === 0 ? "1.35" : "0.85"}" fill="${i % 2 === 0 ? "#163A70" : "#94A4B8"}" opacity="0.72"/>`
    );
  }

  return `<svg class="plate-filigree-svg" viewBox="0 0 360 360" fill="none" aria-hidden="true">
    <defs>
      <radialGradient id="porcelainGlaze" cx="42%" cy="34%" r="68%">
        <stop offset="0%" stop-color="#FFFFFF"/>
        <stop offset="68%" stop-color="#F8FAFD"/>
        <stop offset="100%" stop-color="#E7EEF7"/>
      </radialGradient>
    </defs>
    <circle cx="180" cy="180" r="174" fill="url(#porcelainGlaze)" stroke="#163A70" stroke-width="1.35"/>
    <circle cx="180" cy="180" r="169" fill="none" stroke="#94A4B8" stroke-width="0.75"/>
    <g class="plate-beads">${rimBeads.join("")}</g>
    <circle cx="180" cy="180" r="156" fill="none" stroke="#163A70" stroke-width="0.7" stroke-opacity="0.45"/>
    <g class="plate-rays">${rays.join("")}</g>
    <circle cx="180" cy="180" r="96" fill="none" stroke="#163A70" stroke-width="0.7" stroke-dasharray="1.5 4.5" stroke-opacity="0.5"/>
    <circle cx="180" cy="180" r="76" fill="none" stroke="#94A4B8" stroke-width="0.85" stroke-opacity="0.75"/>
  </svg>`;
}

function renderSilverSealSvg(): string {
  return `<svg class="silver-seal-svg" viewBox="0 0 144 144" fill="none" aria-hidden="true">
    <defs>
      <linearGradient id="silverRim" x1="14" y1="12" x2="130" y2="132" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stop-color="#F8FAFD"/>
        <stop offset="28%" stop-color="#D8E1EC"/>
        <stop offset="56%" stop-color="#94A4B8"/>
        <stop offset="80%" stop-color="#E2E9F2"/>
        <stop offset="100%" stop-color="#7F91A8"/>
      </linearGradient>
      <radialGradient id="silverFace" cx="38%" cy="32%" r="70%">
        <stop offset="0%" stop-color="#FFFFFF"/>
        <stop offset="42%" stop-color="#E3EAF3"/>
        <stop offset="78%" stop-color="#B9C6D6"/>
        <stop offset="100%" stop-color="#8B9DB3"/>
      </radialGradient>
    </defs>
    <circle cx="72" cy="72" r="68" fill="url(#silverRim)" stroke="#7F91A8" stroke-width="1"/>
    <circle cx="72" cy="72" r="60" fill="url(#silverFace)" stroke="#F8FAFD" stroke-width="1.2"/>
    <circle cx="72" cy="72" r="53" fill="none" stroke="#163A70" stroke-width="0.85" stroke-opacity="0.58"/>
    <circle cx="72" cy="72" r="49" fill="none" stroke="#163A70" stroke-width="0.6" stroke-dasharray="1.5 3.5" stroke-opacity="0.5"/>
    <path d="M72 25L74 31L72 33L70 31Z" fill="#163A70" fill-opacity="0.72"/>
    <path d="M72 119L74 113L72 111L70 113Z" fill="#163A70" fill-opacity="0.72"/>
    <path d="M25 72L31 74L33 72L31 70Z" fill="#163A70" fill-opacity="0.72"/>
    <path d="M119 72L113 74L111 72L113 70Z" fill="#163A70" fill-opacity="0.72"/>
    <text x="72" y="69" text-anchor="middle" fill="#0F2A54" font-family="Cinzel, serif" font-size="23" font-weight="600" letter-spacing="2.2">2027</text>
    <line x1="46" y1="79" x2="98" y2="79" stroke="#163A70" stroke-width="0.75" stroke-opacity="0.55"/>
    <text x="72" y="93" text-anchor="middle" fill="#163A70" font-family="DM Mono, monospace" font-size="7.5" letter-spacing="2.4">MMXXVII</text>
  </svg>`;
}

function renderMakersMarkSvg(): string {
  return `<svg class="makers-mark-svg" viewBox="0 0 120 74" fill="none" aria-hidden="true">
    <path d="M60 8L63 14L60 18L57 14Z" fill="#163A70"/>
    <path d="M46 18C51 14 56 14 60 18C64 14 69 14 74 18" stroke="#163A70" stroke-width="1" stroke-linecap="round"/>
    <path d="M36 32C42 28 48 28 52 32M68 32C72 28 78 28 84 32" stroke="#94A4B8" stroke-width="0.9" stroke-linecap="round"/>
    <rect x="22" y="23" width="76" height="30" rx="15" stroke="#163A70" stroke-width="1.05"/>
    <rect x="25.5" y="26.5" width="69" height="23" rx="11.5" stroke="#163A70" stroke-width="0.6" stroke-dasharray="1.5 2.5" stroke-opacity="0.6"/>
    <text x="60" y="42" text-anchor="middle" fill="#0F2A54" font-family="Cinzel, serif" font-size="11.5" font-weight="600" letter-spacing="2.6">MMXXVII</text>
    <text x="60" y="65" text-anchor="middle" fill="#163A70" font-family="DM Mono, monospace" font-size="6.8" letter-spacing="2.1" opacity="0.82">NEW YEAR · 2027</text>
  </svg>`;
}

function renderFinaleMedallionSvg(): string {
  const spokes: string[] = [];
  for (let i = 0; i < 24; i++) {
    const rad = ((i * 360) / 24) * (Math.PI / 180);
    const r1 = 56;
    const r2 = i % 2 === 0 ? 78 : 68;
    const x1 = (90 + Math.cos(rad) * r1).toFixed(2);
    const y1 = (90 + Math.sin(rad) * r1).toFixed(2);
    const x2 = (90 + Math.cos(rad) * r2).toFixed(2);
    const y2 = (90 + Math.sin(rad) * r2).toFixed(2);
    spokes.push(
      `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${i % 2 === 0 ? "#163A70" : "#94A4B8"}" stroke-width="${i % 2 === 0 ? "1" : "0.75"}" stroke-linecap="round"/>`
    );
    if (i % 2 === 0) {
      spokes.push(`<circle cx="${x2}" cy="${y2}" r="1.7" fill="#163A70"/>`);
    }
  }

  return `<svg class="finale-medallion-svg" viewBox="0 0 180 180" fill="none" aria-hidden="true">
    <defs>
      <radialGradient id="finalePlate" cx="40%" cy="34%" r="68%">
        <stop offset="0%" stop-color="#FFFFFF"/>
        <stop offset="70%" stop-color="#F8FAFD"/>
        <stop offset="100%" stop-color="#E2EAF4"/>
      </radialGradient>
    </defs>
    <circle cx="90" cy="90" r="86" fill="url(#finalePlate)" stroke="#163A70" stroke-width="1.2"/>
    <circle cx="90" cy="90" r="81" fill="none" stroke="#94A4B8" stroke-width="0.75"/>
    <g>${spokes.join("")}</g>
    <circle cx="90" cy="90" r="54" fill="#F8FAFD" stroke="#163A70" stroke-width="1.15"/>
    <circle cx="90" cy="90" r="48" fill="none" stroke="#94A4B8" stroke-width="0.8" stroke-dasharray="2 3"/>
    <text x="90" y="96" text-anchor="middle" fill="#0F2A54" font-family="Cinzel, serif" font-size="25" font-weight="600" letter-spacing="2.8">2027</text>
    <text x="90" y="114" text-anchor="middle" fill="#163A70" font-family="DM Mono, monospace" font-size="7" letter-spacing="2.2">MMXXVII</text>
  </svg>`;
}

/**
 * Cobalt 2027 — Royal Porcelain & Silver Fireworks (New Year 2027)
 * Crisp porcelain white & soft mist, Royal Delft Cobalt Blue, brushed silver/platinum,
 * fine-line SVG floral/firework medallions, embossed silver 2027 seal, and zero emojis.
 */
export function generateNewYearPorcelainHtml(config: PublishedConfig): string {
  const isEn = config.lang === "en";
  const fromName = escapeHtml(
    config.fromName?.trim() || (isEn ? "Someone Who Cares" : "Seseorang yang Peduli")
  );
  const toName = escapeHtml(
    config.toName?.trim() || (isEn ? "Dearest Friend" : "Untukmu")
  );
  const letterTitle = escapeHtml(
    config.letterTitle?.trim() ||
      (isEn ? "For a Luminous New Year" : "Untuk Tahun Baru yang Bercahaya")
  );
  const letterBodyHtml = formatBodyHtml(
    config.letterBody ||
      (isEn
        ? "May 2027 arrive with quiet clarity, bright new beginnings, and moments worth treasuring. Wishing you grace in every step and warmth in every day ahead."
        : "Semoga 2027 hadir membawa kejernihan yang tenang dan kilau harapan yang baru. Kiranya setiap langkahmu dipenuhi keanggunan, keteduhan, serta hari-hari indah yang selalu layak dikenang.")
  );
  const finalMessage = escapeHtml(
    config.finalMessage?.trim() ||
      (isEn
        ? "Wishing you timeless peace, radiant milestones, and quiet joy throughout 2027."
        : "Semoga ketenangan, langkah-langkah gemilang, dan kebahagiaan yang tulus senantiasa menyertaimu sepanjang 2027.")
  );

  const hasPasscode = Boolean(config.secretCode && config.secretCode.trim().length > 0);
  const photos = Array.isArray(config.photos) ? config.photos : [];
  const hasPhotos = photos.length > 0;
  const hasVoiceNote = Boolean(config.voiceNote?.src);
  const hasBgMusic = Boolean(config.bgMusic?.src);

  const nextAfterLetter = hasPhotos ? "ch-photos" : hasVoiceNote ? "ch-audio" : "ch-finale";
  const nextAfterLetterLabel = hasPhotos
    ? isEn
      ? "Gallery"
      : "Galeri Momen"
    : hasVoiceNote
    ? isEn
      ? "Voice Note"
      : "Pesan Suara"
    : isEn
    ? "Finale"
    : "Penutup";

  const nextAfterPhotos = hasVoiceNote ? "ch-audio" : "ch-finale";
  const nextAfterPhotosLabel = hasVoiceNote
    ? isEn
      ? "Voice Note"
      : "Pesan Suara"
    : isEn
    ? "Finale"
    : "Penutup";

  const prevBeforeFinale = hasVoiceNote
    ? "ch-audio"
    : hasPhotos
    ? "ch-photos"
    : "ch-letter";

  const photoCardsHtml = photos
    .map(
      (p, i) => `
      <figure class="porcelain-frame">
        ${renderTileBracketSvg("tb-tl")}
        ${renderTileBracketSvg("tb-tr")}
        ${renderTileBracketSvg("tb-bl")}
        ${renderTileBracketSvg("tb-br")}
        <div class="frame-header">
          <span>MOMENT ${String(i + 1).padStart(2, "0")}</span>
          <span>MMXXVII · ${String(i + 1).padStart(2, "0")} / ${String(photos.length).padStart(2, "0")}</span>
        </div>
        <div class="frame-mat">
          <img src="${escapeHtml(p.src)}" alt="${escapeHtml(p.caption || `Plate ${i + 1}`)}" loading="lazy" />
        </div>
        ${p.caption ? `<figcaption class="frame-caption">${escapeHtml(p.caption)}</figcaption>` : ""}
      </figure>
    `
    )
    .join("\n");

  return `<!DOCTYPE html>
<html lang="${isEn ? "en" : "id"}">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no" />
  <title>${letterTitle} — 2027</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Cinzel:wght@400;500;600;700&family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500;1,600&family=DM+Mono:wght@400;500&family=EB+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500&display=swap" rel="stylesheet" />
  <style>
    :root {
      --porcelain: #F8FAFD;
      --mist: #EDF2F8;
      --glaze: #FFFFFF;
      --cobalt: #163A70;
      --cobalt-deep: #0F2A54;
      --silver: #94A4B8;
      --platinum: #D8E1EC;
      --ink: #132642;
      --ink-soft: #4F637E;
    }

    * {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
    }

    html, body {
      min-height: 100%;
      background:
        radial-gradient(circle at 18% 12%, rgba(255, 255, 255, 0.95) 0%, rgba(248, 250, 253, 0.6) 44%, transparent 72%),
        radial-gradient(circle at 86% 84%, rgba(216, 225, 236, 0.65) 0%, transparent 56%),
        linear-gradient(180deg, #F8FAFD 0%, #EDF2F8 100%);
      color: var(--ink);
      font-family: 'EB Garamond', Georgia, serif;
      -webkit-font-smoothing: antialiased;
      overflow-x: hidden;
    }

    /* Subtle porcelain glaze micro-pattern */
    body::before {
      content: "";
      position: fixed;
      inset: 0;
      pointer-events: none;
      z-index: 0;
      opacity: 0.32;
      background-image:
        radial-gradient(rgba(22, 58, 112, 0.08) 0.75px, transparent 0.75px);
      background-size: 28px 28px;
    }

    /* Global button discipline */
    button {
      font-family: inherit;
      white-space: nowrap;
      -webkit-tap-highlight-color: transparent;
    }

    /* BGM Control */
    .bgm-toggle {
      position: fixed;
      top: 14px;
      right: 14px;
      z-index: 90;
      height: 38px;
      padding: 0 13px;
      border-radius: 999px;
      border: 1px solid rgba(22, 58, 112, 0.24);
      background: rgba(248, 250, 253, 0.9);
      backdrop-filter: blur(8px);
      -webkit-backdrop-filter: blur(8px);
      color: var(--cobalt);
      display: inline-flex;
      align-items: center;
      gap: 7px;
      cursor: pointer;
      font-family: 'DM Mono', monospace;
      font-size: 10px;
      letter-spacing: 0.14em;
      text-transform: uppercase;
      box-shadow: 0 6px 20px rgba(15, 42, 84, 0.08);
      transition: transform 0.2s ease, border-color 0.2s ease, opacity 0.2s ease;
    }
    .bgm-toggle:hover {
      transform: translateY(-1px);
      border-color: var(--cobalt);
    }
    .bgm-toggle.is-muted {
      opacity: 0.56;
    }
    .bgm-toggle .bgm-bars rect {
      transform-origin: center bottom;
    }
    .bgm-toggle.is-playing .bar-1 { animation: eqPulse 0.9s ease-in-out infinite alternate; }
    .bgm-toggle.is-playing .bar-2 { animation: eqPulse 0.65s ease-in-out 0.15s infinite alternate; }
    .bgm-toggle.is-playing .bar-3 { animation: eqPulse 1.05s ease-in-out 0.3s infinite alternate; }
    @keyframes eqPulse {
      from { transform: scaleY(0.45); }
      to { transform: scaleY(1.1); }
    }

    /* Buttons */
    .btn-primary,
    .btn-ghost {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      padding: 12px 20px;
      border-radius: 999px;
      font-family: 'Cinzel', serif;
      font-size: 11.5px;
      font-weight: 600;
      letter-spacing: 0.15em;
      text-transform: uppercase;
      white-space: nowrap;
      cursor: pointer;
      transition: transform 0.22s ease, box-shadow 0.22s ease, background 0.22s ease, border-color 0.22s ease;
    }
    .btn-primary {
      border: 1px solid var(--cobalt-deep);
      background: linear-gradient(135deg, var(--cobalt) 0%, var(--cobalt-deep) 100%);
      color: var(--porcelain);
      box-shadow: 0 10px 24px rgba(15, 42, 84, 0.2);
    }
    .btn-primary:hover {
      transform: translateY(-1px);
      box-shadow: 0 14px 28px rgba(15, 42, 84, 0.28);
    }
    .btn-primary:active {
      transform: translateY(0);
    }
    .btn-primary.full {
      width: 100%;
    }
    .btn-ghost {
      border: 1px solid rgba(22, 58, 112, 0.28);
      background: rgba(255, 255, 255, 0.78);
      color: var(--cobalt-deep);
    }
    .btn-ghost:hover {
      border-color: var(--cobalt);
      background: #FFFFFF;
      transform: translateY(-1px);
    }

    /* Corner Ornaments */
    .delft-corner {
      position: absolute;
      width: 44px;
      height: 44px;
      pointer-events: none;
    }
    .delft-tl { top: 10px; left: 10px; }
    .delft-tr { top: 10px; right: 10px; transform: scaleX(-1); }
    .delft-bl { bottom: 10px; left: 10px; transform: scaleY(-1); }
    .delft-br { bottom: 10px; right: 10px; transform: scale(-1, -1); }

    .tile-bracket {
      position: absolute;
      width: 24px;
      height: 24px;
      pointer-events: none;
    }
    .tb-tl { top: 8px; left: 8px; }
    .tb-tr { top: 8px; right: 8px; transform: scaleX(-1); }
    .tb-bl { bottom: 8px; left: 8px; transform: scaleY(-1); }
    .tb-br { bottom: 8px; right: 8px; transform: scale(-1, -1); }

    .cobalt-divider {
      display: block;
      width: min(210px, 78%);
      height: 18px;
      margin: 14px auto;
    }

    /* Passcode Gate */
    .gate-overlay {
      position: fixed;
      inset: 0;
      z-index: 100;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 24px 16px;
      background:
        radial-gradient(circle at 50% 28%, #FFFFFF 0%, #F8FAFD 52%, #E5EDF6 100%);
      transition: opacity 0.45s ease, visibility 0.45s ease;
    }
    .gate-overlay.hidden {
      opacity: 0;
      visibility: hidden;
      pointer-events: none;
    }
    .gate-card {
      position: relative;
      width: 100%;
      max-width: 360px;
      padding: 40px 28px 32px;
      background: var(--glaze);
      border: 1px solid rgba(22, 58, 112, 0.28);
      box-shadow:
        0 24px 60px rgba(15, 42, 84, 0.12),
        inset 0 0 0 5px var(--porcelain),
        inset 0 0 0 6px rgba(148, 164, 184, 0.45);
      text-align: center;
    }
    .gate-crest {
      display: block;
      margin: 0 auto 14px;
    }
    .gate-kicker {
      font-family: 'DM Mono', monospace;
      font-size: 10px;
      letter-spacing: 0.22em;
      color: var(--cobalt);
      text-transform: uppercase;
    }
    .gate-title {
      font-family: 'Cinzel', serif;
      font-size: 21px;
      font-weight: 600;
      letter-spacing: 0.08em;
      color: var(--cobalt-deep);
      margin: 8px 0 8px;
    }
    .gate-sub {
      font-family: 'EB Garamond', Georgia, serif;
      font-size: 15.5px;
      color: var(--ink-soft);
      line-height: 1.5;
      margin-bottom: 18px;
    }
    .gate-input {
      width: 100%;
      padding: 12px 14px;
      border-radius: 8px;
      border: 1px solid rgba(22, 58, 112, 0.28);
      background: var(--porcelain);
      color: var(--cobalt-deep);
      font-family: 'DM Mono', monospace;
      font-size: 14px;
      letter-spacing: 0.18em;
      text-align: center;
      outline: none;
      margin-bottom: 8px;
      transition: border-color 0.2s ease, box-shadow 0.2s ease;
    }
    .gate-input:focus {
      border-color: var(--cobalt);
      box-shadow: 0 0 0 3px rgba(22, 58, 112, 0.1);
    }
    .gate-error {
      min-height: 18px;
      font-family: 'DM Mono', monospace;
      font-size: 11px;
      color: #8B2635;
      margin-bottom: 10px;
    }

    /* Stage & Chapters */
    main.stage {
      position: relative;
      z-index: 2;
      min-height: 100vh;
      width: 100%;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 64px 16px 48px;
    }

    .chapter {
      display: none;
      width: 100%;
      max-width: 560px;
      animation: porcelainFade 0.55s cubic-bezier(0.22, 1, 0.36, 1);
    }
    .chapter.active {
      display: block;
    }

    @keyframes porcelainFade {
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
      margin: 0 auto;
    }

    .chapter-nav {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      margin-top: 22px;
    }

    /* Chapter 1: Royal Porcelain Plate Cover */
    .porcelain-card {
      position: relative;
      background: linear-gradient(180deg, #FFFFFF 0%, #F8FAFD 66%, #F0F5FB 100%);
      border: 1.25px solid rgba(22, 58, 112, 0.36);
      padding: 36px 26px 32px;
      text-align: center;
      box-shadow:
        0 28px 64px rgba(15, 42, 84, 0.11),
        0 4px 14px rgba(15, 42, 84, 0.05),
        inset 0 0 0 6px #F8FAFD,
        inset 0 0 0 7px rgba(22, 58, 112, 0.22);
      overflow: hidden;
    }

    .masthead-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      padding: 0 6px 14px;
      margin-bottom: 18px;
      border-bottom: 1px solid rgba(148, 164, 184, 0.45);
      font-family: 'DM Mono', monospace;
      font-size: 9.5px;
      letter-spacing: 0.16em;
      color: var(--cobalt);
      text-transform: uppercase;
    }

    .plate-stage {
      position: relative;
      width: min(296px, 78vw);
      height: min(296px, 78vw);
      margin: 6px auto 20px;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .plate-filigree-svg {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      filter: drop-shadow(0 14px 26px rgba(15, 42, 84, 0.11));
      transition: transform 0.9s cubic-bezier(0.22, 1, 0.36, 1);
    }

    .plate-stage.bursting .plate-filigree-svg {
      transform: scale(1.06) rotate(12deg);
    }

    .burst-ring {
      position: absolute;
      inset: 14%;
      border-radius: 50%;
      border: 1.5px solid rgba(22, 58, 112, 0.55);
      box-shadow: 0 0 0 6px rgba(216, 225, 236, 0.5);
      opacity: 0;
      transform: scale(0.55);
      pointer-events: none;
    }

    .plate-stage.bursting .burst-ring {
      animation: silverBurstRing 0.95s cubic-bezier(0.16, 1, 0.3, 1) forwards;
    }

    @keyframes silverBurstRing {
      0% {
        opacity: 0.95;
        transform: scale(0.55);
      }
      100% {
        opacity: 0;
        transform: scale(1.42);
      }
    }

    .burst-sparks {
      position: absolute;
      inset: -12px;
      pointer-events: none;
      overflow: visible;
    }

    .spark-dot {
      position: absolute;
      left: 50%;
      top: 50%;
      width: 5px;
      height: 5px;
      border-radius: 50%;
      opacity: 0;
      transform: translate(-50%, -50%) scale(0.4);
    }

    .plate-stage.bursting .spark-dot {
      animation: sparkFly 0.95s cubic-bezier(0.16, 1, 0.3, 1) forwards;
    }

    @keyframes sparkFly {
      0% {
        opacity: 1;
        transform: translate(-50%, -50%) scale(1);
      }
      70% {
        opacity: 0.9;
      }
      100% {
        opacity: 0;
        transform: translate(calc(-50% + var(--tx)), calc(-50% + var(--ty))) scale(0.2);
      }
    }

    .seal-trigger {
      position: relative;
      z-index: 3;
      width: 118px;
      height: 118px;
      border: none;
      border-radius: 50%;
      background: transparent;
      padding: 0;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      filter: drop-shadow(0 10px 18px rgba(15, 42, 84, 0.22));
      transition: transform 0.28s cubic-bezier(0.22, 1, 0.36, 1), filter 0.28s ease;
    }

    .seal-trigger:hover {
      transform: scale(1.05);
      filter: drop-shadow(0 14px 24px rgba(15, 42, 84, 0.28));
    }

    .seal-trigger:focus-visible {
      outline: 2px solid var(--cobalt);
      outline-offset: 4px;
    }

    .plate-stage.bursting .seal-trigger {
      transform: scale(1.1);
    }

    .silver-seal-svg {
      width: 100%;
      height: 100%;
      display: block;
    }

    .cover-kicker {
      font-family: 'DM Mono', monospace;
      font-size: 10px;
      letter-spacing: 0.22em;
      color: var(--cobalt);
      text-transform: uppercase;
      margin-bottom: 8px;
    }

    .cover-heading {
      font-family: 'Cinzel', serif;
      font-size: clamp(22px, 5.8vw, 31px);
      font-weight: 600;
      letter-spacing: 0.1em;
      color: var(--cobalt-deep);
      line-height: 1.2;
      margin-bottom: 10px;
    }

    .cover-to {
      font-family: 'Cormorant Garamond', Georgia, serif;
      font-size: clamp(22px, 5.4vw, 28px);
      font-style: italic;
      font-weight: 500;
      color: var(--ink);
      margin-bottom: 4px;
    }

    .cover-from {
      font-family: 'EB Garamond', Georgia, serif;
      font-size: 15px;
      color: var(--ink-soft);
      margin-bottom: 22px;
    }

    .seal-hint {
      font-family: 'DM Mono', monospace;
      font-size: 9.5px;
      letter-spacing: 0.16em;
      color: var(--silver);
      text-transform: uppercase;
      margin-top: 12px;
    }

    /* Chapter 2: Porcelain Letter Sheet */
    .letter-sheet {
      position: relative;
      background: linear-gradient(180deg, #FFFFFF 0%, #F8FAFD 100%);
      border: 1.25px solid rgba(22, 58, 112, 0.38);
      padding: 40px 30px 34px;
      box-shadow:
        0 26px 56px rgba(15, 42, 84, 0.1),
        inset 0 0 0 6px #F8FAFD,
        inset 0 0 0 7px rgba(22, 58, 112, 0.24);
    }

    .sheet-meta {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      padding-bottom: 12px;
      margin-bottom: 20px;
      border-bottom: 1px solid rgba(148, 164, 184, 0.45);
      font-family: 'DM Mono', monospace;
      font-size: 9.5px;
      letter-spacing: 0.16em;
      color: var(--cobalt);
      text-transform: uppercase;
    }

    .sheet-salutation {
      font-family: 'DM Mono', monospace;
      font-size: 10px;
      letter-spacing: 0.18em;
      color: var(--silver);
      text-transform: uppercase;
      text-align: center;
      margin-bottom: 6px;
    }

    .sheet-title {
      font-family: 'Cormorant Garamond', Georgia, serif;
      font-size: clamp(26px, 6.2vw, 34px);
      font-weight: 600;
      color: var(--cobalt-deep);
      text-align: center;
      line-height: 1.18;
    }

    .letter-body {
      margin-top: 18px;
      font-family: 'EB Garamond', Georgia, serif;
      font-size: 18px;
      line-height: 1.78;
      color: var(--ink);
    }

    .letter-body p + p {
      margin-top: 15px;
    }

    .letter-body p.drop-cap::first-letter {
      float: left;
      font-family: 'Cinzel', serif;
      font-size: 50px;
      line-height: 0.86;
      font-weight: 600;
      color: var(--cobalt);
      padding: 4px 10px 0 0;
    }

    .sheet-signoff {
      margin-top: 30px;
      padding-top: 22px;
      border-top: 1px solid rgba(148, 164, 184, 0.45);
      display: flex;
      align-items: flex-end;
      justify-content: space-between;
      gap: 16px;
      flex-wrap: wrap;
    }

    .signoff-label {
      font-family: 'DM Mono', monospace;
      font-size: 9.5px;
      letter-spacing: 0.18em;
      color: var(--silver);
      text-transform: uppercase;
      margin-bottom: 4px;
    }

    .signoff-name {
      font-family: 'Cormorant Garamond', Georgia, serif;
      font-size: 26px;
      font-style: italic;
      font-weight: 600;
      color: var(--cobalt-deep);
      line-height: 1.15;
    }

    .makers-mark-wrap {
      display: flex;
      justify-content: center;
      margin-top: 24px;
      padding-top: 18px;
      border-top: 1px dashed rgba(148, 164, 184, 0.55);
    }

    .makers-mark-svg {
      width: 118px;
      height: 72px;
      display: block;
    }

    /* Chapter 3: Porcelain Gallery */
    .section-header {
      text-align: center;
      margin-bottom: 20px;
    }

    .section-kicker {
      font-family: 'DM Mono', monospace;
      font-size: 10px;
      letter-spacing: 0.22em;
      color: var(--cobalt);
      text-transform: uppercase;
      margin-bottom: 6px;
    }

    .section-title {
      font-family: 'Cinzel', serif;
      font-size: clamp(20px, 5.4vw, 27px);
      font-weight: 600;
      letter-spacing: 0.08em;
      color: var(--cobalt-deep);
    }

    .gallery-stack {
      display: flex;
      flex-direction: column;
      gap: 20px;
    }

    .porcelain-frame {
      position: relative;
      background: var(--glaze);
      border: 1px solid rgba(22, 58, 112, 0.3);
      padding: 20px 18px 18px;
      box-shadow:
        0 18px 40px rgba(15, 42, 84, 0.09),
        inset 0 0 0 4px var(--porcelain),
        inset 0 0 0 5px rgba(216, 225, 236, 0.85);
    }

    .frame-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 0 12px 10px;
      font-family: 'DM Mono', monospace;
      font-size: 9.5px;
      letter-spacing: 0.16em;
      color: var(--cobalt);
    }

    .frame-mat {
      padding: 8px;
      background: var(--porcelain);
      border: 1px solid rgba(148, 164, 184, 0.55);
    }

    .frame-mat img {
      display: block;
      width: 100%;
      height: auto;
      max-height: 440px;
      object-fit: cover;
      border: 1px solid rgba(22, 58, 112, 0.14);
    }

    .frame-caption {
      margin-top: 12px;
      padding: 0 6px;
      text-align: center;
      font-family: 'EB Garamond', Georgia, serif;
      font-size: 16.5px;
      font-style: italic;
      color: var(--ink-soft);
      line-height: 1.45;
    }

    /* Chapter 4: Porcelain Voice Note Player */
    .audio-card {
      position: relative;
      background: linear-gradient(180deg, #FFFFFF 0%, #F8FAFD 100%);
      border: 1.25px solid rgba(22, 58, 112, 0.36);
      padding: 40px 26px 34px;
      text-align: center;
      box-shadow:
        0 24px 54px rgba(15, 42, 84, 0.1),
        inset 0 0 0 6px #F8FAFD,
        inset 0 0 0 7px rgba(22, 58, 112, 0.22);
    }

    .audio-plate {
      position: relative;
      width: 168px;
      height: 168px;
      margin: 22px auto 18px;
      border-radius: 50%;
      border: 1.5px solid var(--cobalt);
      background: radial-gradient(circle at 38% 34%, #FFFFFF 0%, #F8FAFD 65%, #E7EEF7 100%);
      box-shadow:
        0 14px 32px rgba(15, 42, 84, 0.12),
        inset 0 0 0 8px #F8FAFD,
        inset 0 0 0 9px rgba(148, 164, 184, 0.65);
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .audio-ring-pulse {
      position: absolute;
      inset: -8px;
      border-radius: 50%;
      border: 1px solid rgba(22, 58, 112, 0.35);
      opacity: 0;
      pointer-events: none;
    }

    .audio-plate.playing .audio-ring-pulse {
      animation: audioRipple 1.8s ease-out infinite;
    }

    @keyframes audioRipple {
      0% {
        opacity: 0.7;
        transform: scale(0.95);
      }
      100% {
        opacity: 0;
        transform: scale(1.22);
      }
    }

    .silver-play-btn {
      width: 78px;
      height: 78px;
      border-radius: 50%;
      border: 1.25px solid #7F91A8;
      background: linear-gradient(145deg, #FFFFFF 0%, #D8E1EC 48%, #94A4B8 100%);
      color: var(--cobalt-deep);
      display: inline-flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      box-shadow:
        0 10px 20px rgba(15, 42, 84, 0.18),
        inset 0 1px 2px rgba(255, 255, 255, 0.9);
      transition: transform 0.22s ease, box-shadow 0.22s ease;
    }

    .silver-play-btn:hover {
      transform: scale(1.06);
      box-shadow: 0 14px 26px rgba(15, 42, 84, 0.24);
    }

    .audio-time {
      font-family: 'DM Mono', monospace;
      font-size: 13px;
      letter-spacing: 0.18em;
      color: var(--cobalt);
      margin-bottom: 6px;
    }

    .audio-status {
      font-family: 'EB Garamond', Georgia, serif;
      font-size: 15px;
      font-style: italic;
      color: var(--ink-soft);
    }

    /* Chapter 5: Finale Medallion */
    .finale-card {
      position: relative;
      background: linear-gradient(180deg, #FFFFFF 0%, #F8FAFD 65%, #EDF2F8 100%);
      border: 1.25px solid rgba(22, 58, 112, 0.38);
      padding: 40px 28px 34px;
      text-align: center;
      box-shadow:
        0 28px 64px rgba(15, 42, 84, 0.12),
        inset 0 0 0 6px #F8FAFD,
        inset 0 0 0 7px rgba(22, 58, 112, 0.22);
    }

    .finale-medallion-svg {
      display: block;
      width: 156px;
      height: 156px;
      margin: 0 auto 18px;
      filter: drop-shadow(0 12px 24px rgba(15, 42, 84, 0.12));
    }

    .finale-kicker {
      font-family: 'DM Mono', monospace;
      font-size: 10px;
      letter-spacing: 0.22em;
      color: var(--cobalt);
      text-transform: uppercase;
      margin-bottom: 10px;
    }

    .finale-msg {
      font-family: 'Cormorant Garamond', Georgia, serif;
      font-size: clamp(21px, 5.2vw, 27px);
      font-style: italic;
      font-weight: 500;
      line-height: 1.48;
      color: var(--ink);
      max-width: 440px;
      margin: 0 auto 16px;
    }

    .finale-from {
      font-family: 'Cinzel', serif;
      font-size: 13px;
      font-weight: 600;
      letter-spacing: 0.16em;
      color: var(--cobalt-deep);
      text-transform: uppercase;
      margin-bottom: 8px;
    }

    /* Mobile responsiveness (360px+) */
    @media (max-width: 440px) {
      main.stage {
        padding: 58px 12px 36px;
      }
      .porcelain-card,
      .letter-sheet,
      .audio-card,
      .finale-card {
        padding: 32px 18px 26px;
      }
      .delft-corner {
        width: 34px;
        height: 34px;
      }
      .seal-trigger {
        width: 104px;
        height: 104px;
      }
      .letter-body {
        font-size: 16.5px;
      }
      .letter-body p.drop-cap::first-letter {
        font-size: 44px;
      }
      .btn-primary,
      .btn-ghost {
        padding: 11px 14px;
        font-size: 10.5px;
        letter-spacing: 0.11em;
      }
      .masthead-row,
      .sheet-meta {
        font-size: 8.5px;
        letter-spacing: 0.12em;
      }
    }
  </style>
</head>
<body>
  ${
    hasBgMusic
      ? `<audio id="bgm-audio" src="${escapeHtml(config.bgMusic!.src)}" loop preload="auto"></audio>
         <button type="button" class="bgm-toggle" id="bgm-toggle" aria-label="${isEn ? "Toggle background music" : "Putar atau jeda musik latar"}" aria-pressed="false">
           <svg class="bgm-bars" width="14" height="14" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
             <rect class="bar-1" x="2" y="6" width="2.2" height="8" rx="1"/>
             <rect class="bar-2" x="6.9" y="2.5" width="2.2" height="11.5" rx="1"/>
             <rect class="bar-3" x="11.8" y="5" width="2.2" height="9" rx="1"/>
           </svg>
           <span>${isEn ? "SOUND" : "MUSIK"}</span>
         </button>`
      : ""
  }

  ${
    hasPasscode
      ? `<section id="passcode-gate" class="gate-overlay" role="dialog" aria-modal="true" aria-labelledby="gate-title">
          <div class="gate-card">
            ${renderDelftCornerSvg("delft-tl")}
            ${renderDelftCornerSvg("delft-tr")}
            ${renderDelftCornerSvg("delft-bl")}
            ${renderDelftCornerSvg("delft-br")}
            <svg class="gate-crest" viewBox="0 0 64 64" width="52" height="52" fill="none" aria-hidden="true">
              <circle cx="32" cy="32" r="28" stroke="#163A70" stroke-width="1.15" fill="#F8FAFD"/>
              <circle cx="32" cy="32" r="23" stroke="#94A4B8" stroke-width="0.8" stroke-dasharray="2 3"/>
              <circle cx="32" cy="26" r="5" stroke="#163A70" stroke-width="1.2"/>
              <path d="M29.5 30.5L28 41H36L34.5 30.5" stroke="#163A70" stroke-width="1.2" stroke-linejoin="round"/>
            </svg>
            <p class="gate-kicker">COBALT · MMXXVII</p>
            <h2 id="gate-title" class="gate-title">${isEn ? "Private Porcelain Seal" : "Segel Porselen Pribadi"}</h2>
            <p class="gate-sub">${isEn ? "Enter the access code to break the silver seal." : "Masukkan kode akses untuk membuka segel perak."}</p>
            <input type="password" id="code-input" class="gate-input" placeholder="${isEn ? "ACCESS CODE" : "KODE AKSES"}" autocomplete="off" />
            <div id="gate-error" class="gate-error" aria-live="polite"></div>
            <button type="button" class="btn-primary full" id="gate-submit">${isEn ? "Unlock Card" : "Buka Kartu"}</button>
          </div>
        </section>`
      : ""
  }

  <main class="stage">
    <!-- Chapter 1: Royal Porcelain Plate Cover -->
    <section class="chapter active" id="ch-cover" aria-label="${isEn ? "Porcelain Cover" : "Sampul Porselen"}">
      <div class="chapter-shell">
        <div class="porcelain-card">
          ${renderDelftCornerSvg("delft-tl")}
          ${renderDelftCornerSvg("delft-tr")}
          ${renderDelftCornerSvg("delft-bl")}
          ${renderDelftCornerSvg("delft-br")}

          <div class="masthead-row">
            <span>NEW YEAR · EDITION</span>
            <span>MMXXVII</span>
          </div>

          <div class="plate-stage" id="plate-stage">
            ${renderPorcelainPlateSvg()}
            <div class="burst-ring" aria-hidden="true"></div>
            <div class="burst-sparks" id="burst-sparks" aria-hidden="true"></div>
            <button type="button" class="seal-trigger" id="porcelain-seal" aria-label="${isEn ? "Tap 2027 silver seal to open card" : "Ketuk segel perak 2027 untuk membuka kartu"}">
              ${renderSilverSealSvg()}
            </button>
          </div>

          <p class="cover-kicker">${isEn ? "HAPPY NEW YEAR · 01 · 01 · 2027" : "SELAMAT TAHUN BARU · 01 · 01 · 2027"}</p>
          <h1 class="cover-heading">${isEn ? "NEW YEAR 2027" : "TAHUN BARU 2027"}</h1>
          <p class="cover-to">${toName}</p>
          <p class="cover-from">${isEn ? "With warm regards from" : "Salam hangat dari"} ${fromName}</p>

          <button type="button" class="btn-primary full" id="open-card-btn">
            <span>${isEn ? "Open 2027 Card" : "Buka Kartu 2027"}</span>
            <svg width="16" height="10" viewBox="0 0 18 10" fill="none" aria-hidden="true">
              <line x1="0" y1="5" x2="15" y2="5" stroke="currentColor" stroke-width="1.2"/>
              <polyline points="11,1 16,5 11,9" stroke="currentColor" stroke-width="1.2" fill="none"/>
            </svg>
          </button>
          <p class="seal-hint">${isEn ? "TAP THE SEAL TO OPEN" : "KETUK SEGEL UNTUK MEMBUKA"}</p>
        </div>
      </div>
    </section>

    <!-- Chapter 2: Porcelain Letter Sheet -->
    <section class="chapter" id="ch-letter" aria-label="${isEn ? "Letter" : "Surat"}">
      <div class="chapter-shell">
        <article class="letter-sheet">
          ${renderDelftCornerSvg("delft-tl")}
          ${renderDelftCornerSvg("delft-tr")}
          ${renderDelftCornerSvg("delft-bl")}
          ${renderDelftCornerSvg("delft-br")}

          <div class="sheet-meta">
            <span>EDITION MMXXVII · NO. 01</span>
            <span>01 · 01 · 2027</span>
          </div>

          <p class="sheet-salutation">${isEn ? "ADDRESSED TO" : "TERUNTUK"} ${toName}</p>
          <h2 class="sheet-title">${letterTitle}</h2>
          ${renderCobaltDividerSvg()}

          <div class="letter-body">${letterBodyHtml}</div>

          <div class="sheet-signoff">
            <div>
              <div class="signoff-label">${isEn ? "SINCERELY YOURS" : "SALAM TULUS"}</div>
              <div class="signoff-name">${fromName}</div>
            </div>
          </div>

          <div class="makers-mark-wrap">
            ${renderMakersMarkSvg()}
          </div>
        </article>

        <div class="chapter-nav">
          <button type="button" class="btn-ghost" data-goto="ch-cover">
            <svg width="14" height="10" viewBox="0 0 18 10" fill="none" aria-hidden="true">
              <line x1="3" y1="5" x2="18" y2="5" stroke="currentColor" stroke-width="1.2"/>
              <polyline points="7,1 2,5 7,9" stroke="currentColor" stroke-width="1.2" fill="none"/>
            </svg>
            <span>${isEn ? "Cover" : "Sampul"}</span>
          </button>
          <button type="button" class="btn-primary" data-goto="${nextAfterLetter}">
            <span>${nextAfterLetterLabel}</span>
            <svg width="14" height="10" viewBox="0 0 18 10" fill="none" aria-hidden="true">
              <line x1="0" y1="5" x2="15" y2="5" stroke="currentColor" stroke-width="1.2"/>
              <polyline points="11,1 16,5 11,9" stroke="currentColor" stroke-width="1.2" fill="none"/>
            </svg>
          </button>
        </div>
      </div>
    </section>

    ${
      hasPhotos
        ? `<!-- Chapter 3: Porcelain Gallery -->
    <section class="chapter" id="ch-photos" aria-label="${isEn ? "Gallery" : "Galeri"}">
      <div class="chapter-shell">
        <header class="section-header">
          <p class="section-kicker">${isEn ? "NEW YEAR MEMORIES" : "KENANGAN TAHUN BARU"}</p>
          <h2 class="section-title">${isEn ? "Treasured Moments" : "Momen yang Disimpan"}</h2>
          ${renderCobaltDividerSvg()}
        </header>

        <div class="gallery-stack">${photoCardsHtml}</div>

        <div class="chapter-nav">
          <button type="button" class="btn-ghost" data-goto="ch-letter">
            <svg width="14" height="10" viewBox="0 0 18 10" fill="none" aria-hidden="true">
              <line x1="3" y1="5" x2="18" y2="5" stroke="currentColor" stroke-width="1.2"/>
              <polyline points="7,1 2,5 7,9" stroke="currentColor" stroke-width="1.2" fill="none"/>
            </svg>
            <span>${isEn ? "Letter" : "Surat"}</span>
          </button>
          <button type="button" class="btn-primary" data-goto="${nextAfterPhotos}">
            <span>${nextAfterPhotosLabel}</span>
            <svg width="14" height="10" viewBox="0 0 18 10" fill="none" aria-hidden="true">
              <line x1="0" y1="5" x2="15" y2="5" stroke="currentColor" stroke-width="1.2"/>
              <polyline points="11,1 16,5 11,9" stroke="currentColor" stroke-width="1.2" fill="none"/>
            </svg>
          </button>
        </div>
      </div>
    </section>`
        : ""
    }

    ${
      hasVoiceNote
        ? `<!-- Chapter 4: Porcelain Voice Note -->
    <section class="chapter" id="ch-audio" aria-label="${isEn ? "Voice Note" : "Pesan Suara"}">
      <div class="chapter-shell">
        <div class="audio-card">
          ${renderDelftCornerSvg("delft-tl")}
          ${renderDelftCornerSvg("delft-tr")}
          ${renderDelftCornerSvg("delft-bl")}
          ${renderDelftCornerSvg("delft-br")}

          <p class="section-kicker">${isEn ? "SPOKEN KEEPSAKE" : "PESAN SUARA"}</p>
          <h2 class="section-title">${isEn ? "A Note from" : "Suara dari"} ${fromName}</h2>
          ${renderCobaltDividerSvg()}

          <audio id="voice-audio" src="${escapeHtml(config.voiceNote!.src)}" preload="metadata"></audio>
          <div class="audio-plate" id="audio-plate">
            <div class="audio-ring-pulse" aria-hidden="true"></div>
            <button type="button" class="silver-play-btn" id="voice-play-btn" aria-label="${isEn ? "Play voice note" : "Putar pesan suara"}">
              <svg id="voice-icon" width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <polygon points="8,5 20,12 8,19"/>
              </svg>
            </button>
          </div>
          <div class="audio-time" id="voice-time">00:00</div>
          <p class="audio-status" id="voice-status">${isEn ? "Tap to listen" : "Ketuk untuk mendengarkan"}</p>
        </div>

        <div class="chapter-nav">
          <button type="button" class="btn-ghost" data-goto="${hasPhotos ? "ch-photos" : "ch-letter"}">
            <svg width="14" height="10" viewBox="0 0 18 10" fill="none" aria-hidden="true">
              <line x1="3" y1="5" x2="18" y2="5" stroke="currentColor" stroke-width="1.2"/>
              <polyline points="7,1 2,5 7,9" stroke="currentColor" stroke-width="1.2" fill="none"/>
            </svg>
            <span>${isEn ? "Back" : "Kembali"}</span>
          </button>
          <button type="button" class="btn-primary" data-goto="ch-finale">
            <span>${isEn ? "Finale" : "Penutup"}</span>
            <svg width="14" height="10" viewBox="0 0 18 10" fill="none" aria-hidden="true">
              <line x1="0" y1="5" x2="15" y2="5" stroke="currentColor" stroke-width="1.2"/>
              <polyline points="11,1 16,5 11,9" stroke="currentColor" stroke-width="1.2" fill="none"/>
            </svg>
          </button>
        </div>
      </div>
    </section>`
        : ""
    }

    <!-- Chapter 5: Royal Cobalt & Silver Finale Medallion -->
    <section class="chapter" id="ch-finale" aria-label="${isEn ? "Finale" : "Penutup"}">
      <div class="chapter-shell">
        <div class="finale-card">
          ${renderDelftCornerSvg("delft-tl")}
          ${renderDelftCornerSvg("delft-tr")}
          ${renderDelftCornerSvg("delft-bl")}
          ${renderDelftCornerSvg("delft-br")}

          ${renderFinaleMedallionSvg()}
          <p class="finale-kicker">${isEn ? "HAPPY NEW YEAR 2027" : "SELAMAT TAHUN BARU 2027"}</p>
          <p class="finale-msg">&ldquo;${finalMessage}&rdquo;</p>
          ${renderCobaltDividerSvg()}
          <p class="finale-from">— ${fromName}</p>

          <div class="chapter-nav">
            <button type="button" class="btn-ghost" data-goto="${prevBeforeFinale}">
              <svg width="14" height="10" viewBox="0 0 18 10" fill="none" aria-hidden="true">
                <line x1="3" y1="5" x2="18" y2="5" stroke="currentColor" stroke-width="1.2"/>
                <polyline points="7,1 2,5 7,9" stroke="currentColor" stroke-width="1.2" fill="none"/>
              </svg>
              <span>${isEn ? "Back" : "Kembali"}</span>
            </button>
            <button type="button" class="btn-primary" id="replay-btn" data-goto="ch-cover">
              <span>${isEn ? "Replay" : "Ulangi"}</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  </main>

  <script>
    var config = ${safeJson({
      secretCode: (config.secretCode || "").trim(),
      isEn,
    })};

    (function() {
      var plateStage = document.getElementById('plate-stage');
      var burstSparks = document.getElementById('burst-sparks');
      var sealBtn = document.getElementById('porcelain-seal');
      var openBtn = document.getElementById('open-card-btn');
      var replayBtn = document.getElementById('replay-btn');
      var openingInProgress = false;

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
        if (targetId === 'ch-cover' && plateStage) {
          plateStage.classList.remove('bursting');
          openingInProgress = false;
        }
      }

      document.addEventListener('click', function(e) {
        var btn = e.target.closest('[data-goto]');
        if (!btn) return;
        var dest = btn.getAttribute('data-goto');
        if (dest) goTo(dest);
      });

      // Background music
      var bgm = document.getElementById('bgm-audio');
      var bgmToggle = document.getElementById('bgm-toggle');
      var bgmStarted = false;

      function syncBgmUi() {
        if (!bgm || !bgmToggle) return;
        var playing = !bgm.paused;
        bgmToggle.classList.toggle('is-playing', playing);
        bgmToggle.classList.toggle('is-muted', !playing);
        bgmToggle.setAttribute('aria-pressed', playing ? 'true' : 'false');
      }

      function startBgmIfNeeded() {
        if (!bgm || bgmStarted) return;
        bgmStarted = true;
        bgm.volume = 0.48;
        bgm.play().then(syncBgmUi).catch(function() {
          bgmStarted = false;
          syncBgmUi();
        });
      }

      if (bgm && bgmToggle) {
        bgmToggle.addEventListener('click', function() {
          if (bgm.paused) {
            bgmStarted = true;
            bgm.volume = 0.48;
            bgm.play().then(syncBgmUi).catch(function() {});
          } else {
            bgm.pause();
            syncBgmUi();
          }
        });
        syncBgmUi();
      }

      // Delicate silver-and-cobalt starburst particles
      function populateSparks() {
        if (!burstSparks) return;
        burstSparks.innerHTML = '';
        var count = 24;
        var palette = ['#163A70', '#94A4B8', '#D8E1EC', '#0F2A54'];
        for (var i = 0; i < count; i++) {
          var angle = (i * 360) / count + (i % 2 === 0 ? 0 : 7);
          var rad = (angle * Math.PI) / 180;
          var dist = i % 2 === 0 ? 136 : 96;
          var dot = document.createElement('span');
          dot.className = 'spark-dot';
          dot.style.background = palette[i % palette.length];
          dot.style.width = i % 3 === 0 ? '6px' : '4px';
          dot.style.height = i % 3 === 0 ? '6px' : '4px';
          dot.style.setProperty('--tx', (Math.cos(rad) * dist).toFixed(1) + 'px');
          dot.style.setProperty('--ty', (Math.sin(rad) * dist).toFixed(1) + 'px');
          burstSparks.appendChild(dot);
        }
      }

      function triggerPorcelainOpen() {
        startBgmIfNeeded();
        if (openingInProgress) return;
        openingInProgress = true;
        populateSparks();
        if (plateStage) {
          plateStage.classList.remove('bursting');
          void plateStage.offsetWidth;
          plateStage.classList.add('bursting');
        }
        setTimeout(function() {
          goTo('ch-letter');
          openingInProgress = false;
        }, 820);
      }

      if (sealBtn) sealBtn.addEventListener('click', triggerPorcelainOpen);
      if (openBtn) openBtn.addEventListener('click', triggerPorcelainOpen);
      if (replayBtn) {
        replayBtn.addEventListener('click', function() {
          if (plateStage) plateStage.classList.remove('bursting');
          openingInProgress = false;
        });
      }

      // Passcode Gate
      var gate = document.getElementById('passcode-gate');
      var codeInput = document.getElementById('code-input');
      var gateSubmit = document.getElementById('gate-submit');
      var gateError = document.getElementById('gate-error');

      window.verifyCode = function() {
        if (!gate || !codeInput) return;
        var entered = (codeInput.value || '').trim().toLowerCase();
        var expected = (config.secretCode || '').trim().toLowerCase();
        if (!expected || entered === expected) {
          gate.classList.add('hidden');
          if (gateError) gateError.textContent = '';
          startBgmIfNeeded();
        } else if (gateError) {
          gateError.textContent = config.isEn
            ? 'Incorrect access code.'
            : 'Kode akses tidak sesuai.';
        }
      };

      if (gateSubmit) gateSubmit.addEventListener('click', window.verifyCode);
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
      var voiceStatus = document.getElementById('voice-status');
      var audioPlate = document.getElementById('audio-plate');

      function formatTime(sec) {
        var s = Math.max(0, Math.floor(sec || 0));
        return String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0');
      }

      function setVoiceUi(isPlaying) {
        if (audioPlate) audioPlate.classList.toggle('playing', isPlaying);
        if (voiceIcon) {
          voiceIcon.innerHTML = isPlaying
            ? '<rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/>'
            : '<polygon points="8,5 20,12 8,19"/>';
        }
        if (voiceStatus) {
          voiceStatus.textContent = isPlaying
            ? (config.isEn ? 'Playing voice note...' : 'Memutar pesan suara...')
            : (config.isEn ? 'Tap to listen' : 'Ketuk untuk mendengarkan');
        }
      }

      if (voiceAudio && voiceBtn) {
        voiceBtn.addEventListener('click', function() {
          if (voiceAudio.paused) {
            if (bgm && !bgm.paused) bgm.volume = 0.14;
            voiceAudio.play().then(function() {
              setVoiceUi(true);
            }).catch(function() {});
          } else {
            voiceAudio.pause();
            if (bgm && !bgm.paused) bgm.volume = 0.48;
            setVoiceUi(false);
          }
        });
        voiceAudio.addEventListener('timeupdate', function() {
          if (!voiceTime) return;
          voiceTime.textContent = formatTime(voiceAudio.currentTime);
        });
        voiceAudio.addEventListener('ended', function() {
          if (bgm && !bgm.paused) bgm.volume = 0.48;
          setVoiceUi(false);
        });
      }
    })();
  </script>
</body>
</html>`;
}
