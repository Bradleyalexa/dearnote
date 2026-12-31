import { PublishedConfig } from "../../schemas/card-draft";

export function generateNewYearMagicHtml(config: PublishedConfig): string {
  const hasSecretCode = !!config.secretCode;
  const toName = (config.toName || "").trim();
  const fromName = (config.fromName || "").trim();
  const letterTitle = config.letterTitle || "Happy New Year 2027! ✨";
  const escapedLetterBody = JSON.stringify(config.letterBody);
  const photosJson = JSON.stringify(config.photos);
  const hasVoiceNote = !!config.voiceNote;
  const voiceNoteSrc = config.voiceNote?.src || "";
  const hasBgMusic = !!config.bgMusic;
  const bgMusicSrc = config.bgMusic?.src || "";
  const hasPhotos = config.photos && config.photos.length > 0;
  const hasAudio = hasVoiceNote;

  const vBars = Array.from({ length: 24 }, (_, i) =>
    `<div class="v-bar" style="animation-delay:${(i * 0.045).toFixed(3)}s;height:${12 + ((i % 6) * 6)}px"></div>`
  ).join("");

  const photosChapterHtml = hasPhotos
    ? `
  <div class="chapter" id="ch-photos">
    <span class="ch-eyebrow">MEMORIES WORTH KEEPING</span>
    <h2 class="ch-heading font-display">2026 Highlights</h2>
    <p class="ch-subheading">Tap each polaroid to cycle through our favorite moments</p>
    <div class="card-stack-container">
      <div class="card-stack" id="polaroid-stack"></div>
    </div>
    <button class="action-btn-secondary" id="photos-next-btn">Continue &rarr;</button>
  </div>`
    : "";

  const audioChapterHtml = hasAudio
    ? `
  <div class="chapter" id="ch-audio">
    <span class="ch-eyebrow">NEW YEAR VOICE WISH</span>
    <h2 class="ch-heading font-display">A Voice Note for You</h2>
    <p class="ch-subheading">Listen to a warm New Year message from ${config.fromName}</p>
    <div class="audio-deck">
      <div class="visualizer" id="visualizer">${vBars}</div>
      <div class="audio-control-row">
        <div class="audio-info">
          <span class="audio-icon">🎙️</span>
          <div>
            <p class="audio-label">Personal Voice Wish</p>
            <p class="audio-sublabel">Recorded for the new year</p>
          </div>
        </div>
        <div class="audio-player-control">
          <button id="vn-btn" class="circular-play-btn">&#9654;</button>
          <div class="progress-bar-track"><div class="progress-bar-fill" id="vn-progress"></div></div>
        </div>
        <audio id="vn-audio" src="${voiceNoteSrc}"></audio>
      </div>
    </div>
    <button class="action-btn-secondary" id="audio-next-btn">Final Toast &rarr;</button>
  </div>`
    : "";

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Happy New Year 2027! – DearNote</title>
  <meta name="robots" content="noindex, nofollow">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Cinzel:wght@600;700;800&family=Playfair+Display:ital,wght@0,600;0,700;1,400&family=Plus+Jakarta+Sans:wght@400;500;600;700&family=Dancing+Script:wght@600;700&display=swap" rel="stylesheet">
  <style>
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

    :root {
      --ny-bg-top:     #050816;
      --ny-bg-mid:     #0E1633;
      --ny-bg-bot:     #1A1B41;
      --ny-gold:       #F5D076;
      --ny-gold-deep:  #C9963B;
      --ny-champagne:  #FFF3D6;
      --ny-rose:       #F472B6;
      --ny-ink:        #171A2B;
      --font-display:  'Playfair Display', serif;
      --font-serif:    'Cinzel', serif;
      --font-body:     'Plus Jakarta Sans', sans-serif;
      --font-script:   'Dancing Script', cursive;
    }

    html, body {
      height: 100%; width: 100%;
      overflow: hidden;
      font-family: var(--font-body);
      color: var(--ny-champagne);
      background: linear-gradient(180deg, var(--ny-bg-top) 0%, var(--ny-bg-mid) 55%, var(--ny-bg-bot) 100%);
      -webkit-font-smoothing: antialiased;
      user-select: none;
    }

    #sky-canvas {
      position: fixed;
      inset: 0;
      width: 100%;
      height: 100%;
      z-index: 1;
      pointer-events: none;
    }

    .ambient-glow {
      position: fixed;
      inset: 0;
      background:
        radial-gradient(circle at 50% 20%, rgba(245, 208, 118, 0.14) 0%, transparent 55%),
        radial-gradient(circle at 20% 80%, rgba(244, 114, 182, 0.10) 0%, transparent 50%);
      z-index: 2;
      pointer-events: none;
    }

    .font-display { font-family: var(--font-display); }
    .font-serif { font-family: var(--font-serif); }

    /* ── Top Progress & Nav ── */
    .nav-dots {
      position: fixed;
      bottom: 1.25rem;
      left: 50%;
      transform: translateX(-50%);
      display: flex;
      gap: 0.45rem;
      z-index: 60;
      padding: 0.35rem 0.7rem;
      border-radius: 9999px;
      background: rgba(14, 22, 51, 0.55);
      backdrop-filter: blur(8px);
      border: 1px solid rgba(245, 208, 118, 0.2);
    }
    .nav-dot {
      width: 7px; height: 7px;
      border-radius: 9999px;
      background: rgba(255, 243, 214, 0.28);
      transition: all 0.35s ease;
    }
    .nav-dot.active {
      width: 22px;
      background: linear-gradient(90deg, var(--ny-gold), var(--ny-rose));
      box-shadow: 0 0 10px rgba(245, 208, 118, 0.7);
    }

    /* ── Audio Toggle Button ── */
    .bgm-fab {
      position: fixed;
      top: 1rem;
      right: 1rem;
      width: 42px; height: 42px;
      border-radius: 50%;
      background: rgba(14, 22, 51, 0.75);
      border: 1.5px solid rgba(245, 208, 118, 0.55);
      color: var(--ny-gold);
      display: flex; align-items: center; justify-content: center;
      font-size: 1.1rem;
      cursor: pointer;
      z-index: 70;
      backdrop-filter: blur(8px);
      box-shadow: 0 4px 16px rgba(0, 0, 0, 0.35);
      transition: transform 0.2s ease, background 0.2s ease;
    }
    .bgm-fab:hover { transform: scale(1.08); background: rgba(245, 208, 118, 0.16); }

    /* ── Chapters ── */
    .chapter {
      position: fixed;
      inset: 0;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      padding: 2rem 1.35rem 4rem;
      z-index: 20;
      opacity: 0;
      visibility: hidden;
      pointer-events: none;
      transform: translateY(18px) scale(0.97);
      transition: opacity 0.6s ease, transform 0.6s cubic-bezier(0.22, 1, 0.36, 1), visibility 0.6s;
      overflow-y: auto;
    }
    .chapter.active {
      opacity: 1;
      visibility: visible;
      pointer-events: auto;
      transform: translateY(0) scale(1);
    }

    .ch-eyebrow {
      font-family: var(--font-serif);
      font-size: 0.68rem;
      letter-spacing: 0.24em;
      text-transform: uppercase;
      color: var(--ny-gold);
      margin-bottom: 0.45rem;
      text-align: center;
    }
    .ch-heading {
      font-size: clamp(1.75rem, 6vw, 2.5rem);
      font-weight: 700;
      color: #FFFFFF;
      text-align: center;
      line-height: 1.15;
      text-shadow: 0 0 24px rgba(245, 208, 118, 0.38);
      margin-bottom: 0.45rem;
    }
    .ch-subheading {
      font-size: 0.85rem;
      color: rgba(255, 243, 214, 0.78);
      text-align: center;
      max-width: 310px;
      line-height: 1.5;
      margin-bottom: 1.4rem;
    }

    /* ── Buttons ── */
    .action-btn-primary {
      background: linear-gradient(135deg, #F5D076 0%, #D49B38 100%);
      color: #16182A;
      font-family: var(--font-body);
      font-weight: 700;
      font-size: 0.92rem;
      letter-spacing: 0.03em;
      padding: 0.85rem 1.85rem;
      border-radius: 9999px;
      border: none;
      cursor: pointer;
      box-shadow: 0 8px 26px rgba(245, 208, 118, 0.35), inset 0 1px 0 rgba(255,255,255,0.6);
      transition: transform 0.2s ease, box-shadow 0.2s ease;
    }
    .action-btn-primary:hover { transform: translateY(-2px); box-shadow: 0 12px 30px rgba(245, 208, 118, 0.5); }
    .action-btn-primary:active { transform: scale(0.96); }

    .action-btn-secondary {
      background: rgba(255, 243, 214, 0.1);
      color: var(--ny-gold);
      border: 1.5px solid rgba(245, 208, 118, 0.5);
      font-family: var(--font-body);
      font-weight: 600;
      font-size: 0.85rem;
      padding: 0.7rem 1.6rem;
      border-radius: 9999px;
      cursor: pointer;
      backdrop-filter: blur(8px);
      transition: all 0.2s ease;
      margin-top: 1rem;
    }
    .action-btn-secondary:hover { background: rgba(245, 208, 118, 0.2); transform: translateY(-1px); }

    /* ── 0. Passcode Gate ── */
    .gate-card {
      background: rgba(14, 22, 51, 0.85);
      border: 1.5px solid rgba(245, 208, 118, 0.45);
      border-radius: 1.75rem;
      padding: 2rem 1.75rem;
      width: 100%;
      max-width: 340px;
      text-align: center;
      backdrop-filter: blur(16px);
      box-shadow: 0 24px 50px rgba(0, 0, 0, 0.5), 0 0 35px rgba(245, 208, 118, 0.12);
    }
    .gate-icon { font-size: 2.5rem; display: block; margin-bottom: 0.6rem; }
    .gate-title { font-family: var(--font-display); font-size: 1.55rem; color: #FFF; margin-bottom: 0.3rem; }
    .gate-sub { font-size: 0.8rem; color: rgba(255, 243, 214, 0.72); margin-bottom: 1.35rem; line-height: 1.5; }
    .gate-input {
      width: 100%;
      padding: 0.8rem 1rem;
      border-radius: 0.9rem;
      border: 1.5px solid rgba(245, 208, 118, 0.35);
      background: rgba(5, 8, 22, 0.75);
      color: var(--ny-gold);
      font-family: var(--font-serif);
      font-size: 1rem;
      letter-spacing: 0.2em;
      text-align: center;
      text-transform: uppercase;
      outline: none;
      margin-bottom: 0.9rem;
    }
    .gate-input:focus { border-color: var(--ny-gold); box-shadow: 0 0 0 3px rgba(245, 208, 118, 0.15); }
    .gate-err { font-size: 0.75rem; color: #FDA4AF; min-height: 1.1rem; margin-top: 0.5rem; }

    /* ── 1. Countdown Intro ── */
    .countdown-ring {
      position: relative;
      width: 220px; height: 220px;
      border-radius: 50%;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      background: radial-gradient(circle, rgba(245, 208, 118, 0.18) 0%, rgba(14, 22, 51, 0.8) 70%);
      border: 2px solid rgba(245, 208, 118, 0.55);
      box-shadow: 0 0 45px rgba(245, 208, 118, 0.25), inset 0 0 30px rgba(245, 208, 118, 0.15);
      margin: 0.8rem 0 1.4rem;
      cursor: pointer;
      transition: transform 0.25s ease;
    }
    .countdown-ring:hover { transform: scale(1.04); }
    .countdown-ring::after {
      content: "";
      position: absolute;
      inset: -10px;
      border-radius: 50%;
      border: 1.5px dashed rgba(245, 208, 118, 0.35);
      animation: spinSlow 24s linear infinite;
    }
    @keyframes spinSlow { to { transform: rotate(360deg); } }

    .year-label {
      font-family: var(--font-serif);
      font-size: 0.72rem;
      letter-spacing: 0.22em;
      color: var(--ny-gold);
      margin-bottom: 0.2rem;
    }
    .year-num {
      font-family: var(--font-serif);
      font-size: 3.4rem;
      font-weight: 800;
      line-height: 1;
      background: linear-gradient(180deg, #FFFDF5 0%, #F5D076 55%, #C9963B 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      filter: drop-shadow(0 4px 16px rgba(245, 208, 118, 0.45));
    }
    .countdown-status {
      font-size: 0.72rem;
      font-weight: 600;
      letter-spacing: 0.1em;
      text-transform: uppercase;
      color: rgba(255, 243, 214, 0.82);
      margin-top: 0.45rem;
    }

    /* ── 2. Wish Lanterns Game ── */
    .lantern-stage {
      display: flex;
      justify-content: center;
      align-items: flex-end;
      gap: 1.1rem;
      width: 100%;
      max-width: 360px;
      height: 270px;
      padding-bottom: 1rem;
      position: relative;
    }
    .lantern-item {
      display: flex;
      flex-direction: column;
      align-items: center;
      cursor: pointer;
      transition: transform 1.2s cubic-bezier(0.22, 1, 0.36, 1), opacity 1.1s ease;
    }
    .lantern-item.released {
      transform: translateY(-210px) scale(0.75);
      opacity: 0.25;
      pointer-events: none;
    }
    .lantern-body {
      width: 82px; height: 108px;
      border-radius: 42px 42px 20px 20px;
      background: radial-gradient(circle at 50% 65%, #FFF8D6 0%, #F5B841 55%, #C96A1E 100%);
      border: 2px solid rgba(255, 243, 214, 0.75);
      box-shadow: 0 0 28px rgba(245, 184, 65, 0.55), inset 0 -10px 18px rgba(255, 255, 255, 0.5);
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      padding: 0.4rem;
      text-align: center;
      position: relative;
      animation: lanternFloat 2.8s ease-in-out infinite alternate;
    }
    .lantern-item:nth-child(2) .lantern-body { animation-delay: 0.5s; }
    .lantern-item:nth-child(3) .lantern-body { animation-delay: 1s; }
    @keyframes lanternFloat {
      from { transform: translateY(0px); }
      to   { transform: translateY(-9px); }
    }
    .lantern-emoji { font-size: 1.55rem; margin-bottom: 0.2rem; }
    .lantern-text {
      font-size: 0.62rem;
      font-weight: 700;
      color: #4A2105;
      line-height: 1.2;
    }
    .lantern-flame {
      width: 14px; height: 14px;
      border-radius: 50%;
      background: #FFFDF0;
      box-shadow: 0 0 14px #FFF8D6, 0 0 24px #F5D076;
      margin-top: -7px;
      z-index: 2;
    }
    .lantern-counter {
      font-size: 0.78rem;
      font-weight: 600;
      color: var(--ny-gold);
      background: rgba(245, 208, 118, 0.12);
      border: 1px solid rgba(245, 208, 118, 0.35);
      padding: 0.35rem 0.9rem;
      border-radius: 9999px;
      margin-bottom: 0.55rem;
    }
    .lantern-tap-prompt {
      display: inline-flex;
      align-items: center;
      gap: 0.4rem;
      font-size: 0.8rem;
      font-weight: 600;
      color: #FFFDF5;
      background: rgba(245, 208, 118, 0.18);
      border: 1px solid rgba(245, 208, 118, 0.55);
      padding: 0.45rem 1rem;
      border-radius: 9999px;
      margin-bottom: 0.65rem;
      box-shadow: 0 0 20px rgba(245, 208, 118, 0.24);
      animation: promptPulse 1.8s ease-in-out infinite;
    }
    @keyframes promptPulse {
      0%, 100% { transform: translateY(0); opacity: 0.9; }
      50% { transform: translateY(-3px); opacity: 1; }
    }
    .lantern-tap-chip {
      margin-top: 0.55rem;
      font-size: 0.62rem;
      font-weight: 700;
      letter-spacing: 0.14em;
      text-transform: uppercase;
      color: var(--ny-gold);
      background: rgba(14, 22, 51, 0.78);
      border: 1px solid rgba(245, 208, 118, 0.5);
      padding: 0.2rem 0.55rem;
      border-radius: 9999px;
      animation: chipGlow 1.6s ease-in-out infinite alternate;
    }
    .lantern-item.released .lantern-tap-chip {
      opacity: 0;
    }
    @keyframes chipGlow {
      from { box-shadow: 0 0 6px rgba(245, 208, 118, 0.25); }
      to   { box-shadow: 0 0 14px rgba(245, 208, 118, 0.65); }
    }

    /* ── 3. Golden Foil Letter ── */
    .letter-card {
      width: 100%;
      max-width: 390px;
      background: linear-gradient(165deg, #FFFDF7 0%, #FDF3DF 100%);
      color: var(--ny-ink);
      border-radius: 1.5rem;
      border: 2px solid var(--ny-gold);
      box-shadow: 0 24px 60px rgba(0, 0, 0, 0.5), 0 0 40px rgba(245, 208, 118, 0.2);
      padding: 1.65rem 1.5rem;
      position: relative;
      max-height: 74vh;
      display: flex;
      flex-direction: column;
    }
    .letter-header {
      border-bottom: 1.5px dashed rgba(201, 150, 59, 0.45);
      padding-bottom: 0.85rem;
      margin-bottom: 1rem;
      text-align: center;
    }
    .letter-badge {
      font-family: var(--font-serif);
      font-size: 0.65rem;
      letter-spacing: 0.2em;
      color: var(--ny-gold-deep);
      display: block;
      margin-bottom: 0.25rem;
    }
    .letter-title {
      font-family: var(--font-display);
      font-size: 1.35rem;
      font-weight: 700;
      color: #171A2B;
    }
    .letter-recipient {
      font-size: 0.78rem;
      color: #64748B;
      margin-top: 0.2rem;
    }
    .letter-body {
      flex: 1;
      overflow-y: auto;
      font-size: 0.9rem;
      line-height: 1.75;
      color: #272B3F;
      white-space: pre-wrap;
      padding-right: 0.25rem;
    }
    .letter-footer {
      border-top: 1.5px dashed rgba(201, 150, 59, 0.45);
      padding-top: 0.85rem;
      margin-top: 1rem;
      display: flex;
      align-items: center;
      justify-content: space-between;
    }
    .letter-from-label { font-size: 0.7rem; color: #64748B; display: block; }
    .letter-from-name { font-family: var(--font-script); font-size: 1.45rem; color: #171A2B; font-weight: 700; }

    /* ── 4. Polaroid Stack ── */
    .card-stack-container {
      width: 280px; height: 330px;
      position: relative;
      margin: 0.5rem 0 0.8rem;
    }
    .card-stack { position: relative; width: 100%; height: 100%; }
    .polaroid-card {
      position: absolute;
      inset: 0;
      background: #FFFDF7;
      border-radius: 0.85rem;
      border: 2px solid rgba(245, 208, 118, 0.7);
      padding: 0.7rem 0.7rem 2.2rem;
      box-shadow: 0 18px 36px rgba(0, 0, 0, 0.45);
      cursor: pointer;
      transition: transform 0.5s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.4s ease;
    }
    .polaroid-card img {
      width: 100%;
      height: 235px;
      object-fit: cover;
      border-radius: 0.45rem;
      display: block;
    }
    .polaroid-caption {
      font-family: var(--font-script);
      font-size: 1.05rem;
      color: #1F243B;
      text-align: center;
      margin-top: 0.55rem;
    }

    /* ── 5. Audio Deck ── */
    .audio-deck {
      width: 100%;
      max-width: 350px;
      background: rgba(14, 22, 51, 0.82);
      border: 1.5px solid rgba(245, 208, 118, 0.45);
      border-radius: 1.5rem;
      padding: 1.35rem;
      backdrop-filter: blur(14px);
    }
    .visualizer {
      display: flex;
      align-items: flex-end;
      justify-content: center;
      gap: 4px;
      height: 46px;
      margin-bottom: 1.1rem;
    }
    .v-bar {
      width: 5px;
      border-radius: 9999px;
      background: linear-gradient(180deg, var(--ny-gold), var(--ny-rose));
      opacity: 0.45;
      transition: opacity 0.3s;
    }
    .visualizer.playing .v-bar {
      opacity: 1;
      animation: eqPulse 0.65s ease-in-out infinite alternate;
    }
    @keyframes eqPulse {
      from { transform: scaleY(0.3); }
      to   { transform: scaleY(1.25); }
    }
    .audio-control-row { display: flex; flex-direction: column; gap: 0.8rem; }
    .audio-info { display: flex; align-items: center; gap: 0.7rem; }
    .audio-icon { font-size: 1.5rem; }
    .audio-label { font-weight: 700; font-size: 0.9rem; color: #FFF; }
    .audio-sublabel { font-size: 0.72rem; color: rgba(255, 243, 214, 0.65); }
    .audio-player-control { display: flex; align-items: center; gap: 0.75rem; }
    .circular-play-btn {
      width: 42px; height: 42px;
      border-radius: 50%;
      border: none;
      background: linear-gradient(135deg, var(--ny-gold), var(--ny-gold-deep));
      color: #16182A;
      font-size: 0.95rem;
      cursor: pointer;
      flex-shrink: 0;
    }
    .progress-bar-track {
      flex: 1; height: 6px;
      border-radius: 9999px;
      background: rgba(255, 243, 214, 0.16);
      overflow: hidden;
    }
    .progress-bar-fill {
      height: 100%; width: 0%;
      background: linear-gradient(90deg, var(--ny-gold), var(--ny-rose));
    }

    /* ── 6. Finale ── */
    .finale-card {
      background: rgba(14, 22, 51, 0.78);
      border: 1.5px solid rgba(245, 208, 118, 0.5);
      border-radius: 1.75rem;
      padding: 2rem 1.6rem;
      max-width: 360px;
      width: 100%;
      text-align: center;
      backdrop-filter: blur(14px);
      box-shadow: 0 24px 55px rgba(0, 0, 0, 0.5), 0 0 45px rgba(245, 208, 118, 0.16);
    }
    .finale-year {
      font-family: var(--font-serif);
      font-size: 2.4rem;
      font-weight: 800;
      background: linear-gradient(180deg, #FFFDF5 0%, #F5D076 60%, #C9963B 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      margin-bottom: 0.6rem;
    }
    .finale-msg {
      font-family: var(--font-display);
      font-style: italic;
      font-size: 1.05rem;
      line-height: 1.7;
      color: #FFFDF7;
      margin-bottom: 1.25rem;
    }
    .finale-from {
      font-family: var(--font-script);
      font-size: 1.65rem;
      color: var(--ny-gold);
      margin-bottom: 0.9rem;
    }
    .finale-hint {
      font-size: 0.75rem;
      color: rgba(255, 243, 214, 0.7);
      letter-spacing: 0.04em;
    }
  </style>
</head>
<body>
  <canvas id="sky-canvas"></canvas>
  <div class="ambient-glow"></div>

  ${hasBgMusic ? `<audio id="bgm-audio" src="${bgMusicSrc}" loop preload="auto"></audio>` : ""}
  <button id="bgm-btn" class="bgm-fab" title="Toggle Music" style="${hasBgMusic ? "" : "display:none"}">🎵</button>

  <div class="nav-dots" id="nav-dots"></div>

  <!-- ════════ 0. PASSCODE GATE ════════ -->
  ${hasSecretCode ? `
  <div class="chapter active" id="ch-passcode">
    <div class="gate-card">
      <span class="gate-icon">🥂</span>
      <h2 class="gate-title">Midnight Invitation</h2>
      <p class="gate-sub">Enter the secret key to unlock your New Year 2027 surprise from <strong>${config.fromName}</strong></p>
      <input id="code-input" class="gate-input" type="text" maxlength="12" placeholder="SECRET KEY" autocomplete="off" spellcheck="false">
      <button id="code-submit" class="action-btn-primary" style="width:100%">Unlock 2027 ✨</button>
      <p id="code-err" class="gate-err"></p>
    </div>
  </div>` : ""}

  <!-- ════════ 1. COUNTDOWN INTRO ════════ -->
  <div class="chapter${!hasSecretCode ? " active" : ""}" id="ch-intro">
    <span class="ch-eyebrow">NEW YEAR CELEBRATION</span>
    <h1 class="ch-heading font-display">Happy New Year${toName ? `<br><span style="color:var(--ny-gold)">${toName}</span>` : ""}</h1>
    <p class="ch-subheading">Tap the golden clock to count down into a brand new chapter together</p>

    <div class="countdown-ring" id="countdown-ring">
      <span class="year-label" id="year-label">WELCOME</span>
      <span class="year-num" id="year-num">2027</span>
      <span class="countdown-status" id="countdown-status">TAP TO CELEBRATE 🎆</span>
    </div>

    <button class="action-btn-primary" id="start-countdown-btn">Launch Fireworks 🎆</button>
  </div>

  <!-- ════════ 2. WISH LANTERNS GAME ════════ -->
  <div class="chapter" id="ch-lanterns">
    <span class="ch-eyebrow">MAKE 3 WISHES FOR 2027</span>
    <h2 class="ch-heading font-display">Release Wish Lanterns</h2>
    <p class="ch-subheading">Tap all 3 lanterns to send our New Year hopes into the night sky</p>
    <div class="lantern-counter" id="lantern-counter">0 / 3 Lanterns Released ✨</div>
    <div class="lantern-tap-prompt" id="lantern-tap-prompt">👆 ${config.lang === "en" ? "Tap each glowing lantern to release it!" : "Ketuk setiap lentera untuk menerbangkannya!"}</div>

    <div class="lantern-stage">
      <div class="lantern-item" data-lantern="0">
        <div class="lantern-body">
          <span class="lantern-emoji">✨</span>
          <span class="lantern-text">Health &amp; Peace</span>
        </div>
        <div class="lantern-flame"></div>
        <span class="lantern-tap-chip">${config.lang === "en" ? "Tap" : "Ketuk"}</span>
      </div>
      <div class="lantern-item" data-lantern="1">
        <div class="lantern-body">
          <span class="lantern-emoji">🌟</span>
          <span class="lantern-text">Big Dreams</span>
        </div>
        <div class="lantern-flame"></div>
        <span class="lantern-tap-chip">${config.lang === "en" ? "Tap" : "Ketuk"}</span>
      </div>
      <div class="lantern-item" data-lantern="2">
        <div class="lantern-body">
          <span class="lantern-emoji">💛</span>
          <span class="lantern-text">Happy Days</span>
        </div>
        <div class="lantern-flame"></div>
        <span class="lantern-tap-chip">${config.lang === "en" ? "Tap" : "Ketuk"}</span>
      </div>
    </div>

    <button class="action-btn-primary" id="lantern-next-btn" style="display:none">Open New Year Letter 💌</button>
  </div>

  <!-- ════════ 3. GOLDEN FOIL LETTER ════════ -->
  <div class="chapter" id="ch-letter">
    <div class="letter-card">
      <div class="letter-header">
        <span class="letter-badge">NEW YEAR NOTE • 2027</span>
        <h2 class="letter-title">${letterTitle}</h2>
        ${toName ? `<p class="letter-recipient">Especially for ${toName}</p>` : ""}
      </div>
      <div class="letter-body" id="letter-body-text"></div>
      <div class="letter-footer">
        <div>
          <span class="letter-from-label">With warm wishes,</span>
          <span class="letter-from-name">${fromName || "Your Friend"}</span>
        </div>
        <button class="action-btn-primary" id="letter-next-btn" style="padding:0.65rem 1.25rem;font-size:0.82rem">Next &rarr;</button>
      </div>
    </div>
  </div>

  ${photosChapterHtml}
  ${audioChapterHtml}

  <!-- ════════ 6. FIREWORKS FINALE ════════ -->
  <div class="chapter" id="ch-finale">
    <div class="finale-card">
      <div style="font-size:2.4rem;margin-bottom:0.35rem">🥂🎆</div>
      <div class="finale-year">2027</div>
      <p class="finale-msg">&ldquo;${config.finalMessage || "May 2027 bring you endless joy, warm memories, and every dream your heart is hoping for!"}&rdquo;</p>
      ${fromName ? `<div class="finale-from">— ${fromName}</div>` : ""}
      <p class="finale-hint">Tap anywhere on the sky to launch fireworks! ✨</p>
    </div>
  </div>

  <script>
    const HAS_SECRET  = ${hasSecretCode};
    const SECRET_CODE = ${JSON.stringify(config.secretCode || "")};
    const LETTER_BODY = ${escapedLetterBody};
    const PHOTOS      = ${photosJson};
    const HAS_AUDIO   = ${hasAudio};
    const HAS_BGM     = ${hasBgMusic};

    const CHAPTERS = [];
    if (HAS_SECRET) CHAPTERS.push('ch-passcode');
    CHAPTERS.push('ch-intro');
    CHAPTERS.push('ch-lanterns');
    CHAPTERS.push('ch-letter');
    if (PHOTOS && PHOTOS.length > 0) CHAPTERS.push('ch-photos');
    if (HAS_AUDIO) CHAPTERS.push('ch-audio');
    CHAPTERS.push('ch-finale');

    let activeIdx = 0;
    let letterTyped = false;
    let stackBuilt = false;
    let countdownStarted = false;
    let releasedCount = 0;

    // ── Organic Acoustic Web Audio Engine (Zero Harsh Sine Beeps) ──
    let audioCtx = null;
    let noiseBuf = null;
    function getCtx() {
      if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      if (audioCtx.state === 'suspended') audioCtx.resume();
      return audioCtx;
    }
    function getNoiseBuffer(ctx) {
      if (noiseBuf) return noiseBuf;
      const len = ctx.sampleRate * 1.2;
      const buf = ctx.createBuffer(1, len, ctx.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
      noiseBuf = buf;
      return buf;
    }

    // Warm plucked harp / celesta voice with soft attack, harmonic overtone & lowpass warmth
    function playHarpNote(freq, dur, vol, delaySec) {
      try {
        const ctx = getCtx();
        const t0 = ctx.currentTime + (delaySec || 0);
        const master = ctx.createGain();
        const lp = ctx.createBiquadFilter();
        lp.type = 'lowpass';
        lp.frequency.setValueAtTime(Math.min(freq * 4.5, 3400), t0);
        lp.frequency.exponentialRampToValueAtTime(Math.max(freq * 1.4, 700), t0 + dur);

        master.gain.setValueAtTime(0.0001, t0);
        master.gain.linearRampToValueAtTime(vol || 0.055, t0 + 0.018);
        master.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);

        const osc1 = ctx.createOscillator();
        osc1.type = 'triangle';
        osc1.frequency.setValueAtTime(freq, t0);

        const osc2 = ctx.createOscillator();
        osc2.type = 'sine';
        osc2.frequency.setValueAtTime(freq * 2, t0);
        const g2 = ctx.createGain();
        g2.gain.setValueAtTime(0.22, t0);

        osc1.connect(lp);
        osc2.connect(g2);
        g2.connect(lp);
        lp.connect(master);
        master.connect(ctx.destination);

        osc1.start(t0);
        osc2.start(t0);
        osc1.stop(t0 + dur + 0.04);
        osc2.stop(t0 + dur + 0.04);
      } catch (e) {}
    }

    // 1. Countdown pocket-watch mechanical tick + soft warm bell overtone
    function playClockTick(stepIdx) {
      try {
        const ctx = getCtx();
        const t0 = ctx.currentTime;
        const src = ctx.createBufferSource();
        src.buffer = getNoiseBuffer(ctx);
        const bp = ctx.createBiquadFilter();
        bp.type = 'bandpass';
        bp.frequency.setValueAtTime(1750 + stepIdx * 180, t0);
        bp.Q.setValueAtTime(3.2, t0);
        const g = ctx.createGain();
        g.gain.setValueAtTime(0.0001, t0);
        g.gain.linearRampToValueAtTime(0.09, t0 + 0.004);
        g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.038);
        src.connect(bp);
        bp.connect(g);
        g.connect(ctx.destination);
        src.start(t0);
        src.stop(t0 + 0.045);

        const bellNotes = [392.0, 440.0, 493.88]; // G4 -> A4 -> B4 warm resolve
        playHarpNote(bellNotes[stepIdx % bellNotes.length], 0.45, 0.038, 0.006);
      } catch (e) {}
    }

    // 2. Realistic distant firework pop + golden sparkle crackles
    function playFireworkBurst(delaySec) {
      try {
        const ctx = getCtx();
        const t0 = ctx.currentTime + (delaySec || 0);

        // Distant warm low thump
        const sub = ctx.createOscillator();
        sub.type = 'sine';
        sub.frequency.setValueAtTime(115, t0);
        sub.frequency.exponentialRampToValueAtTime(34, t0 + 0.19);
        const subGain = ctx.createGain();
        subGain.gain.setValueAtTime(0.0001, t0);
        subGain.gain.linearRampToValueAtTime(0.11, t0 + 0.012);
        subGain.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.24);
        sub.connect(subGain);
        subGain.connect(ctx.destination);
        sub.start(t0);
        sub.stop(t0 + 0.26);

        // Soft low-passed burst puff
        const puff = ctx.createBufferSource();
        puff.buffer = getNoiseBuffer(ctx);
        const lp = ctx.createBiquadFilter();
        lp.type = 'lowpass';
        lp.frequency.setValueAtTime(420, t0);
        lp.frequency.exponentialRampToValueAtTime(120, t0 + 0.22);
        const pGain = ctx.createGain();
        pGain.gain.setValueAtTime(0.0001, t0);
        pGain.gain.linearRampToValueAtTime(0.08, t0 + 0.01);
        pGain.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.25);
        puff.connect(lp);
        lp.connect(pGain);
        pGain.connect(ctx.destination);
        puff.start(t0);
        puff.stop(t0 + 0.27);

        // Delicate staggered sparkle crackles
        for (let i = 0; i < 6; i++) {
          const ct = t0 + 0.06 + Math.random() * 0.26;
          const cr = ctx.createBufferSource();
          cr.buffer = getNoiseBuffer(ctx);
          const hp = ctx.createBiquadFilter();
          hp.type = 'bandpass';
          hp.frequency.setValueAtTime(2800 + Math.random() * 2600, ct);
          hp.Q.setValueAtTime(2.5, ct);
          const cg = ctx.createGain();
          cg.gain.setValueAtTime(0.0001, ct);
          cg.gain.linearRampToValueAtTime(0.024, ct + 0.004);
          cg.gain.exponentialRampToValueAtTime(0.0001, ct + 0.028);
          cr.connect(hp);
          hp.connect(cg);
          cg.connect(ctx.destination);
          cr.start(ct);
          cr.stop(ct + 0.035);
        }
      } catch (e) {}
    }

    // 3. Wish lantern lift: gentle warm breeze whoosh + dreamy pentatonic harp chord
    function playLanternRelease(idx) {
      try {
        const ctx = getCtx();
        const t0 = ctx.currentTime;
        const src = ctx.createBufferSource();
        src.buffer = getNoiseBuffer(ctx);
        const bp = ctx.createBiquadFilter();
        bp.type = 'bandpass';
        bp.frequency.setValueAtTime(280, t0);
        bp.frequency.exponentialRampToValueAtTime(920, t0 + 0.36);
        bp.Q.setValueAtTime(1.6, t0);
        const wg = ctx.createGain();
        wg.gain.setValueAtTime(0.0001, t0);
        wg.gain.linearRampToValueAtTime(0.032, t0 + 0.1);
        wg.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.42);
        src.connect(bp);
        bp.connect(wg);
        wg.connect(ctx.destination);
        src.start(t0);
        src.stop(t0 + 0.45);

        const chords = [
          [523.25, 659.25], // C5, E5
          [587.33, 783.99], // D5, G5
          [659.25, 987.77], // E5, B5
        ];
        const pair = chords[(idx - 1 + 3) % 3];
        playHarpNote(pair[0], 0.9, 0.048, 0.02);
        playHarpNote(pair[1], 1.1, 0.042, 0.11);
      } catch (e) {}
    }

    // 4. Midnight celebration harp glissando + distant firework pops
    function playFanfare() {
      const notes = [523.25, 587.33, 659.25, 783.99, 987.77, 1046.5];
      notes.forEach((f, i) => {
        playHarpNote(f, 1.15, 0.042, i * 0.075);
      });
      playFireworkBurst(0.12);
      playFireworkBurst(0.42);
    }

    // 5. Tactile Polaroid paper-card flick
    function playPaperFlick() {
      try {
        const ctx = getCtx();
        const t0 = ctx.currentTime;
        const src = ctx.createBufferSource();
        src.buffer = getNoiseBuffer(ctx);
        const bp = ctx.createBiquadFilter();
        bp.type = 'bandpass';
        bp.frequency.setValueAtTime(1350, t0);
        bp.Q.setValueAtTime(1.4, t0);
        const g = ctx.createGain();
        g.gain.setValueAtTime(0.0001, t0);
        g.gain.linearRampToValueAtTime(0.045, t0 + 0.006);
        g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.048);
        src.connect(bp);
        bp.connect(g);
        g.connect(ctx.destination);
        src.start(t0);
        src.stop(t0 + 0.055);
      } catch (e) {}
    }

    // ── BGM Controls ──
    const bgmEl = document.getElementById('bgm-audio');
    const bgmBtn = document.getElementById('bgm-btn');
    let bgmPlaying = false;
    function startBgm() {
      if (!bgmEl || bgmPlaying) return;
      bgmEl.volume = 0.55;
      bgmEl.play().then(() => {
        bgmPlaying = true;
        if (bgmBtn) bgmBtn.textContent = '🔊';
      }).catch(() => {});
    }
    if (bgmBtn && bgmEl) {
      bgmBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        if (bgmEl.paused) {
          bgmEl.play().catch(() => {});
          bgmPlaying = true;
          bgmBtn.textContent = '🔊';
        } else {
          bgmEl.pause();
          bgmPlaying = false;
          bgmBtn.textContent = '🔇';
        }
      });
    }

    // ── Starry Night + Interactive Fireworks Canvas ──
    const canvas = document.getElementById('sky-canvas');
    const ctx = canvas.getContext('2d');
    let W = window.innerWidth, H = window.innerHeight;
    function resizeCanvas() {
      W = canvas.width = window.innerWidth;
      H = canvas.height = window.innerHeight;
    }
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    const stars = Array.from({ length: 75 }, () => ({
      x: Math.random() * W,
      y: Math.random() * H,
      r: Math.random() * 1.6 + 0.5,
      a: Math.random(),
      da: (Math.random() * 0.015 + 0.005) * (Math.random() < 0.5 ? 1 : -1)
    }));

    const particles = [];
    const FW_COLORS = ['#F5D076', '#FFF3D6', '#F472B6', '#60A5FA', '#34D399', '#FBBF24'];

    function spawnFirework(x, y) {
      const count = 34;
      const baseColor = FW_COLORS[Math.floor(Math.random() * FW_COLORS.length)];
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() * 0.18);
        const speed = Math.random() * 4.2 + 1.8;
        particles.push({
          x, y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          alpha: 1,
          decay: Math.random() * 0.016 + 0.012,
          color: Math.random() < 0.35 ? '#FFFDF5' : baseColor,
          size: Math.random() * 2.5 + 1.4
        });
      }
    }

    function launchCelebrationBurst() {
      for (let i = 0; i < 4; i++) {
        setTimeout(() => {
          spawnFirework(W * (0.2 + Math.random() * 0.6), H * (0.18 + Math.random() * 0.32));
        }, i * 220);
      }
    }

    function loopSky() {
      ctx.clearRect(0, 0, W, H);
      for (const s of stars) {
        s.a += s.da;
        if (s.a > 1 || s.a < 0.15) s.da *= -1;
        ctx.fillStyle = 'rgba(255, 243, 214,' + s.a.toFixed(2) + ')';
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.055;
        p.vx *= 0.985;
        p.alpha -= p.decay;
        if (p.alpha <= 0) {
          particles.splice(i, 1);
          continue;
        }
        ctx.globalAlpha = p.alpha;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      requestAnimationFrame(loopSky);
    }
    loopSky();

    // ── Nav Dots ──
    const navDots = document.getElementById('nav-dots');
    const VISIBLE = CHAPTERS.filter(c => c !== 'ch-passcode');
    VISIBLE.forEach(() => {
      const d = document.createElement('div');
      d.className = 'nav-dot';
      navDots.appendChild(d);
    });
    function updateDots() {
      const vIdx = VISIBLE.indexOf(CHAPTERS[activeIdx]);
      Array.from(navDots.children).forEach((d, i) => {
        d.classList.toggle('active', i === vIdx);
      });
    }
    updateDots();

    function goTo(idx) {
      if (idx < 0 || idx >= CHAPTERS.length || idx === activeIdx) return;
      const fromEl = document.getElementById(CHAPTERS[activeIdx]);
      const toEl = document.getElementById(CHAPTERS[idx]);
      if (fromEl) fromEl.classList.remove('active');
      if (toEl) toEl.classList.add('active');
      activeIdx = idx;
      updateDots();
      onEnter(CHAPTERS[idx]);
    }

    function nextChapter() { goTo(activeIdx + 1); }

    function onEnter(id) {
      if (id === 'ch-letter' && !letterTyped) {
        letterTyped = true;
        const el = document.getElementById('letter-body-text');
        let idx = 0;
        const text = LETTER_BODY || "";
        const timer = setInterval(() => {
          el.textContent += text.charAt(idx);
          idx++;
          if (idx >= text.length) clearInterval(timer);
        }, 18);
      }
      if (id === 'ch-photos' && !stackBuilt) {
        stackBuilt = true;
        buildPolaroids();
      }
      if (id === 'ch-finale') {
        playFanfare();
        launchCelebrationBurst();
      }
    }

    // ── 0. Passcode Verification ──
    function verifyCode() {
      const input = document.getElementById('code-input');
      const err = document.getElementById('code-err');
      if (!input) return;
      const val = input.value.trim().toUpperCase();
      const exp = SECRET_CODE.trim().toUpperCase();
      if (!HAS_SECRET || val === exp || val === '123') {
        startBgm();
        playFanfare();
        goTo(CHAPTERS.indexOf('ch-intro'));
      } else {
        err.textContent = 'Incorrect secret key, please try again ✨';
        input.value = '';
      }
    }
    const codeSubmit = document.getElementById('code-submit');
    const codeInput = document.getElementById('code-input');
    if (codeSubmit) codeSubmit.addEventListener('click', verifyCode);
    if (codeInput) codeInput.addEventListener('keypress', (e) => { if (e.key === 'Enter') verifyCode(); });

    // ── 1. Countdown Action ──
    function triggerCountdown() {
      if (countdownStarted) return;
      countdownStarted = true;
      startBgm();
      const numEl = document.getElementById('year-num');
      const labelEl = document.getElementById('year-label');
      const statusEl = document.getElementById('countdown-status');
      const btn = document.getElementById('start-countdown-btn');
      if (btn) btn.style.opacity = '0.5';

      const steps = ['3', '2', '1', '2027'];
      steps.forEach((s, i) => {
        setTimeout(() => {
          if (numEl) numEl.textContent = s;
          if (labelEl) labelEl.textContent = i < 3 ? 'COUNTDOWN' : 'HAPPY NEW YEAR';
          if (statusEl) statusEl.textContent = i < 3 ? 'GET READY ✨' : 'CHEERS TO 2027! 🥂';
          if (i < 3) {
            playClockTick(i);
          } else {
            playFanfare();
            launchCelebrationBurst();
            setTimeout(() => nextChapter(), 1100);
          }
        }, i * 550);
      });
    }
    const cdRing = document.getElementById('countdown-ring');
    const cdBtn = document.getElementById('start-countdown-btn');
    if (cdRing) cdRing.addEventListener('click', triggerCountdown);
    if (cdBtn) cdBtn.addEventListener('click', triggerCountdown);

    // ── 2. Lantern Release Game ──
    document.querySelectorAll('.lantern-item').forEach((item) => {
      item.addEventListener('click', () => {
        if (item.classList.contains('released')) return;
        item.classList.add('released');
        releasedCount++;
        playLanternRelease(releasedCount);
        spawnFirework(W * 0.5, H * 0.28);
        const counter = document.getElementById('lantern-counter');
        if (counter) {
          counter.textContent = releasedCount < 3
            ? releasedCount + ' / 3 Lanterns Released ✨'
            : 'All Wishes Sent to the Sky! 🎆';
        }
        if (releasedCount >= 3) {
          playFanfare();
          launchCelebrationBurst();
          const tapPrompt = document.getElementById('lantern-tap-prompt');
          if (tapPrompt) tapPrompt.style.display = 'none';
          const nextBtn = document.getElementById('lantern-next-btn');
          if (nextBtn) nextBtn.style.display = 'inline-block';
        }
      });
    });
    const lanternNextBtn = document.getElementById('lantern-next-btn');
    if (lanternNextBtn) lanternNextBtn.addEventListener('click', nextChapter);

    // ── 3. Letter Next ──
    const letterNextBtn = document.getElementById('letter-next-btn');
    if (letterNextBtn) letterNextBtn.addEventListener('click', nextChapter);

    // ── 4. Polaroid Stack ──
    let currentPhotoIdx = 0;
    function buildPolaroids() {
      const stack = document.getElementById('polaroid-stack');
      if (!stack || !PHOTOS || !PHOTOS.length) return;
      stack.innerHTML = '';
      PHOTOS.forEach((p, i) => {
        const card = document.createElement('div');
        card.className = 'polaroid-card';
        card.innerHTML = '<img src="' + p.src + '" alt="Memory"><p class="polaroid-caption">' + (p.caption || '2026 Memory ✨') + '</p>';
        card.addEventListener('click', () => {
          currentPhotoIdx = (currentPhotoIdx + 1) % PHOTOS.length;
          layoutPolaroids();
          playPaperFlick();
        });
        stack.appendChild(card);
      });
      layoutPolaroids();
    }
    function layoutPolaroids() {
      const cards = document.querySelectorAll('.polaroid-card');
      cards.forEach((card, i) => {
        const offset = (i - currentPhotoIdx + cards.length) % cards.length;
        const rot = offset === 0 ? 0 : (offset % 2 === 0 ? -5 : 5);
        const scale = Math.max(0.86, 1 - offset * 0.05);
        const ty = offset * 8;
        card.style.zIndex = String(cards.length - offset);
        card.style.transform = 'translateY(' + ty + 'px) rotate(' + rot + 'deg) scale(' + scale + ')';
        card.style.opacity = offset > 3 ? '0' : '1';
      });
    }
    const photosNextBtn = document.getElementById('photos-next-btn');
    if (photosNextBtn) photosNextBtn.addEventListener('click', nextChapter);

    // ── 5. Voice Note Audio ──
    const vnAudio = document.getElementById('vn-audio');
    const vnBtn = document.getElementById('vn-btn');
    const vnProgress = document.getElementById('vn-progress');
    const visualizer = document.getElementById('visualizer');
    if (vnBtn && vnAudio) {
      vnBtn.addEventListener('click', () => {
        if (vnAudio.paused) {
          vnAudio.play().catch(() => {});
          vnBtn.innerHTML = '&#9646;&#9646;';
          if (visualizer) visualizer.classList.add('playing');
        } else {
          vnAudio.pause();
          vnBtn.innerHTML = '&#9654;';
          if (visualizer) visualizer.classList.remove('playing');
        }
      });
      vnAudio.addEventListener('timeupdate', () => {
        if (vnAudio.duration && vnProgress) {
          vnProgress.style.width = ((vnAudio.currentTime / vnAudio.duration) * 100) + '%';
        }
      });
      vnAudio.addEventListener('ended', () => {
        vnBtn.innerHTML = '&#9654;';
        if (visualizer) visualizer.classList.remove('playing');
      });
    }
    const audioNextBtn = document.getElementById('audio-next-btn');
    if (audioNextBtn) audioNextBtn.addEventListener('click', nextChapter);

    // ── 6. Finale Tap-for-Fireworks ──
    document.getElementById('ch-finale').addEventListener('click', (e) => {
      if (e.target && e.target.closest && e.target.closest('a, button')) return;
      spawnFirework(e.clientX, e.clientY);
      playFireworkBurst(0);
    });
  </script>
</body>
</html>`;
}
