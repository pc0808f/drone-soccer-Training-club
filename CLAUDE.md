# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Overview

A single-file static marketing landing page (`index.html`) for the **兩岸無人機足球青年領袖研習營（第二梯次）** (Cross-Strait Drone Soccer Youth Leader Camp, 2nd session: 2026/12/30–2027/1/4, Xiamen). Content is in Traditional Chinese (`lang="zh-TW"`). Published via GitHub Pages from `main` at https://pc0808f.github.io/drone-soccer-Training-club/.

There is no build system, package manager, framework, or test suite. Preview locally with `python -m http.server 8000` and open http://127.0.0.1:8000/.

## Layout

- `index.html` — the page (inline `<style>` + markup, no JavaScript).
- `images/` — photos and `line-qrcode-2nd.jpg` (LINE registration group QR, links to `https://line.me/ti/g/PKT2Kf-5pr`).
- `materials/<date>_<梯次>/` — source copy from the organizer (Word doc + original QR image). The page copy must match these.
- The 1st-session FastAPI registration backend lives only on the `registration-backend` branch; the 2nd session registers via the LINE group instead.

## Architecture

- **Styling** is driven by CSS custom properties defined in `:root` (color palette, `--card-shadow`). Reuse these variables instead of hardcoding colors so the theme stays consistent.
- **Layout** is mobile-first; responsive grids collapse to a single column via `@media (max-width: 480px–500px)` queries.
- **Sections** follow a repeated pattern: a `.section` wrapper containing `.section-label` (eyebrow) + `.section-title`, separated by `<hr class="divider">`. The page flows: hero → organizers → about drone soccer → event info → 6-day schedule → takeaways → included/meeting info → CTA → footer.

## Working in this repo

- Edit content and styles in place; keep new markup consistent with the existing class-based component patterns (`.info-card`, `.schedule-item`, `.get-card`, etc.).
- **Unfilled placeholders** are marked with `【待填：...】`. Do not invent values; flag them or ask the user.
- Do not add claims the source materials don't support (e.g. FIDA certification, referee qualifications, instructor names). Contact is via the LINE group only; 陳炳勝 博士 is shown as 計畫主持人 without a phone number.
