# Dixonary 香港小工具 · Hong Kong Mini Apps

**▶ 開啟入口頁 / Open the hub: https://dixonary-muse.github.io/**

八個免費香港小工具，一條 link 齊晒。全部中英雙語，手機瀏覽器直接開就用得，唔使安裝。

Eight free Hong Kong mini apps behind one link. All bilingual, no installation needed — just open them in your phone browser.

## 小工具 · The apps

- 🚌 **最近公共交通 / Nearby Transport** — https://dixonary-muse.github.io/hk-transport/
  附近巴士、小巴、港鐵、電車同渡輪到站時間，連車費同收藏。Live bus, minibus, MTR, tram and ferry arrivals nearby, with fares and favourites.
- 🥾 **香港行山路線 / HK Hiking Routes** — https://dixonary-muse.github.io/hk-hiking/
  按時間、地區、山峰同難度揀路線，連 Google Maps 路線同廁所位置。Pick routes by time, area, peak and difficulty, with Google Maps directions and toilets.
- 🏔️ **香港山峰辨認 / HK Peak Identifier** — https://dixonary-muse.github.io/hk-peak-identifier/
  舉起手機對住座山，用 GPS 同指南針標出山名、高度同距離。Point your phone at a mountain; GPS and compass label its name, height and distance.
- 🗺️ **Photo to Route** — https://dixonary-muse.github.io/photo-to-route/
  揀幾張相，讀相片位置砌返條路線，仲可以睇 3D 飛行同匯出 GPX。Pick photos and rebuild your route from their locations, with 3D flythrough and GPX export.
- 📸 **3D 相片檢視器 / 3D Photo Viewer** — https://dixonary-muse.github.io/3d-photo-viewer/
  將普通相變成 Facebook 式 3D 立體相，郁手機就有景深效果。Turn a flat photo into a Facebook-style 3D photo that moves with your phone.
- 👻 **SLS Camera** — https://dixonary-muse.github.io/sls-camera/
  GhostTube 式夜視鏡頭，AI 即時畫出人形骨架線條。A GhostTube-style night-vision camera with live AI stick-figure detection.
- 🛡️ **網站安全掃描器 / Website Security Scanner** — https://dixonary-muse.github.io/website-security-scanner/
  檢查網站 HTTPS、安全標頭同 cookies，俾分同改善建議。Check a site's HTTPS, security headers and cookies, with a score and fixes.
- 📊 **全港即時生活儀表板 / Hong Kong Live Life Dashboard** — https://dixonary-muse.github.io/hk-live-dashboard/
  40 個政府開放數據來源一版睇晒：天氣、空氣、交通、口岸、附近設施；部分數據經 15 分鐘快照更新，時間有標示。40 government open-data sources on one page: weather, air, traffic, border crossings and nearby facilities; some data refreshes via 15-minute snapshots, with times labelled.

## 功能 · Features

- **中英文介面**同**字體大小**小／中／大會記喺呢部裝置，並同其他 Dixonary GitHub 小工具共用
- 每張卡撳入去就係嗰個 app，唔使再逐條 link 搵
- 可以**加到主畫面**當 app 咁用，一個 icon 開齊八個小工具；入口頁本身離線都開得到
- 相片同相機功能喺你部裝置入面處理，唔會上載

- **Chinese/English UI** and **font size** small/medium/large are remembered on this device and shared with the other Dixonary GitHub mini apps
- Each card opens that app directly — no more hunting through eight separate links
- **Add to Home Screen** to use it like an app — one icon for all eight mini apps; the hub itself also opens offline
- Photo and camera features run on your device; nothing is uploaded

## 加到主畫面 · Add to Home Screen

iPhone（Safari）：開 https://dixonary-muse.github.io/ → 撳分享掣 → 「加入主畫面」→ 「加入」。主畫面會多一個「香港小工具」icon，撳入去就係入口頁，全螢幕好似 app 咁。

Android（Chrome）：開同一條 link → 撳選單（⋮）→ 「安裝應用程式」或者「加到主畫面」。

On iPhone (Safari): open https://dixonary-muse.github.io/ → tap Share → "Add to Home Screen" → "Add". A "香港小工具" icon appears on your home screen and opens the hub full-screen, like an app.

On Android (Chrome): open the same link → menu (⋮) → "Install app" or "Add to Home screen".

## 技術 · Tech

檔案結構：`index.html` + `assets/style.css` + `assets/app.js` + `assets/favicon.svg` + PWA 檔案（`manifest.webmanifest`、`sw.js`、`assets/icons/`），瀏覽器會平行載入，經 GitHub Pages 發布，純瀏覽器運行，唔載入任何外部資源。Service worker 只快取入口頁本身，唔會掂八個 app 嘅頁面。

File structure: `index.html` + `assets/style.css` + `assets/app.js` + `assets/favicon.svg` + PWA files (`manifest.webmanifest`, `sw.js`, `assets/icons/`), loaded in parallel by the browser. Hosted on GitHub Pages, running entirely in the browser, loading no external resources. The service worker caches only the hub shell and never touches the eight apps' pages.

> Published `assets/app.js` and `assets/style.css` are minified for faster loading; the `source` branch holds the readable code. 發布版 JS/CSS 已 minify，載入更快；`source` branch 有可讀源碼。
