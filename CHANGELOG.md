# Changelog (developer)

All notable changes to MyTNB-PD, from the first release to the latest.
Versions follow [Semantic Versioning](https://semver.org/). Each release is
also tagged in git (`git tag -l "v*"`), and the tag message carries the short
release notes.

## [Unreleased] - 2026-12-18

### Added
- **Notifications** (`frontend/src/components/dashboard/NotificationBell.tsx`):
  bell in the sidebar header (desktop) and top bar (mobile). Notices are
  derived from already-loaded bill data: overdue unpaid bills, unpaid bills
  due within 7 days, and the latest bill. Read state lives in
  `localStorage` (`mytnb-pd-seen-notices`). Optional desktop alerts via the
  Notification API, de-duplicated with `mytnb-pd-alerted-notices`.
  Panel is `position: fixed`, draggable from its header (pointer events,
  clamped to the viewport) and has a 180ms enter animation
  (`popup-enter` in `globals.css`, disabled under reduced motion).
- **Bill categorization** (`frontend/src/components/dashboard/BillsTable.tsx`):
  status filter chips (All / Paid / Unpaid / Unbilled / Unknown, with counts)
  and a year filter. Filtering is client-side on existing `payment_status`
  values; no backend or migration change.
- **Legal pages**: `/terms`, `/privacy`, `/cookies`
  (`frontend/src/app/*/page.tsx`, shared layout in
  `frontend/src/components/legal/LegalPage.tsx`). Links are in the sidebar
  footer and at the bottom of each page.
- **Cookie notice** (`frontend/src/components/legal/CookieNotice.tsx`): one-time
  banner, acknowledgement stored in `localStorage` (`mytnb-pd-cookie-notice-ack`).
- **Route loaders**: `loading.tsx` in `app/`, `usage/`, `bills/`, `settings/`,
  rendering `RouteLoader.tsx`.
- **Password visibility toggle** on the sign-in form (`AuthGate.tsx`).
- **Collapsible sidebar via logo**: clicking the brand toggles the desktop sidebar.

### Changed
- Bill history sorts by a numeric `year * 100 + month` key instead of the
  formatted label, so periods are in calendar order (previously
  `Apr 2026` sorted after `Dec 2026` and before `Feb 2026`).
- Sign-out now calls `router.replace("/")`, clears React Query cache and the
  saved-email entry. Server side, `delete_session` already removes the
  in-memory token (it is an opaque token, not a JWT) and the cookie is cleared.
- Brand and sign-in iconography: lucide `Zap` replaced with `Plug`; Overview
  nav uses `LayoutDashboard`; "Last 30 Days" stat uses `Gauge`.
  `frontend/public/favicon.svg` redrawn as a plug on the brand blue.
- Renamed to "Personalized Dashboard for myTNB" (layout metadata, sidebar).
- Sign-in checkbox 20px, primary button 48px min-height, larger body text.
- Mobile touch targets: nav items `min-h-14`, header buttons 44px.
- UI chrome (buttons, labels, links, nav, table headers, checkboxes) has
  `user-select: none`; text inputs stay selectable.
- Sidebar: the logo no longer shrinks (`shrink-0`) when the bell is shown.

### Known gaps
- Legal pages are behind the sign-in gate (`AuthGate` wraps all routes).
- Notification panel has no exit animation (unmounted on close).
- Mobile layout not audited on real devices; not yet built with Docker.

## [0.2.0] - 2026-11-08 - `32a0fa8` Update Eligibility Feature

### Added
- Smart Meter (SMR) eligibility checking per account
  (`POST /api/accounts/{account}/eligibility`), with `is_tagged_smr`,
  `smr_eligibility`, `eligibility_checked_at`, bill-owner opt-in flags on the
  `Account` model and `Account` type.
- Usage and dashboard pages surface "Standard Meter" explanations and link to
  Settings to check meter status.
- Tests: `backend/tests/test_eligibility.py` (updated), and
  `backend/tests/test_sync_service.py` (+42 lines).

### Changed
- `backend/app/routes/accounts.py`: eligibility flow reworked (71 lines).
- `backend/app/services/mytnb.py`: small client change (7 lines).
- Settings page: eligibility section (+61 lines).
- Overview, Bills, Usage pages: SMR status messaging.
- `AccountSelector` component updated.
- `README.md` updated (2 lines).

## [0.1.2] - 2026-11-07 - `68c8de1` Update CI/CD yaml

### Fixed
- `backend/tests/test_auth_sessions.py` adjusted (+9/−1) to match the CI/CD
  test run.

## [0.1.1] - 2026-11-07 - `7f6c082` Add CI/CD pipeline flow

### Added
- `.github/workflows/ci-cd.yml`: CI/CD pipeline (124 lines).
- README section describing the pipeline (73 lines).

## [0.1.0] - 2026-11-07 - `71d3367` MyTNB-PD Project Release

### Added
- Initial release: FastAPI backend (auth sessions, accounts, usage, scheduler,
  myTNB client service, SQLModel database with migrations) and Next.js 15
  frontend (Overview, Usage, Bills, Settings; dark mode; exports to
  CSV/XLSX/PDF/DOCX).
- Docker and docker-compose files, backend and frontend Dockerfiles.
- Backend tests: auth sessions, database migrations, eligibility, sync service.
- MIT licence.
