# Facebook Post Scanner - Chrome Extension (React + Vite)

A modern Chrome Extension built with **React**, **TypeScript**, and **Vite** that scans Facebook feed and extracts posts containing job-related keywords.

## ✨ Features

- � **AUTO-SCROLL** - Tự động scroll và scan, không cần thao tác tay! ⭐ NEW!
- 🎨 **OVERLAY UI** - Hiển thị tiến trình real-time với design đẹp mắt! ⭐ NEW!
- 🔍 **Auto-scan Facebook feed** for posts with keywords
- 👀 **MutationObserver** - Phát hiện posts mới instant
- ⏸️ **Pause/Resume** - Điều khiển quá trình scan
- 🛑 **Stop anytime** - Dừng scan bất kỳ lúc nào
- 🎨 **Beautiful React UI** with full-page scanner
- 🔎 **Real-time search** to filter posts
- 🔗 **Direct links** to original Facebook posts
- 💾 **Local storage** - posts persist across sessions
- 📱 **Responsive design** - works on any screen size
- ⚡ **Fast** - built with Vite for optimal performance

## 📁 Project Structure

```
scanner-social/
├── public/
│   └── manifest.json          # Chrome Extension manifest (V3)
├── src/
│   ├── background/
│   │   └── background.ts      # Service worker
│   ├── content/
│   │   ├── content.ts         # Content script (scans Facebook)
│   │   └── overlay.ts         # Overlay UI for progress display ⭐ NEW!
│   ├── pages/
│   │   └── Scanner/
│   │       ├── Scanner.tsx    # Main scanner component
│   │       ├── main.tsx       # Entry point
│   │       └── index.css      # Styles
│   ├── components/
│   │   ├── SearchBar.tsx      # Search component
│   │   ├── PostList.tsx       # List container
│   │   └── PostCard.tsx       # Individual post card
│   └── types/
│       └── post.ts            # TypeScript interfaces
├── scanner.html               # Full-page UI entry
├── vite.config.ts             # Vite configuration
├── tsconfig.json              # TypeScript config
├── package.json
└── dist/                      # Build output (load this in Chrome)
```

## 🚀 Quick Start

### 1. Install Dependencies

```bash
pnpm install
```

### 2. Build Extension

```bash
pnpm build
```

This creates the `dist/` folder with all compiled files.

### 3. Load Extension in Chrome

1. Open Chrome and navigate to: `chrome://extensions/`
2. Enable **"Developer mode"** (toggle in top-right corner)
3. Click **"Load unpacked"**
4. Select the `dist` folder inside your project
5. Extension is now installed! ✅

### 4. Use the Extension

1. Navigate to **https://www.facebook.com/**
2. **Scroll down** the feed - the extension will automatically scan posts
3. Click the **extension icon** in Chrome toolbar
4. A new tab opens with the **Scanner UI**
5. Use the **search bar** to filter posts
6. Click any post card to open the original Facebook post

## 🛠️ Development

### Development Mode

For active development with hot reload:

```bash
pnpm dev
```

Then open `http://localhost:5173` to preview the Scanner UI.

**Note:** Content script changes still require rebuilding and reloading the extension.

### Build for Production

```bash
pnpm build
```

After building, reload the extension in Chrome:
1. Go to `chrome://extensions/`
2. Click the **reload icon** (🔄) on the extension card
3. Refresh your Facebook tab

### Watch Mode

For TypeScript-only watch (no Vite dev server):

```bash
pnpm build --watch
```

## 🎨 Customization

### Change Keywords

Edit [src/content/content.ts](src/content/content.ts) line 8:

```typescript
const KEYWORDS = ["tuyển dụng", "job", "intern"];
```

Add your own keywords, then rebuild (`pnpm build`).

### Customize UI Colors

Edit [src/pages/Scanner/index.css](src/pages/Scanner/index.css) to change the gradient background:

```css
background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
```

### Change Scan Frequency

Edit [src/content/content.ts](src/content/content.ts) line 177:

```typescript
}, 2000); // 2 seconds after scrolling stops
```

## 📦 Tech Stack

- **React 19** - UI library
- **TypeScript** - Type safety
- **Vite 8** - Build tool (fast!)
- **Chrome Extension APIs** - Storage, Runtime, Tabs
- **CSS3** - Modern styling

## 🔧 How It Works

### Content Script (`content.ts`)
- Runs on `https://www.facebook.com/*`
- Queries DOM for `div[role="article"]` (Facebook posts)
- Extracts: text, link, author, timestamp
- Filters posts by keywords (case-insensitive)
- Saves to `chrome.storage.local`
- Avoids duplicates using post IDs

### Background Service Worker (`background.ts`)
- Listens for extension icon clicks
- Opens scanner page in new tab
- Handles messages from content script

### Scanner UI (React)
- Reads posts from `chrome.storage`
- Real-time search filtering
- Displays posts in responsive grid
- Click to open original post
- Clear all data button

## 🐛 Troubleshooting

### Extension doesn't appear after loading

- Make sure you selected the `dist` folder (not the root project folder)
- Check for errors in `chrome://extensions/` (click "Errors" button)
- Verify `dist/manifest.json` exists

### No posts showing up

- Go to Facebook and scroll down the feed
- Open Console (F12) and check for scan messages
- Make sure you're on the main feed, not a specific page
- Keywords are case-insensitive: "job", "Job", "JOB" all match

### Posts not updating in Scanner UI

- The UI auto-updates when storage changes
- Try closing and reopening the scanner tab
- Check Chrome DevTools Console for errors

### Build fails

```bash
# Clean install
rm -rf node_modules pnpm-lock.yaml dist
pnpm install
pnpm build
```

## 📝 Common Commands

| Command | Description |
|---------|-------------|
| `pnpm install` | Install dependencies |
| `pnpm dev` | Start dev server (for UI preview) |
| `pnpm build` | Build extension for production |
| `pnpm build --watch` | Rebuild on file changes |

## 🔐 Permissions

The extension uses minimal permissions:

- **`storage`** - Save scanned posts locally
- **Content script on `facebook.com/*`** - Scan posts

No data leaves your browser. Everything is stored locally.

## 🌟 Future Enhancements

Ideas for extending this extension:

- [ ] Export posts to CSV/JSON
- [ ] Filter by date range
- [ ] Bookmark favorite posts
- [ ] Support for other social platforms (LinkedIn, Twitter)
- [ ] Advanced search (regex, multiple keywords)
- [ ] Dark mode toggle
- [ ] Post statistics dashboard

## 📄 License

Free to use and modify. Built as a learning project.

## 🙋 Need Help?

1. Check Console logs (F12) for errors
2. Inspect the extension's service worker:
   - Go to `chrome://extensions/`
   - Click "service worker" under your extension
3. Review the code - it's well-commented!

---

**Happy scanning!** 🚀
