# Source and contributing

Source: [Kraksz/AstralSQL](https://github.com/Kraksz/AstralSQL).

For browser examples and interface work you only need Git, Node.js 24 and npm.

```sh
git clone https://github.com/Kraksz/AstralSQL.git
cd AstralSQL
npm ci
npm test
npm run dev
```

Open http://127.0.0.1:1420 and try the built-in SQLite examples. The
[first contribution guide](https://github.com/Kraksz/AstralSQL/blob/main/CONTRIBUTING.md)
explains how to add a query, test it and submit it for review.

For the desktop app, install Rust and [Tauri's platform prerequisites](https://v2.tauri.app/start/prerequisites/),
then run `npm run desktop`. For the site, build the root
frontend, run `npm run website:sync`, then install and run `website/` separately.

Read CONTRIBUTING.md and SECURITY.md in the repository root. Report bugs with
reproduction steps, OS, app version, engine, and a sanitized error. Do not include
passwords or private database content in issues.

## Publish this handbook with GitBook

The root `.gitbook.yaml` points to this Markdown handbook. In your GitBook
workspace, enable Git Sync, select this repository and branch, and import from GitHub.
Review the imported pages before publishing. This configuration does not create a
GitBook account or publish a GitBook-hosted URL automatically.

[GitBook Git Sync documentation](https://gitbook.com/docs/getting-started/git-sync).
