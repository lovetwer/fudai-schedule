const SNAPSHOT = new Date('2026-12-08T10:24:00');
const clock = new Date(SNAPSHOT);
const LIVE_MINUTES = 30;

const momo = '福袋锦鲤 momo 姐';
const daily = '每天进步一点点';

const rawEvents = [
  ['07:00', '阿雅', '苹果平板', 'tablet', 'iPad', 'both'],
  ['07:00', '刘南希', '苹果手机', 'phone', 'iPhone', 'both'],
  ['07:30', '郭小胖', '苹果手机', 'phone', 'iPhone', 'both'],
  ['07:50', '刘11生活号', '苹果平板', 'tablet', 'iPad', 'both'],
  ['08:00', '国岳', '苹果手机', 'phone', 'iPhone', 'both'],
  ['08:00', '孙铉', '苹果手机', 'phone', 'iPhone', 'both'],
  ['08:00', '祝晓晓', '苹果手机', 'phone', 'iPhone', 'both'],
  ['08:00', '刘媛媛', '苹果手机', 'phone', 'iPhone', 'both'],
  ['08:00', '蒙安夫妇', '苹果手机', 'phone', 'iPhone', 'both'],
  ['08:00', '金爱麟', '苹果手机', 'phone', 'iPhone', 'both'],
  ['08:00', '张杨果而', '苹果平板', 'tablet', 'iPad', 'both'],
  ['08:00', '温仙女', 'iPad / 手机', 'tablet', 'iPad', 'both'],
  ['08:00', '是贝贝妈吖', '电脑 / iPad', 'computer', 'Mac', 'both'],
  ['08:00', '王小薯', '苹果平板', 'tablet', 'iPad', 'both'],
  ['08:00', '董太太', '苹果平板', 'tablet', 'iPad', 'both'],
  ['08:30', '叶一茜', '小米家电', 'appliance', '小米家电', 'momo'],
  ['08:30', '小小莎老师', '苹果手机', 'phone', 'iPhone', 'daily'],
  ['08:50', '老板上班了', '手机', 'phone', '智能手机', 'both'],
  ['09:00', '黄奕', '苹果手机', 'phone', 'iPhone', 'both'],
  ['09:00', '董先生', '苹果手机', 'phone', 'iPhone', 'both'],
  ['09:00', '小玉一家人', '苹果平板', 'tablet', 'iPad', 'both'],
  ['09:10', '浙大曾sir', '大疆相机', 'camera', '大疆相机', 'both'],
  ['10:00', '陈彦妃', '苹果平板', 'tablet', 'iPad', 'both'],
  ['10:00', '吴雅婷', '苹果平板', 'tablet', 'iPad', 'both'],
  ['10:00', '将大菜', '手机', 'phone', '智能手机', 'both'],
  ['10:00', '于明加', '苹果平板', 'tablet', 'iPad', 'both'],
  ['11:00', '高矮胖瘦', '苹果手机', 'phone', 'iPhone', 'both'],
  ['11:00', '大金小金', '苹果平板', 'tablet', 'iPad', 'both'],
  ['12:00', '幻影哥', '苹果手机', 'phone', 'iPhone', 'both'],
  ['12:00', '云上珠宝', '苹果手机', 'phone', 'iPhone', 'both'],
  ['12:00', '哦王小明', '苹果平板', 'tablet', 'iPad', 'both'],
  ['17:00', '一枝南南', '苹果平板', 'tablet', 'iPad', 'both'],
  ['18:00', '朱梓骁', '苹果手机', 'phone', 'iPhone', 'both'],
  ['19:00', '华少', '手机', 'phone', '智能手机', 'both'],
  ['19:00', '唐艺', '苹果手机', 'phone', 'iPhone', 'daily'],
  ['19:30', '红豆', '苹果手机', 'phone', 'iPhone', 'both'],
  ['21:00', '陈泽', '苹果手机', 'phone', 'iPhone', 'both'],
  ['21:00', '旭旭宝宝', '苹果手机', 'phone', 'iPhone', 'both'],
  ['21:30', '黄老板和多多', '手机 / 平板', 'phone', '手机 / 平板', 'both'],
  ['22:30', '陈伯', '苹果手机', 'phone', 'iPhone', 'both'],
];

const events = rawEvents.map(([time, name, prize, category, prizeShort, source], index) => {
  const [hour, minute] = time.split(':').map(Number);
  const start = new Date(clock);
  start.setHours(hour, minute, 0, 0);
  return { id: index + 1, time, name, prize, category, prizeShort, source, start, conflict: false, comparison: null };
});

events.push({
  id: 41, time: '08:00 / 09:00', name: '黄有明', prize: '平板 / 手机', category: 'phone', prizeShort: '平板 / 手机', source: 'conflict', conflict: true,
  start: new Date('2026-12-08T08:00:00'), comparison: [{ source: momo, value: '09:00 · 手机' }, { source: daily, value: '08:00 · 平板' }]
});
events.push({
  id: 42, time: '20:00 / 21:30', name: '森与知己一家', prize: '奖品待确认', category: 'other', prizeShort: '待确认', source: 'conflict', conflict: true,
  start: new Date('2026-12-08T20:00:00'), comparison: [{ source: momo, value: '21:30 开抢' }, { source: daily, value: '20:00 开抢' }]
});

const iconMap = { phone: 'i-phone', tablet: 'i-tablet', computer: 'i-laptop', camera: 'i-camera', appliance: 'i-home', other: 'i-bag' };
const assetMap = { phone: 'assets/phone.webp', tablet: 'assets/tablet.webp', computer: 'assets/gift-box.webp', camera: 'assets/gift-box.webp', appliance: 'assets/gift-box.webp', other: 'assets/lucky-bag.webp' };
const assetAlt = { phone: '苹果手机奖品素材', tablet: '苹果平板奖品素材', computer: '电脑奖品素材', camera: '相机奖品素材', appliance: '家电奖品素材', other: '福袋奖品素材' };
const sourceLabel = { both: '双来源', momo: '仅 momo 姐', daily: '仅每天进步一点点', conflict: '来源有差异' };
const state = { filter: 'all', prize: 'all', query: '', view: 'list', favorites: new Set(), searchIndex: 0, searchResults: [] };

try {
  const saved = JSON.parse(localStorage.getItem('lucky-bag-favorites') || '[]');
  state.favorites = new Set(saved.filter(id => Number.isInteger(id)));
} catch {}

const $ = selector => document.querySelector(selector);
const $$ = selector => [...document.querySelectorAll(selector)];
const icon = name => `<svg aria-hidden="true"><use href="#${name}"/></svg>`;
const escapeHTML = value => String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]));
const prizeAsset = category => assetMap[category] || assetMap.other;
const prizeThumb = (event, className) => `<span class="asset-frame ${className}"><img class="asset-img" src="${prizeAsset(event.category)}" alt="${escapeHTML(assetAlt[event.category] || assetAlt.other)}" width="1024" height="1024" loading="lazy"></span>`;

function getStatus(event) {
  const end = new Date(event.start.getTime() + LIVE_MINUTES * 60000);
  if (clock >= event.start && clock < end) return 'live';
  if (clock < event.start) return 'upcoming';
  return 'past';
}

function statusTag(status) {
  if (status === 'live') return '<span class="status-tag live"><i></i>直播中</span>';
  if (status === 'upcoming') return '<span class="status-tag upcoming"><i></i>即将开抢</span>';
  return '<span class="status-tag past"><i></i>已结束</span>';
}

function sourceBadge(source) {
  return `<span class="source-mini ${source === 'daily' ? 'daily' : source === 'momo' ? 'momo' : ''}">${sourceLabel[source]}</span>`;
}

function countdown(event) {
  const diff = event.start - clock;
  if (diff <= 0) return getStatus(event) === 'live' ? '正在直播' : '已开抢';
  const totalSeconds = Math.floor(diff / 1000);
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  if (hours > 0) return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
  return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}

function renderLive() {
  const live = events.filter(event => getStatus(event) === 'live');
  $('#liveGrid').innerHTML = live.map((event, index) => `
    <article class="live-card ${index === 0 ? 'featured' : ''}" style="--i:${index}">
      <div class="live-card-top"><span class="live-badge"><i></i>LIVE</span><time class="live-time">${event.time}</time></div>
      <div class="live-prize-thumb">${prizeThumb(event, 'thumb-lg')}</div>
      <h3 title="${escapeHTML(event.name)}">${escapeHTML(event.name)}</h3>
      <p class="prize-name">${escapeHTML(event.prize)}</p>
      <div class="live-card-bottom">${sourceBadge(event.source)}<button class="card-open" type="button" data-detail="${event.id}" aria-label="查看 ${escapeHTML(event.name)} 的福袋详情">${icon('i-arrow')}</button></div>
    </article>`).join('');
  if (!live.length) $('#liveGrid').innerHTML = '<div class="search-empty">此刻暂无直播中的场次，看看即将开抢的好礼吧。</div>';
}

function filteredEvents() {
  const query = state.query.trim().toLowerCase();
  return events.filter(event => {
    const status = getStatus(event);
    const statusMatch = state.filter === 'all' || (state.filter === 'favorites' ? state.favorites.has(event.id) : status === state.filter);
    const prizeMatch = state.prize === 'all' || event.category === state.prize;
    const queryMatch = !query || `${event.name} ${event.prize} ${event.time}`.toLowerCase().includes(query);
    return statusMatch && prizeMatch && queryMatch;
  }).sort((a, b) => a.start - b.start);
}

function eventRow(event, index) {
  const status = getStatus(event);
  const favorite = state.favorites.has(event.id);
  return `<article class="event-row ${status === 'live' ? 'is-live' : ''}" style="--i:${Math.min(index, 12)}">
    <time class="event-time"><strong>${event.conflict ? event.time.split(' / ')[0] : event.time}</strong><span>${status === 'live' ? 'LIVE NOW' : status === 'upcoming' ? countdown(event) : '12月8日'}</span></time>
    <div class="event-person"><h3><button type="button" data-detail="${event.id}" title="${escapeHTML(event.name)}">${escapeHTML(event.name)}</button>${event.conflict ? '<span class="flag conflict">待核对</span>' : ''}</h3><p>${sourceBadge(event.source)}${statusTag(status)}</p></div>
    <div class="event-prize">${prizeThumb(event, 'thumb-sm')}<div><strong>${escapeHTML(event.prize)}</strong><span>${event.conflict ? '双来源信息不一致' : '以直播间实际开抢为准'}</span></div></div>
    <div class="event-flags">${event.source !== 'both' && !event.conflict ? `<span class="flag">${event.source === 'momo' ? 'momo 独有' : '进步独有'}</span>` : ''}</div>
    <div class="event-actions"><button class="favorite-button ${favorite ? 'active' : ''}" type="button" data-favorite="${event.id}" aria-pressed="${favorite}" aria-label="${favorite ? '取消' : '添加'} ${escapeHTML(event.name)} 的开抢提醒">${icon('i-heart')}</button></div>
  </article>`;
}

function renderEvents() {
  const list = filteredEvents();
  const listElement = $('#eventList');
  listElement.className = `event-list ${state.view === 'timeline' ? 'timeline' : ''}`;
  listElement.innerHTML = list.map(eventRow).join('');
  $('#emptyState').hidden = list.length !== 0;
  $('#resultSummary').textContent = `共 ${list.length} 场 · ${state.query ? `“${state.query}” 的搜索结果` : state.filter === 'favorites' ? '我的开抢提醒' : '按开抢时间排序'}`;
  $$('.filter-tab').forEach(tab => {
    const active = tab.dataset.filter === state.filter;
    tab.classList.toggle('active', active);
    tab.setAttribute('aria-pressed', String(active));
  });
  $$('.view-button').forEach(button => {
    const active = button.dataset.view === state.view;
    button.classList.toggle('active', active);
    button.setAttribute('aria-pressed', String(active));
  });
}

function updateStats() {
  const liveCount = events.filter(event => getStatus(event) === 'live').length;
  const upcomingCount = events.filter(event => getStatus(event) === 'upcoming').length;
  const appleCount = events.filter(event => event.category !== 'appliance' && event.category !== 'camera' && event.category !== 'other').length;
  const counters = $$('.count-up');
  counters[0].textContent = '42';
  counters[1].dataset.target = String(liveCount);
  counters[2].dataset.target = String(appleCount);
  counters[3].dataset.target = '2';
  $$('.filter-tab[data-filter="all"] span').forEach(el => el.textContent = events.length);
  $$('.filter-tab[data-filter="live"] span').forEach(el => el.textContent = liveCount);
  $$('.filter-tab[data-filter="upcoming"] span').forEach(el => el.textContent = upcomingCount);
}

function animateCounters() {
  $$('.count-up').forEach(counter => {
    if (counter.dataset.animated) return;
    counter.dataset.animated = 'true';
    const target = Number(counter.dataset.target);
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) { counter.textContent = target; return; }
    const start = performance.now();
    const duration = 900;
    function frame(now) {
      const progress = Math.min((now - start) / duration, 1);
      counter.textContent = Math.round(target * (1 - Math.pow(1 - progress, 4)));
      if (progress < 1) requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  });
}

function saveFavorites() {
  try { localStorage.setItem('lucky-bag-favorites', JSON.stringify([...state.favorites])); } catch {}
  const count = state.favorites.size;
  $('.notification-count').hidden = count === 0;
  $('.notification-count').textContent = count;
}

function toast(message, iconName = 'i-check') {
  const element = document.createElement('div');
  element.className = 'toast';
  element.innerHTML = `${icon(iconName)}<span>${escapeHTML(message)}</span>`;
  $('#toastRegion').append(element);
  setTimeout(() => { element.classList.add('leaving'); setTimeout(() => element.remove(), 260); }, 3200);
}

function toggleFavorite(id) {
  const event = events.find(item => item.id === id);
  if (state.favorites.has(id)) {
    state.favorites.delete(id);
    toast(`已取消 ${event.name} 的提醒`);
  } else {
    state.favorites.add(id);
    toast(`已添加 ${event.name} 的开抢提醒`, 'i-bell');
  }
  saveFavorites();
  renderEvents();
  const dialogButton = $(`#detailContent [data-favorite="${id}"]`);
  if (dialogButton) dialogButton.innerHTML = `${icon(state.favorites.has(id) ? 'i-check' : 'i-bell')}${state.favorites.has(id) ? '已添加提醒' : '添加开抢提醒'}`;
}

function openDetail(id) {
  const event = events.find(item => item.id === id);
  if (!event) return;
  const status = getStatus(event);
  const favorite = state.favorites.has(id);
  const comparison = event.comparison ? `<div class="source-comparison">${event.comparison.map(item => `<div><span>${item.source}</span><strong>${item.value}</strong></div>`).join('')}</div>` : '';
  $('#detailContent').innerHTML = `
    <div class="detail-hero"><span class="detail-status">${statusTag(status)} 12月8日</span><h2 id="detailTitle">${escapeHTML(event.name)}</h2><div class="detail-time">${event.conflict ? event.time.split(' / ')[0] : event.time}<small>${status === 'upcoming' ? `距开抢 ${countdown(event)}` : status === 'live' ? '好运正在派送中' : '本场已结束'}</small></div></div>
    <div class="detail-body">
      <div class="detail-prize">${prizeThumb(event, 'thumb-xl')}<div><span>本场奖品</span><h3>${escapeHTML(event.prize)}</h3></div></div>
      <div class="detail-grid"><div class="detail-field"><span>情报来源</span><strong>${sourceLabel[event.source]}</strong></div><div class="detail-field"><span>数据状态</span><strong>${event.conflict ? '双来源冲突 · 待核对' : '已合并去重'}</strong></div><div class="detail-field"><span>开抢日期</span><strong>2026年12月8日</strong></div><div class="detail-field"><span>注意事项</span><strong>以主播直播间为准</strong></div></div>
      ${comparison}
      <div class="detail-actions"><button class="secondary-button" type="button" data-copy-detail="${event.id}">${icon('i-copy')} 复制场次</button><button class="primary-button" type="button" data-favorite="${event.id}">${icon(favorite ? 'i-check' : 'i-bell')}${favorite ? '已添加提醒' : '添加开抢提醒'}</button></div>
    </div>`;
  $('#detailDialog').showModal();
}

function copyText(text) {
  if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(text);
  const textarea = document.createElement('textarea');
  textarea.value = text;
  textarea.style.position = 'fixed';
  textarea.style.opacity = '0';
  document.body.append(textarea);
  textarea.select();
  document.execCommand('copy');
  textarea.remove();
  return Promise.resolve();
}

function setFilter(filter) {
  state.filter = filter;
  renderEvents();
}

function renderGlobalResults() {
  const query = $('#globalSearch').value.trim().toLowerCase();
  state.searchResults = events.filter(event => `${event.name} ${event.prize} ${event.time}`.toLowerCase().includes(query)).slice(0, 7);
  state.searchIndex = 0;
  $('#globalResults').innerHTML = state.searchResults.length ? state.searchResults.map((event, index) => `
    <button class="search-result ${index === 0 ? 'selected' : ''}" type="button" data-search-index="${index}" data-detail="${event.id}">${prizeThumb(event, 'thumb-search')}<time>${event.conflict ? event.time.split(' / ')[0] : event.time}</time><span><strong>${escapeHTML(event.name)}</strong><small>${escapeHTML(event.prize)} · ${sourceLabel[event.source]}</small></span>${icon('i-chevron')}</button>`).join('') : '<div class="search-empty">没有找到相关场次，试试主播名或“手机”。</div>';
}

function openSearch() {
  $('#globalSearch').value = state.query;
  renderGlobalResults();
  $('#searchDialog').showModal();
  setTimeout(() => $('#globalSearch').focus(), 50);
}

function exportCSV() {
  const rows = [['开抢时间', '主播', '奖品', '状态', '来源'], ...filteredEvents().map(event => [event.conflict ? event.time : event.time, event.name, event.prize, getStatus(event) === 'live' ? '直播中' : getStatus(event) === 'upcoming' ? '即将开抢' : '已结束', sourceLabel[event.source]])];
  const csv = '\uFEFF' + rows.map(row => row.map(value => `"${String(value).replaceAll('"', '""')}"`).join(',')).join('\r\n');
  const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8;' }));
  const link = document.createElement('a');
  link.href = url;
  link.download = '福袋雷达_12月8日.csv';
  document.body.append(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
  toast('清单已导出为 CSV');
}

document.addEventListener('click', event => {
  const detail = event.target.closest('[data-detail]');
  if (detail) {
    if ($('#searchDialog').open) $('#searchDialog').close();
    openDetail(Number(detail.dataset.detail));
    return;
  }
  const favorite = event.target.closest('[data-favorite]');
  if (favorite) { toggleFavorite(Number(favorite.dataset.favorite)); return; }
  const copy = event.target.closest('[data-copy-detail]');
  if (copy) {
    const item = events.find(entry => entry.id === Number(copy.dataset.copyDetail));
    copyText(`12月8日 ${item.time}｜${item.name}｜${item.prize}｜${sourceLabel[item.source]}`).then(() => toast('场次信息已复制'));
    return;
  }
  if (event.target.closest('[data-close-dialog]')) event.target.closest('dialog').close();
});

$$('.filter-tab').forEach(tab => tab.addEventListener('click', () => setFilter(tab.dataset.filter)));
$('#prizeFilter').addEventListener('change', event => { state.prize = event.target.value; renderEvents(); });
$('#searchInput').addEventListener('input', event => { state.query = event.target.value; renderEvents(); });
$('#resetFilters').addEventListener('click', () => {
  state.filter = 'all'; state.prize = 'all'; state.query = ''; $('#prizeFilter').value = 'all'; $('#searchInput').value = ''; renderEvents();
});
$$('.view-button').forEach(button => button.addEventListener('click', () => { state.view = button.dataset.view; renderEvents(); }));
$('#shareSummary').addEventListener('click', () => {
  const live = events.filter(event => getStatus(event) === 'live');
  copyText(`【福袋雷达 · 12月8日】共42场，当前直播中${live.length}场：${live.map(event => `${event.time} ${event.name}（${event.prize}）`).join('；')}。信息来自福袋锦鲤momo姐、每天进步一点点，以直播间为准。`).then(() => toast('今日情报已复制，快去分享吧', 'i-copy'));
});
$('#headerExport').addEventListener('click', event => { event.preventDefault(); exportCSV(); });
$('#conflictShortcut').addEventListener('click', () => openDetail(41));
$('#reviewConflicts').addEventListener('click', () => openDetail(41));
$('#mobileSearch').addEventListener('click', openSearch);
$('.search-trigger').addEventListener('click', openSearch);
$('#mobileFavorites').addEventListener('click', () => { setFilter('favorites'); $('#schedule').scrollIntoView({ behavior: 'smooth' }); });
$('.notification-button').addEventListener('click', () => { setFilter('favorites'); $('#schedule').scrollIntoView({ behavior: 'smooth' }); });
$$('[data-set-filter]').forEach(link => link.addEventListener('click', () => setFilter(link.dataset.setFilter)));
$('#globalSearch').addEventListener('input', renderGlobalResults);
$('#globalSearch').addEventListener('keydown', event => {
  if (!state.searchResults.length) return;
  if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
    event.preventDefault();
    state.searchIndex = (state.searchIndex + (event.key === 'ArrowDown' ? 1 : -1) + state.searchResults.length) % state.searchResults.length;
    $$('.search-result').forEach((element, index) => element.classList.toggle('selected', index === state.searchIndex));
    $$('.search-result')[state.searchIndex].scrollIntoView({ block: 'nearest' });
  }
  if (event.key === 'Enter') {
    event.preventDefault();
    const result = state.searchResults[state.searchIndex];
    if (result) $('#globalResults').querySelector(`[data-search-index="${state.searchIndex}"]`).click();
  }
});
document.addEventListener('keydown', event => {
  if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') { event.preventDefault(); openSearch(); }
});
$$('dialog').forEach(dialog => dialog.addEventListener('click', event => {
  const rect = dialog.getBoundingClientRect();
  if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
}));

const observer = new IntersectionObserver(entries => {
  if (entries.some(entry => entry.isIntersecting)) { animateCounters(); observer.disconnect(); }
}, { threshold: .3 });
observer.observe($('.stats-section'));

setInterval(() => {
  clock.setSeconds(clock.getSeconds() + 1);
  $$('.event-time span').forEach((element, index) => {
    const list = filteredEvents();
    const event = list[index];
    if (event && getStatus(event) === 'upcoming') element.textContent = countdown(event);
  });
}, 1000);

updateStats();
saveFavorites();
renderLive();
renderEvents();
