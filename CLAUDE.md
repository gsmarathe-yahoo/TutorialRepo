# SourceIO Website v2 — Project Standards

This project follows **WEBSITE-STANDARDS.md** exactly. Read that document for the complete framework.

## Quick Reference

- **Framework:** Bootstrap 5 (pinned v5.3.3) + custom CSS architecture
- **No build tools:** HTML + CSS + vanilla JS only
- **Folder structure:** Canonical layout per Section 3 of WEBSITE-STANDARDS.md
- **Partials system:** Header, footer, floating buttons loaded via `include.js`
- **File organization:** Fixed CSS/JS file sets, page-specific overrides in `css/pages/` and `js/pages/`

## Before You Edit

1. **Read WEBSITE-STANDARDS.md** at the project root — it's the one source of truth
2. **Take a dated backup zip** before any change
3. **Edit one page at a time** on live/existing sites
4. **Only edit inside `<!-- PAGE-CONTENT:START -->` / `<!-- PAGE-CONTENT:END -->`** unless changing shared chrome

## Files You Should Not Edit Directly (Managed by Standard)

- `partials/header.html` — edit header nav here, sync across all pages
- `partials/footer.html` — edit footer content here, sync across all pages
- `js/include.js` — copy verbatim, do not modify
- `page-template.html` — use as scaffold for new pages, then customize the copy

## Key Points

- **CSS load order matters:** variables → base → layout → components → utilities → page-specific
- **JS load order matters:** site-config → include → main → page-specific
- **Local preview:** Requires a server (`python -m http.server 8080` or Live Server) — `fetch()` doesn't work on `file://`
- **Phone/WhatsApp/email links:** Use `data-phone-link`, `data-whatsapp-link`, `data-email-link` attributes; `main.js` fills in values from `site-config.js`

## Data Dictionary

| Fact | Value | Source |
|---|---|---|
| Business name | SourceIO | site-config.js |
| Phone | +91 00000 00000 | site-config.js |
| WhatsApp | 919000000000 | site-config.js |
| Email | hello@sourceio.com | site-config.js |
| Address | Pune, India | site-config.js |
| Hours | Mon–Fri, 9:00 AM – 6:00 PM | site-config.js |
| Include mode | fetch | partials loaded via include.js |
| CSS framework | Bootstrap 5 (v5.3.3) | default |
| Breakpoints | Bootstrap defaults (sm/md/lg/xl/xxl) | default |
| Pinned CDN libraries | Bootstrap 5.3.3, Bootstrap Icons 1.11.3 | index.html, page-template.html |

## Workflow

- **New page?** Copy `page-template.html`, rename, customize content inside `PAGE-CONTENT` markers
- **Change navigation?** Edit `partials/header.html`, then verify all pages link correctly
- **Change footer?** Edit `partials/footer.html`, test on at least one page
- **Site-wide styling issue?** Check the CSS file load order and specificity
- **Before uploading to Hostinger:** Run the QA checklist (Section 16 of WEBSITE-STANDARDS.md), save a dated backup zip, test on mobile/tablet/desktop

---

Use **Template B** from Section 1 of WEBSITE-STANDARDS.md when asking for routine edits.
