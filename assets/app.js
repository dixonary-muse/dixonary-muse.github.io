// Dixonary Hong Kong Mini Apps — hub page
"use strict";

const APPS = [
  ["🚌", "最近公共交通", "Nearby Transport",
   "附近巴士、小巴、港鐵、電車同渡輪到站時間，連車費同收藏。",
   "Live bus, minibus, MTR, tram and ferry arrivals nearby, with fares and favourites.",
   "hk-transport"],
  ["🥾", "香港行山路線", "HK Hiking Routes",
   "按時間、地區、山峰同難度揀路線，連 Google Maps 路線同廁所位置。",
   "Pick routes by time, area, peak and difficulty, with Google Maps directions and toilets.",
   "hk-hiking"],
  ["🏔️", "香港山峰辨認", "HK Peak Identifier",
   "舉起手機對住座山，用 GPS 同指南針標出山名、高度同距離。",
   "Point your phone at a mountain; GPS and compass label its name, height and distance.",
   "hk-peak-identifier"],
  ["🗺️", "Photo to Route", "Photo to Route",
   "揀幾張相，讀相片位置砌返條路線，仲可以睇 3D 飛行同匯出 GPX。",
   "Pick photos and rebuild your route from their locations, with 3D flythrough and GPX export.",
   "photo-to-route"],
  ["📸", "3D 相片檢視器", "3D Photo Viewer",
   "將普通相變成 Facebook 式 3D 立體相，郁手機就有景深效果。",
   "Turn a flat photo into a Facebook-style 3D photo that moves with your phone.",
   "3d-photo-viewer"],
  ["👻", "SLS Camera", "SLS Camera",
   "GhostTube 式夜視鏡頭，AI 即時畫出人形骨架線條。",
   "A GhostTube-style night-vision camera with live AI stick-figure detection.",
   "sls-camera"],
  ["🛡️", "網站安全掃描器", "Website Security Scanner",
   "檢查網站 HTTPS、安全標頭同 cookies，俾分同改善建議。",
   "Check a site's HTTPS, security headers and cookies, with a score and fixes.",
   "website-security-scanner"],
  ["📊", "全港即時生活儀表板", "Hong Kong Live Life Dashboard",
   "40 個政府開放數據來源一版睇晒：天氣、空氣、交通、口岸、附近設施；部分數據經 15 分鐘快照更新，時間有標示。",
   "40 government open-data sources on one page: weather, air, traffic, border crossings and nearby facilities; some data refreshes via 15-minute snapshots, with times labelled.",
   "hk-live-dashboard"]
];

const TEXT = {
  zh: {
    title: "Dixonary 香港小工具",
    docTitle: "Dixonary 香港小工具 · Hong Kong Mini Apps",
    subtitle: "八個免費小工具，一條 link 齊晒。全部中英雙語，撳入去就用得。",
    footer: "相片同相機功能喺你部裝置入面處理，唔會上載。建議加到主畫面，當 app 咁用。",
    open: "開啟 ↗",
    fontLabel: "字體大小",
    fontNames: ["小", "中", "大"]
  },
  en: {
    title: "Dixonary Hong Kong Mini Apps",
    docTitle: "Dixonary Hong Kong Mini Apps · 香港小工具",
    subtitle: "Eight free mini apps behind one link. All bilingual — tap and go.",
    footer: "Photo and camera features run on your device; nothing is uploaded. Add to your home screen to use them like apps.",
    open: "Open ↗",
    fontLabel: "Font size",
    fontNames: ["S", "M", "L"]
  }
};

function stored(key, allowed, fallback) {
  try {
    const value = localStorage.getItem(key);
    return allowed.includes(value) ? value : fallback;
  } catch (err) {
    return fallback;
  }
}

function remember(key, value) {
  try { localStorage.setItem(key, value); } catch (err) { /* session only */ }
}

let lang = stored("dixonary-lang", ["zh", "en"], stored("hub-lang", ["zh", "en"], "zh"));
let fontSize = stored("dixonary-font-size", ["s", "m", "l"], stored("hub-fs", ["s", "m", "l"], "m"));
remember("dixonary-lang", lang);
remember("dixonary-font-size", fontSize);

const grid = document.getElementById("grid");

function render() {
  const t = TEXT[lang];
  const en = lang === "en";
  document.documentElement.lang = en ? "en" : "zh-Hant";
  document.title = t.docTitle;
  document.getElementById("title").textContent = t.title;
  document.getElementById("subtitle").textContent = t.subtitle;
  document.getElementById("footer").textContent = t.footer;

  grid.textContent = "";
  for (const app of APPS) {
    const card = document.createElement("a");
    card.className = "card";
    card.href = "https://dixonary-muse.github.io/" + app[5] + "/";

    const ico = document.createElement("div");
    ico.className = "ico";
    ico.textContent = app[0];

    const name = document.createElement("div");
    name.className = "name";
    name.textContent = en ? app[2] : app[1];

    const desc = document.createElement("p");
    desc.className = "desc";
    desc.textContent = en ? app[4] : app[3];

    const go = document.createElement("div");
    go.className = "go";
    go.textContent = t.open;

    card.append(ico, name, desc, go);
    grid.appendChild(card);
  }

  document.querySelectorAll("#langSeg button").forEach((btn) => {
    btn.setAttribute("aria-pressed", String(btn.dataset.lang === lang));
  });

  const fontSeg = document.getElementById("fontSeg");
  fontSeg.setAttribute("aria-label", t.fontLabel);
  fontSeg.querySelectorAll("button").forEach((btn, i) => {
    btn.textContent = t.fontNames[i];
    btn.setAttribute("aria-pressed", String(btn.dataset.fs === fontSize));
  });

  document.documentElement.className = "fs-" + fontSize;
}

document.getElementById("langSeg").addEventListener("click", (event) => {
  const btn = event.target.closest("button[data-lang]");
  if (!btn) return;
  lang = btn.dataset.lang;
  remember("dixonary-lang", lang);
  remember("hub-lang", lang);
  render();
});

document.getElementById("fontSeg").addEventListener("click", (event) => {
  const btn = event.target.closest("button[data-fs]");
  if (!btn) return;
  fontSize = btn.dataset.fs;
  remember("dixonary-font-size", fontSize);
  remember("hub-fs", fontSize);
  render();
});

render();

/* PWA (GitHub version): installable + offline hub shell cache. */
if ("serviceWorker" in navigator && window.isSecureContext) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("sw.js").catch(() => {});
  });
}
