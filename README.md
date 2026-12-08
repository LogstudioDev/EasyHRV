# EasyHRV Website

Thin marketing site for **EasyHRV** (local-first HRV viewer). Static HTML/CSS/JS, suitable for GitHub Pages later.

## Local preview

```bash
cd /Users/cheng/Documents/Projects/EasyHRV/website
open index.html
```

Or serve the folder with any static server, for example:

```bash
python3 -m http.server 8080
# then open http://127.0.0.1:8080
```

## Pages

| File | Purpose |
|------|---------|
| `index.html` | Product home (ZH / EN via language toggle) |
| `privacy.html` | Privacy Policy (ZH / EN) — App Store URL |
| `terms.html` | Terms of Use / 用户协议 (ZH / EN) |
| `contact.html` | Mailto contact |
| `assets/css/styles.css` | Theme + hero ECG animation |
| `assets/js/main.js` | Year, scroll reveal, ZH/EN i18n |
| `assets/images/banner.jpg` | Hero banner |
| `assets/images/app-icon.png` | App icon (same as `EasyHRV/Assets.xcassets/AppIcon.appiconset/AppIcon.png`) |
| `assets/images/favicon.png` | Favicon (resized from App icon) |
| `assets/images/logo.png` | Same as App icon (full size) |
| `assets/images/screenshots/1-app.jpg` | Main app screen |
| `assets/images/screenshots/2-widget.jpg` | Home Screen widget |
| `assets/images/screenshots/3-watch.jpg` | Apple Watch / complication |

## App Store

Download buttons are placeholders (`#download` / “即将登陆 App Store”). Replace with the real `https://apps.apple.com/app/id…` link when the app is live. Do not invent an App Store ID.

Privacy policy URL for App Store Connect (after Pages deploy), for example:

`https://logstudiodev.github.io/EasyHRVWebsite/privacy.html`

## Suggested GitHub Pages layout (not deployed by this folder alone)

1. Create a public repo such as `EasyHRVWebsite` under `logstudiodev`.
2. Push the contents of this `website/` folder to the repo root (or `/docs`).
3. Enable GitHub Pages → Deploy from branch `main` / root.
4. Site URL pattern: `https://logstudiodev.github.io/EasyHRVWebsite/`

## Publisher

LogStudio  
Contact: logstudio.dev@outlook.com  
Bundle family: `dev.logstudio.easyhrv`
