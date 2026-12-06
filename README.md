# `$ dnf whatsnew` 🎩

> What's new in each **RHEL** and **OpenShift** release, why it matters, and how to switch it on.

🔗 **Live demo: [dnfwhatsnew.graa.dev](https://dnfwhatsnew.graa.dev)** · 📡 [RSS](https://dnfwhatsnew.graa.dev/feed.xml) · 🧩 [JSON API](https://dnfwhatsnew.graa.dev/api.html) · 📝 [Changelog](CHANGELOG.md)

## ✨ Features

- 🎞️ **Slideshow per release**: RHEL 10 · 9 · 8, OpenShift 4.13 → 5.0, OpenShift Virtualization
- 🛠️ **Enable it**: shell, Ansible or YAML snippet for each headline feature
- 🏷️ **Badges & sources**: GA / Tech Preview, area, and a source link on everything
- 📋 **"Also in"**: secondary changes labelled Enhancement, Security, Bug fix, Deprecated…
- 🗓️ **Timeline**: every release back to Red Hat Linux 1.0, with an end-of-life toggle and a **Support** view showing where each version is in its life cycle
- 🧭 **Upgrade planner**: pick two versions and see what's removed, deprecated and new in between, with an animated gist of the upgrade (Leapp across RHEL majors, OpenShift and OpenShift Virtualization updates) linking to Red Hat's guides
- 🪦 **Deprecations**: everything deprecated or removed, newest first, with what to use instead; a deprecation and its later removal share one row
- 🔴 **New since your last visit**: unseen releases are marked on the strip, tabs and timeline, remembered in your browser only
- 🟢 **Freshness at a glance**: the footer says when the release-watch pipeline last checked for new releases (green within a week)
- 🔍 **Search**: press <kbd>/</kbd> or <kbd>Ctrl</kbd>/<kbd>⌘</kbd> <kbd>K</kbd>, then <kbd>↑</kbd> <kbd>↓</kbd> <kbd>Enter</kbd>
- 🔗 **Share links**: every release has its own page (`/r/rhel10/10.1.html`) with its own link-preview card, and a Copy link button on its cover slide
- 📡 **Feeds & API**: RSS, JSON Feed and a static JSON API
- ⌨️ **Keyboard**: <kbd>←</kbd> <kbd>→</kbd> slides, <kbd>[</kbd> <kbd>]</kbd> releases

## 🚀 Run it

**Container** (Podman or Docker, rootless, port 8080):

```sh
podman run -d -p 8080:8080 -e SITE_URL=http://localhost:8080 ghcr.io/erikgraa/dnf-whatsnew:stable
# or: docker run …  /  podman compose up -d  /  docker compose up -d
```

| Tag | What you get |
| --- | --- |
| `stable` | 🟢 Latest full release |
| `latest` | 🟡 Newest release, including release candidates |
| `0.9.0`, `0.9` | 📌 A pinned version |
| `edge` | 🧪 Every push to `main` |

Set `SITE_URL` to your deployment's base URL to update links in pages, feeds and the API. Keep `http://localhost:8080` for local use.

**Locally** (Node 20+, no dependencies):

```sh
npm run build   # validate data.js, then generate feeds, API and version.js
npm run serve   # http://localhost:8080
npm run og      # optional: re-render og/*.png link previews (needs Chrome or Edge)
```

## 🔄 Staying up to date

| Workflow | Does |
| --- | --- |
| `watch-upstream` | 🕵️ Daily: checks [endoflife.date](https://endoflife.date) and opens an issue for each RHEL/OpenShift release not on the site. Also refreshes the support dates in `lifecycle.js` and opens a PR when they change. Weekly: checks that source links still resolve |
| `ci` | ✅ Validates data, builds feeds, smoke-tests the container, and checks every Shell, Ansible and YAML snippet (`bash -n`, ShellCheck, yamllint, `ansible-playbook --syntax-check`; run the first locally with `npm run check-snippets`) |
| `pages` | 🌍 Deploys to GitHub Pages on push to `main` |
| `release` | 📦 Tag `vX.Y.Z` → multi-arch image on GHCR + GitHub release |

🤖 Optional: add a `COPILOT_ASSIGN_TOKEN` secret and new-release issues are assigned to the Copilot coding agent, which drafts the content as a PR. A human checks facts and sources before merging.

## 🧱 Layout

```
data.js            all content (releases, features, "Also in", tidbits, history)
app.js, timeline.js, search.js
tools/             validate.js · build-feeds.js · check-upstream.js · update-lifecycle.js · build-og.js
Containerfile      UBI 9 nginx, rootless, CORS on /api and feeds
```

## 📝 Releasing

1. Bump `version` in `package.json` and move the `Unreleased` notes in [CHANGELOG.md](CHANGELOG.md) under the new version.
2. Merge to `main`, then `git tag vX.Y.Z && git push --tags`. The GitHub release uses that changelog section as its notes.

---

⚠️ Unofficial community summary: always check the linked sources. Red Hat, RHEL and OpenShift are trademarks of Red Hat, Inc.
