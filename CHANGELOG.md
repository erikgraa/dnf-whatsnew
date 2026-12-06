# Changelog

All notable changes to **dnf whatsnew** are documented here.
The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and the project uses [Semantic Versioning](https://semver.org/).

## [Unreleased]

### Added

- 🧭 **The gist of an OpenShift update** and **of an OpenShift Virtualization update** in the upgrade planner, next to the existing Leapp walkthrough: animated, clearly labelled mock terminals covering planning the path (Update Graph and channel), preparing (cluster health, etcd backup, API removals), starting and monitoring the update (`oc adm upgrade`, `oc adm upgrade status`) and verifying it. For Virtualization: Operator channel and approval, how VMs pick up updates by live migration, the CSV phase and outdated workloads. Each stage links to Red Hat's update guide for the target release, with the EUS and 4.x → 5.0 cases called out.
- 🔗 Every release's cover slide links to the planner: **Plan an update to 4.18 →** (or **Plan an upgrade to 10.1 →**), starting from the newest earlier release that had shipped by then.

## [0.9.0] - 2026-12-06

### Security

- 🛡️ The container sends security headers on every response (Content-Security-Policy with `script-src 'self'`, X-Content-Type-Options, Referrer-Policy, X-Frame-Options, Permissions-Policy), including the API and feeds, and no longer advertises the nginx version. The four inline scripts moved into `api.js` and `redirect.js` so the policy needs no `unsafe-inline` for scripts.
- 🔒 `start.sh` only accepts a plain `http(s)://` `SITE_URL` (letters, digits and `. : / _ ~ % -`) and stops with a clear message otherwise; the URLs it replaces are regex-escaped, so a dot no longer matches any character.

### Added

- 🧭 **Upgrade planner** (`upgrade.html`): pick two RHEL, OpenShift or OpenShift Virtualization versions and see every release in between, with removals and deprecations first, then security changes, new features (filterable by area) and other changes. RHEL upgrades across major versions show the Leapp steps. Shareable as `upgrade.html#from=rhel8/8.10&to=rhel10/10.1`.
- 🎬 **The gist of a Leapp upgrade**: when a RHEL upgrade crosses a major version, the planner shows an animated, clearly labelled mock terminal of the five stages (prepare, pre-upgrade report, fix inhibitors, upgrade, verify), each linking to Red Hat's official upgrade guide.
- 🔗 **Share links with their own previews**: every release has a page at `/r/<product>/<version>.html` with its own title, description and preview card (rendered during the Pages deploy), which opens the slides. Cover slides have a Copy link button (the share sheet on phones). Feeds link to these pages, and the API adds `share_url` next to `url`.
- 🪦 **Deprecations page** (`deprecations.html`): every deprecated or removed item for RHEL, OpenShift and OpenShift Virtualization, newest first, with search, area filters and an “I'm on version…” filter that hides what's already gone. A deprecation and its later removal show as one row.
- 📚 34 sourced removals backfilled from Red Hat's *Considerations in adopting RHEL 9* and *RHEL 10* guides (16 for 9.0, 18 for 10.0), so the upgrade planner's Removed list covers the major-version jumps. Items can carry a `replacement` (shown as “Use instead”) and an `id` that links a deprecation to its removal; the validator checks both.
- 📝 New-release issues ask for every notable item from the release notes' deprecated and removed chapters.
- 🧪 CI checks every Shell, Ansible and YAML snippet: `bash -n`, ShellCheck, yamllint and `ansible-playbook --syntax-check`, with failures named after the release and slide. `npm run check-snippets` runs the shell part locally.
- 💡 19 more sourced tidbits (75 in all, 14–16 per product): RHEL 8, 9 and 10 changes from Red Hat's *Considerations in adopting* guides, plus OpenShift and OpenShift Virtualization facts from their release notes.
- 🔴 **New since your last visit**: releases you haven't seen get a red dot on the release strip, their product tab and timeline cards (“New”), and the hero lists them with a “Mark all as seen” link. A release counts as seen once its slides have been on screen for a moment. It tracks which releases you've seen rather than a date, so releases added to the site after their release date still show. Remembered in this browser only; nothing on a first visit, and nothing if storage is blocked.
- ✍️ A link to the author's blog, [blog.graa.dev](https://blog.graa.dev), in the footer.
- 🟢 The footer shows whether the site is being kept up to date: green **Up to date** when the release-watch pipeline checked for new releases within the last week (amber **Not checked lately** otherwise), with when it was checked on hover and a link to its runs. The site now redeploys after each successful pipeline run. Copies the pipeline doesn't check, like a local build or the container, show their build date instead. The version number sits in a box.

### Changed

- 📐 Tighter layout: the hero lines up with the content column, sections sit closer together, and on phones the stats are a 2×2 grid, the RHEL 10 / 9 / 8 tabs stay on one line and the top bar fades to show it scrolls.
- 🏷️ Feature status is always `GA` or `Tech Preview` (no more `TP`), in the API, feeds and search. The validator rejects anything else.
- 🖼️ New logo, **Prompt Point One** (`>.1`): a shell prompt and “.1”, with the red dot as both the “new” badge and the decimal point of a minor release. A simplified `>.` version is used as the favicon, and a light version in the light theme. Link-preview images re-rendered.
- 💡 Tidbits follow the selected version: switching between RHEL 10, 9 and 8 (or OpenShift and OpenShift Virtualization) shows tidbits for that product. Search results link straight to the right set. Two new OpenShift Virtualization tidbits.
- 🏷️ RHEL codenames (Coughlan, Plow, Ootpa…) are shown on the releases page and on every timeline card.
- 🛟 Timeline **Support** view: full support, maintenance and ELS/EUS bars for RHEL 8–10 and OpenShift, with a "today" line and status per version. Dates come from endoflife.date, refreshed daily by a PR.
- 📋 API examples each have a Copy button.
- 🔗 "Also in" sources are a small link icon instead of a labelled chip; hover to see the source name.
- 🔀 Tidbits appear in random order, six at a time, with a button to deal another set.
- 🤖 A weekly pipeline job asks the Copilot coding agent for more sourced tidbits when a product has fewer than 10, aiming for 10–20. New-release issues also ask for 2–3 tidbits. The validator checks tidbit fields and duplicate titles.
- 🏷️ Every feature has a GA or Tech Preview status, checked against its release notes: all 45 OpenShift Virtualization features (43 GA; the OCI, GCP and IBM Z previews in 4.18 are Tech Preview) and RHEL 10's command-line assistant (GA). The validator now requires a status.
- 🪦 OpenShift Virtualization 5.0's “RHEL 7 and RHEL 8 machine types deprecated” moved from a feature slide to a Deprecated “Also in” item, so it shows on the deprecations page and in the upgrade planner.

### Fixed

- 🧭 The page no longer jumps past the hero on first load (the release strip scrolled the whole window).
- ♿ Slides that aren't showing are out of the tab order and hidden from screen readers.
- 📋 Copy buttons work on plain-HTTP origins: if the clipboard isn't available, the code is selected and you're asked to press Ctrl/⌘+C.
- 📝 New-release issues have their full checklist again (two unescaped backticks blanked the tidbits line).
- 🔎 The upgrade planner's area filter hides the features it should.
- 🎛️ The header logo has a light-mode version without the dark tile.
- 📋 Snippets that were config files in the Shell tab (Podman Quadlet in 8.8, an Image Builder blueprint in 8.5, `cockpit.conf` in 8.2) now write the file with a heredoc, so they work when pasted into a terminal.
- 🎨 Upgrade planner: area badges use the same style as on the slides instead of the grey used for “Removed”.
- 🧭 The “Show older” toggle no longer shows in the timeline's Support view, and Tidbits is in the nav on every page.
- ⌨️ Every tab group (RHEL 10/9/8, the release strip, Shell/Ansible/YAML, the timeline's family and view switches) works with the keyboard: arrow keys and Home/End move between tabs, only the selected tab is in the Tab order, and arrows inside a tab group no longer change slides. Tabs point to what they control (`aria-controls`).
- ⏯️ Slide autoplay pauses while the tab is in the background and resumes when you come back.
- 📋 The API page's Copy buttons work without a clipboard (they select the command instead).
- 🧹 Tidbit emoji are escaped like every other field, and search no longer reads the deprecated `navigator.platform`.
- 🎨 Light theme: the release feature lists, GA/TP badges and source chips are back to dark text with green and amber badges. Removing the quiz styles had left their selectors attached to the red area-badge rule.

### Removed

- 🧠 The quiz. No page showed it any more; its questions, code and styles are gone, and the link-preview card lists the upgrade planner instead.

## [0.7.1] - 2026-12-03

### Changed

- 🎛️ New logo: the Minor Dial, with one tick per minor release, lit as they ship. Used for the favicon, header, feeds and link previews.
- 🏷️ Badges and filter chips are 15% smaller.

### Fixed

- 🧭 The header no longer wraps onto two lines on medium-width windows; on phones the links scroll sideways.

## [0.7.0] - 2026-12-03

### Added

- 🌗 Light mode. The site follows the system colour scheme by default, and a button in the header switches between system, light and dark; the choice is remembered ([#4](https://github.com/erikgraa/dnf-whatsnew/issues/4)).

### Changed

- 🖼️ The home page link preview now covers RHEL and OpenShift, not just RHEL. Preview cards no longer show version numbers, so shared links don't go stale in chat apps that cache previews.

### Fixed

- 🗓️ Timeline: version labels on major and latest releases no longer overlap their markers.

## [0.6.1] - 2026-12-03

### Added

- 🖼️ Link previews: Open Graph and Twitter card tags on every page, with a 1200×630 preview image per page. `npm run og` renders the images, and the Pages deploy re-renders them so they show the latest versions.

### Fixed

- 📦 `SITE_URL` now also rewrites the page links, including canonical and preview image URLs.
- 📦 The container no longer exits when `SITE_URL` is set on a read-only filesystem; it logs a warning instead. `compose.yaml` no longer runs read-only, so `SITE_URL` works there.

## [0.6.0] - 2026-12-03

First public release. 🎉

### Added

- 🎞️ Release slideshows for RHEL 10, 9 and 8, OpenShift 4.13 → 5.0 and OpenShift Virtualization. Each headline feature explains why it matters and shows how to enable it with shell, Ansible or YAML.
- 🏷️ Badges (GA, Tech Preview, area) and a source link on every feature.
- 📋 "Also in" lists of secondary changes, labelled Enhancement, Security, Bug fix, Version update, Tech Preview, Deprecated or Removed.
- 🧠 Tidbits and a quiz.
- 🗓️ Timeline page covering every release back to Red Hat Linux 0.9, with lane chart highlights and a toggle for end-of-life releases.
- 🔍 Search palette: <kbd>/</kbd> or <kbd>Ctrl</kbd>/<kbd>⌘</kbd> <kbd>K</kbd>, with deep links to releases and slides.
- 📡 RSS 2.0, JSON Feed 1.1, per-product feeds and a static JSON API (`/api/v1/`), plus an API docs page.
- 📦 Rootless UBI 9 nginx container image (amd64 and arm64) with `X.Y.Z`, `X.Y`, `stable`, `latest` and `edge` tags. `SITE_URL` rewrites feed links at startup.
- 🔄 CI, GitHub Pages deploy, image release workflow, and a daily upstream watcher that opens an issue for each new RHEL or OpenShift release.

[Unreleased]: https://github.com/erikgraa/dnf-whatsnew/compare/v0.9.0...HEAD
[0.9.0]: https://github.com/erikgraa/dnf-whatsnew/compare/v0.7.1...v0.9.0
[0.7.1]: https://github.com/erikgraa/dnf-whatsnew/compare/v0.7.0...v0.7.1
[0.7.0]: https://github.com/erikgraa/dnf-whatsnew/compare/v0.6.1...v0.7.0
[0.6.1]: https://github.com/erikgraa/dnf-whatsnew/compare/v0.6.0...v0.6.1
[0.6.0]: https://github.com/erikgraa/dnf-whatsnew/releases/tag/v0.6.0
