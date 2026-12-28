import { PublishedConfig } from "../../schemas/card-draft";

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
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

/**
 * Ding Wei 2027 — Year of the Fire Goat (Imlek Kambing Api 2027)
 * Aesthetic: Imperial Cinnabar Lacquer × Cloisonné Flame-Gold Foil × Archival Xuan Paper.
 * Zero emojis, bespoke Fire Goat heraldic SVG emblem, seek-safe interactive chapters.
 */
export function generateImlekFireGoatHtml(config: PublishedConfig): string {
  const isEn = config.lang === "en";
  const fromName = escapeHtml(config.fromName || (isEn ? "Your Family" : "Keluarga Tercinta"));
  const toName = escapeHtml(config.toName || (isEn ? "Dearest One" : "Untukmu"));
  const letterTitle = escapeHtml(
    config.letterTitle?.trim() ||
      (isEn ? "Blessings of the Fire Goat" : "Berkah Tahun Kambing Api")
  );
  const letterBodyHtml = formatBodyHtml(
    config.letterBody ||
      (isEn
        ? "May the Year of the Fire Goat 2027 illuminate your path with warmth, courage, abundant harmony, and enduring prosperity."
        : "Semoga Tahun Kambing Api 2027 menerangi setiap langkahmu dengan kehangatan, keberanian, harmoni, dan kemakmuran yang berlimpah.")
  );
  const finalMessage = escapeHtml(
    config.finalMessage?.trim() ||
      (isEn
        ? "Gong Xi Fa Cai — Wishing you radiance, health, and boundless fortune in 2027."
        : "Gong Xi Fa Cai — Semoga tahun 2027 membawa kesehatan, kebahagiaan, dan keberuntungan tanpa batas.")
  );

  const hasPasscode = Boolean(config.secretCode && config.secretCode.trim().length > 0);
  const photos = config.photos || [];
  const hasPhotos = photos.length > 0;
  const hasVoiceNote = Boolean(config.voiceNote?.src);
  const hasBgMusic = Boolean(config.bgMusic?.src);

  const chapterOrder: string[] = ["ch-cover", "ch-letter"];
  if (hasPhotos) chapterOrder.push("ch-photos");
  if (hasVoiceNote) chapterOrder.push("ch-audio");
  chapterOrder.push("ch-finale");

  const nextAfterLetter = hasPhotos ? "ch-photos" : hasVoiceNote ? "ch-audio" : "ch-finale";
  const nextAfterLetterLabel = hasPhotos
    ? isEn
      ? "Gallery"
      : "Galeri"
    : hasVoiceNote
    ? isEn
      ? "Voice Note"
      : "Pesan Suara"
    : isEn
    ? "Blessing"
    : "Penutup";

  const nextAfterPhotos = hasVoiceNote ? "ch-audio" : "ch-finale";
  const nextAfterPhotosLabel = hasVoiceNote
    ? isEn
      ? "Voice Note"
      : "Pesan Suara"
    : isEn
    ? "Blessing"
    : "Penutup";

  const prevBeforeFinale = hasVoiceNote
    ? "ch-audio"
    : hasPhotos
    ? "ch-photos"
    : "ch-letter";

  // Bespoke Heraldic Fire Goat (丁未火羊) Medallion SVG
  const fireGoatMedallionSvg = `
    <svg class="goat-medallion-svg" viewBox="0 0 220 220" width="184" height="184" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="fgGold" x1="20" y1="15" x2="200" y2="205" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#FFF0C4"/>
          <stop offset="42%" stop-color="#E5BE6A"/>
          <stop offset="78%" stop-color="#C8963B"/>
          <stop offset="100%" stop-color="#8C5D18"/>
        </linearGradient>
        <linearGradient id="fgFlame" x1="110" y1="30" x2="110" y2="178" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#FFF2CC"/>
          <stop offset="55%" stop-color="#E8B95B"/>
          <stop offset="100%" stop-color="#B93B1D"/>
        </linearGradient>
        <radialGradient id="fgDisc" cx="50%" cy="42%" r="54%">
          <stop offset="0%" stop-color="#9A1B16"/>
          <stop offset="70%" stop-color="#6B0E0D"/>
          <stop offset="100%" stop-color="#420606"/>
        </radialGradient>
      </defs>

      <!-- Outer Medallion Rings -->
      <circle cx="110" cy="110" r="102" fill="url(#fgDisc)" stroke="url(#fgGold)" stroke-width="2.2"/>
      <circle cx="110" cy="110" r="95" stroke="url(#fgGold)" stroke-width="0.9" opacity="0.72"/>
      <circle cx="110" cy="110" r="88" stroke="url(#fgGold)" stroke-width="0.7" stroke-dasharray="2.5 3.5" opacity="0.58"/>

      <!-- Auspicious Flame-Cloud Halo (Huoyun) -->
      <path d="M110 30 C116 42, 129 44, 127 56 C137 49, 152 55, 148 68 C161 67, 169 80, 160 91" stroke="url(#fgFlame)" stroke-width="1.35" stroke-linecap="round" opacity="0.82"/>
      <path d="M110 30 C104 42, 91 44, 93 56 C83 49, 68 55, 72 68 C59 67, 51 80, 60 91" stroke="url(#fgFlame)" stroke-width="1.35" stroke-linecap="round" opacity="0.82"/>
      <path d="M110 38 C113 48, 120 50, 118 59 C114 55, 106 55, 102 59 C100 50, 107 48, 110 38Z" fill="url(#fgGold)" opacity="0.9"/>

      <!-- Sculptural Imperial Fire Goat Silhouette & Engraved Linework -->
      <g>
        <!-- Sweeping Curved Horns -->
        <path d="M126 78 C134 59, 155 54, 162 68 C166 76, 158 84, 150 81 C154 76, 154 70, 148 68 C141 66, 134 73, 132 82 Z" fill="url(#fgGold)"/>
        <path d="M118 76 C122 57, 139 48, 150 56 C141 56, 132 63, 127 77 Z" fill="url(#fgGold)" opacity="0.85"/>

        <!-- Proud Head, Muzzle & Flowing Beard -->
        <path d="M118 78 C126 76, 136 81, 143 89 C147 93, 145 99, 138 99 L129 98 C130 105, 126 112, 119 114 C122 108, 122 103, 119 99 C114 99, 111 96, 111 91 C111 84, 114 80, 118 78 Z" fill="url(#fgGold)"/>
        <!-- Ear -->
        <path d="M119 82 C113 80, 108 83, 107 87 C111 88, 115 87, 119 85 Z" fill="url(#fgGold)"/>

        <!-- Regal Neck, Flame-Mane & Arching Body -->
        <path d="M115 95 C106 102, 95 107, 81 108 C69 109, 61 116, 59 127 C57 136, 62 144, 71 146 L74 166 C74 169, 77 171, 80 171 L82 171 L82 147 C90 147, 100 145, 108 142 L117 166 C118 169, 121 171, 124 171 L126 171 L121 140 C128 134, 132 123, 130 112 C128 104, 123 98, 115 95 Z" fill="url(#fgGold)"/>

        <!-- Raised Front Foreleg & Hind Stride -->
        <path d="M123 132 L139 144 C142 146, 142 150, 139 152 L132 156 L129 152 L134 147 L119 138 Z" fill="url(#fgGold)" opacity="0.92"/>
        <path d="M68 138 L57 160 C56 163, 58 166, 61 166 L64 166 L75 143 Z" fill="url(#fgGold)" opacity="0.88"/>
        <!-- Tail -->
        <path d="M60 120 C52 117, 48 111, 51 106 C56 108, 60 113, 62 118 Z" fill="url(#fgGold)"/>

        <!-- Engraved Inner Flame Scrolls on Body -->
        <path d="M74 123 C84 117, 98 118, 107 125 C98 128, 86 129, 78 134" stroke="#6B0E0D" stroke-width="1.35" stroke-linecap="round"/>
        <path d="M87 115 C97 112, 108 113, 115 119" stroke="#6B0E0D" stroke-width="1.15" stroke-linecap="round"/>
        <circle cx="131" cy="87" r="1.7" fill="#5A0A0A"/>
      </g>

      <!-- Auspicious Cloud Base -->
      <path d="M52 175 C64 168, 78 175, 92 172 C104 169, 116 169, 128 172 C142 175, 156 168, 168 175" stroke="url(#fgGold)" stroke-width="1.2" stroke-linecap="round" opacity="0.8"/>
      <text x="110" y="193" text-anchor="middle" fill="#F8E2A8" style="font-family:'Cinzel',Georgia,serif;font-size:10px;letter-spacing:0.28em;font-weight:700;">DING WEI · 2027</text>
    </svg>
  `;

  const miniGoatSvg = `
    <svg viewBox="0 0 64 64" width="38" height="38" fill="none" aria-hidden="true">
      <circle cx="32" cy="32" r="29" stroke="#DFB864" stroke-width="1.1"/>
      <path d="M37 22 C40 16, 47 15, 49 20 C50 22, 47 25, 44 24 C45 21, 44 19, 41 20 C39 20, 38 22, 37 25 Z" fill="#F2D28B"/>
      <path d="M35 24 C39 24, 43 26, 45 29 C46 31, 44 33, 41 33 L38 33 C37 36, 35 39, 32 40 C26 42, 20 42, 18 37 C17 33, 20 30, 25 29 C29 29, 32 27, 35 24 Z" fill="#F2D28B"/>
      <path d="M22 39 L20 48 M26 40 L26 48 M34 39 L37 48 M37 36 L43 42" stroke="#F2D28B" stroke-width="2" stroke-linecap="round"/>
    </svg>
  `;

  const mingCornerSvg = `
    <svg viewBox="0 0 40 40" width="30" height="30" fill="none" aria-hidden="true">
      <path d="M2 38V2h36M8 38V8h30M8 17h9V8" stroke="currentColor" stroke-width="1.15"/>
    </svg>
  `;

  const photoCardsHtml = photos
    .map(
      (p, i) => `
      <figure class="photo-card">
        <div class="photo-frame">
          <span class="pf-c pf-tl"></span><span class="pf-c pf-tr"></span>
          <span class="pf-c pf-bl"></span><span class="pf-c pf-br"></span>
          <img src="${escapeHtml(p.src)}" alt="${escapeHtml(p.caption || `Moment ${i + 1}`)}" loading="lazy" />
        </div>
        <figcaption class="photo-meta">
          <span class="photo-num">${String(i + 1).padStart(2, "0")} / ${String(photos.length).padStart(2, "0")}</span>
          ${p.caption ? `<p class="photo-caption">${escapeHtml(p.caption)}</p>` : ""}
        </figcaption>
      </figure>
    `
    )
    .join("\n");

  return `<!DOCTYPE html>
<html lang="${isEn ? "en" : "id"}">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no" />
  <title>${letterTitle} — ${toName}</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Cinzel:wght@500;600;700&family=Cormorant+Garamond:ital,wght@0,500;0,600;0,700;1,500;1,600&family=DM+Mono:wght@400;500&family=EB+Garamond:ital,wght@0,400;0,500;0,600;1,400&family=Ma+Shan+Zheng&display=swap" rel="stylesheet" />
  <style>
    :root {
      --crimson-bright: #9E1B16;
      --crimson-mid: #74100E;
      --crimson-deep: #460707;
      --ember: #C93A1D;
      --gold-light: #FAE7B6;
      --gold: #DFB864;
      --gold-dark: #9B6E22;
      --xuan: #FAF3E6;
      --xuan-warm: #F1E4CD;
      --ink: #24120F;
      --ink-soft: #5B3C36;
    }

    * { box-sizing: border-box; margin: 0; padding: 0; }

    html, body {
      min-height: 100%;
      background: radial-gradient(ellipse at 50% 15%, #841411 0%, #4E0908 55%, #260404 100%);
      color: var(--xuan);
      font-family: 'EB Garamond', Georgia, serif;
      -webkit-font-smoothing: antialiased;
    }

    body::before {
      content: "";
      position: fixed;
      inset: 0;
      pointer-events: none;
      opacity: 0.045;
      z-index: 0;
      background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 180 180' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.82' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
    }

    /* Ambient floating gold ember canvas */
    #ember-canvas {
      position: fixed;
      inset: 0;
      width: 100%;
      height: 100%;
      pointer-events: none;
      z-index: 1;
    }

    /* BGM Toggle */
    .bgm-toggle {
      position: fixed;
      top: 14px;
      right: 14px;
      z-index: 90;
      width: 38px;
      height: 38px;
      border-radius: 50%;
      border: 1px solid rgba(223, 184, 100, 0.55);
      background: rgba(54, 7, 7, 0.72);
      backdrop-filter: blur(8px);
      -webkit-backdrop-filter: blur(8px);
      color: var(--gold-light);
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      transition: transform 0.2s ease, border-color 0.2s ease;
    }
    .bgm-toggle:hover { transform: scale(1.06); border-color: var(--gold-light); }

    /* Passcode Gate */
    .gate-overlay {
      position: fixed;
      inset: 0;
      z-index: 100;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 24px 18px;
      background: radial-gradient(ellipse at 50% 25%, #7D1310 0%, #3E0606 75%);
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
      max-width: 344px;
      padding: 36px 24px 30px;
      border-radius: 16px;
      background: linear-gradient(165deg, #8B1512 0%, #520908 100%);
      border: 1px solid var(--gold);
      box-shadow: 0 28px 64px rgba(0, 0, 0, 0.55);
      text-align: center;
    }
    .gate-card::after {
      content: "";
      position: absolute;
      inset: 9px;
      border: 1px solid rgba(223, 184, 100, 0.3);
      border-radius: 10px;
      pointer-events: none;
    }
    .gate-kicker {
      font-family: 'Cinzel', Georgia, serif;
      font-size: 9.5px;
      letter-spacing: 0.24em;
      color: var(--gold);
      margin-top: 10px;
    }
    .gate-title {
      font-family: 'Cormorant Garamond', Georgia, serif;
      font-size: 26px;
      font-weight: 600;
      color: #FFFDF8;
      margin: 8px 0 6px;
    }
    .gate-sub {
      font-size: 13px;
      color: rgba(250, 231, 182, 0.8);
      margin-bottom: 18px;
    }
    .gate-input {
      position: relative;
      z-index: 2;
      width: 100%;
      padding: 12px 14px;
      border-radius: 10px;
      border: 1px solid rgba(223, 184, 100, 0.55);
      background: rgba(34, 4, 4, 0.58);
      color: #FFFDF8;
      font-family: 'DM Mono', monospace;
      font-size: 15px;
      letter-spacing: 0.16em;
      text-align: center;
      outline: none;
      margin-bottom: 12px;
    }
    .gate-input:focus { border-color: var(--gold-light); }
    .gate-error {
      min-height: 18px;
      font-size: 12px;
      color: #FFD1C7;
      margin-bottom: 10px;
    }

    /* Main Chapters */
    main.stage {
      position: relative;
      z-index: 5;
      min-height: 100vh;
      width: 100%;
    }
    .chapter {
      display: none;
      min-height: 100vh;
      width: 100%;
      padding: 28px 16px 34px;
      align-items: center;
      justify-content: center;
      opacity: 0;
      transition: opacity 0.32s ease;
    }
    .chapter.active {
      display: flex;
      opacity: 1;
    }
    .chapter-shell {
      width: 100%;
      max-width: 396px;
      margin: auto;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 18px;
    }

    /* Cover Packet */
    .cover-packet {
      position: relative;
      width: 100%;
      padding: 36px 24px 32px;
      border-radius: 18px;
      background: linear-gradient(168deg, #9C1915 0%, #730F0D 52%, #470707 100%);
      border: 1.2px solid var(--gold);
      box-shadow:
        0 30px 72px rgba(0, 0, 0, 0.55),
        inset 0 0 0 1px rgba(250, 231, 182, 0.16);
      text-align: center;
      overflow: hidden;
    }
    .cover-packet::after {
      content: "";
      position: absolute;
      inset: 10px;
      border: 1px solid rgba(223, 184, 100, 0.34);
      border-radius: 11px;
      pointer-events: none;
    }
    .corner {
      position: absolute;
      color: var(--gold);
      opacity: 0.72;
      pointer-events: none;
      line-height: 0;
      z-index: 2;
    }
    .c-tl { top: 14px; left: 14px; }
    .c-tr { top: 14px; right: 14px; transform: scaleX(-1); }
    .c-bl { bottom: 14px; left: 14px; transform: scaleY(-1); }
    .c-br { bottom: 14px; right: 14px; transform: scale(-1); }

    .cover-eyebrow {
      position: relative;
      z-index: 2;
      font-family: 'Cinzel', Georgia, serif;
      font-size: 9.5px;
      font-weight: 600;
      letter-spacing: 0.26em;
      color: var(--gold-light);
      text-transform: uppercase;
      margin-bottom: 6px;
    }
    .cover-cn {
      position: relative;
      z-index: 2;
      font-family: 'Ma Shan Zheng', Georgia, serif;
      font-size: 28px;
      letter-spacing: 0.22em;
      color: var(--gold-light);
      text-shadow: 0 2px 14px rgba(0, 0, 0, 0.4);
      margin-bottom: 14px;
    }
    .medallion-wrap {
      position: relative;
      z-index: 2;
      display: flex;
      justify-content: center;
      margin: 4px auto 16px;
      filter: drop-shadow(0 14px 26px rgba(0, 0, 0, 0.45));
    }
    .goat-medallion-svg {
      max-width: 100%;
      height: auto;
    }
    .cover-to-label {
      position: relative;
      z-index: 2;
      font-family: 'Cinzel', Georgia, serif;
      font-size: 9px;
      letter-spacing: 0.24em;
      color: var(--gold);
      text-transform: uppercase;
      margin-bottom: 4px;
    }
    .cover-to-name {
      position: relative;
      z-index: 2;
      font-family: 'Cormorant Garamond', Georgia, serif;
      font-size: 32px;
      font-weight: 600;
      color: #FFFDF8;
      line-height: 1.15;
      margin-bottom: 10px;
    }
    .gold-divider {
      position: relative;
      z-index: 2;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      width: 120px;
      margin: 0 auto 12px;
    }
    .gold-divider span {
      flex: 1;
      height: 1px;
      background: linear-gradient(90deg, transparent, var(--gold), transparent);
    }
    .gold-divider i {
      width: 5px;
      height: 5px;
      background: var(--gold-light);
      transform: rotate(45deg);
      display: block;
    }
    .cover-from {
      position: relative;
      z-index: 2;
      font-family: 'Cormorant Garamond', Georgia, serif;
      font-style: italic;
      font-size: 16px;
      color: rgba(250, 231, 182, 0.88);
      margin-bottom: 22px;
    }

    /* Buttons */
    .gold-btn {
      position: relative;
      z-index: 2;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      padding: 13px 22px;
      border-radius: 10px;
      border: 1px solid var(--gold-light);
      background: linear-gradient(135deg, #FAE7B6 0%, #DFB864 58%, #A87B28 100%);
      color: #3E0707;
      font-family: 'Cinzel', Georgia, serif;
      font-size: 11px;
      font-weight: 700;
      letter-spacing: 0.14em;
      text-transform: uppercase;
      cursor: pointer;
      box-shadow: 0 10px 24px rgba(0, 0, 0, 0.34), inset 0 1px 0 rgba(255, 255, 255, 0.55);
      transition: transform 0.2s ease, filter 0.2s ease;
      white-space: nowrap;
    }
    .gold-btn:hover { transform: translateY(-1px); filter: brightness(1.05); }
    .gold-btn.full { width: 100%; }

    .ghost-btn {
      position: relative;
      z-index: 2;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 6px;
      padding: 12px 16px;
      border-radius: 10px;
      border: 1px solid rgba(250, 231, 182, 0.42);
      background: rgba(54, 7, 7, 0.45);
      color: var(--gold-light);
      font-family: 'Cinzel', Georgia, serif;
      font-size: 10.5px;
      font-weight: 600;
      letter-spacing: 0.12em;
      text-transform: uppercase;
      cursor: pointer;
      transition: background 0.2s ease;
      white-space: nowrap;
    }
    .ghost-btn:hover { background: rgba(255, 255, 255, 0.12); }

    .chapter-nav {
      width: 100%;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
    }
    .chapter-nav .gold-btn { flex: 1; }

    /* Chapter 2: Letter Xuan Parchment */
    .letter-card {
      width: 100%;
      border-radius: 16px;
      background: linear-gradient(180deg, var(--xuan) 0%, var(--xuan-warm) 100%);
      border: 1px solid var(--gold);
      box-shadow: 0 26px 60px rgba(0, 0, 0, 0.48);
      color: var(--ink);
      overflow: hidden;
    }
    .letter-band {
      background: linear-gradient(135deg, #8B1512 0%, #520908 100%);
      padding: 16px 20px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      border-bottom: 1.5px solid var(--gold);
    }
    .letter-band-text {
      text-align: left;
    }
    .letter-band-kicker {
      font-family: 'Cinzel', Georgia, serif;
      font-size: 9px;
      letter-spacing: 0.22em;
      color: var(--gold);
      text-transform: uppercase;
    }
    .letter-band-sub {
      font-family: 'Cormorant Garamond', Georgia, serif;
      font-style: italic;
      font-size: 15px;
      color: var(--gold-light);
      margin-top: 2px;
    }
    .letter-inner {
      padding: 26px 24px 24px;
    }
    .letter-title {
      font-family: 'Cormorant Garamond', Georgia, serif;
      font-size: 28px;
      font-weight: 700;
      color: var(--ink);
      line-height: 1.18;
      margin-bottom: 14px;
    }
    .letter-rule {
      width: 52px;
      height: 2px;
      background: linear-gradient(90deg, var(--crimson-bright), var(--gold));
      margin-bottom: 18px;
    }
    .letter-body {
      font-family: 'EB Garamond', Georgia, serif;
      font-size: 16.5px;
      line-height: 1.75;
      color: var(--ink);
    }
    .letter-body p { margin-bottom: 14px; }
    .letter-body p:last-child { margin-bottom: 0; }
    .letter-body p.drop-cap::first-letter {
      float: left;
      font-family: 'Cormorant Garamond', Georgia, serif;
      font-size: 48px;
      line-height: 0.86;
      font-weight: 700;
      color: var(--crimson-bright);
      padding-right: 8px;
      padding-top: 4px;
    }
    .letter-signoff {
      margin-top: 24px;
      padding-top: 16px;
      border-top: 1px solid rgba(158, 27, 22, 0.2);
      display: flex;
      align-items: flex-end;
      justify-content: space-between;
      gap: 12px;
    }
    .signoff-label {
      font-family: 'Cinzel', Georgia, serif;
      font-size: 9px;
      letter-spacing: 0.2em;
      color: var(--ink-soft);
      text-transform: uppercase;
    }
    .signoff-name {
      font-family: 'Cormorant Garamond', Georgia, serif;
      font-style: italic;
      font-size: 24px;
      font-weight: 600;
      color: var(--ink);
      margin-top: 2px;
    }
    .chop-stamp {
      width: 44px;
      height: 44px;
      border: 2px solid #A11818;
      border-radius: 5px;
      background: rgba(161, 24, 24, 0.08);
      color: #A11818;
      display: flex;
      align-items: center;
      justify-content: center;
      font-family: 'Ma Shan Zheng', Georgia, serif;
      font-size: 20px;
      line-height: 1;
      letter-spacing: 0.05em;
      writing-mode: vertical-rl;
      flex-shrink: 0;
    }

    /* Chapter 3: Photos */
    .section-header {
      text-align: center;
      margin-bottom: 4px;
    }
    .section-kicker {
      font-family: 'Cinzel', Georgia, serif;
      font-size: 9.5px;
      letter-spacing: 0.24em;
      color: var(--gold);
      text-transform: uppercase;
      margin-bottom: 4px;
    }
    .section-title {
      font-family: 'Cormorant Garamond', Georgia, serif;
      font-size: 28px;
      font-weight: 600;
      color: #FFFDF8;
    }
    .photo-stack {
      width: 100%;
      display: flex;
      flex-direction: column;
      gap: 16px;
    }
    .photo-card {
      background: var(--xuan);
      border: 1px solid var(--gold);
      border-radius: 14px;
      padding: 12px;
      box-shadow: 0 18px 42px rgba(0, 0, 0, 0.42);
      color: var(--ink);
    }
    .photo-frame {
      position: relative;
      border-radius: 8px;
      overflow: hidden;
      background: #2C0B0A;
    }
    .photo-frame img {
      display: block;
      width: 100%;
      max-height: 360px;
      object-fit: cover;
    }
    .pf-c {
      position: absolute;
      width: 12px;
      height: 12px;
      border-color: var(--gold-light);
      border-style: solid;
      z-index: 2;
    }
    .pf-tl { top: 8px; left: 8px; border-width: 1.5px 0 0 1.5px; }
    .pf-tr { top: 8px; right: 8px; border-width: 1.5px 1.5px 0 0; }
    .pf-bl { bottom: 8px; left: 8px; border-width: 0 0 1.5px 1.5px; }
    .pf-br { bottom: 8px; right: 8px; border-width: 0 1.5px 1.5px 0; }
    .photo-meta {
      padding: 10px 4px 2px;
    }
    .photo-num {
      font-family: 'DM Mono', monospace;
      font-size: 10.5px;
      letter-spacing: 0.14em;
      color: var(--crimson-bright);
    }
    .photo-caption {
      font-family: 'Cormorant Garamond', Georgia, serif;
      font-style: italic;
      font-size: 16px;
      color: var(--ink);
      margin-top: 4px;
      line-height: 1.4;
    }

    /* Chapter 4: Voice Note */
    .audio-card {
      width: 100%;
      padding: 28px 22px;
      border-radius: 16px;
      background: linear-gradient(165deg, #8B1512 0%, #510808 100%);
      border: 1px solid var(--gold);
      box-shadow: 0 24px 56px rgba(0, 0, 0, 0.48);
      text-align: center;
    }
    .audio-play-btn {
      width: 66px;
      height: 66px;
      margin: 16px auto 14px;
      border-radius: 50%;
      border: 1.5px solid var(--gold-light);
      background: linear-gradient(135deg, var(--gold-light) 0%, var(--gold) 100%);
      color: #460707;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      box-shadow: 0 10px 26px rgba(0, 0, 0, 0.4);
    }
    .audio-time {
      font-family: 'DM Mono', monospace;
      font-size: 12px;
      letter-spacing: 0.14em;
      color: var(--gold-light);
    }

    /* Chapter 5: Finale */
    .finale-card {
      position: relative;
      width: 100%;
      padding: 36px 24px 30px;
      border-radius: 18px;
      background: linear-gradient(168deg, #981814 0%, #650C0B 55%, #410606 100%);
      border: 1.2px solid var(--gold);
      box-shadow: 0 30px 70px rgba(0, 0, 0, 0.56);
      text-align: center;
    }
    .finale-card::after {
      content: "";
      position: absolute;
      inset: 10px;
      border: 1px solid rgba(223, 184, 100, 0.34);
      border-radius: 11px;
      pointer-events: none;
    }
    .finale-cn {
      position: relative;
      z-index: 2;
      font-family: 'Ma Shan Zheng', Georgia, serif;
      font-size: 38px;
      letter-spacing: 0.18em;
      color: var(--gold-light);
      margin: 8px 0 10px;
      text-shadow: 0 3px 16px rgba(0, 0, 0, 0.4);
    }
    .finale-msg {
      position: relative;
      z-index: 2;
      font-family: 'Cormorant Garamond', Georgia, serif;
      font-style: italic;
      font-size: 20px;
      line-height: 1.55;
      color: #FFFDF8;
      margin: 0 0 18px;
    }
    .finale-from {
      position: relative;
      z-index: 2;
      font-family: 'Cinzel', Georgia, serif;
      font-size: 11px;
      letter-spacing: 0.2em;
      color: var(--gold);
      text-transform: uppercase;
      margin-bottom: 22px;
    }
  </style>
</head>
<body>
  <canvas id="ember-canvas" aria-hidden="true"></canvas>

  ${
    hasBgMusic
      ? `<audio id="bgm-audio" src="${escapeHtml(config.bgMusic!.src)}" loop preload="auto"></audio>
         <button type="button" class="bgm-toggle" id="bgm-toggle" aria-label="Toggle music">
           <svg id="bgm-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>
         </button>`
      : ""
  }

  ${
    hasPasscode
      ? `<section id="passcode-gate" class="gate-overlay" role="dialog" aria-modal="true" aria-label="Passcode Verification">
          <div class="gate-card">
            <span class="corner c-tl">${mingCornerSvg}</span>
            <span class="corner c-tr">${mingCornerSvg}</span>
            <span class="corner c-bl">${mingCornerSvg}</span>
            <span class="corner c-br">${mingCornerSvg}</span>
            ${miniGoatSvg}
            <p class="gate-kicker">DING WEI · 2027</p>
            <h2 class="gate-title">${isEn ? "Private Red Packet" : "Angpao Pribadi"}</h2>
            <p class="gate-sub">${isEn ? "Enter the access code to unseal." : "Masukkan kode akses untuk membuka."}</p>
            <input type="password" id="code-input" class="gate-input" placeholder="${isEn ? "ACCESS CODE" : "KODE AKSES"}" autocomplete="off" />
            <div id="gate-error" class="gate-error"></div>
            <button type="button" class="gold-btn full" id="gate-submit">${isEn ? "Unlock Envelope" : "Buka Angpao"}</button>
          </div>
        </section>`
      : ""
  }

  <main class="stage">
    <!-- Chapter 1: Fire Goat Cover -->
    <section class="chapter active" id="ch-cover" aria-label="Cover">
      <div class="chapter-shell">
        <div class="cover-packet">
          <span class="corner c-tl">${mingCornerSvg}</span>
          <span class="corner c-tr">${mingCornerSvg}</span>
          <span class="corner c-bl">${mingCornerSvg}</span>
          <span class="corner c-br">${mingCornerSvg}</span>

          <p class="cover-eyebrow">${isEn ? "YEAR OF THE FIRE GOAT · 2027" : "TAHUN KAMBING API · 2027"}</p>
          <div class="cover-cn">丁未火羊</div>

          <div class="medallion-wrap">
            ${fireGoatMedallionSvg}
          </div>

          <p class="cover-to-label">${isEn ? "PRESENTED TO" : "DIPERSEMBAHKAN UNTUK"}</p>
          <h1 class="cover-to-name">${toName}</h1>
          <div class="gold-divider" aria-hidden="true"><span></span><i></i><span></span></div>
          <p class="cover-from">${isEn ? "From" : "Dari"} ${fromName}</p>

          <button type="button" class="gold-btn full" id="open-cover-btn" data-goto="ch-letter">
            <span>${isEn ? "Open Red Packet" : "Buka Angpao 2027"}</span>
            <span>&rarr;</span>
          </button>
        </div>
      </div>
    </section>

    <!-- Chapter 2: Letter -->
    <section class="chapter" id="ch-letter" aria-label="Letter">
      <div class="chapter-shell">
        <article class="letter-card">
          <div class="letter-band">
            <div class="letter-band-text">
              <div class="letter-band-kicker">${isEn ? "LUNAR NEW YEAR 2027" : "IMLEK KAMBING API 2027"}</div>
              <div class="letter-band-sub">丁未年 · ${isEn ? "Fire Goat Edition" : "Edisi Kambing Api"}</div>
            </div>
            ${miniGoatSvg}
          </div>
          <div class="letter-inner">
            <h2 class="letter-title">${letterTitle}</h2>
            <div class="letter-rule"></div>
            <div class="letter-body">${letterBodyHtml}</div>
            <div class="letter-signoff">
              <div>
                <div class="signoff-label">${isEn ? "WITH WARMEST BLESSINGS" : "DENGAN DOA TERBAIK"}</div>
                <div class="signoff-name">${fromName}</div>
              </div>
              <div class="chop-stamp" aria-hidden="true">丁未</div>
            </div>
          </div>
        </article>
        <div class="chapter-nav">
          <button type="button" class="ghost-btn" data-goto="ch-cover">&larr; ${isEn ? "Cover" : "Sampul"}</button>
          <button type="button" class="gold-btn" data-goto="${nextAfterLetter}">${nextAfterLetterLabel} &rarr;</button>
        </div>
      </div>
    </section>

    ${
      hasPhotos
        ? `<!-- Chapter 3: Keepsake Gallery -->
    <section class="chapter" id="ch-photos" aria-label="Gallery">
      <div class="chapter-shell">
        <header class="section-header">
          <p class="section-kicker">${isEn ? "KEEPSAKE ARCHIVE" : "ARSIP KENANGAN"}</p>
          <h2 class="section-title">${isEn ? "Treasured Moments" : "Momen Berharga"}</h2>
        </header>
        <div class="photo-stack">${photoCardsHtml}</div>
        <div class="chapter-nav">
          <button type="button" class="ghost-btn" data-goto="ch-letter">&larr; ${isEn ? "Letter" : "Surat"}</button>
          <button type="button" class="gold-btn" data-goto="${nextAfterPhotos}">${nextAfterPhotosLabel} &rarr;</button>
        </div>
      </div>
    </section>`
        : ""
    }

    ${
      hasVoiceNote
        ? `<!-- Chapter 4: Voice Blessing -->
    <section class="chapter" id="ch-audio" aria-label="Voice Note">
      <div class="chapter-shell">
        <div class="audio-card">
          <p class="section-kicker">${isEn ? "VOICE BLESSING" : "PESAN SUARA"}</p>
          <h2 class="section-title">${isEn ? "A Spoken Wish" : "Ucapan dari"} ${fromName}</h2>
          <audio id="voice-audio" src="${escapeHtml(config.voiceNote!.src)}" preload="metadata"></audio>
          <button type="button" class="audio-play-btn" id="voice-play-btn" aria-label="Play voice note">
            <svg id="voice-icon" width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><polygon points="6,4 20,12 6,20"/></svg>
          </button>
          <div class="audio-time" id="voice-time">00:00</div>
        </div>
        <div class="chapter-nav">
          <button type="button" class="ghost-btn" data-goto="${hasPhotos ? "ch-photos" : "ch-letter"}">&larr; ${isEn ? "Back" : "Kembali"}</button>
          <button type="button" class="gold-btn" data-goto="ch-finale">${isEn ? "Blessing" : "Penutup"} &rarr;</button>
        </div>
      </div>
    </section>`
        : ""
    }

    <!-- Chapter 5: Fire Goat Finale -->
    <section class="chapter" id="ch-finale" aria-label="Finale">
      <div class="chapter-shell">
        <div class="finale-card">
          <span class="corner c-tl">${mingCornerSvg}</span>
          <span class="corner c-tr">${mingCornerSvg}</span>
          <span class="corner c-bl">${mingCornerSvg}</span>
          <span class="corner c-br">${mingCornerSvg}</span>
          ${miniGoatSvg}
          <p class="cover-eyebrow" style="margin-top:10px;">${isEn ? "YEAR OF THE FIRE GOAT · 2027" : "TAHUN KAMBING API · 2027"}</p>
          <div class="finale-cn">丁未大吉</div>
          <div class="gold-divider" aria-hidden="true"><span></span><i></i><span></span></div>
          <p class="finale-msg">&ldquo;${finalMessage}&rdquo;</p>
          <p class="finale-from">— ${fromName}</p>
          <div class="chapter-nav">
            <button type="button" class="ghost-btn" data-goto="${prevBeforeFinale}">&larr; ${isEn ? "Back" : "Kembali"}</button>
            <button type="button" class="gold-btn" data-goto="ch-cover">${isEn ? "Replay" : "Ulangi"}</button>
          </div>
        </div>
      </div>
    </section>
  </main>

  <script>
    var config = ${JSON.stringify({ secretCode: config.secretCode || "", chapters: chapterOrder })};

    (function() {
      // Chapter Navigation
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
        if (dest) {
          if (dest === 'ch-letter') startBgmIfNeeded();
          goTo(dest);
        }
      });

      // BGM
      var bgm = document.getElementById('bgm-audio');
      var bgmToggle = document.getElementById('bgm-toggle');
      var bgmStarted = false;

      function startBgmIfNeeded() {
        if (!bgm || bgmStarted) return;
        bgmStarted = true;
        bgm.volume = 0.55;
        bgm.play().catch(function() {});
      }

      if (bgm && bgmToggle) {
        bgmToggle.addEventListener('click', function() {
          if (bgm.paused) {
            bgmStarted = true;
            bgm.play().catch(function() {});
            bgmToggle.style.opacity = '1';
          } else {
            bgm.pause();
            bgmToggle.style.opacity = '0.5';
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
          gateError.textContent = ${JSON.stringify(isEn ? "Incorrect access code." : "Kode akses tidak sesuai.")};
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

      if (voiceAudio && voiceBtn) {
        voiceBtn.addEventListener('click', function() {
          if (voiceAudio.paused) {
            if (bgm && !bgm.paused) bgm.volume = 0.15;
            voiceAudio.play().catch(function() {});
            if (voiceIcon) voiceIcon.innerHTML = '<rect x="6" y="5" width="4" height="14"/><rect x="14" y="5" width="4" height="14"/>';
          } else {
            voiceAudio.pause();
            if (bgm && !bgm.paused) bgm.volume = 0.55;
            if (voiceIcon) voiceIcon.innerHTML = '<polygon points="6,4 20,12 6,20"/>';
          }
        });
        voiceAudio.addEventListener('timeupdate', function() {
          if (!voiceTime) return;
          var s = Math.floor(voiceAudio.currentTime || 0);
          var mm = String(Math.floor(s / 60)).padStart(2, '0');
          var ss = String(s % 60).padStart(2, '0');
          voiceTime.textContent = mm + ':' + ss;
        });
        voiceAudio.addEventListener('ended', function() {
          if (bgm && !bgm.paused) bgm.volume = 0.55;
          if (voiceIcon) voiceIcon.innerHTML = '<polygon points="6,4 20,12 6,20"/>';
        });
      }

      // Subtle rising golden ember particles
      var canvas = document.getElementById('ember-canvas');
      if (canvas && canvas.getContext) {
        var ctx = canvas.getContext('2d');
        var w = 0, h = 0;
        var embers = [];
        function resize() {
          w = canvas.width = window.innerWidth;
          h = canvas.height = window.innerHeight;
        }
        resize();
        window.addEventListener('resize', resize);
        for (var i = 0; i < 26; i++) {
          embers.push({
            x: Math.random() * w,
            y: Math.random() * h,
            r: 0.9 + Math.random() * 1.9,
            vy: 0.25 + Math.random() * 0.55,
            vx: (Math.random() - 0.5) * 0.3,
            a: 0.2 + Math.random() * 0.5
          });
        }
        function tick() {
          ctx.clearRect(0, 0, w, h);
          for (var j = 0; j < embers.length; j++) {
            var p = embers[j];
            p.y -= p.vy;
            p.x += p.vx;
            if (p.y < -10) { p.y = h + 10; p.x = Math.random() * w; }
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
            ctx.fillStyle = 'rgba(248, 224, 160, ' + p.a + ')';
            ctx.fill();
          }
          requestAnimationFrame(tick);
        }
        tick();
      }
    })();
  </script>
</body>
</html>`;
}
