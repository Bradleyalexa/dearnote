import { PublishedConfig } from "../schemas/card-draft";

const DARK_SURFACE_TEMPLATES = new Set([
  "imlek_ming",
  "imlek_fire_goat",
  "lebaran_andalus",
  "christmas_atelier",
  "christmas_magic",
  "new_year_magic",
  "new_year_deco",
  "new_year_minimal",
  "new_year_boarding",
  "new_year_velvet",
  "new_year_mixtape",
  "nocturnal_journal",
  "ramadhan_blessings",
  "graduation_note",
  "eternal_love",
  "anniversary_scrapbook",
]);

/**
 * Injects a discreet, Paperless-Post-style 2-line stationery colophon at the end of every card
 * (only on the Finale page for multi-page templates, or at the bottom for single-scroll templates).
 */
export function injectSoftSellFooter(html: string, config: PublishedConfig): string {
  const isEn = config.lang === "en";
  const isDark = DARK_SURFACE_TEMPLATES.has(config.template);

  const targetUrl = "https://dearnote.asia/create";
  const labelPrefix = isEn ? "Create a card at:" : "Buat kartu di:";

  const ruleColor = isDark ? "rgba(255, 248, 232, 0.22)" : "rgba(31, 27, 24, 0.16)";
  const mutedColor = isDark ? "rgba(255, 248, 232, 0.62)" : "rgba(31, 27, 24, 0.56)";
  const linkColor = isDark ? "rgba(248, 229, 181, 0.94)" : "rgba(31, 27, 24, 0.88)";
  const linkUnderline = isDark ? "rgba(248, 229, 181, 0.48)" : "rgba(31, 27, 24, 0.38)";

  const footerSnippet = `
  <!-- DearNote Subtle Stationery Colophon (Finale / End of Card Only) -->
  <style>
    .dn-colophon {
      width: 100%;
      max-width: 340px;
      margin: 22px auto 6px;
      padding: 0 12px;
      box-sizing: border-box;
      text-align: center;
      position: relative;
      z-index: 10;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
    }
    .dn-colophon-rule {
      width: 36px;
      height: 1px;
      margin: 0 auto 12px;
      background: ${ruleColor};
    }
    .dn-colophon-brand {
      font-size: 10.5px;
      font-weight: 500;
      letter-spacing: 0.12em;
      text-transform: uppercase;
      color: ${mutedColor};
      margin: 0 0 4px;
    }
    .dn-colophon-line {
      font-size: 12px;
      line-height: 1.5;
      color: ${mutedColor};
      margin: 0;
    }
    .dn-colophon-link {
      color: ${linkColor};
      font-weight: 600;
      text-decoration: underline;
      text-decoration-color: ${linkUnderline};
      text-underline-offset: 3px;
      transition: opacity 0.2s ease;
      white-space: nowrap;
    }
    .dn-colophon-link:hover {
      opacity: 0.8;
    }
    #ch-finale {
      padding-bottom: 68px !important;
    }
  </style>

  <template id="dn-softsell-tpl">
    <footer class="dn-colophon" aria-label="DearNote">
      <div class="dn-colophon-rule" aria-hidden="true"></div>
      <p class="dn-colophon-line">
        ${labelPrefix}
        <a class="dn-colophon-link" href="${targetUrl}" target="_blank" rel="noopener noreferrer">dearnote.asia &#8599;</a>
      </p>
    </footer>
  </template>

  <script>
    (function() {
      function mountSoftSell() {
        var tpl = document.getElementById('dn-softsell-tpl');
        if (!tpl || document.querySelector('.dn-colophon')) return;
        var node = tpl.content ? tpl.content.cloneNode(true) : null;
        if (!node) return;

        // 1. Multi-page chapter templates: place quietly at the bottom of the Finale chapter only
        var finaleEl = document.getElementById('ch-finale');
        if (!finaleEl) {
          var chapters = document.querySelectorAll('.chapter');
          if (chapters.length >= 2) {
            finaleEl = chapters[chapters.length - 1];
          }
        }

        if (finaleEl) {
          var shell =
            finaleEl.querySelector('.chapter-shell') ||
            finaleEl.querySelector('.chapter-inner') ||
            finaleEl.querySelector('.finale-inner') ||
            finaleEl;
          shell.appendChild(node);
          return;
        }

        // 2. Single-scroll templates: place right after the final message container or at end of body
        var finalAnchor =
          document.getElementById('final-message-container') ||
          document.getElementById('final-message');
        if (finalAnchor && finalAnchor.parentElement) {
          finalAnchor.parentElement.insertBefore(node, finalAnchor.nextSibling);
        } else if (document.body) {
          document.body.appendChild(node);
        }
      }

      if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', mountSoftSell);
      } else {
        mountSoftSell();
      }
    })();
  </script>
`;

  if (html.includes("</body>")) {
    return html.replace("</body>", footerSnippet + "\n</body>");
  }
  return html + footerSnippet;
}
