<p align="center">
  <img src="./public/app-logo.png?raw=true&v=3" alt="Aurales" width="128" />
</p>

<h1 align="center">Aurales</h1>

<p align="center">
  <strong>A media hub for desktop and web: discovery, streaming and watch tracking with native playback on supported desktops.</strong>
</p>

<p align="center">
  Browse movies, series and anime, connect your services, install Stremio addons and play through native mpv on supported desktops or the browser player on web.
</p>

<p align="center">
  <a href="https://github.com/Febsho/Aurales/releases/latest">
    <img src="https://img.shields.io/badge/Download-v0.6.1-ffffff?style=for-the-badge&logo=github&logoColor=black" alt="Download Aurales" />
  </a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Windows-supported-0078D4?style=flat-square&logo=windows" alt="Windows" />
  <img src="https://img.shields.io/badge/Linux-supported-FCC624?style=flat-square&logo=linux&logoColor=black" alt="Linux" />
  <img src="https://img.shields.io/badge/Tauri-2-24C8DB?style=flat-square&logo=tauri&logoColor=white" alt="Tauri 2" />
  <img src="https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=black" alt="React 19" />
  <img src="https://img.shields.io/badge/Rust-Core-000000?style=flat-square&logo=rust" alt="Rust" />
  <img src="https://img.shields.io/badge/Player-mpv-691F74?style=flat-square" alt="mpv" />
  <img src="https://img.shields.io/badge/License-MIT-green?style=flat-square" alt="MIT License" />
</p>

<br>

<p align="center">
  <img src="./public/screenshots/home.png" alt="Aurales Home" width="95%" />
</p>

<p align="center">
  <em>Your movies, shows, anime, watch history, recommendations and playback in one place.</em>
</p>

---

## What is Aurales?

Aurales is a cross-platform media application built around a simple idea:

**finding something to watch, playing it and keeping track of it should happen in one app.**

It combines metadata, discovery, watch tracking, Stremio-compatible addons and connected services in one shared application. Windows and Linux use native mpv playback; macOS and browser/PWA builds use the shared HTML video player where browser support allows.

Aurales keeps the same interface and data contracts across desktop and web, with browser playback subject to each device's codec, CORS and media-provider support.

---

## Everything in one place

<table>
<tr>
<td width="33%" align="center">

### Discover

Movies, series and anime from multiple metadata providers, recommendation engines, catalogs and connected services.

</td>
<td width="33%" align="center">

### Watch

Choose a stream and play through native **mpv** with hardware acceleration on Windows/Linux, or the shared browser player on macOS and web.

</td>
<td width="33%" align="center">

### Sync

Keep progress, history, watchlists and watched states connected across your tracking services.

</td>
</tr>
</table>

---

# Discover what to watch

<p align="center">
  <img src="./public/screenshots/trending.png" alt="Aurales Trending" width="95%" />
</p>

Aurales combines several ways of discovering content instead of forcing everything into one recommendation source.

Browse:

* Home
* Trending
* Upcoming releases
* Movies
* Series
* Anime
* Provider catalogs
* Stremio addon catalogs
* Personal lists
* Smart collections

Discover can filter titles using characteristics such as:

* Genre
* Mood
* Rating
* Release year
* Runtime
* Streaming service
* Media type
* Personal taste

Search can use metadata from sources including:

**TMDB · TheTVDB · Trakt · MDBList · TVmaze · Cinemeta · MAL / Jikan**

Installed addon catalogs can also participate in search.

### Optional AI Search

Connect OpenRouter and search using natural language.

For example:

```text
dark sci-fi movies from the last 10 years
```

or:

```text
something similar to Severance but more mysterious
```

---

# A cinematic Home experience

<p align="center">
  <img src="./public/screenshots/home-trending.png" alt="Aurales Home and Trending" width="95%" />
</p>

Home is built from configurable shelves rather than a fixed catalog.

Shelves can include:

* Continue Watching
* Trending
* Upcoming releases
* Local watchlists
* Provider lists
* Stremio addon catalogs
* Smart collections
* Custom content sources

Shelves can be reordered and displayed using different layouts including:

* Poster
* Landscape
* Compact
* Continue Watching

Aurales keeps already-loaded Home content available during the session so normal navigation does not constantly destroy and reload the interface.

---

# Rich title pages

<p align="center">
  <img src="./public/screenshots/title-details.png" alt="Aurales Title Details" width="95%" />
</p>

Title pages bring together the information needed before pressing Play.

Depending on available metadata, Aurales can show:

* Synopsis
* Ratings
* Runtime
* Genres
* Release information
* Cast
* Seasons
* Episodes
* Watch state
* Playback progress
* Connected-service status
* Available streams
* Related metadata

Recently resolved details are cached during the session for faster repeat visits.

Aurales composes poster artwork in the app from your catalog and connected metadata sources, with persistent image caching for faster repeat visits. Title logos, ratings, watch status, and progress stay as separate layers so posters do not depend on an external composed-poster service.

---

# Series & Anime

<p align="center">
  <img src="./public/screenshots/episodes.png" alt="Aurales Episodes" width="95%" />
</p>

Series and anime receive dedicated season and episode handling.

Aurales supports:

* Season browsing
* Episode progress
* Watched indicators
* Resume state
* Specials
* OVAs
* Unaired episodes
* Provider-specific anime structures

Anime can be matched across services including:

**AniList · MyAnimeList · TMDB · TheTVDB · SIMKL · Trakt**

Aurales normalizes these different metadata structures so the same anime does not have to behave like a completely different title depending on the provider.

---

# Native mpv playback

<p align="center">
  <img src="./public/screenshots/playback.png" alt="Aurales Player" width="95%" />
</p>

Aurales uses **mpv / libmpv** for native media playback rather than relying on browser video playback.

The player supports:

* Hardware accelerated decoding
* High-quality video playback
* Multiple audio tracks
* Multiple subtitle tracks
* External subtitles
* Embedded subtitles
* Resume playback
* Playback progress
* Stream fallback
* Stream health tracking
* Timeline previews
* Intro skipping
* Recap skipping
* Credit skipping
* Configurable subtitle styling

Aurales can use an embedded player or native mpv playback depending on platform and configuration.

macOS, browser, and PWA builds use Aurales' shared `InAppPlayer` with the
browser's HTML video engine. It supports direct-play media, native HLS where
available, HLS.js on compatible Media Source browsers, stream selection and
fallback, resume/progress, subtitles, language preferences, next episodes,
and Watch Together. Browser codec support and provider CORS, Range, and signed
URL behavior vary by source and device. Embedded mpv tracks, some subtitle
formats, DRM/header-dependent sources, HDR, and Dolby Vision do not have
universal browser support. Aurales only shows PiP/AirPlay controls when the
active browser reports those APIs; Chromecast currently has no receiver
integration.

### Fast track switching

Audio and subtitle preferences can automatically prioritize your preferred languages, while track switching is designed to happen without restarting normal playback.

### Playback recovery

Aurales includes recovery mechanisms for problematic streams and playback states, including stream fallback and player recovery when video output fails.

On the web, direct playback is attempted first. If the browser reports an
unsupported codec/container, a configured Aurales media worker can automatically
prepare a temporary playback copy: first remux without re-encoding, then convert
audio to AAC while copying the original video, and finally convert video to
H.264/AAC when the worker supports it. This does not modify the provider's
original file. Browser-side conversion is not available; this feature requires
the optional self-hosted worker and FFmpeg. It cannot bypass DRM or provider
authorization requirements. See [the media worker deployment guide](docs/media-worker.md).

---

# Stremio addon support

Aurales supports Stremio-compatible addons.

Install addon manifest URLs to provide:

* Streams
* Catalogs
* Metadata
* Subtitles

Multiple providers can contribute streams for the same title.

Aurales can then rank available sources and present them through its stream selector.

Where available, stream information can include:

* Resolution
* Codec
* HDR
* Audio
* Source
* File size
* Provider

You always retain the ability to manually choose a source.

---

# Watch tracking

Connect the services you already use:

| Service          | Watch state | History / Scrobbling | Lists | Progress |
| ---------------- | :---------: | :------------------: | :---: | :------: |
| **Trakt**        |      ✓      |           ✓          |   ✓   |     ✓    |
| **SIMKL**        |      ✓      |           ✓          |   ✓   |     ✓    |
| **AniList**      |      ✓      |           ✓          |   ✓   |     ✓    |
| **MDBList**      |      ✓      |           ✓          |   ✓   |     ✓    |
| **PublicMetaDB** |      ✓      |           ✓          |   ✓   |     ✓    |

Availability depends on the capabilities exposed by each provider.

Aurales can use connected services for:

* Continue Watching
* Watched checkmarks
* Episode progress
* Movie progress
* Playback scrobbling
* Watchlists
* Ratings
* Provider lists

You can control which connected service acts as the primary source for watch information.

---

# Profiles

Aurales supports separate local profiles.

Each profile can keep its own:

* Watch history
* Watchlists
* Continue Watching
* Recommendations
* Home shelves
* Connected services
* Playback preferences
* Subtitle preferences
* Language preferences
* Interface settings

This allows multiple people to use the same installation without mixing their viewing data.

---

# Aurales Sync

Aurales can optionally synchronize supported profile data between devices.

This can include:

* Profiles
* Settings
* Connected-service configuration
* Viewing state
* Application preferences

Local use does not require Aurales Sync.

---

# Watch Together

Aurales includes synchronized remote viewing.

Create a room or join using an invite link.

Each participant can use their own stream while Aurales synchronizes:

* Play
* Pause
* Seeking
* Playback position

Rooms also support chat during playback.

---

# Subtitles

Aurales supports subtitles from:

* Embedded tracks
* Stremio addons
* External subtitle files

Subtitle appearance can be customized with options such as:

* Size
* Position
* Font weight
* Italic
* Outline
* Shadow
* Background
* Color

### Optional AI translation

An OpenRouter model can optionally translate the active subtitle track during playback.

---

# Settings without configuration files

<p align="center">
  <img src="./public/screenshots/settings.png" alt="Aurales Settings" width="95%" />
</p>

Most functionality can be configured directly from the application.

Settings include areas for:

* Profiles
* Connected accounts
* Sync
* Stremio addons
* Servers
* Playback
* Subtitles
* Languages
* Appearance
* Metadata
* Images
* Cache
* Keyboard shortcuts
* Updates

---

# Performance

Aurales combines a React interface with increasingly coarse native Rust operations for expensive work.

The goal is not to move UI code into Rust unnecessarily.

Instead, Rust handles work that benefits from being outside the presentation layer, including areas such as:

```text
Providers
Metadata
Anime mapping
Caching
Streams
Stream ranking
Synchronization
SQLite
Image handling
mpv integration
```

while React remains responsible for:

```text
UI
Navigation
Presentation
Interaction
View state
```

This keeps the interface flexible while reducing expensive cross-process and provider work.

More information is available in [`RUST_CORE_ARCHITECTURE.md`](./RUST_CORE_ARCHITECTURE.md).

---

# Download

The latest release is:

## Aurales v0.6.1

**[Download from GitHub Releases](https://github.com/Febsho/Aurales/releases/latest)**

Available for:

| Platform | Package          |
| -------- | ---------------- |
| Windows  | `.exe` installer |
| Windows  | `.msi`           |
| Linux    | `.AppImage`      |
| Linux    | `.flatpak`       |

---

## Windows

The recommended Windows package is the NSIS installer:

```text
Aurales_0.6.1_x64-setup.exe
```

The MSI package is also available for managed installations.

---

## Linux

### Flatpak

Download:

```text
Aurales_0.6.1_amd64.flatpak
```

Install:

```bash
flatpak install --user ./Aurales_0.6.1_amd64.flatpak
```

Run:

```bash
flatpak run com.aurales.app
```

### AppImage

Download:

```text
Aurales_0.6.1_amd64.AppImage
```

Make it executable:

```bash
chmod +x Aurales_0.6.1_amd64.AppImage
```

Run:

```bash
./Aurales_0.6.1_amd64.AppImage
```

The AppImage bundles the required media components including:

* mpv
* libmpv
* FFmpeg
* yt-dlp

so separate media packages are normally unnecessary.

---




# v0.6.1

Version 0.6.1 improves the responsive poster workflow, Discovery, and mobile web playback.

* Keep poster layout sizing consistent after preference changes, including compact mobile shelves.
* Refresh Discovery recommendations and responsive layouts while preserving item identity across movies and series.
* Improve web playback fallback for media formats that need browser-side conversion.
* Refine settings and artwork handling across desktop and web.

See the full release notes on the **[v0.6.1 release page](https://github.com/Febsho/Aurales/releases/tag/v0.6.1)**.

---

# v0.6.0

Version 0.6.0 brings a major refresh to discovery, artwork, and server integrations.

* Rework Discovery with richer recommendations, continuation shelves, responsive layouts, and personalized feedback.
* Refresh poster cards with improved artwork, episode summaries, progress, and technical badges.
* Expand Jellyfin and WebDAV integrations, watched status synchronization, and profile handling.
* Improve settings, playback behavior, and media metadata enrichment across desktop and web.

See the full release notes on the **[v0.6.0 release page](https://github.com/Febsho/Aurales/releases/tag/v0.6.0)**.

---

# v0.5.5

Version 0.5.5 improves mobile web playback reliability and refines Discovery.

* Improve HLS playback and track selection on mobile Safari, including subtitle handling and recovery after playback errors.
* Detect unsupported mobile codecs and containers earlier, then automatically use compatible media conversion profiles when needed.
* Improve playback recovery controls and report media source access failures more clearly.
* Refine the desktop Discovery layout, artwork, and recommendation shelves.

See the full release notes on the **[v0.5.5 release page](https://github.com/Febsho/Aurales/releases/tag/v0.5.5)**.

---

# v0.5.3

Version 0.5.3 improves discovery, playback and server integrations across desktop and web.

* Add Jellyfin and WebDAV server integrations and improve media worker compatibility.
* Refine discovery recommendations, responsive layouts, context menus and playback handling.
* Ship desktop installers for Windows and Linux, including AppImage and Flatpak packages.

See the full release notes on the **[v0.5.3 release page](https://github.com/Febsho/Aurales/releases/tag/v0.5.3)**.

---

# v0.5.2

Version 0.5.2 improves Linux stream startup and playback stability.

* Use hardware decoding with system-memory copies to avoid green-purple frames and dropped video caused by GPU interop.
* Let mpv select direct rendering for the active video output.

See the full release notes on the **[v0.5.2 release page](https://github.com/Febsho/Aurales/releases/tag/v0.5.2)**.

---

# v0.5.1

Version 0.5.1 fixes Linux playback that could continue audio while the video frame stopped updating.

* Keep the libmpv event loop from holding the renderer and seek-command lock during long waits.
* Poll briefly and yield between empty event polls so video frames and timeline seeks remain responsive.

See the full release notes on the **[v0.5.1 release page](https://github.com/Febsho/Aurales/releases/tag/v0.5.1)**.

---

# v0.5.0

Version 0.5.0 is a major update to discovery, profiles, collections and playback.

* Refresh the interface with redesigned Home, Discover, catalog, detail and settings screens, plus updated branding and application icons.
* Add profiles, profile avatars, local watchlists, viewing activity, a library calendar and encrypted Aurales Sync settings.
* Expand discovery with personalized preferences, upcoming releases, smart collections, anime lists and richer metadata and artwork sources.
* Improve playback with native player and stream handling updates, trailer previews, keyboard shortcuts, playback diagnostics and thumbnail previews.
* Improve Watch Together with room chat, participant avatars, stream status and more reliable synchronized playback.
* Move more caching, image handling and media support into the Rust core, and add Windows and Linux packaging support.

See the full release notes on the **[v0.5.0 release page](https://github.com/Febsho/Aurales/releases/tag/v0.5.0)**.

---

# v0.4.8

Version 0.4.8 improves the native player when switching between Aurales and other Windows applications.

* Keep the transparent player window below the active app and remove the Windows caption that can reappear after Alt-Tab.
* Use available Seekr sprite previews for scrubbing and chapter cards without competing thumbnail requests against playback.
* Make the next-episode action more compact in both player modes.

See the full release notes on the **[v0.4.8 release page](https://github.com/Febsho/Aurales/releases/tag/v0.4.8)**.

---

# v0.4.7

Version 0.4.7 fixes Home shelves that jump to the end when more than fifteen entries are available.

* Give every card its own horizontal snap point so the final "Show all" tile cannot pull the entire row to the right edge.
* Reset scroll positions saved by the faulty snapping behavior once, while retaining normal shelf position restoration thereafter.

See the full release notes on the **[v0.4.7 release page](https://github.com/Febsho/Aurales/releases/tag/v0.4.7)**.

---

# v0.4.6

Version 0.4.6 fixes Home row scrolling and SIMKL sync storage.

* Keep identically named shelves from sharing a scroll position and render enough cards for scrolling on wide windows.
* Move the SIMKL library snapshot and activity cursor to SQLite, migrating saved data without dropping it when storage is full.
* Show a new SIMKL last-sync time only after a successful sync.

See the full release notes on the **[v0.4.6 release page](https://github.com/Febsho/Aurales/releases/tag/v0.4.6)**.

---

# v0.4.5

Version 0.4.5 improves playback continuity, personalized discovery, and session restoration.

* Add next-episode controls to native and in-app playback, with automatic stream lookup for the following episode.
* Improve recommendations using watched-title cast, director, and runtime details; hidden genres can be managed independently.
* Apply discovery feedback immediately to saved recommendations and include local watchlist activity.
* Restore home shelves and route scroll positions more reliably after startup or navigation.
* Improve player and stream-selection behavior, plus sync handling for local progress.

See the full release notes on the **[v0.4.5 release page](https://github.com/Febsho/Aurales/releases/tag/v0.4.5)**.

---

# v0.4.4

Version 0.4.4 improves account connection feedback and watched indicators.

* Keep SIMKL browser authorization tied to one pending callback, preventing repeated Connect clicks from replacing the active login attempt.
* Clear stale SIMKL warning text after connecting and clarify the browser callback confirmation.
* Simplify Trakt setup by removing the custom Client ID and Client Secret fields.
* Make watched checkmarks easier to see on media posters.

See the full release notes on the **[v0.4.4 release page](https://github.com/Febsho/Aurales/releases/tag/v0.4.4)**.

---

# v0.4.3

Version 0.4.3 clarifies SIMKL AUTH V2 setup for the local browser callback.

* Document the SIMKL client redirect URI to register without a port.
* Explain that Aurales uses its configured loopback port to receive the OAuth callback and exchange the authorization code.

See the full release notes on the **[v0.4.3 release page](https://github.com/Febsho/Aurales/releases/tag/v0.4.3)**.

---

# v0.4.2

Version 0.4.2 improves playback discovery, watch progress, and SIMKL account connectivity.

* Rank streams by playback compatibility and quality, with compact filters and clearer source details.
* Combine connected services in Continue Watching while preserving provider-specific watch actions and locally cached progress.
* Show watch progress and completion state consistently on poster cards and detail pages.
* Add SIMKL AUTH V2 token exchange and refresh support for the updated authentication flow.

See the full release notes on the **[v0.4.2 release page](https://github.com/Febsho/Aurales/releases/tag/v0.4.2)**.

---

# v0.4.1

Version 0.4.1 updates the SIMKL connection to the current two-phase sync model.

* First connection imports shows, movies, and anime sequentially, then saves
  the SIMKL activity cursor.
* Later refreshes check activity first and merge only the changed library
  slice, including episode watch-state updates.
* SIMKL refreshes no longer use unconditional background polling or redundant
  full-history requests.
* Connected watch-state checks reuse the activity-gated SIMKL snapshot.

See the full release notes on the **[v0.4.1 release page](https://github.com/Febsho/Aurales/releases/tag/v0.4.1)**.

---

# Technology

| Layer       | Technology            |
| ----------- | --------------------- |
| Desktop     | **Tauri 2**           |
| Native Core | **Rust**              |
| UI          | **React 19**          |
| Language    | **TypeScript**        |
| Styling     | **Tailwind CSS 4**    |
| State       | **Zustand 5**         |
| Routing     | **React Router 7**    |
| Build       | **Vite 8**            |
| Database    | **SQLite / rusqlite** |
| Player      | **mpv / libmpv**      |

---

# Building from source

### Requirements

* Node.js
* npm
* Rust 1.89 or newer (stable)
* Tauri 2 platform dependencies

On Linux you will additionally need the normal WebKitGTK / GTK development dependencies required by Tauri.

Clone:

```bash
git clone https://github.com/Febsho/Aurales.git
cd Aurales
```

Install dependencies:

```bash
npm ci
```

The desktop build also needs platform media binaries. On Windows, install
[7-Zip](https://www.7-zip.org/) and run the setup script from PowerShell:

```powershell
powershell -ExecutionPolicy Bypass -File .\scripts\setup-binaries.ps1
```

On Linux, run the setup script from a terminal. It downloads `yt-dlp`, checks
for `mpv`, `libmpv`, and `ffmpeg`, and offers to install missing packages using
the detected system package manager:

```bash
./scripts/setup-binaries.sh
```

The Linux Tauri build uses the Linux-specific configuration. Windows uses the
default configuration:

```bash
# Windows
npm run tauri dev
npm run tauri build

# Linux
npm run tauri dev -- --config src-tauri/tauri.linux.conf.json
npm run tauri build -- --config src-tauri/tauri.linux.conf.json

# macOS (Apple Silicon app bundle)
npm run build:macos
```

The macOS bundle uses the shared WebView player and packages the universal
`yt-dlp` sidecar. Embedded libmpv surfaces remain available on Windows and
Linux; the macOS configuration intentionally excludes the empty mpv sidecar.
`npm run build:macos` creates a local `.app` bundle. To package it in a
drag-to-Applications disk image, run `npm run package:macos:dmg` after the app
build; public distribution still requires signing and notarization.

The shared browser/PWA build is separate from the desktop bundles:

```bash
npm run dev:web
npm run build:web
npm run preview:web
```

The PWA manifest, icons, and service worker are included in the browser build.
The service worker caches the app shell and same-origin static files only; it
does not cache accounts, APIs, provider catalogs, subtitles, or media. Serve
`dist-web/` over HTTPS with SPA history fallback to install the PWA. Run
`npm run test:pwa` to verify the production preview and offline shell behavior.

Run browser integration coverage with `npm run test:browser`. To verify direct
playback against a live CORS-enabled source, set `AURALES_LIVE_MEDIA_URL` to an
authorized HTTPS media URL and run `npm run test:browser:live`. For example,
the public CC0 sample used by the browser project is:

```bash
AURALES_LIVE_MEDIA_URL=https://developer.mozilla.org/shared-assets/videos/flower.mp4 npm run test:browser:live
```

The live test checks CORS playback, HTTP byte ranges, and seeking across all
five Playwright browser profiles. It does not replace testing signed streams
from each configured media provider.

Deploy `dist-web/` to an HTTPS static host with SPA history fallback. See
[`WEB_PLATFORM_AUDIT.md`](WEB_PLATFORM_AUDIT.md) and
[`docs/media-worker.md`](docs/media-worker.md) for browser environment variables
and optional worker setup. A production Nginx example with PWA-safe cache headers
is provided at [`deploy/nginx/aurales-web.conf`](deploy/nginx/aurales-web.conf).
The optional worker includes systemd and Caddy deployment examples in
[`docs/media-worker.md`](docs/media-worker.md).
For one deployment containing both the web app and media worker behind a single
HTTPS hostname, use the [Docker Compose self-hosting guide](docs/self-hosted-stack.md).

Run the frontend:

```bash
npm run dev
```

Build:

```bash
npm run build
```

Run tests:

```bash
npm test
```

Run linting:

```bash
npm run lint
```

---

# Application data

### Windows

```text
%APPDATA%/com.aurales.app/
```

### Linux

```text
~/.local/share/com.aurales.app/
```

---

# Roadmap

Aurales is actively evolving around four main areas:

**Instant UI**
Persistent shelves, faster details, smoother browsing and a faster artwork pipeline.

**Player**
Faster startup, stronger recovery, better stream selection and near-instant track switching.

**Anime**
Better season structures, faster metadata resolution and seamless season navigation.

**Rust Core**
Continue moving expensive provider, cache, ranking and synchronization operations behind coarse native commands while keeping presentation logic in React.

---

# License

Aurales is released under the [MIT License](./LICENSE).

---

<p align="center">
  <img src="./public/app-logo.png?raw=true&v=3" alt="Aurales" width="72" />
</p>

<p align="center">
  <strong>Find it. Watch it. Keep it synced.</strong>
</p>

<p align="center">
  <a href="https://github.com/Febsho/Aurales/releases/latest">Download</a>
  ·
  <a href="https://github.com/Febsho/Aurales/releases">Releases</a>
  ·
  <a href="https://github.com/Febsho/Aurales/issues">Issues</a>
</p>
