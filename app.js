"use strict";

const BOTH = ["momo", "daily"];
const events = [
  { id: "aya", time: "07:00", host: "阿雅", prize: "苹果平板", categories: ["tablet"], sources: BOTH },
  { id: "liu-nanxi", time: "07:00", host: "刘南希", prize: "苹果手机", categories: ["applePhone"], sources: BOTH },
  { id: "guo-xiaopang", time: "07:30", host: "郭小胖", prize: "苹果手机", categories: ["applePhone"], sources: BOTH },
  { id: "liu11", time: "07:50", host: "刘11生活号", prize: "平板", categories: ["tablet"], sources: BOTH },
  { id: "guoyue", time: "08:00", host: "国岳", prize: "苹果手机", categories: ["applePhone"], sources: BOTH },
  { id: "sun-xuan", time: "08:00", host: "孙铉", prize: "苹果手机", categories: ["applePhone"], sources: BOTH },
  { id: "zhu-xiaoxiao", time: "08:00", host: "祝晓晓", prize: "苹果手机", categories: ["applePhone"], sources: BOTH },
  { id: "liu-yuanyuan", time: "08:00", host: "刘媛媛", prize: "苹果手机", categories: ["applePhone"], sources: BOTH },
  { id: "mengan", time: "08:00", host: "蒙安夫妇", prize: "苹果手机", categories: ["applePhone"], sources: BOTH },
  { id: "jin-ailin", time: "08:00", host: "金爱麟", prize: "苹果手机", categories: ["applePhone"], sources: BOTH },
  { id: "zhang-yangguoer", time: "08:00", host: "张杨果而", prize: "苹果平板", categories: ["tablet"], sources: BOTH },
  { id: "wen-xiannv", time: "08:00", host: "温仙女", prize: "iPad / 手机", categories: ["tablet", "phone"], sources: BOTH },
  { id: "beibeima", time: "08:00", host: "是贝贝妈吖", prize: "电脑 / iPad", categories: ["other", "tablet"], sources: BOTH },
  { id: "wang-xiaoshu", time: "08:00", host: "王小薯", prize: "平板", categories: ["tablet"], sources: BOTH },
  { id: "dong-taitai", time: "08:00", host: "董太太", prize: "平板", categories: ["tablet"], sources: BOTH },
  { id: "ye-yiqian", time: "08:30", host: "叶一茜", prize: "小米家电", categories: ["other"], sources: ["momo"] },
  { id: "xiaoxiaosha", time: "08:30", host: "小小莎老师", prize: "苹果手机", categories: ["applePhone"], sources: ["daily"] },
  { id: "boss", time: "08:50", host: "老板上班了", prize: "手机", categories: ["phone"], sources: BOTH },
  { id: "huang-yi", time: "09:00", host: "黄奕", prize: "苹果手机", categories: ["applePhone"], sources: BOTH },
  { id: "dong-xiansheng", time: "09:00", host: "董先生", prize: "苹果手机", categories: ["applePhone"], sources: BOTH },
  { id: "xiaoyu", time: "09:00", host: "小玉一家人", prize: "平板", categories: ["tablet"], sources: BOTH },
  { id: "zeng-sir", time: "09:10", host: "浙大曾sir", prize: "大疆相机", categories: ["other"], sources: BOTH },
  { id: "chen-yanfei", time: "10:00", host: "陈彦妃", prize: "平板", categories: ["tablet"], sources: BOTH },
  { id: "wu-yating", time: "10:00", host: "吴雅婷", prize: "平板", categories: ["tablet"], sources: BOTH },
  { id: "jiang-dacai", time: "10:00", host: "将大菜", prize: "手机", categories: ["phone"], sources: BOTH },
  { id: "yu-mingjia", time: "10:00", host: "于明加", prize: "苹果平板", categories: ["tablet"], sources: BOTH },
  { id: "gao-ai-pang-shou", time: "11:00", host: "高矮胖瘦", prize: "苹果手机", categories: ["applePhone"], sources: BOTH },
  { id: "dajin-xiaojin", time: "11:00", host: "大金小金", prize: "平板", categories: ["tablet"], sources: BOTH },
  { id: "huanying", time: "12:00", host: "幻影哥", prize: "苹果手机", categories: ["applePhone"], sources: BOTH },
  { id: "yunshang", time: "12:00", host: "云上珠宝", prize: "苹果手机", categories: ["applePhone"], sources: BOTH },
  { id: "ou-wang-xiaoming", time: "12:00", host: "哦王小明", prize: "苹果平板", categories: ["tablet"], sources: BOTH },
  { id: "yizhi-nannan", time: "17:00", host: "一枝南南", prize: "平板", categories: ["tablet"], sources: BOTH },
  { id: "zhu-zixiao", time: "18:00", host: "朱梓骁", prize: "苹果手机", categories: ["applePhone"], sources: BOTH },
  { id: "hua-shao", time: "19:00", host: "华少", prize: "手机", categories: ["phone"], sources: BOTH },
  { id: "tang-yi", time: "19:00", host: "唐艺", prize: "苹果手机", categories: ["applePhone"], sources: ["daily"] },
  { id: "hongdou", time: "19:30", host: "红豆", prize: "苹果手机", categories: ["applePhone"], sources: BOTH },
  { id: "chen-ze", time: "21:00", host: "陈泽", prize: "苹果手机", categories: ["applePhone"], sources: BOTH },
  { id: "xuxu-baobao", time: "21:00", host: "旭旭宝宝", prize: "苹果手机", categories: ["applePhone"], sources: BOTH },
  { id: "huang-laoban", time: "21:30", host: "黄老板和多多", prize: "苹果手机 / 平板", categories: ["applePhone", "tablet"], sources: BOTH },
  { id: "chen-bo", time: "22:30", host: "陈伯", prize: "苹果手机", categories: ["applePhone"], sources: BOTH },
  {
    id: "huang-youming", time: "08:00", host: "黄有明", prize: "平板 / 手机", categories: ["tablet", "phone"], sources: BOTH, conflict: true,
    displayTime: "08:00 / 09:00",
    conflictNote: "福袋锦鲤 momo 姐记录为 09:00 · 手机；每天进步一点点记录为 08:00 · 平板。本表暂按较早时间归入 08:00，开播前请再次确认。"
  },
  {
    id: "senyu-zhiji", time: "20:00", host: "森与知己一家", prize: "奖品未注明", categories: [], sources: BOTH, conflict: true,
    displayTime: "20:00 / 21:30",
    conflictNote: "两家分别记录为 20:00 与 21:30，原始汇总未注明时间对应的来源，也未注明奖品。本表暂按较早时间归入 20:00。"
  }
];

const nearestEventId = events.filter(event => !event.conflict).reduce((nearest, event) => timeToMinutes(event.time) > timeToMinutes(nearest.time) ? event : nearest).id;

const scheduleList = document.querySelector("#schedule-list");
const searchInput = document.querySelector("#search-input");
const sourceFilter = document.querySelector("#source-filter");
const favoritesFilter = document.querySelector("#favorites-filter");
const resultCount = document.querySelector("#result-count");
const resetFiltersButton = document.querySelector("#reset-filters");
const emptyState = document.querySelector("#empty-state");
const dialog = document.querySelector("#event-dialog");
const dialogContent = document.querySelector("#dialog-content");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const SCHEDULE_DATE = "20261208";
const storageKeys = { favorites: "fortune-favorites-v1", theme: "fortune-theme-v1" };

const state = {
  prize: "all",
  source: "all",
  query: "",
  favoritesOnly: false,
  view: "timeline",
  favorites: new Set(readStorage(storageKeys.favorites, [])),
  currentEventId: null
};

let revealObserver;
let nextEventId = null;
let activeViewTransition = null;

function readStorage(key, fallback) {
  try {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch {
    return fallback;
  }
}

function writeStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    showToast("当前浏览器无法保存，但本次操作已生效", "alert");
  }
}

function escapeHTML(value) {
  return String(value).replace(/[&<>'"]/g, character => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "'": "&#39;", '"': "&quot;" })[character]);
}

function icon(name) {
  return `<svg aria-hidden="true"><use href="#icon-${name}"></use></svg>`;
}

function timeToMinutes(time) {
  const [hours, minutes] = time.split(":").map(Number);
  return hours * 60 + minutes;
}

function isScheduleToday(now = new Date()) {
  return now.getMonth() === 11 && now.getDate() === 8;
}

function sourceLabel(event) {
  if (event.conflict) return "两家记录有差异";
  if (event.sources.length === 2) return "两家均收录";
  return event.sources[0] === "momo" ? "仅 momo 姐" : "仅每天进步一点点";
}

function dayPeriod(time) {
  const hour = Number(time.slice(0, 2));
  if (hour < 9) return "早间好运";
  if (hour < 12) return "上午场";
  if (hour < 17) return "午间场";
  if (hour < 20) return "晚间场";
  return "夜间压轴";
}

function getFilteredEvents() {
  const query = state.query.trim().toLocaleLowerCase("zh-CN");
  return events.filter(event => {
    const matchesPrize = state.prize === "all" || event.categories.includes(state.prize);
    let matchesSource = true;
    if (state.source === "both") matchesSource = event.sources.length === 2;
    if (state.source === "momo" || state.source === "daily") {
      matchesSource = event.sources.length === 1 && event.sources[0] === state.source;
    }
    if (state.source === "conflict") matchesSource = Boolean(event.conflict);
    const matchesFavorites = !state.favoritesOnly || state.favorites.has(event.id);
    const haystack = `${event.host} ${event.prize} ${event.time} ${sourceLabel(event)}`.toLocaleLowerCase("zh-CN");
    return matchesPrize && matchesSource && matchesFavorites && (!query || haystack.includes(query));
  });
}

function eventCard(event) {
  const favorite = state.favorites.has(event.id);
  const classes = ["event-card"];
  if (event.conflict) classes.push("is-conflict");
  if (event.sources.length === 1) classes.push("is-single");
  if (event.id === nearestEventId) classes.push("is-next");
  const dots = ["momo", "daily"].map(source => `<i class="${event.sources.includes(source) ? "is-on" : ""}"></i>`).join("");
  return `
    <article class="${classes.join(" ")}" data-event-card="${event.id}" style="--event-view-name: event-${event.id}">
      ${event.id === nearestEventId ? '<span class="event-next-label">最近一场</span>' : ""}
      <button class="event-main" type="button" data-open-event="${event.id}" aria-label="查看 ${escapeHTML(event.host)} ${escapeHTML(event.time)} 场次详情">
        <span class="event-time-inline">${escapeHTML(event.time)}${event.conflict ? "?" : ""}</span>
        <span class="event-name">
          <strong>${escapeHTML(event.host)}</strong>
          <small><span class="source-dots" aria-hidden="true">${dots}</span>${escapeHTML(sourceLabel(event))}</small>
        </span>
        <span class="event-prize">${escapeHTML(event.prize)}</span>
      </button>
      <button class="favorite-button" type="button" data-favorite="${event.id}" aria-label="${favorite ? "取消收藏" : "收藏"} ${escapeHTML(event.host)}" aria-pressed="${favorite}">
        ${icon("star")}
      </button>
    </article>`;
}

function renderSchedule(animate = false) {
  const update = () => {
    const filtered = getFilteredEvents();
    const groups = new Map();
    filtered.forEach(event => {
      if (!groups.has(event.time)) groups.set(event.time, []);
      groups.get(event.time).push(event);
    });
    scheduleList.className = `schedule-list ${state.view === "grid" ? "grid-view" : "timeline-view"}`;
    const sortedGroups = [...groups.entries()].sort((a, b) => timeToMinutes(b[0]) - timeToMinutes(a[0]));
    scheduleList.innerHTML = sortedGroups.map(([time, groupEvents]) => `
      <section class="time-block reveal-on-scroll" data-time-group="${time}" aria-label="${time}，${groupEvents.length}场">
        <div class="time-marker"><time datetime="${SCHEDULE_DATE.slice(0, 4)}-${SCHEDULE_DATE.slice(4, 6)}-${SCHEDULE_DATE.slice(6)}T${time}:00+08:00">${time}</time><span>${dayPeriod(time)}<b>${groupEvents.length} 场</b></span></div>
        <div class="time-events">${groupEvents.map(eventCard).join("")}</div>
      </section>`).join("");

    resultCount.textContent = filtered.length === events.length ? `共 ${events.length} 场好运` : `找到 ${filtered.length} 场好运`;
    emptyState.hidden = filtered.length !== 0;
    scheduleList.hidden = filtered.length === 0;
    document.querySelector(".day-pulse").hidden = filtered.length === 0;
    const hasFilters = state.prize !== "all" || state.source !== "all" || state.query || state.favoritesOnly;
    resetFiltersButton.hidden = !hasFilters;
    document.querySelector("#clear-search").hidden = !state.query;
    document.querySelector("#favorite-count").textContent = state.favorites.size;
    favoritesFilter.setAttribute("aria-pressed", String(state.favoritesOnly));
    document.querySelectorAll("[data-prize]").forEach(button => {
      const active = button.dataset.prize === state.prize;
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-pressed", String(active));
    });
    document.querySelectorAll("[data-view]").forEach(button => {
      const active = button.dataset.view === state.view;
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-pressed", String(active));
    });
    observeReveals();
  };

  if (animate && document.startViewTransition && !reduceMotion.matches) {
    if (activeViewTransition) activeViewTransition.skipTransition();
    const transition = document.startViewTransition(update);
    activeViewTransition = transition;
    transition.ready.catch(() => {});
    transition.updateCallbackDone.catch(() => {});
    transition.finished.catch(() => {}).finally(() => {
      if (activeViewTransition === transition) activeViewTransition = null;
    });
  } else {
    update();
  }
}

function resetFilters() {
  state.prize = "all";
  state.source = "all";
  state.query = "";
  state.favoritesOnly = false;
  searchInput.value = "";
  sourceFilter.value = "all";
  renderSchedule(true);
}

function toggleFavorite(id) {
  const event = events.find(item => item.id === id);
  if (!event) return;
  const willFavorite = !state.favorites.has(id);
  if (willFavorite) state.favorites.add(id);
  else state.favorites.delete(id);
  writeStorage(storageKeys.favorites, [...state.favorites]);
  renderSchedule(true);
  if (state.currentEventId === id && dialog.open) renderDialog(event);
  showToast(willFavorite ? `已收藏 ${event.host}，好运不迷路` : `已取消收藏 ${event.host}`, willFavorite ? "star" : "check");
}

function openEvent(id) {
  const event = events.find(item => item.id === id);
  if (!event) return;
  state.currentEventId = id;
  renderDialog(event);
  if (!dialog.open) dialog.showModal();
  document.body.classList.add("dialog-open");
}

function renderDialog(event) {
  const favorite = state.favorites.has(event.id);
  const sources = event.sources.map(source => source === "momo" ? "福袋锦鲤 momo 姐" : "每天进步一点点").join("、");
  dialogContent.innerHTML = `
    <span class="dialog-kicker">${icon("spark")}${event.conflict ? "DOUBLE CHECK / 待核对" : "LUCKY SESSION / 今日好运"}</span>
    <strong class="dialog-time">${escapeHTML(event.displayTime || event.time)}</strong>
    <h2 id="dialog-title">${escapeHTML(event.host)}</h2>
    <p class="dialog-prize">${icon("gift")}${escapeHTML(event.prize)}</p>
    <div class="dialog-source">
      <h3>情报来源</h3>
      <p><strong>${escapeHTML(sources)}</strong></p>
      <p>${escapeHTML(sourceLabel(event))} · 12月8日</p>
    </div>
    ${event.conflict ? `<div class="dialog-warning">${icon("alert")}<span>${escapeHTML(event.conflictNote)}</span></div>` : ""}
    <div class="dialog-actions">
      <button class="button ${favorite ? "is-favorite" : ""}" type="button" data-dialog-action="favorite">${icon("star")}${favorite ? "已收藏" : "收藏场次"}</button>
      <button class="button" type="button" data-dialog-action="calendar">${icon("calendar")}加入日历</button>
      <button class="button" type="button" data-dialog-action="copy">${icon("copy")}复制这场好运</button>
    </div>
    <p class="dialog-note">实际开播与奖品信息请以直播间为准</p>`;
}

function closeDialog() {
  dialog.close();
  document.body.classList.remove("dialog-open");
  state.currentEventId = null;
}

function eventText(event) {
  const time = event.displayTime || event.time;
  const note = event.conflict ? `；差异说明：${event.conflictNote}` : "";
  return `12月8日 ${time}｜${event.host}｜${event.prize}｜来源：${sourceLabel(event)}${note}`;
}

async function copyEvent(event) {
  const text = eventText(event);
  try {
    await navigator.clipboard.writeText(text);
    showToast("场次信息已复制", "copy");
  } catch {
    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.style.position = "fixed";
    textarea.style.opacity = "0";
    document.body.appendChild(textarea);
    textarea.select();
    const copied = document.execCommand("copy");
    textarea.remove();
    showToast(copied ? "场次信息已复制" : "复制失败，请手动复制", copied ? "copy" : "alert");
  }
}

function icsEscape(value) {
  return String(value).replace(/\\/g, "\\\\").replace(/\n/g, "\\n").replace(/,/g, "\\,").replace(/;/g, "\\;");
}

function downloadCalendar(event) {
  const time = event.time.replace(":", "") + "00";
  const date = `${SCHEDULE_DATE.slice(0, 4)}-${SCHEDULE_DATE.slice(4, 6)}-${SCHEDULE_DATE.slice(6)}`;
  const calendar = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Fortune Radar//Lucky Sessions//ZH-CN",
    "CALSCALE:GREGORIAN",
    "BEGIN:VEVENT",
    `UID:${event.id}-${SCHEDULE_DATE}@fortune-radar.local`,
    `DTSTAMP:${formatICSUTC(new Date())}`,
    `DTSTART;TZID=Asia/Shanghai:${SCHEDULE_DATE}T${time}`,
    `SUMMARY:${icsEscape(`${event.host} · ${event.prize}`)}`,
    `DESCRIPTION:${icsEscape(eventText(event))}`,
    `STATUS:${event.conflict ? "TENTATIVE" : "CONFIRMED"}`,
    "TRANSP:TRANSPARENT",
    "BEGIN:VALARM",
    "TRIGGER:-PT10M",
    "ACTION:DISPLAY",
    `DESCRIPTION:${icsEscape(`${event.host} 的福袋场次将在 10 分钟后开始`)}`,
    "END:VALARM",
    "END:VEVENT",
    "END:VCALENDAR"
  ].join("\r\n");
  const blob = new Blob([calendar], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `${date}-${event.host}-福袋时刻.ics`;
  document.body.appendChild(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  showToast(`已生成日历文件，含开播前 10 分钟提醒${event.conflict ? "；此场时间待核对" : ""}`, "calendar");
}

function formatICSUTC(date) {
  return date.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
}

function showToast(message, iconName = "check") {
  const region = document.querySelector("#toast-region");
  region.innerHTML = `<div class="toast">${icon(iconName)}<span>${escapeHTML(message)}</span></div>`;
  const toast = region.firstElementChild;
  setTimeout(() => {
    toast.classList.add("is-leaving");
    setTimeout(() => { if (region.contains(toast)) region.innerHTML = ""; }, 220);
  }, 2800);
}

function currentTime() {
  const now = new Date();
  return `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`;
}

function updateNextSession() {
  const now = new Date();
  const today = isScheduleToday(now);
  const nowMinutes = now.getHours() * 60 + now.getMinutes();
  const next = today ? events.filter(event => !event.conflict && timeToMinutes(event.time) >= nowMinutes).sort((a, b) => timeToMinutes(a.time) - timeToMinutes(b.time))[0] : events[0];
  nextEventId = next?.id || null;
  const nextLabel = document.querySelector("#next-label-text");
  const nextTime = document.querySelector("#next-time");
  const nextHost = document.querySelector("#next-host");
  const countdown = document.querySelector("#countdown");
  if (!next) {
    nextEventId = nearestEventId;
    nextLabel.textContent = "今日场次已收官";
    nextTime.textContent = "--:--";
    nextHost.textContent = "愿你好运满载";
    countdown.textContent = "最近一场为 22:30 陈伯";
    return;
  }
  nextLabel.textContent = today ? "下一场好运" : "当日首场好运";
  nextTime.textContent = next.time;
  nextHost.textContent = `${next.host} · ${next.prize}`;
  if (!today) {
    countdown.textContent = "12月8日 07:00，好运从这里开始";
    return;
  }
  const updateCountdown = () => {
    const liveNow = new Date();
    const target = new Date(liveNow);
    target.setHours(Number(next.time.slice(0, 2)), Number(next.time.slice(3)), 0, 0);
    const distance = Math.max(0, target - liveNow);
    const hours = Math.floor(distance / 3600000);
    const minutes = Math.floor((distance % 3600000) / 60000);
    const seconds = Math.floor((distance % 60000) / 1000);
    countdown.textContent = distance === 0 ? "就是现在，去直播间看看" : `距开播 ${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
  };
  updateCountdown();
}

function renderHeroPreview() {
  const container = document.querySelector("#hero-preview-list");
  const previewEvents = events.filter(event => !event.conflict).slice(0, 5);
  container.innerHTML = previewEvents.map(event => `
    <li>
      <button class="preview-row" type="button" data-open-event="${event.id}" aria-label="查看 ${escapeHTML(event.host)} ${escapeHTML(event.time)} 场次详情">
        <time class="preview-time">${escapeHTML(event.time)}</time>
        <span class="preview-host"><strong>${escapeHTML(event.host)}</strong><small>${escapeHTML(sourceLabel(event))}</small></span>
        <span class="preview-prize">${escapeHTML(event.prize)}</span>
      </button>
    </li>`).join("");
}

function renderPulseChart() {
  const chart = document.querySelector("#pulse-chart");
  const counts = Array.from({ length: 16 }, (_, index) => {
    const hour = index + 7;
    return events.filter(event => !event.conflict && Number(event.time.slice(0, 2)) === hour).length;
  });
  const max = Math.max(...counts);
  chart.innerHTML = counts.map((count, index) => {
    const hour = index + 7;
    const label = [7, 9, 12, 17, 19, 21, 22].includes(hour) ? String(hour).padStart(2, "0") : "";
    const height = count ? Math.max(12, Math.round(count / max * 100)) : 3;
    return `<button class="pulse-bar ${count ? "has-events" : ""} ${count === max ? "peak" : ""}" type="button" data-hour="${hour}" style="--bar-height:${height}%" aria-label="${hour}点，${count}场已确认场次" title="${String(hour).padStart(2, "0")}:00 · ${count}场"><i></i><span>${label}</span></button>`;
  }).join("");
}

function scrollToNext() {
  const targetId = nearestEventId;
  const target = document.querySelector(`[data-event-card="${targetId}"]`);
  if (!target) {
    resetFilters();
    requestAnimationFrame(() => document.querySelector(`[data-event-card="${targetId}"]`)?.scrollIntoView({ behavior: reduceMotion.matches ? "auto" : "smooth", block: "center" }));
    return;
  }
  target.scrollIntoView({ behavior: reduceMotion.matches ? "auto" : "smooth", block: "center" });
}

function observeReveals() {
  if (reduceMotion.matches || !("IntersectionObserver" in window)) {
    document.querySelectorAll(".reveal-on-scroll").forEach(element => element.classList.add("is-visible"));
    return;
  }
  if (!revealObserver) {
    revealObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.06, rootMargin: "0px 0px -30px" });
  }
  document.querySelectorAll(".reveal-on-scroll:not(.is-visible)").forEach(element => revealObserver.observe(element));
}

function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  const toggle = document.querySelector("#theme-toggle");
  toggle.setAttribute("aria-pressed", String(theme === "dark"));
  toggle.setAttribute("aria-label", theme === "dark" ? "切换至日间模式" : "切换至夜间模式");
  document.querySelector('meta[name="theme-color"]').content = theme === "dark" ? "#282019" : "#f4efe5";
  writeStorage(storageKeys.theme, theme);
}

function initTheme() {
  const saved = readStorage(storageKeys.theme, null);
  const preferred = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  applyTheme(saved === "dark" || saved === "light" ? saved : preferred);
}

const fortuneMessages = [
  "今日宜：准时出现，好运自然发生。",
  "好运签：心仪的礼物，正在向你靠近。",
  "好运签：早八不慌，晚间也有惊喜。",
  "今日宜：收藏喜欢的场次，然后静待好事。"
];

function celebrateFortune() {
  const bag = document.querySelector("#fortune-bag");
  const message = document.querySelector("#fortune-message");
  bag.classList.remove("is-open");
  void bag.offsetWidth;
  bag.classList.add("is-open");
  message.textContent = fortuneMessages[Math.floor(Math.random() * fortuneMessages.length)];
  message.classList.add("is-visible");
  launchConfetti(bag);
  setTimeout(() => bag.classList.remove("is-open"), 900);
  setTimeout(() => message.classList.remove("is-visible"), 3600);
}

function launchConfetti(originElement) {
  if (reduceMotion.matches) return;
  const canvas = document.querySelector("#confetti-canvas");
  const context = canvas.getContext("2d");
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = window.innerWidth * dpr;
  canvas.height = window.innerHeight * dpr;
  canvas.style.width = `${window.innerWidth}px`;
  canvas.style.height = `${window.innerHeight}px`;
  context.scale(dpr, dpr);
  const rect = originElement.getBoundingClientRect();
  const origin = { x: rect.left + rect.width / 2, y: rect.top + rect.height * 0.28 };
  const colors = ["#ad3c2c", "#d2aa62", "#f1d99b", "#7f2b24", "#e9c77e"];
  const particles = Array.from({ length: window.innerWidth < 600 ? 65 : 110 }, () => {
    const angle = -Math.PI * (0.12 + Math.random() * 0.76);
    const speed = 5 + Math.random() * 9;
    return {
      x: origin.x, y: origin.y,
      vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed - 2,
      gravity: 0.18 + Math.random() * 0.08,
      width: 3 + Math.random() * 5, height: 6 + Math.random() * 8,
      color: colors[Math.floor(Math.random() * colors.length)],
      rotation: Math.random() * Math.PI, rotationSpeed: (Math.random() - 0.5) * 0.25,
      life: 100 + Math.random() * 40
    };
  });
  function frame() {
    context.clearRect(0, 0, window.innerWidth, window.innerHeight);
    let alive = false;
    particles.forEach(particle => {
      if (particle.life <= 0) return;
      alive = true;
      particle.life -= 1;
      particle.vy += particle.gravity;
      particle.vx *= 0.992;
      particle.x += particle.vx;
      particle.y += particle.vy;
      particle.rotation += particle.rotationSpeed;
      context.save();
      context.translate(particle.x, particle.y);
      context.rotate(particle.rotation);
      context.globalAlpha = Math.min(1, particle.life / 25);
      context.fillStyle = particle.color;
      context.fillRect(-particle.width / 2, -particle.height / 2, particle.width, particle.height);
      context.restore();
    });
    if (alive) requestAnimationFrame(frame);
    else context.clearRect(0, 0, window.innerWidth, window.innerHeight);
  }
  requestAnimationFrame(frame);
}

function bindEvents() {
  document.querySelectorAll("[data-prize]").forEach(button => button.addEventListener("click", () => {
    state.prize = button.dataset.prize;
    renderSchedule(true);
  }));

  sourceFilter.addEventListener("change", () => {
    state.source = sourceFilter.value;
    renderSchedule(true);
  });

  searchInput.addEventListener("input", () => {
    state.query = searchInput.value;
    renderSchedule(false);
  });

  document.querySelector("#clear-search").addEventListener("click", () => {
    state.query = "";
    searchInput.value = "";
    searchInput.focus();
    renderSchedule(true);
  });

  favoritesFilter.addEventListener("click", () => {
    state.favoritesOnly = !state.favoritesOnly;
    renderSchedule(true);
  });

  document.querySelectorAll("[data-view]").forEach(button => button.addEventListener("click", () => {
    state.view = button.dataset.view;
    renderSchedule(true);
  }));

  resetFiltersButton.addEventListener("click", resetFilters);
  document.querySelector("[data-reset-all]").addEventListener("click", resetFilters);

  scheduleList.addEventListener("click", event => {
    const favoriteButton = event.target.closest("[data-favorite]");
    const openButton = event.target.closest("[data-open-event]");
    if (favoriteButton) toggleFavorite(favoriteButton.dataset.favorite);
    else if (openButton) openEvent(openButton.dataset.openEvent);
  });

  document.addEventListener("click", event => {
    const openButton = event.target.closest("[data-open-event]");
    if (openButton && !scheduleList.contains(openButton)) openEvent(openButton.dataset.openEvent);
    if (event.target.closest("[data-scroll-conflicts]")) {
      document.querySelector("#conflicts").scrollIntoView({ behavior: reduceMotion.matches ? "auto" : "smooth" });
    }
  });

  document.querySelector("#dialog-close").addEventListener("click", closeDialog);
  dialog.addEventListener("close", () => {
    document.body.classList.remove("dialog-open");
    state.currentEventId = null;
  });
  dialog.addEventListener("click", event => {
    if (event.target === dialog) closeDialog();
  });
  dialogContent.addEventListener("click", event => {
    const actionButton = event.target.closest("[data-dialog-action]");
    const current = events.find(item => item.id === state.currentEventId);
    if (!actionButton || !current) return;
    if (actionButton.dataset.dialogAction === "favorite") toggleFavorite(current.id);
    if (actionButton.dataset.dialogAction === "calendar") downloadCalendar(current);
    if (actionButton.dataset.dialogAction === "copy") copyEvent(current);
  });

  document.querySelectorAll("[data-focus-search]").forEach(button => button.addEventListener("click", () => {
    searchInput.scrollIntoView({ behavior: reduceMotion.matches ? "auto" : "smooth", block: "center" });
    setTimeout(() => searchInput.focus(), reduceMotion.matches ? 0 : 350);
  }));

  document.addEventListener("keydown", event => {
    const typing = ["INPUT", "TEXTAREA", "SELECT"].includes(document.activeElement?.tagName);
    if (event.key === "/" && !typing && !dialog.open) {
      event.preventDefault();
      searchInput.focus();
    }
    if (event.key === "Escape" && document.activeElement === searchInput && searchInput.value) {
      state.query = "";
      searchInput.value = "";
      renderSchedule(true);
    }
  });

  document.querySelector("#theme-toggle").addEventListener("click", () => {
    applyTheme(document.documentElement.dataset.theme === "dark" ? "light" : "dark");
  });

  document.querySelector("#open-fortune").addEventListener("click", celebrateFortune);
  document.querySelector("#fortune-bag").addEventListener("click", celebrateFortune);
  document.querySelector("#show-next").addEventListener("click", scrollToNext);

  document.querySelector("#pulse-chart").addEventListener("click", event => {
    const bar = event.target.closest("[data-hour]");
    if (!bar) return;
    const group = [...document.querySelectorAll("[data-time-group]")].find(element => Number(element.dataset.timeGroup.slice(0, 2)) === Number(bar.dataset.hour));
    if (group) group.scrollIntoView({ behavior: reduceMotion.matches ? "auto" : "smooth", block: "start" });
    else showToast("当前筛选下，这个时段没有场次", "clock");
  });

  let ticking = false;
  window.addEventListener("scroll", () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      const progress = scrollable > 0 ? window.scrollY / scrollable : 0;
      document.querySelector("#scroll-progress-bar").style.transform = `scaleX(${Math.min(1, progress)})`;
      document.querySelector("#site-header").classList.toggle("is-scrolled", window.scrollY > 12);
      ticking = false;
    });
  }, { passive: true });

  if (window.matchMedia("(pointer: fine)").matches && !reduceMotion.matches) {
    const art = document.querySelector("#hero-art");
    const bag = document.querySelector("#fortune-bag");
    art.addEventListener("pointermove", event => {
      const rect = art.getBoundingClientRect();
      const x = ((event.clientX - rect.left) / rect.width - 0.5) * 12;
      const y = ((event.clientY - rect.top) / rect.height - 0.5) * 10;
      bag.style.setProperty("--bag-x", `${x}px`);
      bag.style.setProperty("--bag-y", `${y}px`);
    });
    art.addEventListener("pointerleave", () => {
      bag.style.setProperty("--bag-x", "0px");
      bag.style.setProperty("--bag-y", "0px");
    });
  }
}

function validateData() {
  const ids = new Set(events.map(event => event.id));
  const momoCount = events.filter(event => event.sources.includes("momo")).length;
  const dailyCount = events.filter(event => event.sources.includes("daily")).length;
  console.assert(events.length === 42, `合并去重应为42场，当前${events.length}场`);
  console.assert(ids.size === events.length, "主播场次ID必须唯一");
  console.assert(momoCount === 40, `momo姐应为40场，当前${momoCount}场`);
  console.assert(dailyCount === 41, `每天进步一点点应为41场，当前${dailyCount}场`);
}

validateData();
initTheme();
updateNextSession();
renderHeroPreview();
renderPulseChart();
renderSchedule(false);
bindEvents();
observeReveals();
setInterval(updateNextSession, 1000);
