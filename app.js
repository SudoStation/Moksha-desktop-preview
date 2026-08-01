/**
 * Moksha Desktop Preview — interactive shell
 * Shelf + cascading Main menu + Thunar + Everything + Syscon
 * Defaults from Bodhi ISO profile (bodhi-profile-iso e.src) + MokshaGreen theme
 * FM: Thunar (view.customFM in module.fileman.src)
 */

/* ---------- App catalogue ---------- */

const APPS = [
  { id: "files", name: "Thunar File Manager", icon: "assets/apps/file-manager.png", categories: ["system", "accessories"], open: "efm" },
  { id: "terminology", name: "Terminology", icon: "assets/apps/terminology.svg", categories: ["system", "accessories"], open: "term" },
  { id: "firefox", name: "Firefox", icon: "assets/apps/firefox.svg", categories: ["internet"] },
  { id: "mail", name: "Mail", icon: "assets/apps/mail.svg", categories: ["internet"] },
  { id: "ephoto", name: "Ephoto", icon: "assets/apps/ephoto.svg", categories: ["graphics"] },
  { id: "ecrire", name: "Ecrire", icon: "assets/apps/ecrire.svg", categories: ["accessories", "office"] },
  { id: "settings", name: "Settings Panel", icon: "assets/apps/settings.svg", categories: ["system", "prefs"] },
  { id: "calculator", name: "Calculator", icon: "assets/apps/calculator.svg", categories: ["accessories"] },
  { id: "writer", name: "LibreOffice Writer", icon: "assets/apps/org.libreoffice.LibreOffice.writer.png", categories: ["office"] },
  { id: "calc", name: "LibreOffice Calc", icon: "assets/apps/org.libreoffice.LibreOffice.calc.png", categories: ["office"] },
  { id: "impress", name: "LibreOffice Impress", icon: "assets/apps/org.libreoffice.LibreOffice.impress.png", categories: ["office"] },
  { id: "draw", name: "LibreOffice Draw", icon: "assets/apps/org.libreoffice.LibreOffice.draw.png", categories: ["office", "graphics"] },
  { id: "libreoffice", name: "LibreOffice", icon: "assets/apps/org.libreoffice.LibreOffice.startcenter.png", categories: ["office"] },
  { id: "music", name: "Music Player", icon: "assets/apps/audio-player.svg", categories: ["multimedia"] },
  { id: "video", name: "Video Player", icon: "assets/apps/video-player.svg", categories: ["multimedia"] },
  { id: "terminal", name: "Terminal", icon: "assets/apps/terminal.svg", categories: ["system", "accessories"], open: "term" },
];

const CATEGORY_APPS = {
  "cat-accessories": ["files", "terminology", "ecrire", "calculator"],
  "cat-development": ["ecrire", "terminology"],
  "cat-graphics": ["ephoto", "draw"],
  "cat-internet": ["firefox", "mail"],
  "cat-office": ["libreoffice", "writer", "calc", "impress", "draw", "ecrire"],
  "cat-multimedia": ["music", "video"],
  "cat-system": ["files", "terminology", "settings"],
  "cat-prefs": ["settings"],
};

/* ---------- Filesystem (Thunar places) ---------- */

const FOLDER = "assets/places/folder.png";

const FS = {
  home: {
    label: "Home",
    icon: "assets/places/user-home.png",
    path: ["home", "user"],
    parent: null,
    items: [
      { name: "Desktop", icon: "assets/places/user-desktop.png", type: "folder", place: "desktop" },
      { name: "Documents", icon: "assets/places/folder-documents.png", type: "folder", place: "documents" },
      { name: "Downloads", icon: "assets/places/folder-download.png", type: "folder", place: "downloads" },
      { name: "Music", icon: "assets/places/folder-music.png", type: "folder", place: "music" },
      { name: "Pictures", icon: "assets/places/folder-pictures.png", type: "folder", place: "pictures" },
      { name: "Videos", icon: "assets/places/folder-videos.png", type: "folder", place: "videos" },
    ],
  },
  desktop: {
    label: "Desktop",
    icon: "assets/places/user-desktop.png",
    path: ["home", "user", "Desktop"],
    parent: "home",
    items: [],
  },
  documents: {
    label: "Documents",
    icon: "assets/places/folder-documents.png",
    path: ["home", "user", "Documents"],
    parent: "home",
    items: [
      { name: "notes.txt", icon: "assets/mimetypes/text-x-generic.png", type: "file", size: "2.1 kB" },
      { name: "report.odt", icon: "assets/apps/org.libreoffice.LibreOffice.writer.png", type: "file", size: "112 kB" },
      { name: "budget.ods", icon: "assets/apps/org.libreoffice.LibreOffice.calc.png", type: "file", size: "48 kB" },
    ],
  },
  downloads: {
    label: "Downloads",
    icon: "assets/places/folder-download.png",
    path: ["home", "user", "Downloads"],
    parent: "home",
    items: [
      { name: "bodhi-7.0.iso", icon: "assets/mimetypes/application-pdf.png", type: "file", size: "1.2 GB" },
      { name: "readme.pdf", icon: "assets/mimetypes/application-pdf.png", type: "file", size: "340 kB" },
    ],
  },
  music: {
    label: "Music",
    icon: "assets/places/folder-music.png",
    path: ["home", "user", "Music"],
    parent: "home",
    items: [{ name: "Playlist", icon: FOLDER, type: "folder", place: "empty" }],
  },
  pictures: {
    label: "Pictures",
    icon: "assets/places/folder-pictures.png",
    path: ["home", "user", "Pictures"],
    parent: "home",
    items: [
      { name: "Vacation", icon: FOLDER, type: "folder", place: "empty" },
      { name: "photo.jpg", icon: "assets/thumbnails/photo.jpg", type: "file", size: "3.4 MB" },
    ],
  },
  videos: {
    label: "Videos",
    icon: "assets/places/folder-videos.png",
    path: ["home", "user", "Videos"],
    parent: "home",
    items: [],
  },
  root: {
    label: "File System",
    icon: "assets/places/computer.png",
    path: [""],
    parent: null,
    items: [
      { name: "bin", icon: FOLDER, type: "folder", place: "empty" },
      { name: "etc", icon: FOLDER, type: "folder", place: "empty" },
      { name: "home", icon: FOLDER, type: "folder", place: "home" },
      { name: "usr", icon: FOLDER, type: "folder", place: "empty" },
      { name: "var", icon: FOLDER, type: "folder", place: "empty" },
      { name: "tmp", icon: FOLDER, type: "folder", place: "empty" },
    ],
  },
  trash: {
    label: "Trash",
    icon: "assets/places/user-trash.png",
    path: ["Trash"],
    parent: null,
    items: [],
  },
  empty: {
    label: "Folder",
    icon: FOLDER,
    path: ["…"],
    parent: "home",
    items: [],
  },
};

/* Thunar Places sidebar — standard XDG places (no phantom networks/devices) */
const SIDEBAR = [
  { id: "home", label: "Home", icon: "assets/places/user-home.png", section: "places" },
  { id: "desktop", label: "Desktop", icon: "assets/places/user-desktop.png", section: "places" },
  { id: "documents", label: "Documents", icon: "assets/places/folder-documents.png", section: "places" },
  { id: "downloads", label: "Downloads", icon: "assets/places/folder-download.png", section: "places" },
  { id: "music", label: "Music", icon: "assets/places/folder-music.png", section: "places" },
  { id: "pictures", label: "Pictures", icon: "assets/places/folder-pictures.png", section: "places" },
  { id: "videos", label: "Videos", icon: "assets/places/folder-videos.png", section: "places" },
  { id: "trash", label: "Trash", icon: "assets/places/user-trash.png", section: "places" },
  { id: "root", label: "File System", icon: "assets/places/computer.png", section: "devices" },
];

/* ---------- DOM ---------- */

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

const desktop = $("#desktop");
const startBtn = $("#start-btn");
const mainMenu = $("#main-menu");
const everything = $("#everything");
const everythingSearch = $("#everything-search");
const everythingResults = $("#everything-results");
const everythingEmpty = $("#everything-empty");
const syscon = $("#syscon");
const aboutDialog = $("#about-dialog");
const efmWindow = $("#efm-window");
const termWindow = $("#term-window");
const toastEl = $("#toast");
const tasksEl = $("#tasks");

const popovers = {
  calendar: $("#calendar-popover"),
  mixer: $("#mixer-popover"),
  net: $("#net-popover"),
  bat: $("#bat-popover"),
};

/* ---------- State ---------- */

let menuOpen = false;
let openSubmenus = [];
let efmPlace = "home";
let efmHistory = ["home"];
let efmHistIndex = 0;
/** @type {"icons" | "list"} */
let efmViewMode = "icons";
let volume = 62;
let calMonth = new Date();
let everythingTab = "apps";
let toastTimer = null;
let zCounter = 20;

/* ---------- Utils ---------- */

function appById(id) {
  return APPS.find((a) => a.id === id);
}

function showToast(msg) {
  toastEl.textContent = msg;
  toastEl.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toastEl.hidden = true;
  }, 2200);
}

function closeAllPopovers() {
  Object.values(popovers).forEach((p) => {
    if (p) p.hidden = true;
  });
  $$(".shelf-gadget.active, .start-btn.active").forEach((el) => el.classList.remove("active"));
}

function closeMenu() {
  menuOpen = false;
  mainMenu.hidden = true;
  startBtn.classList.remove("active");
  startBtn.setAttribute("aria-expanded", "false");
  closeAllSubmenus();
}

function closeAllSubmenus() {
  openSubmenus = [];
  $$(".menu-panel.submenu", mainMenu).forEach((p) => {
    p.hidden = true;
    p.style.position = "";
    p.style.top = "";
    p.style.left = "";
    p.style.bottom = "";
  });
  $$(".menu-item.open", mainMenu).forEach((i) => i.classList.remove("open"));
}

function closeEverything() {
  everything.hidden = true;
  everythingSearch.value = "";
}

function closeSyscon() {
  syscon.hidden = true;
}

function closeAbout() {
  aboutDialog.hidden = true;
}

function closeOverlays() {
  closeMenu();
  closeAllPopovers();
  closeEverything();
  closeSyscon();
}

function raiseWindow(win) {
  if (!win || win.hidden) return;
  zCounter += 1;
  win.style.zIndex = String(zCounter);
}

function updateTasks() {
  if (!tasksEl) return;
  tasksEl.innerHTML = "";
  const openWins = [
    { id: "efm", el: efmWindow, label: $("#efm-title")?.textContent || "Thunar", icon: "assets/apps/file-manager.png" },
    { id: "term", el: termWindow, label: "Terminology", icon: "assets/apps/terminology.svg" },
  ];
  openWins.forEach((w) => {
    if (w.el.hidden) return;
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "task-btn";
    btn.innerHTML = `<img src="${w.icon}" alt="" draggable="false" /><span>${w.label}</span>`;
    btn.addEventListener("click", () => {
      if (w.el.classList.contains("minimized")) {
        w.el.classList.remove("minimized");
        w.el.hidden = false;
      }
      raiseWindow(w.el);
    });
    tasksEl.appendChild(btn);
  });
}

/* ---------- Clock — digital 12h (module.clock.src) ---------- */

function updateClock() {
  const now = new Date();
  const h = now.getHours();
  const m = now.getMinutes().toString().padStart(2, "0");
  const ampm = h >= 12 ? "PM" : "AM";
  const h12 = h % 12 || 12;
  const text = `${h12}:${m} ${ampm}`;
  const el = $("#clock-text");
  if (el) el.textContent = text;
}

/* ---------- Calendar — week starts Monday (clock config) ---------- */

function renderCalendar() {
  const label = $("#cal-month-label");
  const grid = $("#cal-grid");
  if (!label || !grid) return;

  const year = calMonth.getFullYear();
  const month = calMonth.getMonth();
  label.textContent = calMonth.toLocaleString("en-US", { month: "long", year: "numeric" });

  const first = new Date(year, month, 1);
  // week.start = 1 (Monday)
  let startPad = first.getDay() - 1;
  if (startPad < 0) startPad = 6;
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const prevDays = new Date(year, month, 0).getDate();
  const today = new Date();

  grid.innerHTML = "";
  for (let i = 0; i < 42; i++) {
    const cell = document.createElement("div");
    cell.className = "cal-day";
    let dayNum;
    let muted = false;
    if (i < startPad) {
      dayNum = prevDays - startPad + i + 1;
      muted = true;
    } else if (i >= startPad + daysInMonth) {
      dayNum = i - startPad - daysInMonth + 1;
      muted = true;
    } else {
      dayNum = i - startPad + 1;
      if (
        dayNum === today.getDate() &&
        month === today.getMonth() &&
        year === today.getFullYear()
      ) {
        cell.classList.add("today");
      }
    }
    if (muted) cell.classList.add("muted");
    cell.textContent = String(dayNum);
    grid.appendChild(cell);
  }
}

/* ---------- Main menu ---------- */

function openMenu() {
  closeAllPopovers();
  closeEverything();
  menuOpen = true;
  mainMenu.hidden = false;
  startBtn.classList.add("active");
  startBtn.setAttribute("aria-expanded", "true");
  closeAllSubmenus();
}

function toggleMenu() {
  if (menuOpen) closeMenu();
  else openMenu();
}

function positionSubmenu(trigger, panel) {
  const parentPanel = trigger.closest(".menu-panel");
  const parentRect = parentPanel.getBoundingClientRect();
  const triggerRect = trigger.getBoundingClientRect();
  const shelfH = 40;
  const gap = 2;

  panel.hidden = false;
  panel.style.position = "fixed";
  panel.style.bottom = "auto";
  panel.style.left = `${Math.round(parentRect.right + gap)}px`;
  panel.style.top = `${Math.round(triggerRect.top)}px`;

  requestAnimationFrame(() => {
    const rect = panel.getBoundingClientRect();
    let top = triggerRect.top;
    let left = parentRect.right + gap;
    const maxTop = window.innerHeight - shelfH - rect.height - 8;
    if (top > maxTop) top = Math.max(8, maxTop);
    if (top < 8) top = 8;
    if (left + rect.width > window.innerWidth - 8) {
      left = Math.max(8, parentRect.left - rect.width - gap);
    }
    panel.style.top = `${Math.round(top)}px`;
    panel.style.left = `${Math.round(left)}px`;
  });
}

function openSubmenu(name, trigger) {
  const parentPanel = trigger.closest(".menu-panel");
  const isRoot = parentPanel === $("#menu-root");

  if (isRoot) {
    closeAllSubmenus();
  } else {
    $$(".menu-panel.submenu", mainMenu).forEach((p) => {
      if (p.id && p.id.startsWith("sub-cat-")) p.hidden = true;
    });
    $$(".menu-item.open", parentPanel).forEach((i) => i.classList.remove("open"));
  }

  const panel = $(`#sub-${name}`);
  if (!panel) return;

  if (name.startsWith("cat-")) {
    populateCategoryMenu(name, panel);
  }

  trigger.classList.add("open");
  positionSubmenu(trigger, panel);
  openSubmenus.push(name);
}

function populateCategoryMenu(catId, panel) {
  const ids = CATEGORY_APPS[catId] || [];
  panel.innerHTML = "";
  ids.forEach((id) => {
    const app = appById(id);
    if (!app) return;
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "menu-item";
    btn.setAttribute("role", "menuitem");
    btn.dataset.app = app.id;
    btn.innerHTML = `<img src="${app.icon}" alt="" class="menu-ico" draggable="false" /><span>${app.name}</span>`;
    panel.appendChild(btn);
  });
  if (!ids.length) {
    panel.innerHTML = `<button type="button" class="menu-item dim" role="menuitem"><span>No applications</span></button>`;
  }
}

function onMenuClick(e) {
  const item = e.target.closest(".menu-item");
  if (!item || !mainMenu.contains(item)) return;

  if (item.classList.contains("has-sub") && item.dataset.sub) {
    e.stopPropagation();
    openSubmenu(item.dataset.sub, item);
    return;
  }

  if (item.dataset.app) {
    launchApp(item.dataset.app);
    closeMenu();
    return;
  }

  if (item.dataset.place) {
    openEfm(item.dataset.place);
    closeMenu();
    return;
  }

  if (item.dataset.action) {
    handleMenuAction(item.dataset.action);
    closeMenu();
    return;
  }

  if (!item.classList.contains("dim") && !item.classList.contains("has-sub")) {
    showToast(item.textContent.trim());
    closeMenu();
  }
}

function handleMenuAction(action) {
  switch (action) {
    case "everything":
      openEverything();
      break;
    case "system":
      openSyscon();
      break;
    case "about":
      aboutDialog.hidden = false;
      raiseWindow(aboutDialog.querySelector(".e-window") || aboutDialog);
      break;
    case "screenshot":
      showToast("Screenshot saved to ~/Pictures");
      break;
    default:
      showToast(action);
  }
}

/* ---------- Launch apps ---------- */

function launchApp(id) {
  const app = appById(id);
  if (!app) {
    showToast(`Opened ${id}`);
    return;
  }

  $$(".ibar-btn").forEach((btn) => {
    if (btn.dataset.app === id) {
      btn.classList.add("open");
      const ind = btn.querySelector(".ibar-indicator");
      if (ind) ind.hidden = false;
    }
  });

  if (app.open === "efm" || id === "files") {
    openEfm("home");
    return;
  }
  if (app.open === "term" || id === "terminology" || id === "terminal") {
    termWindow.hidden = false;
    termWindow.classList.remove("minimized");
    raiseWindow(termWindow);
    updateTasks();
    return;
  }
  if (id === "settings") {
    showToast("Settings Panel");
    return;
  }

  showToast(`Launching ${app.name}`);
}

/* ---------- Everything ---------- */

function openEverything() {
  closeMenu();
  closeAllPopovers();
  everything.hidden = false;
  everythingTab = "apps";
  $$(".ev-tab").forEach((t) => t.classList.toggle("active", t.dataset.tab === "apps"));
  everythingSearch.value = "";
  renderEverything();
  setTimeout(() => everythingSearch.focus(), 30);
}

function renderEverything() {
  const q = (everythingSearch.value || "").trim().toLowerCase();
  everythingResults.innerHTML = "";

  let items = [];
  if (everythingTab === "apps" || everythingTab === "settings") {
    items = APPS.filter((a) => {
      if (everythingTab === "settings" && !a.categories.includes("prefs") && a.id !== "settings") return false;
      if (!q) return true;
      return a.name.toLowerCase().includes(q);
    }).map((a) => ({ type: "app", ...a }));
  } else if (everythingTab === "files") {
    items = Object.keys(FS)
      .filter((k) => k !== "empty")
      .map((k) => ({ type: "place", id: k, name: FS[k].label, icon: FS[k].icon }))
      .filter((p) => !q || p.name.toLowerCase().includes(q));
  } else if (everythingTab === "windows") {
    const wins = [];
    if (!efmWindow.hidden) wins.push({ type: "win", id: "efm", name: "Thunar", icon: "assets/apps/file-manager.png" });
    if (!termWindow.hidden) wins.push({ type: "win", id: "term", name: "Terminology", icon: "assets/apps/terminology.svg" });
    items = wins.filter((w) => !q || w.name.toLowerCase().includes(q));
  }

  everythingEmpty.hidden = items.length > 0;
  items.forEach((item) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "ev-result";
    btn.innerHTML = `<img src="${item.icon}" alt="" draggable="false" /><span>${item.name}</span>`;
    btn.addEventListener("click", () => {
      if (item.type === "app") launchApp(item.id);
      else if (item.type === "place") openEfm(item.id);
      else if (item.type === "win") {
        if (item.id === "efm") {
          efmWindow.hidden = false;
          raiseWindow(efmWindow);
        }
        if (item.id === "term") {
          termWindow.hidden = false;
          raiseWindow(termWindow);
        }
      }
      closeEverything();
    });
    everythingResults.appendChild(btn);
  });
}

/* ---------- Syscon ---------- */

function openSyscon() {
  closeMenu();
  closeAllPopovers();
  closeEverything();
  syscon.hidden = false;
}

function handleSyscon(action) {
  const labels = {
    poweroff: "Powering off…",
    suspend: "Suspending…",
    lock: "Locking screen…",
    reboot: "Rebooting…",
    logout: "Logging out…",
    hibernate: "Hibernate unavailable",
  };
  showToast(labels[action] || action);
  closeSyscon();
}

/* ---------- Thunar / File manager ---------- */

function openEfm(place) {
  if (!FS[place]) place = "home";
  efmPlace = place;
  efmHistory = [place];
  efmHistIndex = 0;
  efmWindow.hidden = false;
  efmWindow.classList.remove("minimized");
  raiseWindow(efmWindow);
  renderEfm();
  updateTasks();
  $$(".ibar-btn").forEach((btn) => {
    if (btn.dataset.app === "files") {
      btn.classList.add("open");
      const ind = btn.querySelector(".ibar-indicator");
      if (ind) ind.hidden = false;
    }
  });
}

function navigateEfm(place, pushHistory = true) {
  if (!FS[place]) return;
  efmPlace = place;
  if (pushHistory) {
    efmHistory = efmHistory.slice(0, efmHistIndex + 1);
    efmHistory.push(place);
    efmHistIndex = efmHistory.length - 1;
  }
  renderEfm();
  updateTasks();
}

function renderEfm() {
  const node = FS[efmPlace] || FS.home;
  const title = $("#efm-title");
  const titleIcon = $("#efm-title-icon");
  const icons = $("#efm-icons");
  const empty = $("#efm-empty");
  const pathbar = $("#efm-pathbar");
  const sidebar = $("#efm-sidebar");
  const status = $("#thunar-status-text");

  if (title) title.textContent = node.label;
  if (titleIcon) titleIcon.src = node.icon;

  // Path bar (Thunar style location entry-ish breadcrumbs)
  if (pathbar) {
    pathbar.innerHTML = "";
    const parts = node.path.length ? node.path : ["/"];
    if (parts[0] === "" && parts.length === 1) {
      const crumb = document.createElement("button");
      crumb.type = "button";
      crumb.className = "path-crumb";
      crumb.textContent = "/";
      pathbar.appendChild(crumb);
    } else {
      parts.forEach((part, i) => {
        if (i > 0) {
          const sep = document.createElement("span");
          sep.className = "path-sep";
          sep.textContent = "›";
          pathbar.appendChild(sep);
        }
        const crumb = document.createElement("button");
        crumb.type = "button";
        crumb.className = "path-crumb";
        crumb.textContent = part === "home" ? "/" : part === "user" ? "user" : part || "/";
        if (i === 0 && part === "home") crumb.textContent = "Home";
        pathbar.appendChild(crumb);
      });
    }
  }

  // Sidebar
  if (sidebar) {
    sidebar.innerHTML = "";
    const placesHead = document.createElement("div");
    placesHead.className = "side-section";
    placesHead.textContent = "PLACES";
    sidebar.appendChild(placesHead);

    SIDEBAR.filter((s) => s.section === "places").forEach((s) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "efm-side-item side-item" + (s.id === efmPlace ? " active" : "");
      btn.innerHTML = `<img src="${s.icon}" alt="" draggable="false" /><span>${s.label}</span>`;
      btn.addEventListener("click", () => navigateEfm(s.id));
      sidebar.appendChild(btn);
    });

    const devHead = document.createElement("div");
    devHead.className = "side-section";
    devHead.textContent = "DEVICES";
    sidebar.appendChild(devHead);

    SIDEBAR.filter((s) => s.section === "devices").forEach((s) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "efm-side-item side-item" + (s.id === efmPlace ? " active" : "");
      btn.innerHTML = `<img src="${s.icon}" alt="" draggable="false" /><span>${s.label}</span>`;
      btn.addEventListener("click", () => navigateEfm(s.id));
      sidebar.appendChild(btn);
    });
  }

  // Icon / list view
  if (icons) {
    icons.innerHTML = "";
    icons.classList.toggle("list-view", efmViewMode === "list");
    icons.classList.toggle("icon-view", efmViewMode === "icons");
    const items = node.items || [];
    if (empty) empty.hidden = items.length > 0;

    if (efmViewMode === "list") {
      const header = document.createElement("div");
      header.className = "efm-list-header";
      header.innerHTML =
        `<span class="efm-list-col name">Name</span>` +
        `<span class="efm-list-col type">Type</span>` +
        `<span class="efm-list-col size">Size</span>`;
      icons.appendChild(header);
    }

    items.forEach((item) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = efmViewMode === "list" ? "efm-icon efm-list-row" : "efm-icon";
      btn.setAttribute("role", "listitem");
      const typeLabel = item.type === "folder" ? "Folder" : "File";
      const sizeLabel = item.type === "folder" ? "—" : item.size || "—";
      if (efmViewMode === "list") {
        btn.innerHTML =
          `<img src="${item.icon}" alt="" draggable="false" />` +
          `<span class="efm-list-col name">${item.name}</span>` +
          `<span class="efm-list-col type">${typeLabel}</span>` +
          `<span class="efm-list-col size">${sizeLabel}</span>`;
      } else {
        btn.innerHTML = `<img src="${item.icon}" alt="" draggable="false" /><span>${item.name}</span>`;
      }
      btn.addEventListener("dblclick", () => {
        if (item.type === "folder" && item.place) navigateEfm(item.place);
        else showToast(`Opening ${item.name}`);
      });
      btn.addEventListener("click", () => {
        $$(".efm-icon.selected", icons).forEach((el) => el.classList.remove("selected"));
        btn.classList.add("selected");
      });
      icons.appendChild(btn);
    });
    if (status) {
      const n = items.length;
      status.textContent = n === 0 ? "Empty folder" : n === 1 ? "1 item" : `${n} items`;
    }
  }

  // Toolbar view toggles
  const viewIcons = $("#view-icons");
  const viewList = $("#view-list");
  if (viewIcons) viewIcons.classList.toggle("active", efmViewMode === "icons");
  if (viewList) viewList.classList.toggle("active", efmViewMode === "list");

  // Nav buttons
  const back = $("#efm-back");
  const fwd = $("#efm-forward");
  const up = $("#efm-up");
  if (back) back.disabled = efmHistIndex <= 0;
  if (fwd) fwd.disabled = efmHistIndex >= efmHistory.length - 1;
  if (up) up.disabled = !node.parent;
}

/* ---------- Mixer ---------- */

function setVolume(v) {
  volume = Math.max(0, Math.min(100, v));
  const pct = $("#volume-pct");
  const slider = $("#volume-slider");
  const fill = $("#mixer-vu-fill");
  const icon = $("#mixer-icon");
  const shelfIcon = $("#shelf-vol-icon");
  if (pct) pct.textContent = `${volume}%`;
  if (slider) slider.value = String(volume);
  if (fill) fill.style.width = `${volume}%`;

  let src = "assets/status/audio-volume-medium-symbolic.svg";
  let shelf = "assets/status/audio-volume-medium-panel.png";
  if (volume === 0) {
    src = "assets/status/audio-volume-muted-symbolic.svg";
    shelf = "assets/status/audio-volume-muted-panel.png";
  } else if (volume >= 70) {
    src = "assets/status/audio-volume-high-symbolic.svg";
    shelf = "assets/status/audio-volume-high-panel.png";
  }
  if (icon) icon.src = src;
  if (shelfIcon) shelfIcon.src = shelf;
}

function togglePopover(name, btn) {
  const pop = popovers[name];
  if (!pop) return;
  const wasOpen = !pop.hidden;
  closeAllPopovers();
  closeMenu();
  if (!wasOpen) {
    pop.hidden = false;
    if (btn) btn.classList.add("active");
    if (name === "calendar") renderCalendar();
  }
}

/* ---------- Window drag ---------- */

function enableDrag(win, handle) {
  if (!win || !handle) return;
  let dragging = false;
  let ox = 0;
  let oy = 0;

  handle.addEventListener("pointerdown", (e) => {
    if (e.button !== 0) return;
    if (e.target.closest(".e-wc, button")) return;
    if (win.classList.contains("maximized")) return;
    dragging = true;
    raiseWindow(win);
    const rect = win.getBoundingClientRect();
    ox = e.clientX - rect.left;
    oy = e.clientY - rect.top;
    handle.setPointerCapture(e.pointerId);
  });

  handle.addEventListener("pointermove", (e) => {
    if (!dragging) return;
    const x = Math.max(0, Math.min(window.innerWidth - 80, e.clientX - ox));
    const y = Math.max(0, Math.min(window.innerHeight - 80, e.clientY - oy));
    win.style.left = `${x}px`;
    win.style.top = `${y}px`;
    win.style.right = "auto";
    win.style.bottom = "auto";
  });

  handle.addEventListener("pointerup", () => {
    dragging = false;
  });
}

/* ---------- Init ---------- */

function init() {
  updateClock();
  setInterval(updateClock, 15000);
  setVolume(volume);
  renderCalendar();

  // Start menu
  startBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    toggleMenu();
  });
  mainMenu.addEventListener("click", onMenuClick);

  // Desktop icons
  $$(".desk-icon").forEach((btn) => {
    btn.addEventListener("dblclick", () => {
      const place = btn.dataset.place;
      if (place) openEfm(place);
    });
    btn.addEventListener("click", () => {
      $$(".desk-icon.selected").forEach((el) => el.classList.remove("selected"));
      btn.classList.add("selected");
    });
  });

  // IBar
  $$(".ibar-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (btn.dataset.app) launchApp(btn.dataset.app);
    });
  });

  // Shelf gadgets
  $("#clock-btn")?.addEventListener("click", (e) => {
    e.stopPropagation();
    togglePopover("calendar", e.currentTarget);
  });
  $("#mixer-btn")?.addEventListener("click", (e) => {
    e.stopPropagation();
    togglePopover("mixer", e.currentTarget);
  });
  $("#net-btn")?.addEventListener("click", (e) => {
    e.stopPropagation();
    togglePopover("net", e.currentTarget);
  });
  $("#bat-btn")?.addEventListener("click", (e) => {
    e.stopPropagation();
    togglePopover("bat", e.currentTarget);
  });
  $("#syscon-btn")?.addEventListener("click", (e) => {
    e.stopPropagation();
    openSyscon();
  });

  $("#volume-slider")?.addEventListener("input", (e) => {
    setVolume(Number(e.target.value));
  });

  $("#cal-prev")?.addEventListener("click", () => {
    calMonth = new Date(calMonth.getFullYear(), calMonth.getMonth() - 1, 1);
    renderCalendar();
  });
  $("#cal-next")?.addEventListener("click", () => {
    calMonth = new Date(calMonth.getFullYear(), calMonth.getMonth() + 1, 1);
    renderCalendar();
  });

  // Syscon
  $$(".syscon-item").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (btn.disabled) return;
      handleSyscon(btn.dataset.action);
    });
  });
  $("#syscon-cancel")?.addEventListener("click", closeSyscon);

  // About
  $("#about-close")?.addEventListener("click", closeAbout);
  $("#about-close-btn")?.addEventListener("click", closeAbout);

  // Everything
  $$(".ev-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      everythingTab = tab.dataset.tab;
      $$(".ev-tab").forEach((t) => t.classList.toggle("active", t === tab));
      renderEverything();
    });
  });
  everythingSearch?.addEventListener("input", renderEverything);

  // Thunar chrome
  $("#efm-close")?.addEventListener("click", () => {
    efmWindow.hidden = true;
    updateTasks();
  });
  $("#efm-max")?.addEventListener("click", () => {
    efmWindow.classList.toggle("maximized");
  });
  $("#efm-back")?.addEventListener("click", () => {
    if (efmHistIndex > 0) {
      efmHistIndex -= 1;
      efmPlace = efmHistory[efmHistIndex];
      renderEfm();
    }
  });
  $("#efm-forward")?.addEventListener("click", () => {
    if (efmHistIndex < efmHistory.length - 1) {
      efmHistIndex += 1;
      efmPlace = efmHistory[efmHistIndex];
      renderEfm();
    }
  });
  $("#efm-up")?.addEventListener("click", () => {
    const node = FS[efmPlace];
    if (node?.parent) navigateEfm(node.parent);
  });
  $("#efm-home")?.addEventListener("click", () => navigateEfm("home"));
  $("#efm-refresh")?.addEventListener("click", () => renderEfm());

  $("#view-icons")?.addEventListener("click", () => {
    if (efmViewMode === "icons") return;
    efmViewMode = "icons";
    renderEfm();
  });
  $("#view-list")?.addEventListener("click", () => {
    if (efmViewMode === "list") return;
    efmViewMode = "list";
    renderEfm();
  });

  $$(".thunar-menu-btn").forEach((btn) => {
    btn.addEventListener("click", () => showToast(`${btn.textContent} menu`));
  });

  // Terminal
  $("#term-close")?.addEventListener("click", () => {
    termWindow.hidden = true;
    updateTasks();
  });

  // Window drag
  enableDrag(efmWindow, $(".efm-titlebar", efmWindow));
  enableDrag(termWindow, $("header", termWindow));
  enableDrag($(".about-win"), $(".e-titlebar", aboutDialog));

  // Click windows to raise
  [efmWindow, termWindow].forEach((win) => {
    win?.addEventListener("mousedown", () => raiseWindow(win));
  });

  // Minimize buttons (app windows only — about uses Close)
  $$(".e-wc.e-min").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      if (e.target.closest("#about-dialog")) return;
      const win = e.target.closest(".e-window");
      if (!win) return;
      win.hidden = true;
      updateTasks();
    });
  });

  // Floating + shelf pagers
  function bindPager(root) {
    if (!root) return;
    $$(".pager-desk", root).forEach((btn) => {
      btn.addEventListener("click", () => {
        $$(".pager-desk").forEach((d) => {
          d.classList.toggle("active", d.dataset.desk === btn.dataset.desk);
          d.setAttribute("aria-selected", d.dataset.desk === btn.dataset.desk ? "true" : "false");
        });
        showToast(`Desktop 0-${btn.dataset.desk}`);
      });
    });
  }
  bindPager($("#float-pager"));
  bindPager($("#pager"));

  // Global click / escape
  document.addEventListener("click", (e) => {
    if (menuOpen && !mainMenu.contains(e.target) && e.target !== startBtn && !startBtn.contains(e.target)) {
      closeMenu();
    }
    if (!e.target.closest(".tray-popover") && !e.target.closest(".shelf-gadget")) {
      closeAllPopovers();
    }
    if (!everything.hidden && !everything.contains(e.target)) {
      // keep open when interacting with itself only
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
    if (typeof startOverlay !== "undefined" && startOverlay && !startOverlay.hidden) {
      /* Keep overlay until they choose fullscreen or continue */
      return;
    }
      if (!aboutDialog.hidden) {
        closeAbout();
        return;
      }
      if (!syscon.hidden) {
        closeSyscon();
        return;
      }
      if (!everything.hidden) {
        closeEverything();
        return;
      }
      closeOverlays();
    }
    // Super/Meta often blocked by browser — Alt+F2 style Everything
    if ((e.metaKey || e.altKey) && (e.key === " " || e.key === "F2")) {
      e.preventDefault();
      openEverything();
    }
  });

  // Desktop context → main menu is optional; left-click clears selection
  desktop.addEventListener("click", (e) => {
    if (e.target === desktop || e.target.classList.contains("wallpaper")) {
      $$(".desk-icon.selected").forEach((el) => el.classList.remove("selected"));
    }
  });

  // Clean load: no windows open
  efmWindow.hidden = true;
  termWindow.hidden = true;
  aboutDialog.hidden = true;
  syscon.hidden = true;
  everything.hidden = true;
  mainMenu.hidden = true;
  updateTasks();
}

document.addEventListener("DOMContentLoaded", init);

/* ---------- Start overlay / fullscreen ---------- */

const startOverlay = document.getElementById("start-overlay");
const startFullscreenBtn = document.getElementById("start-fullscreen-btn");
const startSkipBtn = document.getElementById("start-skip-btn");

function dismissStartOverlay() {
  if (startOverlay) startOverlay.hidden = true;
}

async function enterFullscreenPreview() {
  const target = document.documentElement;
  try {
    if (target.requestFullscreen) await target.requestFullscreen();
    else if (target.webkitRequestFullscreen) await target.webkitRequestFullscreen();
    else if (target.msRequestFullscreen) await target.msRequestFullscreen();
  } catch {
    /* Browser denied or unsupported — still enter the mockup */
  }
  dismissStartOverlay();
}

if (startFullscreenBtn) {
  startFullscreenBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    enterFullscreenPreview();
  });
}

if (startSkipBtn) {
  startSkipBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    dismissStartOverlay();
  });
}

if (startOverlay) {
  startOverlay.addEventListener("click", (e) => e.stopPropagation());
  startOverlay.querySelector(".start-overlay-card")?.addEventListener("click", (e) => e.stopPropagation());
}
