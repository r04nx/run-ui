# RunUI — Agent Implementation Guide

> Machine-readable specification for AI coding agents building custom web apps for the `rohan.run.place` firm ecosystem.

## 1. Mandatory CDN / Host Imports

Always include **RunUI** in `<head>` and before `</body>`:

```html
<link rel="stylesheet" href="https://ui.rohan.run.place/run-ui.css">
<script src="https://ui.rohan.run.place/run-ui.js" defer></script>
```

*(Fallback jsDelivr CDN: `https://cdn.jsdelivr.net/gh/r04nx/run-ui@main/run-ui.css`)*

## 2. Hard Design Rules (Do Not Violate)

1. **Light Enterprise Theme Only:** Background MUST be `#f8fafc` (`--rui-bg`), cards MUST be `#ffffff` (`--rui-surface`) with `1px solid #e2e8f0` (`--rui-border`). **Never** invent dark backgrounds (`#0b0f17`, `#141b27`, etc.) unless explicitly requested.
2. **Royal Blue Primary Accent:** Always use `#2563eb` (`--rui-primary`) and `#1d4ed8` (`--rui-primary-hover`).
3. **Typography:** `Plus Jakarta Sans` / `Inter` (loaded automatically by `run-ui.css`).
4. **Border Radius:** `6px`–`8px` (`--rui-radius` / `--rui-radius-lg`) for cards, inputs, buttons, and app tiles; `9999px` for status pills (`.rui-badge`).
5. **Tech, Service & Company Logos (Favicon Rule):**
   - **Internal services** (`*.rohan.run.place`): use the service's own internal favicon/icon (e.g., `https://auth.rohan.run.place/portal/icons/opencode.png` or `https://<service>.rohan.run.place/favicon.ico`).
   - **External services / companies / tech**: use Google's free gstatic favicon service:
     `https://t2.gstatic.com/faviconV2?client=SOCIAL&type=FAVICON&fallback_opts=TYPE,SIZE,URL&url=https://<domain>&size=128`
   - **Styling:** Render logos inside `.rui-app-icon` or with `.rui-logo` — **no borders, no background box, and a bit larger (`46px`–`56px`)**.
6. **No Custom CSS Frameworks Needed:** Use `.rui-*` classes directly. If you add custom styles, reference `var(--rui-*)` CSS variables only.

## 3. Canonical Page Templates

### A. Portal / App Launcher / Dashboard Page (MyApps Style)

```html
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>App Title — Firm Portal</title>
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/r04nx/run-ui@main/run-ui.css">
</head>
<body>
  <header class="rui-navbar">
    <a class="rui-brand" href="/">
      <div class="rui-brand-logo">R</div>
      <div>
        <h1 class="rui-brand-title">Service Name</h1>
        <p class="rui-brand-sub"><span class="rui-dot rui-dot-success"></span> Online</p>
      </div>
    </a>
    <div class="rui-nav-actions">
      <div class="rui-user-badge">
        <div class="rui-avatar">R</div>
        <div>
          <div class="rui-user-name">rohan</div>
          <div class="rui-user-role">Admin</div>
        </div>
      </div>
      <a class="rui-btn rui-btn-secondary rui-btn-sm" href="https://auth.rohan.run.place/settings">Settings</a>
    </div>
  </header>

  <main class="rui-container">
    <div class="rui-controls">
      <div class="rui-search-box">
        <input class="rui-input" id="searchInput" type="search" placeholder="Search...">
      </div>
      <div class="rui-filter-group">
        <button class="rui-filter-btn active" data-filter="all">All</button>
        <button class="rui-filter-btn" data-filter="infra">Infra</button>
      </div>
    </div>

    <div class="rui-app-grid">
      <a class="rui-app-card" data-category="infra" href="#">
        <div class="rui-app-icon">⚡</div>
        <div class="rui-app-meta">
          <h3 class="rui-app-title">App Name</h3>
          <p class="rui-app-desc">Short one-line description.</p>
        </div>
      </a>
    </div>
  </main>

  <script src="https://cdn.jsdelivr.net/gh/r04nx/run-ui@main/run-ui.js"></script>
  <script>
    RunUI.filterGrid({
      inputSelector: '#searchInput',
      filterSelector: '.rui-filter-btn',
      cardSelector: '.rui-app-card'
    });
  </script>
</body>
</html>
```

### B. Settings / Admin Shell (2FA Settings Style)

Use `.rui-navbar.rui-navbar-brand` (Royal Blue `#2563eb` top bar) + `.rui-shell` (`.rui-sidebar` + `.rui-card` main area).

### C. Auth / Login Split-Screen Card

Use `.rui-auth-shell` -> `.rui-auth-card` -> `.rui-auth-hero` (left blue gradient) + `.rui-auth-form` (right clean white form).

## 4. Key CSS Classes Reference

- **Navbars:** `.rui-navbar`, `.rui-navbar-brand`, `.rui-brand`, `.rui-brand-logo`, `.rui-nav-actions`, `.rui-user-badge`, `.rui-avatar`
- **Containers:** `.rui-container`, `.rui-shell`, `.rui-sidebar`, `.rui-nav-item` (`.active`)
- **Cards & Grids:** `.rui-card`, `.rui-card-header`, `.rui-card-title`, `.rui-card-subtitle`, `.rui-app-grid`, `.rui-app-card`, `.rui-app-icon`
- **Buttons:** `.rui-btn`, `.rui-btn-primary`, `.rui-btn-secondary`, `.rui-btn-danger`, `.rui-btn-sm`, `.rui-btn-lg`
- **Forms:** `.rui-field`, `.rui-label`, `.rui-input`, `.rui-select`, `.rui-textarea`, `.rui-search-box`, `.rui-filter-group`, `.rui-filter-btn`
- **Feedback & Data:** `.rui-badge` (`-primary`, `-success`, `-danger`, `-warning`, `-neutral`), `.rui-dot`, `.rui-alert` (`-info`, `-success`, `-danger`, `-warning`), `.rui-table-wrap`, `.rui-table`
- **JS Helpers:** `RunUI.toast(msg)`, `RunUI.filterGrid(opts)`, `RunUI.copy(text)`
