# Release Notes

## 24.0.0 — 2026-12-21

### Changed

- Updated shared dependencies to 24.0.0.

### Fixed

- Correct API permission checks for cache operations.
- Stop OAuth inventory requests when an uncounted page repeats.
- Preserve extension destinations after a failed copy.
- Find browsers in quoted Windows PATH entries.

## 21.0.0 — 2026-12-18

### Changed

- Updated shared dependencies to 21.0.0.
- Updated CSS tooling dependencies to address audit findings.

### Fixed

- Check OAuth scopes for API requests and read every inventory and audit page.
- Preserve distinct certificate pack statuses for each host.
- Reject unsafe API paths, account IDs, and extension links.
- Respect quiet mode for version output.
- Open the OAuth browser without a shell on Windows.
- Preserve saved credentials when the profile file cannot be written.
- Validate installed extension manifests before upgrades.
- Restore startup for the OAuth web preview.

## 20.1.0 — 2026-12-17

### Changed

- Updated the shared runtime dependency to 20.1.0.

### Fixed

- Respect `--quiet` for JSON and template output.

## 19.2.0 — 2026-12-16

### Changed

- Require true values for explicit force confirmation and reject invalid force or dry-run values.

### Fixed

- Preserve saved OAuth profiles when refresh fails and report failures to save refreshed credentials.
- Read every DNS page before calculating a diff.
- Compare MX preference and structured DNS data when calculating a diff.

## 19.0.0 — 2026-12-13

### Changed

- Updated the package description and keywords to the approved metadata.
- Changed the OAuth callback port range from 1120 through 1124 to 2040 through 2044 and set the preview port to 2040.
- Set custom OAuth clients to accept callback ports 2040 through 2044.
- Removed the obsolete Operations section from the README.

## 15.1.0 — 2026-11-05

### Added

- Added cursor pagination and a `--per-page` option for list items.

### Changed

- Set the package version to 15.1.0 and updated `@eliware/test`, Fastify, and webpack-cli.
- Updated command documentation, generated references, and shell completions for list-item pagination.
- Refactored update notices, OAuth server shutdown, and credential refresh into focused modules.
- Simplified repository guidance and corrected the OAuth route list in the README.
- Reduced repeated CLI tests and removed duplicate token account selection coverage.

### Fixed

- Added command-specific help with syntax, required arguments, options, defaults, and safety rules.

## 15.0.1 — 2026-10-28

### Added

- Added complete user guides for setup, commands, configuration, OAuth scopes, extensions, output, and web previews.
- Added generated command references and shell completions.
- Added a Fastify web preview, Webpack bundles, Puppeteer screenshots, and Lighthouse checks for OAuth pages.

### Changed

- Aligned package metadata, repository specifications, and workflows with Eliware Test 15.
- Updated `@eliware/common`, `@eliware/test`, Puppeteer, Webpack, and all other outdated dependencies.
- Restructured CLI, authentication, OAuth, DNS, extension, output, and web code into focused modules with matching tests.
- Standardized browser validation and web tooling with port 1120.
- Simplified repository guidance and aligned CI, npm, and Knit workflows with current conventions.

### Fixed

- Mapped GET requests to the cache endpoint to the cache read permission.
- Removed saved credentials when login profile storage fails.
- Staged extension installs and rejected existing symbolic-link destinations.
- Enforced token input limits and terminal cancellation for hidden input.
- Compressed OAuth assets only when gzip has a valid positive quality value.
- Documented body and confirmation rules for direct API requests.
- Treated `--dry-run=false` as a real write request across command handlers.
- Served the OAuth picker source modules with paths that preserve their relative imports.
- Reported OAuth server factory errors and retried ports only after listen errors.
- Fixed API path traversal checks, account token verification paths, health check deletion, alias resolution, and Unicode token editing.
- Fixed OAuth, extension upgrade cleanup, account output, and browser page behavior.
- Fixed command references and end-user documentation.
- Allowed DNS deletion previews without `--force` and kept extension backup paths after failed backup moves.
- Clarified that the OAuth success page confirms read access for the selected scopes.
- Validated action names before showing action help and rejected API paths with nested traversal encoding.
- Listed the API `--method` option in generated command references and shell completions.
- Rejected OAuth callbacks without an authorization code and retained profiles after keychain deletion errors.
- Allowed health, list, and list item deletion previews without `--force`.
- Enabled local OAuth profile listing and selection when credential storage is unavailable.
- Removed duplicate current DNS records during desired-state updates and bounded DNS summary requests to five zones at a time.
- Followed Cloudflare pagination metadata when pages contain fewer than the requested records.
- Required at least one supported criterion before sending a cache removal request.
- Rejected extension installs when the filesystem cannot verify that the source contains no symbolic links.
- Accepted Ctrl-H as a backspace key during hidden API token entry.
- Documented the OAuth routes and public image assets in the README.
- Made extension path tests pass on Windows and other platforms.

## 12.0.1 — 2026-10-14

### Fixed

- Fixed update checks and install instructions to use the scoped `@eliware/cfhub` package.

## 12.0.0 — 2026-10-14

### Added

- Added commands for Cloudflare account services, audit reports, inventory, health checks, cache, SSL, certificates, and load balancing.
- Added commands for Tunnels, Workers, Pages, R2, D1, Queues, Stream, Images, Workers AI, and Access.
- Added a direct API command with request bodies, pagination, JSON selection, and templates.
- Added command aliases, profiles, settings, and local extension management.
- Added OAuth scope selection, browser pages, account summaries, profile management, and token refresh support.
- Added credential storage through the operating system keychain or private files.
- Added user guides, OAuth assets, browser checks, and test fixtures for source modules.

### Changed

- Published the package as `@eliware/cfhub` with `@eliware/common` and `@eliware/test`.
- Required Node.js 26 and aligned package metadata with Eliware Convention 12.
- Reorganized command, OAuth, output, and web code into focused modules with matching tests.
- Moved build, test, and live-check tools into `bin/` and `test-fixtures/`.
- Added CI validation, tagged-release publishing, and deployment workflows.
- Changed the license from ISC to MIT.

### Fixed

- Fixed OAuth profile selection, scope checks, callback handling, token refresh, and local login pages.
- Fixed API pagination, dry-run behavior, command validation, and destructive-action checks.
- Fixed extension source checks, path validation, upgrades, and build error reports.
- Fixed account inventory limits and zone reports for clients without generic API methods.
- Fixed DNS writes, OAuth forms, browser launch, and web asset loading.

## 1.0.5 — 2026-08-19

### Fixed

- Fixed empty OAuth release bundles by configuring webpack output as ES modules.

## 1.0.4 — 2026-08-19

### Added

- Added Cloudflare Account API token setup guidance.
- Added dry-run checks for real-token reads and write previews.

### Changed

- Moved resource operations to verified Cloudflare API endpoints.
- Updated Cloudflare, build, lint, and browser-test dependencies.

## 1.0.3 — 2026-08-15

### Added

- Added OAuth browser checks with Lighthouse and screenshot reports.

### Changed

- Updated project branding and links from `cf` to `cfhub`.
- Improved OAuth layout, styles, compression, caching, and asset versioning.

## 1.0.2 — 2026-08-14

### Added

- Added optional OAuth `offline_access` support.
- Added storage for OAuth refresh tokens and expiry data.

### Changed

- Improved session controls and the OAuth picker layout.
- Updated Puppeteer to 25.7.0.
