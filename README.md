# LiquidMail

LiquidMail is a cross-platform desktop email client MVP for Windows and macOS.

## Stack

- Electron
- React + TypeScript + Vite
- Tailwind CSS with shadcn/ui-style primitives
- Zustand
- SQLite local persistence with JSON fallback
- IMAP/SMTP service boundaries
- electron-builder

## Run

```bash
npm install
npm run dev
```

## Scripts

```bash
npm run dev        # start Electron + Vite in development
npm run build      # typecheck and build
npm run lint       # run ESLint
npm run typecheck  # TypeScript only
npm run package    # build installers with electron-builder
```

## Architecture

```text
src/
  main/
    index.ts
    ipc/
    mail/
    db/
      repositories/
    security/
  preload/
  renderer/
    app/
    components/
    features/
    store/
    styles/
    lib/
  shared/
    types/
    schemas/
```

The renderer never uses Node.js APIs directly. Mail, storage, credentials, and future sync jobs live in the Electron main process and are exposed through typed preload IPC contracts.

Passwords are stored through Electron `safeStorage` when encryption is available. Accounts, folders, messages, and sync state are persisted through SQLite repositories in the Electron main process, with a JSON fallback if the native SQLite module is unavailable.

SQLite schema changes are applied through numbered migrations in `src/main/db/migrations.ts`. Message HTML is sanitized with DOMPurify before rendering in the reader pane. Renderer responses receive CSP, `nosniff`, and referrer-policy headers from the main process; development mode permits Vite-only inline/eval behavior, while packaged builds use a stricter script policy.

The renderer still uses `contextIsolation: true` and `nodeIntegration: false`. Electron `sandbox` is currently disabled because the ESM preload emitted by the current build config is not compatible with sandboxed preload execution; switching preload output to CommonJS is tracked as production hardening work.

## MVP Features

- Liquid Glass three-pane mail UI
- Mock mailbox with folders and messages
- Folder switching
- Message preview and body loading through IPC
- Compose window with SMTP service boundary
- Manual account form with local mock save
- Light and dark theme
- Toast notifications
- Settings and account management surface
- SQLite-backed local data model
- Versioned SQLite migrations
- CSP security headers and DOMPurify message sanitization
- electron-builder configuration for macOS and Windows

## Real Mail Integration

`src/main/mail/imapClient.ts` and `src/main/mail/smtpClient.ts` are the integration points. Demo accounts using `example.com` intentionally stay in mock mode. Real IMAP/SMTP accounts can sync through the main process once provider-specific behavior, OAuth/app-password UX, and robust error handling are completed.
