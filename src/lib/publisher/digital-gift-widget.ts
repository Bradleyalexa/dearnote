import { PublishedConfig, hasActiveDigitalGift, normalizeGiftUrl } from "../schemas/card-draft";

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

interface GiftTheme {
  id: "imlek" | "lebaran" | "christmas" | "new_year" | "atelier";
  pageBg: string;
  shell: string;
  shellMid: string;
  shellDeep: string;
  flapBg: string;
  paper: string;
  paperTint: string;
  ink: string;
  gold: string;
  goldLight: string;
  goldDark: string;
  accent: string;
  kickerId: string;
  kickerEn: string;
  mottoHtml: string;
  sealSvg: string;
  cornerSvg: string;
  ribbonHtml: string;
}

function resolveGiftTheme(template: string): GiftTheme {
  if (template.startsWith("imlek_")) {
    return {
      id: "imlek",
      pageBg: "radial-gradient(ellipse at 50% 18%, #841515 0%, #4E0A0A 55%, #2B0505 100%)",
      shell: "#A11818",
      shellMid: "#821111",
      shellDeep: "#590A0A",
      flapBg: "linear-gradient(180deg, #B51E1E 0%, #7F1111 100%)",
      paper: "#FAF4E8",
      paperTint: "#F3E8D3",
      ink: "#26120F",
      gold: "#DFB864",
      goldLight: "#F8E5B5",
      goldDark: "#9A7325",
      accent: "#8E1616",
      kickerId: template === "imlek_fire_goat" ? "ANGPAO KAMBING API · 丁未 2027" : "ANGPAO DIGITAL · 新春纳福",
      kickerEn: template === "imlek_fire_goat" ? "FIRE GOAT RED PACKET · 丁未 2027" : "IMPERIAL RED PACKET · 新春纳福",
      mottoHtml: template === "imlek_fire_goat"
        ? `<div class="dn-cultural-motto dn-font-cn">丁未火羊</div>`
        : `<div class="dn-cultural-motto dn-font-cn">新春纳福</div>`,
      sealSvg: `
        <svg viewBox="0 0 64 64" width="54" height="54" fill="none" aria-hidden="true">
          <circle cx="32" cy="32" r="29" stroke="currentColor" stroke-width="1" opacity="0.65"/>
          <circle cx="32" cy="32" r="25" stroke="currentColor" stroke-width="0.7" stroke-dasharray="2 2" opacity="0.5"/>
          <text x="32" y="42" text-anchor="middle" fill="currentColor" style="font-family:'Ma Shan Zheng',Georgia,serif;font-size:30px;">福</text>
        </svg>`,
      cornerSvg: `
        <svg viewBox="0 0 36 36" width="28" height="28" fill="none" aria-hidden="true">
          <path d="M2 34V2h32M8 34V8h26M8 16h8V8" stroke="currentColor" stroke-width="1.1"/>
        </svg>`,
      ribbonHtml: "",
    };
  }

  if (template.startsWith("lebaran_") || template.startsWith("ramadhan_")) {
    return {
      id: "lebaran",
      pageBg: "radial-gradient(ellipse at 50% 18%, #144636 0%, #0A271E 55%, #05140F 100%)",
      shell: "#113F30",
      shellMid: "#0C2F24",
      shellDeep: "#071E17",
      flapBg: "linear-gradient(180deg, #174F3D 0%, #0D3125 100%)",
      paper: "#F7F3EA",
      paperTint: "#EDE5D4",
      ink: "#14241D",
      gold: "#D6B05B",
      goldLight: "#F5E1AE",
      goldDark: "#8D6B22",
      accent: "#0F3A2C",
      kickerId: "AMPLOP LEBARAN · SYAWAL",
      kickerEn: "EID GIFT ENVELOPE · SHAWWAL",
      mottoHtml: `<div class="dn-cultural-motto dn-font-ar">عيد مبارك</div>`,
      sealSvg: `
        <svg viewBox="0 0 64 64" width="52" height="52" fill="none" aria-hidden="true">
          <circle cx="32" cy="32" r="29" stroke="currentColor" stroke-width="1" opacity="0.6"/>
          <path d="M37.5 18.5A14.5 14.5 0 1 0 46 42.5a11.5 11.5 0 1 1-8.5-24Z" fill="currentColor"/>
          <path d="M41 24l1.3 3.2 3.2 1.3-3.2 1.3-1.3 3.2-1.3-3.2-3.2-1.3 3.2-1.3L41 24Z" fill="currentColor"/>
        </svg>`,
      cornerSvg: `
        <svg viewBox="0 0 36 36" width="28" height="28" fill="none" aria-hidden="true">
          <path d="M2 34V10C2 5.5 5.5 2 10 2h24M8 34V12c0-2.2 1.8-4 4-4h22" stroke="currentColor" stroke-width="1"/>
          <path d="M12 12l4-4 4 4-4 4-4-4Z" stroke="currentColor" stroke-width="0.9"/>
        </svg>`,
      ribbonHtml: `
        <div class="dn-eid-frieze" aria-hidden="true">
          <svg viewBox="0 0 320 14" width="100%" height="14" preserveAspectRatio="none" fill="none">
            <pattern id="dnKetupat" width="20" height="14" patternUnits="userSpaceOnUse">
              <path d="M10 1L18 7L10 13L2 7Z" stroke="#D6B05B" stroke-width="0.7" opacity="0.45"/>
              <circle cx="10" cy="7" r="1.1" fill="#D6B05B" opacity="0.55"/>
            </pattern>
            <rect width="320" height="14" fill="url(#dnKetupat)"/>
          </svg>
        </div>`,
    };
  }

  if (template.startsWith("christmas_")) {
    return {
      id: "christmas",
      pageBg: "radial-gradient(ellipse at 50% 18%, #1A3C2C 0%, #0E231A 55%, #07120D 100%)",
      shell: "#133023",
      shellMid: "#0E241A",
      shellDeep: "#091811",
      flapBg: "linear-gradient(180deg, #1A3F2E 0%, #0F271C 100%)",
      paper: "#F9F4EB",
      paperTint: "#EFE6D6",
      ink: "#1B1916",
      gold: "#D8B66E",
      goldLight: "#F5E2B6",
      goldDark: "#8F6E2A",
      accent: "#8E1B24",
      kickerId: "BINGKISAN NATAL · XXV XII",
      kickerEn: "NOËL GIFT ENVELOPE · XXV XII",
      mottoHtml: `<div class="dn-cultural-motto dn-font-serif-italic">Joyeux Noël</div>`,
      sealSvg: `
        <svg viewBox="0 0 64 64" width="52" height="52" fill="none" aria-hidden="true">
          <circle cx="32" cy="32" r="29" stroke="currentColor" stroke-width="1" opacity="0.6"/>
          <path d="M32 13l2.6 15.4L50 32l-15.4 2.6L32 50l-2.6-15.4L14 32l15.4-2.6L32 13Z" fill="currentColor"/>
          <path d="M32 21l1.4 8.6L42 32l-8.6 1.4L32 42l-1.4-8.6L22 32l8.6-1.4L32 21Z" stroke="currentColor" stroke-width="0.9" transform="rotate(45 32 32)"/>
        </svg>`,
      cornerSvg: `
        <svg viewBox="0 0 36 36" width="28" height="28" fill="none" aria-hidden="true">
          <path d="M2 34V2h32M7 34V7h27" stroke="currentColor" stroke-width="1"/>
          <circle cx="12" cy="12" r="2" fill="currentColor" opacity="0.75"/>
        </svg>`,
      ribbonHtml: `<div class="dn-xmas-ribbon" aria-hidden="true"></div>`,
    };
  }

  if (template.startsWith("new_year_") || template === "nocturnal_journal") {
    return {
      id: "new_year",
      pageBg: "radial-gradient(ellipse at 50% 18%, #1C2130 0%, #0D1018 55%, #05060A 100%)",
      shell: "#111520",
      shellMid: "#0C0F17",
      shellDeep: "#07090E",
      flapBg: "linear-gradient(180deg, #1B2030 0%, #0E111B 100%)",
      paper: "#F5F0E6",
      paperTint: "#EAE1CF",
      ink: "#12151E",
      gold: "#E4C478",
      goldLight: "#FAF0CE",
      goldDark: "#9A7A32",
      accent: "#161B28",
      kickerId: "AMPLOP TAHUN BARU · 00:00",
      kickerEn: "NEW YEAR ENVELOPE · 00:00",
      mottoHtml: `<div class="dn-cultural-motto dn-font-deco">MMXXVII</div>`,
      sealSvg: `
        <svg viewBox="0 0 64 64" width="52" height="52" fill="none" aria-hidden="true">
          <polygon points="32,6 37,24 56,32 37,40 32,58 27,40 8,32 27,24" fill="currentColor"/>
          <polygon points="32,14 35,27 48,32 35,37 32,50 29,37 16,32 29,27" stroke="currentColor" stroke-width="1" transform="rotate(45 32 32)" opacity="0.8"/>
          <circle cx="32" cy="32" r="4" fill="#111520"/>
        </svg>`,
      cornerSvg: `
        <svg viewBox="0 0 36 36" width="28" height="28" fill="none" aria-hidden="true">
          <path d="M2 34V2h32M2 12h10V2M2 20h18V2" stroke="currentColor" stroke-width="1"/>
        </svg>`,
      ribbonHtml: `
        <div class="dn-deco-rays" aria-hidden="true">
          <svg viewBox="0 0 320 140" width="100%" height="140" fill="none">
            <g stroke="#E4C478" stroke-width="0.65" opacity="0.22">
              <line x1="160" y1="78" x2="10" y2="10"/>
              <line x1="160" y1="78" x2="65" y2="0"/>
              <line x1="160" y1="78" x2="120" y2="0"/>
              <line x1="160" y1="78" x2="200" y2="0"/>
              <line x1="160" y1="78" x2="255" y2="0"/>
              <line x1="160" y1="78" x2="310" y2="10"/>
            </g>
          </svg>
        </div>`,
    };
  }

  return {
    id: "atelier",
    pageBg: "radial-gradient(ellipse at 50% 18%, #312923 0%, #1C1714 55%, #100D0B 100%)",
    shell: "#241E1A",
    shellMid: "#1B1613",
    shellDeep: "#120E0C",
    flapBg: "linear-gradient(180deg, #302822 0%, #1D1814 100%)",
    paper: "#FAF6EE",
    paperTint: "#F1E9DB",
    ink: "#1E1916",
    gold: "#CDA75E",
    goldLight: "#F0DCA8",
    goldDark: "#8B6B2E",
    accent: "#5A4220",
    kickerId: "SISIPAN SPESIAL · AMPLOP DIGITAL",
    kickerEn: "SPECIAL ENCLOSURE · DIGITAL GIFT",
    mottoHtml: `<div class="dn-cultural-motto dn-font-serif-italic">Avec Affection</div>`,
    sealSvg: `
      <svg viewBox="0 0 64 64" width="52" height="52" fill="none" aria-hidden="true">
        <circle cx="32" cy="32" r="28" stroke="currentColor" stroke-width="1" opacity="0.65"/>
        <circle cx="32" cy="32" r="23" stroke="currentColor" stroke-width="0.7" opacity="0.45"/>
        <path d="M32 16l3.2 12.8L48 32l-12.8 3.2L32 48l-3.2-12.8L16 32l12.8-3.2L32 16Z" fill="currentColor"/>
      </svg>`,
    cornerSvg: `
      <svg viewBox="0 0 36 36" width="28" height="28" fill="none" aria-hidden="true">
        <path d="M2 34V2h32M7 34V7h27" stroke="currentColor" stroke-width="0.95"/>
        <path d="M7 15c4.5 0 8-3.5 8-8" stroke="currentColor" stroke-width="0.9"/>
      </svg>`,
    ribbonHtml: "",
  };
}

/**
 * Injects an optional, theme-adaptive luxury Digital Gift Envelope page right before the Finale page
 * (1 page sebelum terakhir) for chapter-based templates, or inline right before the final message
 * for single-scroll templates. Only injected when enabled and filled out by the user.
 */
export function injectDigitalGiftWidget(html: string, config: PublishedConfig): string {
  const gift = config.digitalGift;
  if (!gift || !hasActiveDigitalGift(gift)) {
    return html;
  }

  const isEn = config.lang === "en";
  const theme = resolveGiftTheme(config.template);
  const fromName = escapeHtml(config.fromName || (isEn ? "Someone Special" : "Seseorang Spesial"));

  const defaultTitle =
    gift.mode === "receive_qr"
      ? isEn
        ? "Send a Gift"
        : "Kirim Angpao / Hadiah"
      : gift.mode === "voucher"
      ? isEn
        ? "A Gift Voucher for You"
        : "Voucher Hadiah untukmu"
      : isEn
      ? "A Digital Envelope for You"
      : "Amplop Digital untukmu";

  const title = escapeHtml(gift.title?.trim() || defaultTitle);
  const message = gift.message?.trim() ? escapeHtml(gift.message.trim()) : "";

  const safeClaimUrl = normalizeGiftUrl(gift.claimUrl);
  const safeVoucherUrl = normalizeGiftUrl(gift.voucherUrl);
  const providerName = escapeHtml(
    gift.providerName?.trim() || (isEn ? "Digital Envelope" : "Amplop Digital")
  );
  const voucherBrand = escapeHtml(
    gift.voucherBrand?.trim() || (isEn ? "Gift Voucher" : "Voucher Hadiah")
  );
  const voucherCodeRaw = (gift.voucherCode || "").trim();
  const voucherCodeEsc = escapeHtml(voucherCodeRaw);
  const bankName = escapeHtml(gift.bankName?.trim() || "");
  const accountNumberRaw = (gift.accountNumber || "").trim();
  const accountNumberEsc = escapeHtml(accountNumberRaw);
  const accountHolder = escapeHtml(gift.accountHolder?.trim() || "");
  const qrSrc = gift.qrSrc ? escapeHtml(gift.qrSrc) : "";

  const dividerMarkup = `
    <div class="dn-ornament-divider" aria-hidden="true">
      <span></span><i></i><span></span>
    </div>
  `;

  let revealBodyHtml = "";

  if (gift.mode === "envelope_link" && (safeClaimUrl || qrSrc)) {
    revealBodyHtml = `
      <div class="dn-gift-badge">${providerName}</div>
      <h3 class="dn-gift-reveal-title">${title}</h3>
      ${dividerMarkup}
      ${message ? `<p class="dn-gift-reveal-msg">&ldquo;${message}&rdquo;</p>` : ""}
      ${
        qrSrc
          ? `<div class="dn-qr-frame">
              <span class="dn-qr-c dn-qr-tl"></span><span class="dn-qr-c dn-qr-tr"></span>
              <span class="dn-qr-c dn-qr-bl"></span><span class="dn-qr-c dn-qr-br"></span>
              <img src="${qrSrc}" alt="QR Amplop" class="dn-qr-img" />
            </div>`
          : ""
      }
      ${
        safeClaimUrl
          ? `<a class="dn-gift-cta" href="${escapeHtml(safeClaimUrl)}" target="_blank" rel="noopener noreferrer">
              <span>${isEn ? "Claim Envelope Now" : "Klaim Amplop Sekarang"}</span>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17L17 7"/><path d="M7 7h10v10"/></svg>
            </a>`
          : ""
      }
      <p class="dn-gift-footnote">${
        qrSrc && !safeClaimUrl
          ? isEn
            ? "Scan this QR code with your e-wallet or bank app to claim."
            : "Pindai QR ini lewat aplikasi e-wallet atau bank Anda untuk klaim."
          : isEn
          ? "Opens securely in your wallet or bank app."
          : "Terbuka aman langsung di aplikasi e-wallet / bank Anda."
      }</p>
    `;
  } else if (gift.mode === "voucher" && voucherCodeRaw) {
    revealBodyHtml = `
      <div class="dn-gift-badge">${voucherBrand}</div>
      <h3 class="dn-gift-reveal-title">${title}</h3>
      ${dividerMarkup}
      ${message ? `<p class="dn-gift-reveal-msg">&ldquo;${message}&rdquo;</p>` : ""}
      <div class="dn-voucher-ticket" id="dn-voucher-box" role="button" tabindex="0" aria-label="Reveal voucher code">
        <span class="dn-ticket-notch dn-notch-l"></span>
        <span class="dn-ticket-notch dn-notch-r"></span>
        <span class="dn-voucher-label">${isEn ? "VOUCHER CODE" : "KODE VOUCHER"}</span>
        <span class="dn-voucher-code dn-blurred" id="dn-voucher-code">${voucherCodeEsc}</span>
        <span class="dn-voucher-hint" id="dn-voucher-hint">${isEn ? "Tap to reveal code" : "Ketuk untuk melihat kode"}</span>
      </div>
      <div class="dn-gift-actions">
        <button type="button" class="dn-gift-cta" id="dn-copy-btn" data-copy="${voucherCodeEsc}">
          <span>${isEn ? "Copy Code" : "Salin Kode"}</span>
        </button>
        ${
          safeVoucherUrl
            ? `<a class="dn-gift-secondary" href="${escapeHtml(safeVoucherUrl)}" target="_blank" rel="noopener noreferrer">
                <span>${isEn ? "Open Redeem Page" : "Buka Link Redeem"}</span>
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17L17 7"/><path d="M7 7h10v10"/></svg>
              </a>`
            : ""
        }
      </div>
    `;
  } else if (gift.mode === "receive_qr") {
    revealBodyHtml = `
      <div class="dn-gift-badge">${isEn ? "DIGITAL TRANSFER" : "TRANSFER DIGITAL"}</div>
      <h3 class="dn-gift-reveal-title">${title}</h3>
      ${dividerMarkup}
      ${message ? `<p class="dn-gift-reveal-msg">&ldquo;${message}&rdquo;</p>` : ""}
      ${
        qrSrc
          ? `<div class="dn-qr-frame">
              <span class="dn-qr-c dn-qr-tl"></span><span class="dn-qr-c dn-qr-tr"></span>
              <span class="dn-qr-c dn-qr-bl"></span><span class="dn-qr-c dn-qr-br"></span>
              <img src="${qrSrc}" alt="QR Code" class="dn-qr-img" />
            </div>`
          : ""
      }
      ${
        accountNumberRaw
          ? `<div class="dn-bank-plaque">
              ${bankName ? `<div class="dn-bank-name">${bankName}</div>` : ""}
              <div class="dn-bank-num">${accountNumberEsc}</div>
              ${accountHolder ? `<div class="dn-bank-holder">${accountHolder}</div>` : ""}
              <button type="button" class="dn-gift-cta dn-cta-compact" id="dn-copy-btn" data-copy="${accountNumberEsc}">
                <span>${isEn ? "Copy Account No." : "Salin No. Rekening"}</span>
              </button>
            </div>`
          : ""
      }
    `;
  }

  const envelopeCardMarkup = `
    <div class="dn-gift-card" id="dn-gift-card">
      <div class="dn-sparkle-layer" id="dn-sparkle-layer" aria-hidden="true"></div>

      <!-- Stage 1: Luxury Sealed Envelope -->
      <div class="dn-stage-sealed" id="dn-stage-sealed">
        ${theme.ribbonHtml}
        <span class="dn-corner dn-c-tl">${theme.cornerSvg}</span>
        <span class="dn-corner dn-c-tr">${theme.cornerSvg}</span>
        <span class="dn-corner dn-c-bl">${theme.cornerSvg}</span>
        <span class="dn-corner dn-c-br">${theme.cornerSvg}</span>

        <div class="dn-flap-stage">
          <div class="dn-envelope-flap" id="dn-envelope-flap"></div>
        </div>

        <button type="button" class="dn-wax-seal" id="dn-wax-seal" aria-label="${isEn ? "Unseal Envelope" : "Buka Segel Amplop"}">
          <span class="dn-wax-sheen"></span>
          ${theme.sealSvg}
        </button>

        ${theme.mottoHtml}
        <h3 class="dn-sealed-title">${title}</h3>
        <div class="dn-sealed-rule" aria-hidden="true"><span></span><i></i><span></span></div>
        <p class="dn-sealed-from">${isEn ? "Presented by" : "Persembahan dari"} <strong>${fromName}</strong></p>

        <button type="button" class="dn-unseal-btn" id="dn-unseal-btn">
          <span>${isEn ? "Unseal Envelope" : "Buka Segel Amplop"}</span>
        </button>
      </div>

      <!-- Stage 2: Archival Letterpress Revealed Card -->
      <div class="dn-stage-revealed" id="dn-stage-revealed">
        <div class="dn-letterpress-frame">
          <div class="dn-reveal-top-band">
            <span>${isEn ? "FROM" : "DARI"} ${fromName.toUpperCase()}</span>
          </div>
          <div class="dn-reveal-body">
            ${revealBodyHtml}
          </div>
        </div>
      </div>
    </div>
  `;

  const widgetHtml = `
  <!-- DearNote Luxury Digital Gift Envelope Page (1 Page Before Finale) -->
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Amiri:wght@400;700&family=Cinzel:wght@500;600;700&family=Cormorant+Garamond:ital,wght@0,500;0,600;0,700;1,500;1,600&family=DM+Mono:wght@400;500&family=Jost:wght@400;500;600&family=Ma+Shan+Zheng&display=swap" />
  <style>
    /* Full-page chapter mode (1 page before Finale) */
    #dn-gift-page {
      position: fixed;
      inset: 0;
      z-index: 99985;
      display: none;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      padding: 26px 16px 24px;
      background: ${theme.pageBg};
      overflow-y: auto;
      opacity: 0;
      transition: opacity 0.4s ease;
    }
    #dn-gift-page::before {
      content: "";
      position: fixed;
      inset: 0;
      pointer-events: none;
      opacity: 0.045;
      background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 180 180' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.82' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
    }
    #dn-gift-page.dn-page-open {
      display: flex;
      opacity: 1;
    }
    .dn-gift-page-inner {
      position: relative;
      z-index: 2;
      width: 100%;
      max-width: 356px;
      margin: auto;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 16px;
      animation: dnPageIn 0.45s cubic-bezier(0.22, 1, 0.36, 1);
    }
    @keyframes dnPageIn {
      from { opacity: 0; transform: translateY(16px) scale(0.985); }
      to { opacity: 1; transform: translateY(0) scale(1); }
    }
    .dn-gift-page-kicker {
      font-family: 'Cinzel', Georgia, serif;
      font-size: 10px;
      font-weight: 600;
      letter-spacing: 0.24em;
      text-transform: uppercase;
      color: ${theme.goldLight};
      opacity: 0.88;
      margin: 0;
      text-align: center;
    }

    /* Inline section mode (single-scroll templates) */
    .dn-gift-inline-wrap {
      width: 100%;
      max-width: 376px;
      margin: 30px auto 26px;
      padding: 0 8px;
      box-sizing: border-box;
    }

    /* Outer Luxury Envelope Shell */
    .dn-gift-card {
      position: relative;
      width: 100%;
      border-radius: 16px;
      background: ${theme.paper};
      border: 1px solid ${theme.gold};
      box-shadow:
        0 28px 68px rgba(0, 0, 0, 0.52),
        0 0 0 1px rgba(248, 229, 181, 0.16),
        inset 0 1px 0 rgba(255, 255, 255, 0.25);
      color: ${theme.ink};
      font-family: 'Jost', -apple-system, BlinkMacSystemFont, sans-serif;
      overflow: hidden;
    }

    /* Stage 1: Sealed Envelope */
    .dn-stage-sealed {
      position: relative;
      background: linear-gradient(165deg, ${theme.shell} 0%, ${theme.shellMid} 52%, ${theme.shellDeep} 100%);
      color: ${theme.goldLight};
      padding: 46px 24px 28px;
      text-align: center;
      overflow: hidden;
      transition: opacity 0.38s ease, transform 0.38s ease;
    }
    .dn-stage-sealed::after {
      content: "";
      position: absolute;
      inset: 9px;
      border: 1px solid rgba(223, 184, 100, 0.32);
      border-radius: 10px;
      pointer-events: none;
    }
    .dn-stage-sealed.dn-unsealing {
      opacity: 0;
      transform: scale(0.97);
    }

    /* Event-specific architectural ornaments */
    .dn-corner {
      position: absolute;
      z-index: 2;
      color: ${theme.gold};
      opacity: 0.72;
      pointer-events: none;
      line-height: 0;
    }
    .dn-c-tl { top: 13px; left: 13px; }
    .dn-c-tr { top: 13px; right: 13px; transform: scaleX(-1); }
    .dn-c-bl { bottom: 13px; left: 13px; transform: scaleY(-1); }
    .dn-c-br { bottom: 13px; right: 13px; transform: scale(-1); }

    .dn-xmas-ribbon {
      position: absolute;
      top: 0;
      bottom: 0;
      left: 50%;
      width: 44px;
      transform: translateX(-50%);
      background: linear-gradient(90deg, #6E121A 0%, #981D27 50%, #6E121A 100%);
      border-left: 1px solid rgba(245, 226, 182, 0.55);
      border-right: 1px solid rgba(245, 226, 182, 0.55);
      box-shadow: 0 0 22px rgba(0, 0, 0, 0.35);
      opacity: 0.9;
      pointer-events: none;
      z-index: 0;
    }
    .dn-eid-frieze {
      position: absolute;
      left: 14px;
      right: 14px;
      bottom: 12px;
      z-index: 1;
      pointer-events: none;
    }
    .dn-deco-rays {
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      z-index: 0;
      pointer-events: none;
    }

    /* 3D Envelope Flap */
    .dn-flap-stage {
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      height: 112px;
      perspective: 900px;
      pointer-events: none;
      z-index: 1;
    }
    .dn-envelope-flap {
      width: 100%;
      height: 100%;
      background: ${theme.flapBg};
      clip-path: polygon(0 0, 100% 0, 50% 96%);
      transform-origin: top center;
      transition: transform 0.55s cubic-bezier(0.22, 1, 0.36, 1);
      filter: drop-shadow(0 8px 14px rgba(0, 0, 0, 0.38));
    }
    .dn-envelope-flap::after {
      content: "";
      position: absolute;
      inset: 0;
      background: linear-gradient(180deg, rgba(255, 255, 255, 0.1) 0%, rgba(223, 184, 100, 0.14) 100%);
      clip-path: polygon(0 0, 100% 0, 50% 96%);
    }
    .dn-envelope-flap.dn-flap-open {
      transform: rotateX(-165deg);
    }

    /* Embossed Foil Wax Seal */
    .dn-wax-seal {
      position: relative;
      z-index: 3;
      width: 82px;
      height: 82px;
      margin: 26px auto 16px;
      border-radius: 50%;
      border: 1.5px solid ${theme.goldLight};
      background: radial-gradient(circle at 30% 25%, ${theme.goldLight} 0%, ${theme.gold} 54%, ${theme.goldDark} 100%);
      box-shadow:
        0 12px 28px rgba(0, 0, 0, 0.48),
        0 0 0 4px rgba(223, 184, 100, 0.18),
        inset 0 2px 4px rgba(255, 255, 255, 0.65),
        inset 0 -3px 6px rgba(0, 0, 0, 0.25);
      display: flex;
      align-items: center;
      justify-content: center;
      color: ${theme.shellDeep};
      cursor: pointer;
      padding: 0;
      overflow: hidden;
      transition: transform 0.28s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.28s ease;
    }
    .dn-wax-seal:hover {
      transform: scale(1.06);
      box-shadow:
        0 14px 34px rgba(0, 0, 0, 0.55),
        0 0 0 6px rgba(223, 184, 100, 0.28),
        inset 0 2px 4px rgba(255, 255, 255, 0.75);
    }
    .dn-wax-sheen {
      position: absolute;
      top: -50%;
      left: -80%;
      width: 60%;
      height: 200%;
      background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.55), transparent);
      transform: rotate(25deg);
      animation: dnSheen 4.2s infinite ease-in-out;
      pointer-events: none;
    }
    @keyframes dnSheen {
      0%, 60% { left: -80%; }
      100% { left: 140%; }
    }

    /* Cultural Calligraphic Motto */
    .dn-cultural-motto {
      position: relative;
      z-index: 2;
      color: ${theme.goldLight};
      margin: 0 0 6px;
      line-height: 1.2;
      text-shadow: 0 2px 10px rgba(0, 0, 0, 0.35);
    }
    .dn-font-cn {
      font-family: 'Ma Shan Zheng', Georgia, serif;
      font-size: 22px;
      letter-spacing: 0.18em;
    }
    .dn-font-ar {
      font-family: 'Amiri', Georgia, serif;
      font-size: 26px;
      font-weight: 700;
    }
    .dn-font-serif-italic {
      font-family: 'Cormorant Garamond', Georgia, serif;
      font-style: italic;
      font-size: 18px;
      letter-spacing: 0.08em;
      color: ${theme.gold};
    }
    .dn-font-deco {
      font-family: 'Cinzel', Georgia, serif;
      font-size: 14px;
      font-weight: 700;
      letter-spacing: 0.34em;
      color: ${theme.goldLight};
    }

    .dn-sealed-title {
      position: relative;
      z-index: 2;
      font-family: 'Cormorant Garamond', Georgia, serif;
      font-size: 27px;
      font-weight: 600;
      color: #FFFDF8;
      margin: 0 0 10px;
      line-height: 1.18;
      letter-spacing: 0.01em;
      word-break: normal !important;
      overflow-wrap: break-word !important;
      text-shadow: 0 2px 12px rgba(0, 0, 0, 0.35);
    }
    .dn-sealed-rule {
      position: relative;
      z-index: 2;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      margin: 0 auto 10px;
      width: 120px;
    }
    .dn-sealed-rule span {
      flex: 1;
      height: 1px;
      background: linear-gradient(90deg, transparent, ${theme.gold}, transparent);
      opacity: 0.7;
    }
    .dn-sealed-rule i {
      width: 5px;
      height: 5px;
      background: ${theme.goldLight};
      transform: rotate(45deg);
      display: block;
    }
    .dn-sealed-from {
      position: relative;
      z-index: 2;
      font-family: 'Jost', sans-serif;
      font-size: 12px;
      letter-spacing: 0.06em;
      color: rgba(248, 229, 181, 0.86);
      margin: 0 0 22px;
    }
    .dn-sealed-from strong {
      font-family: 'Cormorant Garamond', Georgia, serif;
      font-style: italic;
      font-weight: 600;
      font-size: 16px;
      color: #FFFDF8;
      margin-left: 3px;
    }

    .dn-unseal-btn {
      position: relative;
      z-index: 2;
      width: 100%;
      padding: 13px 20px;
      border-radius: 10px;
      border: 1px solid ${theme.goldLight};
      background: linear-gradient(135deg, ${theme.goldLight} 0%, ${theme.gold} 58%, ${theme.goldDark} 100%);
      color: ${theme.shellDeep};
      font-family: 'Cinzel', Georgia, serif;
      font-size: 12px;
      font-weight: 700;
      letter-spacing: 0.16em;
      text-transform: uppercase;
      cursor: pointer;
      box-shadow: 0 10px 24px rgba(0, 0, 0, 0.36), inset 0 1px 0 rgba(255, 255, 255, 0.55);
      transition: transform 0.22s ease, filter 0.22s ease;
    }
    .dn-unseal-btn:hover {
      transform: translateY(-1px);
      filter: brightness(1.05);
    }

    /* Gold-foil Sparkle Burst Layer */
    .dn-sparkle-layer {
      position: absolute;
      inset: 0;
      pointer-events: none;
      z-index: 20;
      overflow: hidden;
    }
    .dn-fleck {
      position: absolute;
      top: 38%;
      left: 50%;
      width: 6px;
      height: 6px;
      background: ${theme.goldLight};
      transform: rotate(45deg);
      opacity: 0;
      animation: dnFleckBurst 0.9s cubic-bezier(0.16, 1, 0.3, 1) forwards;
    }
    @keyframes dnFleckBurst {
      0% { opacity: 1; transform: translate(0, 0) rotate(45deg) scale(1); }
      100% { opacity: 0; transform: translate(var(--dx), var(--dy)) rotate(225deg) scale(0.2); }
    }

    /* Stage 2: Archival Letterpress Revealed Card */
    .dn-stage-revealed {
      display: none;
      background: ${theme.paper};
      padding: 10px;
    }
    .dn-stage-revealed.dn-active {
      display: block;
      animation: dnCardGlide 0.48s cubic-bezier(0.22, 1, 0.36, 1);
    }
    @keyframes dnCardGlide {
      from { opacity: 0; transform: translateY(22px); }
      to { opacity: 1; transform: translateY(0); }
    }
    .dn-letterpress-frame {
      border: 1px solid rgba(201, 164, 92, 0.55);
      border-radius: 10px;
      overflow: hidden;
      background: linear-gradient(180deg, ${theme.paper} 0%, ${theme.paperTint} 100%);
    }
    .dn-reveal-top-band {
      background: linear-gradient(135deg, ${theme.shell} 0%, ${theme.shellDeep} 100%);
      color: ${theme.goldLight};
      padding: 10px 16px;
      text-align: center;
      font-family: 'Cinzel', Georgia, serif;
      font-size: 9.5px;
      font-weight: 600;
      letter-spacing: 0.24em;
      border-bottom: 1px solid ${theme.gold};
    }
    .dn-reveal-body {
      padding: 22px 20px 22px;
      text-align: center;
    }

    .dn-gift-badge {
      display: inline-block;
      padding: 4px 12px;
      border-radius: 999px;
      border: 1px solid ${theme.gold};
      background: rgba(201, 164, 92, 0.14);
      color: ${theme.accent};
      font-family: 'Cinzel', Georgia, serif;
      font-size: 9.5px;
      font-weight: 700;
      letter-spacing: 0.18em;
      text-transform: uppercase;
      margin-bottom: 10px;
    }
    .dn-gift-reveal-title {
      font-family: 'Cormorant Garamond', Georgia, serif;
      font-size: 25px;
      font-weight: 700;
      color: ${theme.ink};
      margin: 0;
      line-height: 1.18;
      word-break: normal !important;
      overflow-wrap: break-word !important;
    }
    .dn-ornament-divider {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      margin: 12px auto 14px;
      width: 110px;
    }
    .dn-ornament-divider span {
      flex: 1;
      height: 1px;
      background: linear-gradient(90deg, transparent, ${theme.gold}, transparent);
    }
    .dn-ornament-divider i {
      width: 5px;
      height: 5px;
      background: ${theme.gold};
      transform: rotate(45deg);
      display: block;
    }
    .dn-gift-reveal-msg {
      font-family: 'Cormorant Garamond', Georgia, serif;
      font-style: italic;
      font-size: 16px;
      line-height: 1.5;
      color: rgba(28, 25, 23, 0.82);
      margin: 0 0 18px;
    }

    .dn-gift-cta {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      width: 100%;
      box-sizing: border-box;
      padding: 13px 16px;
      border-radius: 10px;
      border: 1px solid ${theme.gold};
      background: linear-gradient(135deg, ${theme.shell} 0%, ${theme.shellDeep} 100%);
      color: ${theme.goldLight};
      font-family: 'Cinzel', Georgia, serif;
      font-size: 11px;
      font-weight: 700;
      letter-spacing: 0.14em;
      text-transform: uppercase;
      text-decoration: none;
      cursor: pointer;
      box-shadow: 0 8px 20px rgba(0, 0, 0, 0.18);
      transition: transform 0.2s ease, opacity 0.2s ease;
    }
    .dn-gift-cta:hover {
      transform: translateY(-1px);
    }
    .dn-cta-compact {
      margin-top: 12px;
      padding: 10px 14px;
    }
    .dn-gift-secondary {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 6px;
      width: 100%;
      box-sizing: border-box;
      padding: 10px 14px;
      margin-top: 8px;
      border-radius: 10px;
      border: 1px solid rgba(28, 25, 23, 0.22);
      background: transparent;
      color: ${theme.ink};
      font-family: 'Cinzel', Georgia, serif;
      font-size: 10px;
      font-weight: 600;
      letter-spacing: 0.12em;
      text-transform: uppercase;
      text-decoration: none;
      cursor: pointer;
    }
    .dn-gift-footnote {
      margin: 12px 0 0;
      font-family: 'Jost', sans-serif;
      font-size: 11px;
      color: rgba(28, 25, 23, 0.56);
      line-height: 1.45;
    }

    /* Perforated Luxury Voucher Ticket */
    .dn-voucher-ticket {
      position: relative;
      padding: 16px 18px;
      border-radius: 10px;
      border: 1px dashed ${theme.gold};
      background: rgba(255, 255, 255, 0.86);
      margin-bottom: 14px;
      cursor: pointer;
      display: flex;
      flex-direction: column;
      gap: 5px;
      box-shadow: inset 0 0 0 3px rgba(201, 164, 92, 0.08);
    }
    .dn-ticket-notch {
      position: absolute;
      top: 50%;
      width: 12px;
      height: 12px;
      border-radius: 50%;
      background: ${theme.paper};
      border: 1px solid ${theme.gold};
      transform: translateY(-50%);
    }
    .dn-notch-l { left: -7px; }
    .dn-notch-r { right: -7px; }
    .dn-voucher-label {
      font-family: 'Cinzel', Georgia, serif;
      font-size: 9px;
      letter-spacing: 0.2em;
      color: rgba(28, 25, 23, 0.52);
      font-weight: 700;
    }
    .dn-voucher-code {
      font-family: 'DM Mono', ui-monospace, monospace;
      font-size: 18px;
      font-weight: 500;
      letter-spacing: 0.08em;
      color: ${theme.ink};
      transition: filter 0.25s ease;
      word-break: break-all !important;
    }
    .dn-voucher-code.dn-blurred {
      filter: blur(6px);
      user-select: none;
    }
    .dn-voucher-hint {
      font-family: 'Jost', sans-serif;
      font-size: 10.5px;
      color: ${theme.accent};
      font-weight: 600;
    }

    /* Framed QR with Gold Crop Marks */
    .dn-qr-frame {
      position: relative;
      background: #FFFFFF;
      border: 1px solid rgba(201, 164, 92, 0.42);
      border-radius: 12px;
      padding: 13px;
      margin: 0 auto 14px;
      max-width: 214px;
      box-shadow: 0 8px 22px rgba(0, 0, 0, 0.08);
    }
    .dn-qr-c {
      position: absolute;
      width: 11px;
      height: 11px;
      border-color: ${theme.gold};
      border-style: solid;
      pointer-events: none;
    }
    .dn-qr-tl { top: 5px; left: 5px; border-width: 1.5px 0 0 1.5px; }
    .dn-qr-tr { top: 5px; right: 5px; border-width: 1.5px 1.5px 0 0; }
    .dn-qr-bl { bottom: 5px; left: 5px; border-width: 0 0 1.5px 1.5px; }
    .dn-qr-br { bottom: 5px; right: 5px; border-width: 0 1.5px 1.5px 0; }
    .dn-qr-img {
      display: block;
      width: 100%;
      height: auto;
      object-fit: contain;
      border-radius: 5px;
    }

    /* Archival Bank Plaque */
    .dn-bank-plaque {
      background: rgba(255, 255, 255, 0.84);
      border: 1px solid rgba(201, 164, 92, 0.48);
      border-radius: 12px;
      padding: 15px 14px;
    }
    .dn-bank-name {
      font-family: 'Cinzel', Georgia, serif;
      font-size: 10.5px;
      font-weight: 700;
      letter-spacing: 0.18em;
      text-transform: uppercase;
      color: ${theme.accent};
      margin-bottom: 5px;
    }
    .dn-bank-num {
      font-family: 'DM Mono', ui-monospace, monospace;
      font-size: 18px;
      font-weight: 500;
      letter-spacing: 0.06em;
      color: ${theme.ink};
    }
    .dn-bank-holder {
      font-family: 'Cormorant Garamond', Georgia, serif;
      font-style: italic;
      font-size: 15px;
      color: rgba(28, 25, 23, 0.76);
      margin-top: 3px;
    }

    /* Chapter Navigation Bar inside #dn-gift-page */
    .dn-gift-nav {
      width: 100%;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 10px;
      flex-wrap: wrap;
    }
    .dn-nav-back {
      padding: 11px 16px;
      border-radius: 10px;
      border: 1px solid rgba(245, 223, 170, 0.38);
      background: rgba(255, 255, 255, 0.06);
      color: ${theme.goldLight};
      font-family: 'Cinzel', Georgia, serif;
      font-size: 10.5px;
      font-weight: 600;
      letter-spacing: 0.14em;
      text-transform: uppercase;
      cursor: pointer;
      transition: background 0.2s ease;
    }
    .dn-nav-back:hover {
      background: rgba(255, 255, 255, 0.14);
    }
    .dn-nav-next {
      flex: 1;
      min-width: 170px;
      padding: 12px 18px;
      border-radius: 10px;
      border: 1px solid ${theme.goldLight};
      background: linear-gradient(135deg, ${theme.goldLight} 0%, ${theme.gold} 100%);
      color: ${theme.shellDeep};
      font-family: 'Cinzel', Georgia, serif;
      font-size: 10.5px;
      font-weight: 700;
      letter-spacing: 0.14em;
      text-transform: uppercase;
      cursor: pointer;
      box-shadow: 0 8px 22px rgba(0, 0, 0, 0.34);
      transition: transform 0.2s ease, filter 0.2s ease;
    }
    .dn-nav-next:hover {
      transform: translateY(-1px);
      filter: brightness(1.04);
    }

    /* Subtle revisit pill shown ONLY while on the Finale page */
    #dn-gift-revisit {
      position: fixed;
      left: 50%;
      bottom: 16px;
      transform: translateX(-50%);
      z-index: 99975;
      display: none;
      align-items: center;
      gap: 7px;
      padding: 9px 16px;
      border-radius: 999px;
      border: 1px solid ${theme.gold};
      background: rgba(14, 11, 11, 0.84);
      backdrop-filter: blur(8px);
      -webkit-backdrop-filter: blur(8px);
      color: ${theme.goldLight};
      font-family: 'Cinzel', Georgia, serif;
      font-size: 10px;
      font-weight: 600;
      letter-spacing: 0.14em;
      text-transform: uppercase;
      cursor: pointer;
      box-shadow: 0 10px 26px rgba(0, 0, 0, 0.38);
    }
    #dn-gift-revisit.dn-show {
      display: inline-flex;
    }
  </style>

  <section id="dn-gift-page" aria-label="${title}">
    <div class="dn-gift-page-inner">
      <p class="dn-gift-page-kicker">${isEn ? theme.kickerEn : theme.kickerId}</p>
      ${envelopeCardMarkup}
      <div class="dn-gift-nav">
        <button type="button" class="dn-nav-back" id="dn-gift-back" style="display:none;">
          &larr; ${isEn ? "Back" : "Kembali"}
        </button>
        <button type="button" class="dn-nav-next" id="dn-gift-next">
          ${isEn ? "Continue to Finale" : "Lanjut ke Penutup"} &rarr;
        </button>
      </div>
    </div>
  </section>

  <button type="button" id="dn-gift-revisit">
    &larr; ${isEn ? "View Envelope" : "Lihat Amplop"}
  </button>

  <script>
    (function() {
      var giftPage = document.getElementById('dn-gift-page');
      var nextBtn = document.getElementById('dn-gift-next');
      var backBtn = document.getElementById('dn-gift-back');
      var revisitBtn = document.getElementById('dn-gift-revisit');
      var sealedStage = document.getElementById('dn-stage-sealed');
      var revealedStage = document.getElementById('dn-stage-revealed');
      var flapEl = document.getElementById('dn-envelope-flap');
      var waxSealBtn = document.getElementById('dn-wax-seal');
      var unsealBtn = document.getElementById('dn-unseal-btn');
      var sparkleLayer = document.getElementById('dn-sparkle-layer');
      var voucherBox = document.getElementById('dn-voucher-box');
      var voucherCode = document.getElementById('dn-voucher-code');
      var voucherHint = document.getElementById('dn-voucher-hint');
      var copyBtn = document.getElementById('dn-copy-btn');

      if (!giftPage) return;

      var isUnsealed = false;

      function spawnGoldFlecks() {
        if (!sparkleLayer) return;
        sparkleLayer.innerHTML = '';
        for (var i = 0; i < 14; i++) {
          var f = document.createElement('span');
          f.className = 'dn-fleck';
          var angle = (Math.PI * 2 * i) / 14 + (Math.random() * 0.3);
          var dist = 55 + Math.random() * 75;
          f.style.setProperty('--dx', Math.round(Math.cos(angle) * dist) + 'px');
          f.style.setProperty('--dy', Math.round(Math.sin(angle) * dist - 18) + 'px');
          f.style.animationDelay = (Math.random() * 0.12).toFixed(2) + 's';
          sparkleLayer.appendChild(f);
        }
      }

      function triggerUnseal() {
        if (isUnsealed) return;
        isUnsealed = true;
        if (flapEl) flapEl.classList.add('dn-flap-open');
        spawnGoldFlecks();
        setTimeout(function() {
          if (sealedStage) sealedStage.classList.add('dn-unsealing');
        }, 180);
        setTimeout(function() {
          if (sealedStage) sealedStage.style.display = 'none';
          if (revealedStage) revealedStage.classList.add('dn-active');
        }, 420);
      }

      function bindEnvelopeInteractions() {
        if (unsealBtn) unsealBtn.addEventListener('click', triggerUnseal);
        if (waxSealBtn) waxSealBtn.addEventListener('click', triggerUnseal);

        if (voucherBox && voucherCode) {
          voucherBox.addEventListener('click', function() {
            voucherCode.classList.remove('dn-blurred');
            if (voucherHint) voucherHint.style.display = 'none';
          });
        }
        if (copyBtn) {
          copyBtn.addEventListener('click', function() {
            var text = copyBtn.getAttribute('data-copy') || '';
            if (!text) return;
            if (voucherCode) voucherCode.classList.remove('dn-blurred');
            if (voucherHint) voucherHint.style.display = 'none';
            var orig = copyBtn.innerHTML;
            var doneText = ${JSON.stringify(isEn ? "Copied ✓" : "Tersalin ✓")};
            function showCopied() {
              copyBtn.innerHTML = '<span>' + doneText + '</span>';
              setTimeout(function() { copyBtn.innerHTML = orig; }, 2000);
            }
            if (navigator.clipboard && navigator.clipboard.writeText) {
              navigator.clipboard.writeText(text).then(showCopied).catch(function() {
                var ta = document.createElement('textarea');
                ta.value = text;
                document.body.appendChild(ta);
                ta.select();
                document.execCommand('copy');
                document.body.removeChild(ta);
                showCopied();
              });
            } else {
              var ta = document.createElement('textarea');
              ta.value = text;
              document.body.appendChild(ta);
              ta.select();
              document.execCommand('copy');
              document.body.removeChild(ta);
              showCopied();
            }
          });
        }
      }

      bindEnvelopeInteractions();

      function isElVisible(el) {
        if (!el) return false;
        var rect = el.getBoundingClientRect();
        if (rect.width <= 0 || rect.height <= 0) return false;
        var cur = el;
        while (cur && cur !== document.body && cur.nodeType === 1) {
          var st = window.getComputedStyle(cur);
          if (st.display === 'none' || st.visibility === 'hidden' || parseFloat(st.opacity) < 0.05) {
            return false;
          }
          cur = cur.parentElement;
        }
        return true;
      }

      // Detect whether this template is chapter/page-based or single-scroll
      var finaleEl = document.getElementById('ch-finale');
      if (!finaleEl) {
        var chapters = document.querySelectorAll('.chapter');
        if (chapters.length >= 2) {
          finaleEl = chapters[chapters.length - 1];
        }
      }

      if (finaleEl) {
        // MULTI-PAGE MODE: Insert Digital Envelope as 1 page right before Finale
        var dismissedForCurrentFinaleVisit = false;
        var wasFinaleVisible = false;

        function findFinaleBackButton() {
          var btns = finaleEl.querySelectorAll('button');
          for (var i = 0; i < btns.length; i++) {
            var b = btns[i];
            var txt = (b.textContent || '').toLowerCase();
            var gotoAttr = b.getAttribute('data-goto') || '';
            if (
              (gotoAttr && gotoAttr !== 'ch-cover' && gotoAttr !== 'ch-finale') ||
              txt.indexOf('←') !== -1 ||
              txt.indexOf('back') !== -1 ||
              txt.indexOf('kembali') !== -1 ||
              txt.indexOf('sebelumnya') !== -1
            ) {
              return b;
            }
          }
          return null;
        }

        if (backBtn && findFinaleBackButton()) {
          backBtn.style.display = 'inline-flex';
          backBtn.addEventListener('click', function() {
            var targetBack = findFinaleBackButton();
            giftPage.classList.remove('dn-page-open');
            dismissedForCurrentFinaleVisit = false;
            wasFinaleVisible = false;
            if (revisitBtn) revisitBtn.classList.remove('dn-show');
            if (targetBack) targetBack.click();
          });
        }

        function syncChapterIntercept() {
          var finaleNowVisible =
            finaleEl.classList.contains('active') ||
            finaleEl.classList.contains('is-active') ||
            isElVisible(finaleEl);

          if (finaleNowVisible && !wasFinaleVisible) {
            if (!dismissedForCurrentFinaleVisit) {
              giftPage.classList.add('dn-page-open');
              giftPage.scrollTop = 0;
              if (revisitBtn) revisitBtn.classList.remove('dn-show');
            }
          } else if (!finaleNowVisible && wasFinaleVisible) {
            dismissedForCurrentFinaleVisit = false;
            giftPage.classList.remove('dn-page-open');
            if (revisitBtn) revisitBtn.classList.remove('dn-show');
          } else if (finaleNowVisible && dismissedForCurrentFinaleVisit) {
            if (revisitBtn) revisitBtn.classList.add('dn-show');
          }

          wasFinaleVisible = finaleNowVisible;
        }

        if (nextBtn) {
          nextBtn.addEventListener('click', function() {
            dismissedForCurrentFinaleVisit = true;
            giftPage.classList.remove('dn-page-open');
            if (revisitBtn) revisitBtn.classList.add('dn-show');
          });
        }

        if (revisitBtn) {
          revisitBtn.addEventListener('click', function() {
            giftPage.classList.add('dn-page-open');
            giftPage.scrollTop = 0;
            revisitBtn.classList.remove('dn-show');
          });
        }

        var observer = new MutationObserver(syncChapterIntercept);
        observer.observe(finaleEl, { attributes: true, attributeFilter: ['class', 'style'] });
        var pollTimer = setInterval(syncChapterIntercept, 350);
        syncChapterIntercept();

        window.addEventListener('beforeunload', function() {
          observer.disconnect();
          clearInterval(pollTimer);
        });
      } else {
        // SINGLE-SCROLL MODE: Place the envelope card inline right before the final message
        var cardEl = giftPage.querySelector('.dn-gift-card');
        if (cardEl) {
          var inlineWrap = document.createElement('div');
          inlineWrap.className = 'dn-gift-inline-wrap';
          inlineWrap.appendChild(cardEl);

          var finalAnchor =
            document.getElementById('final-message-container') ||
            document.getElementById('final-message');

          if (finalAnchor && finalAnchor.parentElement) {
            finalAnchor.parentElement.insertBefore(inlineWrap, finalAnchor);
          } else {
            document.body.appendChild(inlineWrap);
          }
        }
        giftPage.remove();
        if (revisitBtn) revisitBtn.remove();
      }
    })();
  </script>
`;

  if (html.includes("</body>")) {
    return html.replace("</body>", widgetHtml + "\n</body>");
  }
  return html + widgetHtml;
}
