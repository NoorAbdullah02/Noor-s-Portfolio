# ☁️ Noor Drive — Personal Multi-Platform Cloud Vault

> Free personal cloud storage that uses Telegram as the storage backend — so the server keeps **zero bytes on disk**.

[![Live Web App](https://img.shields.io/badge/Live-drive.noor.is--a.dev-4F46E5?style=for-the-badge&logo=googlechrome&logoColor=white)](https://drive.noor.is-a.dev)
[![Release](https://img.shields.io/badge/Release-v1.0.72-7C3AED?style=for-the-badge&logo=github&logoColor=white)](https://github.com/NoorAbdullah02/open-cloud-vault/releases/latest)
[![License](https://img.shields.io/badge/License-MIT-blue?style=for-the-badge)](LICENSE)

**[Live app](https://drive.noor.is-a.dev)** · **[Download for Windows / macOS / Linux / Android](https://github.com/NoorAbdullah02/open-cloud-vault/releases/latest)**

## The problem

Google Drive gives you 15 GB free — and then asks you to trust a third party with every file you own. I wanted my own drive: my files, my rules, no monthly bill and no server disk to run out of.

## What I built

- **Next.js 15 web app** — upload, browse, preview and share files from the browser.
- **Flutter Android client** — the same vault on a phone, with biometric unlock.
- **Desktop builds** — Windows installer + portable, macOS universal DMG, Ubuntu `.deb` / `.tar.gz`.
- **Telegram MTProto as the storage layer** — files are streamed to Telegram instead of a server disk, so hosting stays free.
- **Zero-install WebDAV mount** — mount the vault as a network drive.
- **Stateless deployment** — Neon serverless PostgreSQL for metadata; no file system to back up.

## Results

- Running in production at **drive.noor.is-a.dev** on a custom domain.
- **70+ releases** shipped across web, Android and three desktop platforms.
- Server disk usage: **0 MB** for user files.
- MIT licensed — the whole stack is inspectable.

## Stack

`Next.js 15.5` · `TypeScript` · `Flutter 3.27` · `NestJS 10.4` · `PostgreSQL (Neon)` · `Telegram MTProto` · `Three.js` · `Cloudflare`

## Run it locally

```bash
git clone https://github.com/NoorAbdullah02/open-cloud-vault.git
cd open-cloud-vault
# follow the setup guide in the repo (Telegram API ID + DATABASE_URL)
```

Full setup, environment variables and architecture notes are in the repository README.
