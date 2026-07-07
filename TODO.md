# LiquidMail Production TODO

## Mail Sync

- Implement incremental IMAP sync with UID validity, modseq, and folder cursors.
- Fetch message bodies lazily and cache sanitized HTML.
- Add background sync scheduling and cancellation.
- Support attachments and MIME alternatives.
- Add provider presets for common IMAP/SMTP hosts.

## Storage

- Add migration rollback/recovery strategy and migration tests.
- Add full-text search indexes for local message search.
- Add retention and cache size controls.
- Add encrypted metadata strategy where needed.

## Security

- Switch preload output to sandbox-compatible CommonJS and enable Electron renderer sandbox.
- Add CSP tests for dev and packaged builds.
- Add phishing and remote image controls.
- Consider keytar for platform credential vault integration.

## UX

- Add onboarding welcome screen before first account.
- Add compact responsive mode for narrow windows.
- Add keyboard shortcuts.
- Add unread/star/archive/delete actions.
- Add draft persistence.

## Quality

- Add unit tests for repositories and IPC handlers.
- Add Playwright smoke tests for renderer flows.
- Add CI for typecheck, lint, and packaging dry runs.
- Add crash reporting and structured logs.

## Packaging

- Add app icons and notarization/signing configuration.
- Add auto-update channel.
- Verify Windows NSIS and macOS DMG builds on target platforms.
