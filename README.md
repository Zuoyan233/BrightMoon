# BrightMoon

<img align='right' src='./project-preview/images/logo.webp' width='200px' alt="BrightMoon logo">

BrightMoon is a distinctive anime-aesthetic static blog template that blends modern minimalism with elegant refinement. Built on [Astro](https://astro.build/), its interface draws inspiration from Android Material Design 3, seamlessly uniting advanced functionality with exquisite visuals.

**_Like the bright moon rising, its clear radiance remains as ever._** <br>
**_Taking this as a starting point, set forth anew._**

[![Node.js >= 24](https://img.shields.io/badge/node.js-%3E%3D24-brightgreen)](https://nodejs.org/)
[![pnpm >= `12`](https://img.shields.io/badge/pnpm-%3E%3D12-blue)](https://pnpm.io/)
[![Astro](https://img.shields.io/badge/Astro-7.5.5-orange)](https://astro.build/)
[![TypeScript](https://img.shields.io/badge/TypeScript-6.0.3-blue)](https://www.typescriptlang.org/)
[![License: Apache-2.0](https://img.shields.io/badge/License-Apache%202.0-blue.svg?logo=apache)](https://opensource.org/licenses/Apache-2.0)

💻 Welcome to my website: [Click here](https://www.zuoyanblog.dpdns.org/)

🌐 README Languages：[简体中文](./README.zh-CN.md) &nbsp;|&nbsp; [繁體中文](./README.zh-Hant.md) &nbsp;|&nbsp; [日本語](./README.jp.md)

![BrightMoon preview](./project-preview/images/project-preview.webp)

<table>
  <tr>
    <td><img alt="" src="project-preview/images/project-preview 2.webp"></td>
    <td><img alt="" src="project-preview/images/project-preview 3.webp"></td>
    <td><img alt="" src="project-preview/images/project-preview 4.webp"></td>
  <tr>
  <tr>
    <td><img alt="" src="project-preview/images/project-preview 5.webp"></td>
    <td><img alt="" src="project-preview/images/project-preview 6.webp"></td>
    <td><img alt="" src="project-preview/images/project-preview 7.webp"></td>
  <tr>
  <tr>
    <td><img alt="" src="project-preview/images/project-preview 8.webp"></td>
    <td><img alt="" src="project-preview/images/project-preview 9.webp"></td>
    <td><img alt="" src="project-preview/images/project-preview 10.webp"></td>
  <tr>
</table>

---

## 📌 Version Notes

As Mizuki has ceased maintenance, BrightMoon now continues to be maintained as an independent project, no longer using the Custom Edition (CE) suffix.

---

## ✨ Features

### ⚡ Lighthouse Perfect Score

- The project was tested using Google Lighthouse on all pages in production preview mode after building. Under both Light and Dark themes, Performance, Accessibility, Best Practices, and SEO all consistently scored 100 across multiple test runs.

> [!tip]
> Performance scores may vary slightly depending on your hosting environment (e.g., server location, CDN quality, etc.). Accessibility, Best Practices, and SEO are not affected by hosting conditions and will remain at full marks.

<p align="center">
  <img alt="" width="60%" height="auto" src="project-preview/images/lighthouse.webp">
</p>

### 🔧 Component Configuration System Refactor

- **Configuration Architecture:** Split into three layers: `src/config/defaults/` (upstream defaults directory, auto-updated on upgrade), `src/config/user/` (user configuration directory, protected on upgrade), and `src/config/index.ts` (merge entry). Each config module has its own file (e.g. `site.ts`, `navbar.ts`, `profile.ts`). Edit only files under `src/config/user/`.
- **Responsive Layout Adaptation:** Components support responsive layouts that automatically adjust based on device type.

### 📐 Layout System Optimization

- **Dynamic Sidebar Positioning:** Supports left/right sidebar switching with automatic layout adaptation.
- **Smart TOC Positioning:** When the sidebar is on the right, the table of contents automatically moves to the left for a better reading experience.
- **Grid Layout Improvements:** Optimized CSS Grid layout to resolve container width anomalies.
- **Responsive TOC:** Table of contents supports responsive device configuration with automatic optimization on mobile.

### 🎛️ Configuration File Standardization

- **Standardized Config Format:** Established a unified component configuration file format specification.
- **Type Safety:** Comprehensive TypeScript type definitions ensuring type-safe configuration.
- **Extensibility:** Supports custom component types and configuration options.

### 🧹 Code Optimization

- **Test File Cleanup:** Removed unused test configurations and dependencies, reducing project size.
- **Code Structure Optimization:** Improved component architecture for better maintainability.
- **Performance Enhancement:** Optimized component loading logic for improved page rendering performance.
- **Component Animation Optimization:** Optimized animations for several widgets for smoother interactions.

### 🎨 Design & Interface

- **Framework** - Built with [Astro](https://astro.build) and [Tailwind CSS](https://tailwindcss.com).
- **Animations** - Smooth animations and page transitions powered by [Swup](https://swup.js.org/).
- **Multi-Theme Mode** - Supports Light, Dark, and "System" themes, switchable via dropdown.
- **Breadcrumb Navigation** - Provides clear navigation paths, making it easy for users to navigate back.
- **External Link Confirmation** - Confirmation dialog when clicking external links for enhanced browsing security.
- **Personalized Appearance Control** - Toggle wallpaper mode, cherry blossom effects, article list layout, navbar style, and more.
  - Customizable theme colors and dynamic banner carousel.
  - Full-screen background images with carousel, transparency, and blur effects.
  - Fully responsive design across all devices.
  - Beautiful typography with JetBrains Mono font.
  - Optimized calendar styling: improved navigation icons, post dot positioning, and multi-post day indicators.
- **Custom Scrollbar** - Customized scrollbar styling for visual consistency.

### 🔍 Content & Search

- Advanced search powered by [Pagefind](https://pagefind.app/).
- [Enhanced Markdown](https://docs.mizuki.mysqil.com/press/Markdown/Markdown/) with syntax highlighting.
- Interactive table of contents with auto-scroll.
- RSS and Atom feed generation.
- Reading time estimation.
- Article categories and tags.

### 📱 Special Pages

- **Anime Page** - Track anime viewing progress and ratings.
- **Friends Page** - Elegant cards displaying friends' websites.
- **Album Page** - Capture beautiful moments in life.
- **Devices Page** - Showcase your device collection.
- **Diary Page** - Share life moments like social media.
- **Archive Page** - Organized article timeline view.
- **About Page** - Customizable personal introduction.
- **Sponsor Page** - Support the site owner with integrated payment QR code support.
- **Feedback Page** - Submit suggestions and contact the site owner directly (email & friend QR code).
- **Projects Page** - Development project portfolio.
- **Skills Page** - Technical skills and expertise.
- **Timeline Page** - Growth journey and key milestones.
- **Music Player** - Integrated music player with playlist support, playback controls, and visual effects; automatically embeds cover art when downloading music (supports MP3 and M4A formats).

### 🛠 Technical Features

- **Enhanced Code Blocks** - Powered by [Expressive Code](https://expressive-code.com/).
- **Math Formula Support** - KaTeX rendering.
- **Image Optimization** - PhotoSwipe gallery integration.
- **SEO Optimization** - Includes sitemaps and meta tags.
- **Performance Optimization** - Lazy loading and caching mechanisms.
- **Comment System** - Integrated with the latest Twikoo comment system, supporting multi-dimensional configuration.
- **Translation Component** - Local i18n library + translate.js for millisecond-speed translations, with built-in language support for eight countries.
- **Weather Widget** - Powered by WeatherAPI, supporting 7-day forecasts, IP-based auto-location, and manual city search.
- **Cookie Consent** - Cookie privacy policy banner with accept/deny support. Rejecting disables: analytics, advertising, weather auto-location, and third-party comment systems.
- **Site Statistics** - Real-time display of current date (with multi-region format support), season, and time period.
- **Image Volume Compression** - Automatically compress images, and convert them to WebP or AVIF format, reducing load times and enhancing user experience.
- **Font Chunking** - Splits local fonts into unicode-range chunks via cn-font-split at build time; browsers download only the chunks actually rendered on the current page, with full charset coverage and no missing-glyph fallback.
- **Dist Pre-compression** - Generates Brotli (`.br`) and Gzip (`.gz`) files for text assets at build time, achieving zero-CPU-overhead compressed delivery on self-hosted deployments.
- **Framework Update Checker** - Automatically detects new BrightMoon releases via remote repository API, supports stable and pre-release detection, with prompt dialogs for updates.
- **Framework Upgrade Tool** - Supports both online and local upgrades, with automatic backup creation and rollback prevention before updating, and automatic dependency installation and temporary file cleanup after upgrading; supports manual backup creation and project restoration from backups.

---

## ⚡ How to run this project?

1. **Install Node.js:** This project requires Node.js 24 or higher.

2. **Install Git:** This project uses Git for version control, ensure it is installed and configured.

3. **Clone the repository:**

   ```bash
   git clone https://github.com/Zuoyan233/BrightMoon.git
   cd BrightMoon
   ```

4. **Install dependencies:**

   ```bash
   # Install pnpm if not already installed
   npm install -g pnpm

   # Install project dependencies
   pnpm install
   ```

5. **Configure the blog:**

- Edit files under `src/config/user/` to customize blog settings (e.g. `site.ts`, `navbar.ts`, `profile.ts`).
- Update site information, theme colors, banner images, and social links.
- Configure special page features.

6. **Special page configuration:**

- **Anime Page:** Edit local anime data in `src/config/user/anime-data.ts` (user data, protected on upgrade). Default data is in `src/config/defaults/anime-data.ts`.
- **Friends Page:** Edit friend list data in `src/config/user/friends-data.ts` (user data, protected on upgrade). Default data is in `src/config/defaults/friends-data.ts`.
- **Album Page:** Edit album info in `public/images/albums`. The album feature uses an auto-scan mechanism - just create folders, add images and config files, no coding needed!

  <details>
  <summary><b>Album Feature Usage Guide</b> (Click to expand)</summary>

  # Quick Start

  BrightMoon album feature adopts an **auto-scan mechanism**. Simply create folders, place images, and add album metadata to the config file - no manual coding required (external link albums require manually defining each image's `src` and other information).

  Creating an album requires only 3 steps:
  1. Create a folder under `public/images/albums/` (this README's location) (folder name = album ID)
  2. Place `cover.jpg` (cover image) and other photos in the folder
  3. Add the album metadata to `src/config/user/albums-data.ts`

  Done! The album will automatically appear on the album list page.

  ## Directory Structure

  ```
  public/images/albums/
  ├── my-travel-2024/              # Album folder (folder name = album ID, images only)
  │   ├── cover.jpg                # Cover image (required)
  │   ├── photo1.jpg               # Album photos
  │   ├── photo2.jpg
  │   └── photo3.jpg
  └── daily-life/                  # Another album
      ├── cover.jpg
      └── ...
  ```

  Album metadata lives in `src/config/user/albums-data.ts` (protected during upgrades):

  ## Configuration Guide

  **Local Image Mode**

  Add metadata in `src/config/user/albums-data.ts` — each key is the album folder name:

  ```ts
  {
    albums: {
      "my-travel-2024": {
        title: "My Travel Album",
        description: "Beautiful memories from summer 2024",
        date: "2024-08-01",
        location: "Tokyo, Japan",
        tags: ["travel", "scenery", "summer"],
        layout: "masonry",
        columns: 3,
        hidden: false,
      },
    },
  }
  ```

  **Configuration fields:**

  | Field         | Required | Description                           | Default         |
  | ------------- | -------- | ------------------------------------- | --------------- |
  | (key)         | Yes      | Album ID (must match the folder name) | -               |
  | `title`       | No       | Album title                           | Use folder name |
  | `description` | No       | Album description                     | Empty           |
  | `date`        | No       | Album date (format: YYYY-MM-DD)       | Current date    |
  | `location`    | No       | Shooting location                     | Empty           |
  | `tags`        | No       | Tag array                             | `[]`            |
  | `layout`      | No       | Layout: `grid` or `masonry`           | `grid`          |
  | `columns`     | No       | Number of columns (2-4)               | `3`             |
  | `hidden`      | No       | Hide album                            | `false`         |

  **External Link Image Mode**

  To use external image links (e.g., image hosting), set `mode: "external"` in `src/config/user/albums-data.ts` (no local folder required, the key can be any name):

  ```ts
  {
    albums: {
      "external-example": {
        mode: "external",
        title: "External Link Album Example",
        description: "Album using external image links",
        date: "2024-08-28",
        location: "Internet",
        tags: ["external", "example"],
        layout: "masonry",
        columns: 3,
        cover: "https://example.com/cover.jpg",
        photos: [
          {
            id: "photo-1",
            src: "https://example.com/photo1.jpg",
            alt: "Image description",
            title: "Image title",
            description: "Detailed description",
            tags: ["tag1"],
            width: 1920,
            height: 1280,
          },
        ],
      },
    },
  }
  ```

  **Additional fields for external mode:**

  | Field    | Required | Description                                             |
  | -------- | -------- | ------------------------------------------------------- |
  | `mode`   | Yes      | Set to `"external"` to enable external mode             |
  | `cover`  | Yes      | Cover image URL (only for external mode)                |
  | `photos` | Yes      | Photo array, each containing `src`, `alt`, `title` etc. |

  **Photo object fields in photos array (only for external mode):**

  | Field         | Required | Description                                   | Example                                         |
  | ------------- | -------- | --------------------------------------------- | ----------------------------------------------- |
  | `id`          | No       | Photo unique identifier                       | `"photo-1"`                                     |
  | `src`         | Yes      | Photo URL                                     | `"https://example.com/photo.jpg"`               |
  | `thumbnail`   | No       | Thumbnail URL (uses original if not provided) | `"https://example.com/thumb.jpg"`               |
  | `alt`         | No       | Alt text for accessibility                    | `"Beautiful sunset"`                            |
  | `title`       | No       | Photo title                                   | `"Sunset by the sea"`                           |
  | `description` | No       | Detailed photo description                    | `"Sunset captured at the beach in summer 2024"` |
  | `tags`        | No       | Photo tag array                               | `["sunset", "beach"]`                           |
  | `date`        | No       | Shooting date (YYYY-MM-DD)                    | `"2024-08-01"`                                  |
  | `location`    | No       | Shooting location                             | `"Okinawa Beach"`                               |
  | `width`       | No       | Photo width (pixels)                          | `1920`                                          |
  | `height`      | No       | Photo height (pixels)                         | `1280`                                          |
  | `camera`      | No       | Camera model                                  | `"Canon EOS R5"`                                |
  | `lens`        | No       | Lens model                                    | `"RF 24-70mm F2.8"`                             |
  | `settings`    | No       | Shooting settings (string)                    | `"f/2.8, 1/500s, ISO 100"`                      |

  > **Note:**
  > - Local image mode does **not** require the `photos` field - the system automatically scans all image files in the folder
  > - External mode **must** manually configure the `photos` array, at minimum providing the `src` field
  > - It is recommended to provide `thumbnail` thumbnails for external photos to improve loading speed

  ## Image Format Recommendations

  **Cover Image (cover.jpg):**
  - **Size:** 800×600px (4:3 ratio)
  - **Format:** JPG (external mode supports more formats)
  - **Size:** Recommend < 200KB

  **Album Photos:**
  - **Formats:** JPG, JPEG, PNG, WebP, GIF, SVG, AVIF
  - **Size:** Recommend max width 1920px
  - **Optimization:** Compress before upload to improve loading speed

  ## Layout Options

  **Grid Layout:**

  ```json
  { "layout": "grid", "columns": 3 }
  ```

  - Suitable for uniform-sized photos, supports 2-4 columns, photos are cropped to square

  **Masonry Layout:**

  ```json
  { "layout": "masonry", "columns": 3 }
  ```

  - Suitable for different-sized photos, maintains original aspect ratio, auto-arranged for natural visual effect

  ## Advanced Features

  **Filename Tags (Experimental)**

  The system supports parsing tags from filenames (format: `basename_tag1_tag2.ext`):

  ```
  photo_sunset_beach.jpg  →  Tags: sunset, beach
  ```

  **Hidden Albums**

  Set `"hidden": true` to hide albums, but they can still be accessed via direct URL:

  ```
  Visit: /albums/your-album-id/
  ```

  # FAQ

  **Q: Why isn't my album showing?**  
  A: Check if the album metadata exists in `src/config/user/albums-data.ts` (with `id` matching the folder name) and `cover.jpg` exists, and if `hidden` is set to `true`.

  **Q: Can I use other image formats?**  
  A: Yes, JPG, PNG, WebP, GIF, SVG, AVIF formats are supported.

  **Q: How can I optimize image loading speed?**  
  A: Recommend using high-compression formats like WebP. Set thumbnails when using external mode.

  **Q: How do I change album sorting order?**  
  A: Albums are displayed chronologically; adjust sorting by modifying the `date` field.

  </details>

- **Devices Page:** Edit device info in `src/config/user/devices-data.ts` (user data, protected on upgrade). Default data is in `src/config/defaults/devices-data.ts`.
- **Diary Page:** Edit posts in `src/config/user/diary-data.ts` (user data, protected on upgrade). Default data is in `src/config/defaults/diary-data.ts`.
- **About Page:** Edit content in `src/content/spec/about.md`.
- **Sponsor Page:** Edit content in `src/content/spec/sponsors.md`.
  - Configure payment QR codes via `addpaymentConfig` in `src/config/user/addpayment.ts`. QR code images go in `public/images/sponsors`.
- **Feedback Page:** Edit content in `src/content/spec/feedback.md`.
  - Configure the site owner's email via `contactEmailConfig` in `src/config/user/contact-email.ts`.
  - Configure friend QR codes via `addfriendConfig` in `src/config/user/contact-methods.ts`. QR code images go in `public/images/contact`.
- **Projects Page:** Edit content in `src/config/user/projects-data.ts` (user data, protected on upgrade). Default data is in `src/config/defaults/projects-data.ts`.
- **Skills Page:** Edit content in `src/config/user/skills-data.ts` (user data, protected on upgrade). Default data is in `src/config/defaults/skills-data.ts`.
- **Timeline Page:** Edit content in `src/config/user/timeline-data.ts` (user data, protected on upgrade). Default data is in `src/config/defaults/timeline-data.ts`.
- **Music Player:** Configure via `userMusicPlayerConfig` in `src/config/user/music-player.ts`.
  - `enable`: Set to `true` to enable the music player.
  - `mode`: Choose `"meting"` (use MetingJS API) or `"local"` (use local music list).
  - `meting_api`: MetingJS API endpoint address.
  - `id`: Playlist or song ID.
  - `server`: Music platform — `"netease"` (NetEase Cloud Music), `"tencent"` (QQ Music), `"kugou"` (Kugou Music).
  - `type`: Content type — `"playlist"`, `"song"`, `"album"`, or `"artist"`.
  - `localPlaylist`: Local music list (effective when `mode` is `"local"`), configure `title`, `artist`, `cover`, `url`, `duration` for each song.

7. **Article management:**

- **Create a new post:** `pnpm new-post <filename>`.
- **Edit posts:** Modify files in `src/content/posts/`.
- **Custom pages:** Edit special pages in `src/content/spec/`.
- **Add images:** Place images in `src/assets/` or `public/`.
- **Extended Markdown:** See [Mizuki Docs - Markdown Customization](https://docs.mizuki.mysqil.com/press/Markdown/customize/) for details.

**Frontmatter fields:**

- **title**: Post title (required)
- **published**: Publication date (required)
- **description**: Post description for SEO and preview
- **image**: Cover image path (relative to the post file)
- **tags**: Array of tags for categorization
- **category**: Post category
- **encrypted**: Set to `true` to encrypt the post (requires encryption to be enabled in `src/config/user/site.ts` first)
- **password**: Password for the post
- **passwordHint**: Password hint for the post
- **draft**: Set to `true` to hide the post in production
- **comment**: Set to `true` or `false` to control comments for this post (requires Twikoo to be enabled in `src/config/user/comment.ts` first)
- **pinned**: Set to `true` to pin the post to the top
- **lang**: Post language (only set when different from the site default)

8. **Start the development server:**

   ```bash
   pnpm dev
   ```

   The blog will be available at `http://localhost:4321`.

9. **Upgrade the BrightMoon blog framework (optional):**

   When a new version is released, use the built-in upgrade tool:

   ```bash
   pnpm brightmoon-upgrade
   ```

   The upgrade tool provides two upgrade methods and two backup features:
   - **Online upgrade** - Automatically downloads the latest Release from the remote repository and completes the upgrade. Supports selecting stable or pre-release versions.
   - **Local upgrade** - Place the downloaded `.zip` archive in the `update` folder in the project root. The tool will extract it automatically and complete the upgrade.
   - **Create Backup** - Manually create a full project backup, saved to the `backup` directory.
   - **Restore Backup** - Select a backup file from the `backup` directory to restore the project.

   Before upgrading, a backup is automatically created and rollback is prevented. After upgrading, `pnpm install` is automatically run to install new dependencies and clean up temporary files. User configuration in `src/config/user/` are protected during upgrades — no manual migration needed. Upstream default values in `src/config/defaults/` are updated automatically.

10. **All commands are run from the project root:**

| Command                    | Action                                                                             |
| :------------------------- | :--------------------------------------------------------------------------------- |
| `pnpm install`             | Install dependencies                                                               |
| `pnpm dev`                 | Start local dev server at `localhost:4321`                                         |
| `pnpm build`               | Build production site to `./dist/`                                                 |
| `pnpm preview`             | Preview the build locally before deployment                                        |
| `pnpm brightmoon-upgrade`  | Run the BrightMoon blog framework upgrade tool                                     |
| `pnpm check`               | Run Astro error checks                                                             |
| `pnpm format`              | Format code using Biome                                                            |
| `pnpm lint`                | Check and fix code issues                                                          |
| `pnpm optimize-images`     | Run image volume compression tool                                                  |
| `pnpm compress-dist`       | Run dist pre-compression tool (.br/.gz files)                                      |
| `pnpm lighthouse`          | Run Lighthouse audits (mobile + desktop reports, requires `CHROME_PATH` in `.env`) |
| `pnpm new-post <filename>` | Create a new blog post                                                             |
| `pnpm astro ...`           | Run Astro CLI commands                                                             |

---

## 🙏 Acknowledgements

- [Mizuki](https://github.com/matsuzaka-yuki/Mizuki) - An enhanced secondary development version based on Fuwari. Thanks for providing a modern, feature-rich static blog template.
- [Fuwari](https://github.com/saicaca/fuwari) by saicaca - The original template this project is based on. Thank you for creating such a beautiful and powerful template.
- [Yukina](https://github.com/WhitePaper233/yukina) - Thank you for the design inspiration and creativity that helped shape this project. Yukina is an elegant blog template showcasing excellent design principles and user experience.
- [Firefly](https://github.com/CuteLeaf/Firefly) - Thank you for the excellent layout design ideas, including dual sidebar layout, dual-column article grid, and the design of certain widgets.
- [Twilight](https://github.com/spr-aachen/Twilight) - Thank you for the inspiration and technical support. Twilight's dynamic wallpaper mode switching, responsive design, and transition effects have significantly enhanced this project.

---

⭐ If you have any questions or suggestions, please submit an [Issue](https://github.com/Zuoyan233/BrightMoon/issues) or [Pull Request](https://github.com/Zuoyan233/BrightMoon/pulls). You can also reach out via [feedback page](https://www.zuoyanblog.dpdns.org/feedback/). If you find this project helpful, please consider giving it a star!
