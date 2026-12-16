/* ==========================================================
   Zalo Feedback Studio — Core Application Logic (v2)
   - Authentic iOS SF Symbols & Zalo iOS icon set
   - 2 View Modes: Multi-screen & Interactive Phone Scroll + Capture
   - Default 1 screen + Auto-pagination when screen overflows
   - Zoom anchored to Screen 1 with smooth horizontal scroll
   ========================================================== */

(function () {
  'use strict';

  // ---------------- Inline SVG Presets ----------------
  const AVATAR_PRESETS = [
    createAvatarSvg('#334155', '#e2e8f0', 'T'),
    createAvatarSvg('#0f766e', '#ccfbf1', 'P'),
    createAvatarSvg('#7c2d12', '#ffedd5', 'A'),
    createAvatarSvg('#1d4ed8', '#dbeafe', 'H'),
    createAvatarSvg('#581c87', '#f3e8ff', 'M'),
    createAvatarSvg('#3f6212', '#ecfccb', 'K'),
  ];

  // Authentic Zalo iOS vector reaction icons (consistent across all browsers & OS)
  const ZALO_REACTION_SVGS = {
    heart: `<svg width="14" height="14" viewBox="0 0 24 24"><path fill="#F43F5E" d="M12 21.2C11.7 21.2 3 15.6 3 8.9 3 5.5 5.6 3 8.6 3c1.6 0 3 .8 3.4 1.9C12.4 3.8 13.8 3 15.4 3 18.4 3 21 5.5 21 8.9c0 6.7-8.7 12.3-9 12.3z"/><path fill="#FF8FA3" opacity="0.55" d="M6.3 7.8c.5-1.5 1.8-2.3 3-2.2-.8.7-1.4 1.8-1.6 3.1-.1.5-.9.5-1.2 0-.2-.3-.3-.6-.2-.9z"/></svg>`,
    like: `<svg width="14" height="14" viewBox="0 0 24 24"><path fill="#F59E0B" d="M2.5 11.2c0-.9.7-1.7 1.6-1.7h2.4c.9 0 1.6.8 1.6 1.7v8.2c0 .9-.7 1.6-1.6 1.6H4.1c-.9 0-1.6-.7-1.6-1.6v-8.2z"/><path fill="#FBBF24" d="M9.6 10.2l3.1-5.6c.4-.8 1.3-1.2 2.1-.9.9.3 1.4 1.2 1.2 2.2l-.7 3.3h4.2c1.4 0 2.4 1.3 2.1 2.7l-1.4 6.5c-.3 1.5-1.6 2.6-3.1 2.6H11c-1.1 0-2-.9-2-2v-7.5c0-.5.2-1 .6-1.3z"/></svg>`,
    haha: `<svg width="15" height="15" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10.5" fill="#FBBF24"/><path d="M5.6 8.8c1.1-1.2 2.5-1.2 3.4-.3" stroke="#5C3A08" stroke-width="1.6" stroke-linecap="round" fill="none"/><path d="M15 8.5c1-1 2.4-.9 3.4.3" stroke="#5C3A08" stroke-width="1.6" stroke-linecap="round" fill="none"/><path d="M6.4 11.4c3.6-.8 7.6-.8 11.2 0 .6.1.9.7.8 1.3-.7 3.8-3.2 6.3-6.4 6.3s-5.7-2.5-6.4-6.3c-.1-.6.2-1.2.8-1.3z" fill="#7C2D12"/><path d="M7.3 11.7c3-.6 6.4-.6 9.4 0l-.3 1.6c-2.8-.4-6-.4-8.8 0l-.3-1.6z" fill="#FFFFFF"/><path d="M8.8 16.4c1-1.1 2.1-1.6 3.2-1.6s2.2.5 3.2 1.6c-.9.9-2 1.4-3.2 1.4s-2.3-.5-3.2-1.4z" fill="#EF4444"/></svg>`,
    wow: `<svg width="15" height="15" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10.5" fill="#FBBF24"/><circle cx="8.5" cy="9.5" r="1.5" fill="#451A03"/><circle cx="15.5" cy="9.5" r="1.5" fill="#451A03"/><ellipse cx="12" cy="15.6" rx="2.6" ry="3.3" fill="#7C2D12"/></svg>`,
    sad: `<svg width="15" height="15" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10.5" fill="#FBBF24"/><circle cx="8.5" cy="10" r="1.4" fill="#451A03"/><circle cx="15.5" cy="10" r="1.4" fill="#451A03"/><path d="M8.5 16.8c1-1.4 2.2-2 3.5-2s2.5.6 3.5 2" stroke="#451A03" stroke-width="1.7" stroke-linecap="round" fill="none"/><path d="M17.5 13.5c1.1 1.6 1.5 2.7 1.5 3.4a1.5 1.5 0 0 1-3 0c0-.7.4-1.8 1.5-3.4z" fill="#38BDF8"/></svg>`,
    angry: `<svg width="15" height="15" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10.5" fill="#F97316"/><path d="M6.8 8.3l3.6 1.6M17.2 8.3l-3.6 1.6" stroke="#450A0A" stroke-width="1.8" stroke-linecap="round"/><circle cx="8.6" cy="11.6" r="1.35" fill="#450A0A"/><circle cx="15.4" cy="11.6" r="1.35" fill="#450A0A"/><path d="M8.5 16.8c1.1-1.2 2.3-1.7 3.5-1.7s2.4.5 3.5 1.7" stroke="#450A0A" stroke-width="1.7" stroke-linecap="round" fill="none"/></svg>`,
  };

  const REACTION_EMOJI_MAP = {
    heart: '❤️',
    like: '👍',
    haha: '😆',
    wow: '😮',
    sad: '😢',
    angry: '😠',
  };

  function createAvatarSvg(bg, fg, letter) {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="84" height="84" viewBox="0 0 84 84">
      <rect width="84" height="84" rx="42" fill="${bg}"/>
      <circle cx="42" cy="33" r="14" fill="${fg}" opacity="0.9"/>
      <path d="M18 74c3-14 13-22 24-22s21 8 24 22" fill="${fg}" opacity="0.9"/>
      <text x="42" y="40" text-anchor="middle" font-family="-apple-system,sans-serif" font-size="14" font-weight="700" fill="${bg}">${letter}</text>
    </svg>`;
    return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
  }

  function createSamplePhotoSvg(title, subtitle, c1, c2) {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="480" height="580" viewBox="0 0 480 580">
      <defs>
        <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="${c1}"/>
          <stop offset="100%" stop-color="${c2}"/>
        </linearGradient>
      </defs>
      <rect width="480" height="580" fill="url(#g)"/>
      <rect x="38" y="54" width="404" height="472" rx="20" fill="rgba(255,255,255,0.14)" stroke="rgba(255,255,255,0.3)" stroke-width="2"/>
      <text x="240" y="280" text-anchor="middle" font-family="-apple-system,sans-serif" font-size="28" font-weight="700" fill="#ffffff">${title}</text>
      <text x="240" y="320" text-anchor="middle" font-family="-apple-system,sans-serif" font-size="17" fill="rgba(255,255,255,0.85)">${subtitle}</text>
    </svg>`;
    return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
  }

  // ---------------- Utility Functions ----------------
  const uid = () => 'id_' + Math.random().toString(36).slice(2, 10) + Date.now().toString(36);
  const randInt = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;
  const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];

  function parseHHMM(str) {
    const m = String(str || '').trim().match(/^(\d{1,2}):(\d{2})$/);
    if (!m) return null;
    const h = parseInt(m[1], 10);
    const min = parseInt(m[2], 10);
    if (h < 0 || h > 23 || min < 0 || min > 59) return null;
    return h * 60 + min;
  }

  function formatHHMM(totalMinutes) {
    const wrapped = ((totalMinutes % 1440) + 1440) % 1440;
    const h = Math.floor(wrapped / 60);
    const m = wrapped % 60;
    return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
  }

  function generateNextRandomTime(prevTimeStr) {
    const prevMins = parseHHMM(prevTimeStr);
    if (prevMins === null) {
      return formatHHMM(randInt(8 * 60, 20 * 60));
    }
    const bucket = Math.random();
    let delta;
    if (bucket < 0.55) {
      delta = randInt(1, 14);
    } else if (bucket < 0.82) {
      delta = randInt(15, 55);
    } else {
      delta = randInt(56, 120);
    }
    return formatHHMM(prevMins + delta);
  }

  function generateRandomDuration() {
    const mins = randInt(0, 11);
    const secs = randInt(5, 58);
    return `${mins} phút ${secs} giây`;
  }

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function formatMessageText(text, blurPhone) {
    const escaped = escapeHtml(text);
    if (!blurPhone) return escaped;
    return escaped.replace(/\b(0\d{2,3})([\s.]?\d{3}[\s.]?\d{3,4})\b/g, '$1<span class="zalo-phone-blur">$2</span>');
  }

  function showToast(msg) {
    const el = document.getElementById('toast');
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => el.classList.remove('show'), 2800);
  }

  // ---------------- Application State ----------------
  let state = {
    projectName: '',
    contact: {
      gender: 'Anh',
      genderLowercase: true,
      name: 'Tuấn - Hải Dương',
      avatar: AVATAR_PRESETS[0],
    },
    galleryIconColor: 'gray', // 'gray' (latest Zalo iOS) | 'orange' (classic)
    activeScreenIndex: 0,
    previewMode: 'screens', // 'screens' | 'scroll'
    previewZoom: 80,
    messages: [], // Single unified continuous message stream
    screenMeta: [], // Per-page status bar & display metadata (auto-grown as pages paginate)
  };

  let traceImageDataUrl = null;

  function getNextProjectSeq() {
    const raw = parseInt(localStorage.getItem('zalo_studio_project_seq') || '1', 10);
    return Number.isFinite(raw) && raw >= 1 ? raw : 1;
  }

  function incrementProjectSeq() {
    const next = getNextProjectSeq() + 1;
    localStorage.setItem('zalo_studio_project_seq', String(next));
    updateProjectPlaceholder();
  }

  function getDefaultProjectName() {
    return `Du-an-${String(getNextProjectSeq()).padStart(2, '0')}`;
  }

  function updateProjectPlaceholder() {
    const el = document.getElementById('project-name');
    if (el) el.placeholder = `Mặc định: ${getDefaultProjectName()}`;
  }

  function getResolvedProjectName() {
    const raw = (state.projectName || '').trim();
    return raw || getDefaultProjectName();
  }

  function slugifyName(name) {
    return (
      String(name || '')
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/[đĐ]/g, 'd')
        .replace(/[^a-zA-Z0-9\-_]+/g, '-')
        .replace(/-+/g, '-')
        .replace(/^-|-$/g, '') || getDefaultProjectName()
    );
  }

  let capturedFrames = []; // [{ id, dataUrl, width, height }]
  let lastPhoneScrollTop = 0;
  const imageRatioCache = new Map(); // src -> naturalWidth / naturalHeight

  function preloadImageRatio(src) {
    return new Promise((resolve) => {
      if (!src) return resolve(0.75);
      if (imageRatioCache.has(src)) return resolve(imageRatioCache.get(src));
      const img = new Image();
      img.onload = () => {
        const ratio = img.naturalWidth && img.naturalHeight ? img.naturalWidth / img.naturalHeight : 0.75;
        imageRatioCache.set(src, ratio);
        resolve(ratio);
      };
      img.onerror = () => resolve(0.75);
      img.src = src;
    });
  }

  function computeZaloRowHeight(items, cols) {
    const totalW = 286;
    const gap = 2.5;
    const cellW = (totalW - (cols - 1) * gap) / cols;
    const ratios = items.map((src) => {
      if (!imageRatioCache.has(src)) {
        preloadImageRatio(src).then(() => renderAll());
        return 0.78;
      }
      return imageRatioCache.get(src);
    });
    const avgRatio = ratios.reduce((a, b) => a + b, 0) / ratios.length;

    // Square photos (~1:1) -> exact square cells (like screenshot 2)
    if (avgRatio >= 0.88 && avgRatio <= 1.15) {
      return Math.round(cellW);
    }
    // Landscape photos -> wide cells clamped nicely
    if (avgRatio > 1.15) {
      return Math.round(Math.max(cellW * 0.62, Math.min(cellW * 0.92, cellW / avgRatio)));
    }
    // Portrait photos -> tall cells clamped like Zalo iOS (3:4 -> ~1.33x)
    const maxPortraitFactor = cols === 2 ? 1.46 : 1.42;
    return Math.round(Math.max(cellW * 1.1, Math.min(cellW * maxPortraitFactor, cellW / avgRatio)));
  }

  let composerState = {
    sender: 'customer',
    editingId: null,
    pendingImages: [], // array of dataUrls (supports 1 or multiple images)
  };

  function getDisplayName() {
    const g = state.contact.gender;
    const n = (state.contact.name || '').trim();
    if (!g) return n || 'Người dùng Zalo';
    const prefix = state.contact.genderLowercase ? g.toLowerCase() : g;
    return n ? `${prefix} ${n}` : prefix;
  }

  function randomStatusBar(baseTimeMins = null, baseBattery = null) {
    const timeMins = baseTimeMins !== null ? baseTimeMins : randInt(8 * 60 + 30, 23 * 60 + 15);
    const battery = baseBattery !== null ? Math.max(12, Math.min(99, baseBattery)) : randInt(32, 96);
    const signals = ['dual-4', 'dual-3', 'dual-2', 'single-4', 'single-3', 'single-2'];
    const nets = ['wifi-3', 'wifi-2', 'wifi-3', '5G', '4G', 'LTE'];
    return {
      time: formatHHMM(timeMins),
      battery,
      signal: pick(signals),
      net: pick(nets),
    };
  }

  function createEmptyScreenMeta(stickyDate = '', prevMeta = null) {
    const today = new Date();
    const defaultDate = `${String(today.getDate()).padStart(2, '0')}/${String(today.getMonth() + 1).padStart(2, '0')}/${today.getFullYear()}`;
    let status;
    if (prevMeta && prevMeta.status) {
      const baseMins = (parseHHMM(prevMeta.status.time) || 960) + randInt(0, 2);
      const baseBat = Math.max(12, (parseInt(prevMeta.status.battery, 10) || 85) - randInt(0, 1));
      const simMode = String(prevMeta.status.signal || 'dual-3').split('-')[0];
      const isWifi = String(prevMeta.status.net || 'wifi-3').startsWith('wifi');
      status = {
        time: formatHHMM(baseMins),
        battery: baseBat,
        signal: `${simMode}-${randInt(2, 4)}`,
        net: isWifi ? `wifi-${randInt(2, 3)}` : prevMeta.status.net,
      };
    } else {
      status = randomStatusBar();
    }
    return {
      id: uid(),
      status,
      stickyDate: stickyDate || (prevMeta ? prevMeta.stickyDate : defaultDate),
      dateOverlap: prevMeta ? prevMeta.dateOverlap : 'safe',
      circleStickyDate: prevMeta ? Boolean(prevMeta.circleStickyDate) : false,
      showScrollBtn: prevMeta ? prevMeta.showScrollBtn !== false : true,
      deliveryStatus: 'none',
      scrollOffset: 0,
    };
  }

  function ensureScreenMeta(idx, hintDate = '') {
    if (!Array.isArray(state.screenMeta)) state.screenMeta = [];
    while (state.screenMeta.length <= idx) {
      const prev = state.screenMeta.length > 0 ? state.screenMeta[state.screenMeta.length - 1] : null;
      state.screenMeta.push(createEmptyScreenMeta(hintDate, prev));
    }
    return state.screenMeta[idx];
  }

  function migrateLegacyState(parsed) {
    if (Array.isArray(parsed.messages)) {
      if (!Array.isArray(parsed.screenMeta) || !parsed.screenMeta.length) {
        parsed.screenMeta = [createEmptyScreenMeta('24/10/2025')];
      }
      return parsed;
    }
    if (Array.isArray(parsed.screens)) {
      const messages = [];
      const screenMeta = [];
      parsed.screens.forEach((s, idx) => {
        const { messages: sMsgs, ...meta } = s;
        screenMeta.push({ ...createEmptyScreenMeta(s.stickyDate), ...meta });
        if (idx > 0) {
          messages.push({ id: uid(), type: 'page_break', text: s.stickyDate || '', from: 'customer', time: '' });
        }
        (sMsgs || []).forEach((m) => messages.push(m));
      });
      return {
        ...parsed,
        messages,
        screenMeta: screenMeta.length ? screenMeta : [createEmptyScreenMeta('24/10/2025')],
      };
    }
    return null;
  }

  function buildInitialSingleScreenState() {
    return {
      projectName: '',
      contact: {
        gender: 'Anh',
        genderLowercase: Math.random() < 0.5,
        name: 'Tuấn - Hải Dương',
        avatar: AVATAR_PRESETS[0],
      },
      galleryIconColor: 'gray',
      activeScreenIndex: 0,
      previewMode: 'screens',
      previewZoom: 82,
      messages: [],
      screenMeta: [createEmptyScreenMeta('24/10/2025')],
    };
  }

  function buildDemoState() {
    const sampleImg = createSamplePhotoSvg('Ảnh khách gửi', 'Thay bằng ảnh thật ở mục Sửa', '#475569', '#1e293b');
    return migrateLegacyState({
      projectName: state.projectName || '',
      contact: {
        gender: 'Anh',
        genderLowercase: true,
        name: 'Tuấn - Hải Dương',
        avatar: AVATAR_PRESETS[0],
      },
      galleryIconColor: 'gray',
      activeScreenIndex: 0,
      previewMode: 'screens',
      previewZoom: 76,
      screens: [
        {
          id: uid(),
          status: { time: '16:38', battery: 85, signal: 'dual-3', net: 'wifi-3' },
          stickyDate: '24/10/2025',
          dateOverlap: 'safe',
          circleStickyDate: true,
          showScrollBtn: true,
          deliveryStatus: 'none',
          scrollOffset: 0,
          messages: [
            { id: uid(), from: 'customer', type: 'text', text: 'có dùng được máy không', time: '15:44', timeMode: 'auto', reaction: 'none', reactionCount: 1, blurPhone: false },
            { id: uid(), from: 'me', type: 'text', text: 'hiện tại bác có bị đau nhiều hay tê buốt xuống chân không ạ?', time: '15:45', timeMode: 'auto', reaction: 'none', reactionCount: 1, blurPhone: false },
            { id: uid(), from: 'customer', type: 'text', text: 'đau lắm em. công việc anh lái xe tải mà', time: '15:46', timeMode: 'auto', reaction: 'none', reactionCount: 1, blurPhone: false },
            { id: uid(), from: 'customer', type: 'text', text: 'ngày ngồi xe mười mấy tiếng', time: '15:46', timeMode: 'auto', reaction: 'none', reactionCount: 1, blurPhone: false },
            { id: uid(), from: 'customer', type: 'text', text: 'đợt trước đi vật lý cũng đỡ đỡ được 1 thời gian', time: '15:47', timeMode: 'auto', reaction: 'none', reactionCount: 1, blurPhone: false },
            { id: uid(), from: 'customer', type: 'text', text: 'xong ngừng cái lại bị', time: '15:47', timeMode: 'auto', reaction: 'none', reactionCount: 1, blurPhone: false },
            { id: uid(), from: 'customer', type: 'text', text: 'nhiều lúc đang lái xe mà buốt quá phải tạt vào lề đường', time: '15:48', timeMode: 'auto', reaction: 'none', reactionCount: 1, blurPhone: false },
            { id: uid(), from: 'me', type: 'text', text: 'năm nay anh bao nhiêu tuổi rồi ạ? anh bị thoát vị lâu chưa anh?', time: '15:50', timeMode: 'auto', reaction: 'none', reactionCount: 1, blurPhone: false },
            { id: uid(), from: 'customer', type: 'text', text: 'a 52 rồi', time: '15:51', timeMode: 'auto', reaction: 'none', reactionCount: 1, blurPhone: false },
            { id: uid(), from: 'customer', type: 'text', text: 'bị cỡ 6-7 năm đấy', time: '15:51', timeMode: 'auto', reaction: 'none', reactionCount: 1, blurPhone: false },
          ],
        },
        {
          id: uid(),
          status: { time: '16:42', battery: 84, signal: 'dual-3', net: 'wifi-3' },
          stickyDate: '28/10/2025',
          dateOverlap: 'safe',
          circleStickyDate: true,
          showScrollBtn: true,
          deliveryStatus: 'none',
          scrollOffset: 0,
          messages: [
            { id: uid(), from: 'customer', type: 'image', image: sampleImg, isHd: true, time: '11:57', timeMode: 'hide', reaction: 'empty_heart', reactionCount: 1 },
            { id: uid(), from: 'customer', type: 'text', text: 'a nhận rồi', time: '11:58', timeMode: 'auto', reaction: 'none', reactionCount: 1, blurPhone: false },
            { id: uid(), from: 'customer', type: 'text', text: 'vừa lắp xong luôn đây e', time: '11:58', timeMode: 'auto', reaction: 'none', reactionCount: 1, blurPhone: false },
            { id: uid(), from: 'me', type: 'text', text: 'dạ vâng ạ, nếu như trong quá trình sử dụng có gặp khó khăn gì, anh cứ gọi cho em để em hỗ trợ nha', time: '11:59', timeMode: 'auto', reaction: 'none', reactionCount: 1, blurPhone: false },
            { id: uid(), from: 'me', type: 'text', text: 'anh ơi, giờ em gọi qua để hướng dẫn anh sử dụng nha', time: '12:04', timeMode: 'hide', reaction: 'heart', reactionCount: 1, blurPhone: false },
            { id: uid(), from: 'me', type: 'call', callKind: 'video', duration: '3 phút 13 giây', time: '12:08', timeMode: 'hide', reaction: 'none', reactionCount: 1 },
          ],
        },
        {
          id: uid(),
          status: { time: '16:40', battery: 85, signal: 'dual-4', net: 'wifi-3' },
          stickyDate: '29/10/2025',
          dateOverlap: 'safe',
          circleStickyDate: true,
          showScrollBtn: true,
          deliveryStatus: 'none',
          scrollOffset: 0,
          messages: [
            { id: uid(), from: 'me', type: 'text', text: 'khi nào trải nghiệm xong anh cho em xin cảm nhận máy nhé', time: '11:59', timeMode: 'auto', reaction: 'none', reactionCount: 1, blurPhone: false },
            { id: uid(), from: 'customer', type: 'text', text: 'ái chà cái máy này dùng cũng được đó', time: '15:43', timeMode: 'auto', reaction: 'none', reactionCount: 1, blurPhone: false },
            { id: uid(), from: 'customer', type: 'text', text: 'giống cái này trước anh dùng ở phòng khám', time: '15:44', timeMode: 'auto', reaction: 'none', reactionCount: 1, blurPhone: false },
            { id: uid(), from: 'customer', type: 'text', text: 'lần mua hàng trên mạng ưng ý nhất', time: '15:45', timeMode: 'auto', reaction: 'none', reactionCount: 1, blurPhone: false },
            { id: uid(), from: 'customer', type: 'text', text: 'máy mà oke a sẽ giới thiệu bà con', time: '15:45', timeMode: 'auto', reaction: 'none', reactionCount: 1, blurPhone: false },
            { id: uid(), from: 'me', type: 'text', text: 'em cảm ơn anh. anh cho em xin vài cảm thực tế khi sử dụng máy với ạ? anh có thấy lưng khoan khoái, dễ chịu không anh?', time: '15:56', timeMode: 'auto', reaction: 'none', reactionCount: 1, blurPhone: false },
            { id: uid(), from: 'customer', type: 'text', text: 'máy thì a thấy dễ dùng', time: '16:02', timeMode: 'auto', reaction: 'none', reactionCount: 1, blurPhone: false },
            { id: uid(), from: 'customer', type: 'text', text: 'kéo xong khá thoải mái', time: '16:03', timeMode: 'auto', reaction: 'none', reactionCount: 1, blurPhone: false },
          ],
        },
        {
          id: uid(),
          status: { time: '16:41', battery: 84, signal: 'dual-3', net: 'wifi-3' },
          stickyDate: '03/12/2025',
          dateOverlap: 'safe',
          circleStickyDate: true,
          showScrollBtn: true,
          deliveryStatus: 'received',
          scrollOffset: 0,
          messages: [
            { id: uid(), from: 'me', type: 'text', text: 'anh ơi, đợt này mình còn dùng máy đều không ạ? phần lưng đã được cải thiện chưa ạ?', time: '16:58', timeMode: 'auto', reaction: 'none', reactionCount: 1, blurPhone: false },
            { id: uid(), from: 'customer', type: 'text', text: 'ít em ak', time: '19:18', timeMode: 'auto', reaction: 'none', reactionCount: 1, blurPhone: false },
            { id: uid(), from: 'customer', type: 'text', text: 'mà lưng cũng oke không bị buốt chân như trước nữa', time: '19:19', timeMode: 'auto', reaction: 'none', reactionCount: 1, blurPhone: false },
            { id: uid(), from: 'customer', type: 'text', text: '0949827361', time: '19:20', timeMode: 'auto', reaction: 'none', reactionCount: 1, blurPhone: true },
            { id: uid(), from: 'customer', type: 'text', text: 'a có ông bạn cùng chỗ làm cũng muốn mua em gọi thử xem', time: '19:21', timeMode: 'auto', reaction: 'none', reactionCount: 1, blurPhone: false },
            { id: uid(), from: 'me', type: 'text', text: 'anh chịu khó tập đều mỗi ngày từ 10 - 15 phút cho em để hiệu quả được lâu dài anh nha', time: '19:22', timeMode: 'auto', reaction: 'heart', reactionCount: 1, blurPhone: false },
          ],
        },
      ],
    });
  }

  // ---------------- Authentic iOS SF Symbols & Zalo iOS SVG Icons ----------------
  function uiImg3x(name, heightPt) {
    const src = window.ZALO_UI_ICONS && window.ZALO_UI_ICONS[name];
    if (!src) return null;
    return `<img src="${src}" style="height:${heightPt}px;width:auto;display:block;object-fit:contain;" alt="" />`;
  }

  function renderSignalSvg(signalType) {
    if (signalType === 'dual-4') {
      const real = uiImg3x('signal_dual', 14);
      if (real) return real;
    }
    const [mode, barsStr] = String(signalType || 'dual-3').split('-');
    const bars = parseInt(barsStr, 10) || 3;

    if (mode === 'dual') {
      // Crisp vector iOS Dual SIM cellular icon (4 vertical pill bars on top + 4 circular dots below)
      const topH = [3.6, 5.2, 6.8, 8.4];
      let shapes = '';
      for (let i = 0; i < 4; i++) {
        const x = i * 4.6 + 0.5;
        const h = topH[i];
        const y = 8.6 - h;
        const op = i < bars ? '1' : '0.38';
        shapes += `<rect x="${x}" y="${y}" width="3.1" height="${h}" rx="1.1" fill="#ffffff" opacity="${op}"/>`;
        const dotOp = i < Math.min(bars, 3) ? '0.92' : '0.38';
        shapes += `<rect x="${x}" y="10.1" width="3.1" height="2.3" rx="1.1" fill="#ffffff" opacity="${dotOp}"/>`;
      }
      return `<svg width="19" height="13" viewBox="0 0 19 13">${shapes}</svg>`;
    }

    // Crisp vector iOS Single SIM cellular icon (SF Symbols cellularbars)
    const heights = [4.5, 6.8, 9.2, 11.6];
    let shapes = '';
    for (let i = 0; i < 4; i++) {
      const x = i * 4.6 + 0.5;
      const h = heights[i];
      const y = 12.2 - h;
      const op = i < bars ? '1' : '0.38';
      shapes += `<rect x="${x}" y="${y}" width="3.1" height="${h}" rx="1.1" fill="#ffffff" opacity="${op}"/>`;
    }
    return `<svg width="19" height="13" viewBox="0 0 19 13">${shapes}</svg>`;
  }

  function renderNetSvg(netType) {
    if (netType === 'wifi-3') {
      const real = uiImg3x('wifi', 13.5);
      if (real) return real;
    }
    if (netType === 'wifi-3' || netType === 'wifi-2') {
      // Crisp vector Apple iOS SF Symbols Wi-Fi: 3 solid wedge-cut parts (2 arcs + 1 bottom fan wedge)
      const outerOp = netType === 'wifi-3' ? '1' : '0.35';
      return `<svg width="16.5" height="12" viewBox="0 0 18 13" fill="none">
        <path d="M9 0.8C5.6 0.8 2.55 2.15 0.45 4.35L2.15 6.05C3.85 4.3 6.28 3.2 9 3.2C11.72 3.2 14.15 4.3 15.85 6.05L17.55 4.35C15.45 2.15 12.4 0.8 9 0.8Z" fill="#ffffff" opacity="${outerOp}"/>
        <path d="M9 4.8C6.75 4.8 4.72 5.72 3.28 7.2L4.98 8.9C6.0 7.85 7.42 7.2 9 7.2C10.58 7.2 12.0 7.85 13.02 8.9L14.72 7.2C13.28 5.72 11.25 4.8 9 4.8Z" fill="#ffffff"/>
        <path d="M9 8.75C7.82 8.75 6.76 9.24 6.0 10.02L9 13L12 10.02C11.24 9.24 10.18 8.75 9 8.75Z" fill="#ffffff"/>
      </svg>`;
    }
    return `<span class="zalo-net-text">${escapeHtml(netType)}</span>`;
  }

  function renderHeaderIcons() {
    const phone = uiImg3x('header_phone', 20);
    const video = uiImg3x('header_video', 19);
    const menu = uiImg3x('header_menu', 16.5);
    if (phone && video && menu) {
      return `${phone}${video}${menu}`;
    }
    // Fallback crisp vector
    return `
      <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="#ffffff" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round">
        <path d="M6.8 3.8c-.8 0-1.6.5-2.1 1.2-.8 1.1-1 2.6-.5 4.2 1.2 3.7 4.2 7.7 8.4 9.9 1.6.8 3.2 1.1 4.5.7.9-.3 1.7-1.1 1.9-2 .2-.8-.1-1.6-.8-2.1l-2.3-1.5c-.7-.45-1.6-.35-2.2.25l-.85.85c-.25.25-.65.3-.95.12-1.85-1.1-3.4-2.65-4.5-4.5-.18-.3-.13-.7.12-.95l.85-.85c.6-.6.7-1.5.25-2.2L8.3 4.6c-.4-.55-.95-.8-1.5-.8z"/>
      </svg>
      <svg width="24" height="24" viewBox="0 0 26 24" fill="none" stroke="#ffffff" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round">
        <path d="M5.5 6.2h9.2c1.7 0 3 1.3 3 3v.6l3.9-2.2c.8-.45 1.8.12 1.8 1.05v6.7c0 .93-1 1.5-1.8 1.05l-3.9-2.2v.6c0 1.7-1.3 3-3 3H5.5c-1.7 0-3-1.3-3-3V9.2c0-1.7 1.3-3 3-3z"/>
      </svg>
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#ffffff" stroke-width="1.65" stroke-linecap="round">
        <circle cx="4.3" cy="6.8" r="1.2" fill="#ffffff" stroke="none"/>
        <line x1="8.3" y1="6.8" x2="20.5" y2="6.8"/>
        <circle cx="4.3" cy="12" r="1.2" fill="#ffffff" stroke="none"/>
        <line x1="8.3" y1="12" x2="20.5" y2="12"/>
        <circle cx="4.3" cy="17.2" r="1.2" fill="#ffffff" stroke="none"/>
        <line x1="8.3" y1="17.2" x2="20.5" y2="17.2"/>
      </svg>
    `;
  }

  function renderBottomInputIcons() {
    const galColor = state.galleryIconColor === 'orange' ? '#F5A623' : '#5A6577';
    const realSticker = uiImg3x('input_sticker', 24.5);
    const realMore = uiImg3x('input_more', 8.7);
    const realMic = uiImg3x('input_mic', 23);
    const realGallery = state.galleryIconColor === 'gray' ? uiImg3x('input_gallery', 23.3) : null;
    return {
      sticker: realSticker || `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#5A6577" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round">
        <rect x="2.8" y="2.8" width="18.4" height="18.4" rx="6.5"/>
        <ellipse cx="8.9" cy="9.8" rx="1.1" ry="1.45" fill="#5A6577" stroke="none"/>
        <ellipse cx="15.1" cy="9.8" rx="1.1" ry="1.45" fill="#5A6577" stroke="none"/>
        <path d="M8.3 13.8c1.1 1.45 2.4 2.0 3.7 2.0 1.4 0 2.75-.6 3.7-2.0"/>
        <path d="M11.6 15.7c.2 1.75 1.15 2.55 2.25 2.35 1.0-.18 1.55-1.15 1.15-2.65"/>
      </svg>`,
      more: realMore || `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#5A6577" stroke-width="1.5">
        <circle cx="5.4" cy="12" r="2.05"/>
        <circle cx="12" cy="12" r="2.05"/>
        <circle cx="18.6" cy="12" r="2.05"/>
      </svg>`,
      mic: realMic || `<svg width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="#5A6577" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round">
        <rect x="8.8" y="3.2" width="6.4" height="10.8" rx="3.2"/>
        <path d="M5.6 11.2a6.4 6.4 0 0 0 12.8 0"/>
        <line x1="12" y1="17.6" x2="12" y2="20.6"/>
        <line x1="9.2" y1="20.6" x2="14.8" y2="20.6"/>
      </svg>`,
      gallery: realGallery || `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="${galColor}" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round">
        <rect x="2.8" y="4.2" width="18.4" height="15.6" rx="4"/>
        <circle cx="7.8" cy="8.8" r="1.45"/>
        <path d="M3.1 16.3l2.6-2.2c.8-.68 1.95-.62 2.68.12l.75.75c.72.72 1.88.72 2.6 0l2.65-2.65c.8-.8 2.1-.78 2.88.04L21 16.3"/>
      </svg>`,
    };
  }

  function renderReactionHtml(msg) {
    if (!msg.reaction || msg.reaction === 'none') return '';

    const outlineHeartSvg = `<svg width="13.5" height="13.5" viewBox="0 0 24 24" fill="none" stroke="#6B7687" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
      <path d="M12 20.4l-1.35-1.22C5.8 14.8 2.6 11.9 2.6 8.4 2.6 5.55 4.8 3.4 7.6 3.4c1.6 0 3.1.75 4.4 2 1.3-1.25 2.8-2 4.4-2 2.8 0 5 2.15 5 5 0 3.5-3.2 6.4-8.05 10.78L12 20.4z"/>
    </svg>`;

    if (msg.reaction === 'empty_heart') {
      return `
        <div class="zalo-reaction-bar">
          <span class="zalo-reaction-heart-btn">${outlineHeartSvg}</span>
        </div>
      `;
    }

    const count = Math.max(1, parseInt(msg.reactionCount, 10) || 1);
    const dataUrl = window.ZALO_REACTIONS && window.ZALO_REACTIONS[msg.reaction];
    const pillIcon = dataUrl
      ? `<img src="${dataUrl}" width="13.5" height="13.5" style="display:block;object-fit:contain;" alt="" />`
      : ZALO_REACTION_SVGS[msg.reaction] || ZALO_REACTION_SVGS.heart;
    const btnIcon = dataUrl
      ? `<img src="${dataUrl}" width="16" height="16" style="display:block;object-fit:contain;" alt="" />`
      : ZALO_REACTION_SVGS[msg.reaction] || outlineHeartSvg;

    return `
      <div class="zalo-reaction-bar">
        <span class="zalo-reaction-pill">${pillIcon}<span>${count}</span></span>
        <span class="zalo-reaction-heart-btn">${btnIcon}</span>
      </div>
    `;
  }

  function renderRedCircleSvg() {
    return `<svg class="zalo-red-circle" viewBox="0 0 120 46" fill="none">
      <path d="M12 26 C8 12, 36 4, 66 5 C96 6, 115 15, 111 27 C107 38, 76 42, 46 40 C20 39, 7 31, 14 19" stroke="#D93025" stroke-width="2.4" stroke-linecap="round"/>
    </svg>`;
  }

  function renderShareBtnSvg(isMulti = false) {
    // Crisp vector Zalo forward/share arrow (+ 3-dot button below when >= 2 images)
    const shareBtn = `<div class="zalo-share-btn">
      <svg width="15" height="15" viewBox="0 0 24 24" fill="#1c1e21">
        <path d="M13.6 5.6c0-.95 1.12-1.45 1.82-.82l5.9 5.3c.5.45.5 1.24 0 1.69l-5.9 5.3c-.7.63-1.82.13-1.82-.82v-2.4c-3.95-.05-6.6 1.2-8.7 3.75-.45.55-1.35.15-1.22-.55.9-4.95 4.2-8.55 9.92-9.05V5.6z"/>
      </svg>
    </div>`;
    if (!isMulti) return shareBtn;
    const moreBtn = `<div class="zalo-share-btn">
      <svg width="15" height="15" viewBox="0 0 24 24" fill="#1c1e21">
        <circle cx="6" cy="12" r="2"/>
        <circle cx="12" cy="12" r="2"/>
        <circle cx="18" cy="12" r="2"/>
      </svg>
    </div>`;
    return `<div class="zalo-share-col">${shareBtn}${moreBtn}</div>`;
  }

  function getMessageImages(msg) {
    if (Array.isArray(msg.images) && msg.images.length > 0) return msg.images;
    if (msg.image) return [msg.image];
    return [createSamplePhotoSvg('Chưa chọn ảnh', 'Bấm Sửa để tải ảnh', '#64748b', '#334155')];
  }

  /**
   * Authentic Zalo iOS multi-photo grid rows:
   * - 2 photos: [2] (tall)
   * - 3 photos: [3]
   * - 4 photos: [2, 2]
   * - 5 photos: [2, 3]
   * - 6 photos: [3, 3]
   * - 7+ photos: rows of 3 (with top row of 2 if count % 3 === 2)
   */
  function buildZaloAlbumRows(imgs) {
    const n = imgs.length;
    let groups = [];
    if (n === 2) groups = [imgs];
    else if (n === 3) groups = [imgs];
    else if (n === 4) groups = [imgs.slice(0, 2), imgs.slice(2, 4)];
    else if (n === 5) groups = [imgs.slice(0, 2), imgs.slice(2, 5)];
    else if (n === 6) groups = [imgs.slice(0, 3), imgs.slice(3, 6)];
    else {
      let idx = 0;
      if (n % 3 === 2) {
        groups.push(imgs.slice(0, 2));
        idx = 2;
      }
      while (idx < n) {
        groups.push(imgs.slice(idx, idx + 3));
        idx += 3;
      }
    }

    return groups.map((items) => {
      const cols = items.length;
      return {
        items,
        cols,
        height: computeZaloRowHeight(items, cols),
      };
    });
  }

  function renderImageMediaBlock(msg, showTime = false) {
    const imgs = getMessageImages(msg);
    const timePill = showTime ? `<span class="zalo-ext-time">${escapeHtml(msg.time)}</span>` : '';
    if (imgs.length === 1) {
      return `
        <div class="zalo-image-wrap">
          <div class="zalo-media-col">
            <div class="zalo-image-box">
              <img class="zalo-image-media" src="${imgs[0]}" alt="Image" />
              ${msg.isHd ? '<span class="zalo-hd-badge">HD</span>' : ''}
              ${renderReactionHtml(msg)}
            </div>
            ${timePill}
          </div>
          ${renderShareBtnSvg(false)}
        </div>
      `;
    }

    const rows = buildZaloAlbumRows(imgs);
    const rowsHtml = rows
      .map(
        (r) => `
      <div class="zalo-album-row cols-${r.cols}" style="height:${r.height}px;">
        ${r.items
          .map(
            (src) => `
          <div class="zalo-album-cell">
            <img src="${src}" alt="" />
            ${msg.isHd ? '<span class="zalo-hd-badge">HD</span>' : ''}
          </div>`
          )
          .join('')}
      </div>`
      )
      .join('');

    return `
      <div class="zalo-image-wrap">
        <div class="zalo-media-col">
          <div class="zalo-album-box">
            <div class="zalo-album-grid">${rowsHtml}</div>
            ${renderReactionHtml(msg)}
          </div>
          ${timePill}
        </div>
        ${renderShareBtnSvg(true)}
      </div>
    `;
  }

  function renderCallCardHtml(msg) {
    const isMissed = msg.type === 'missed_call';
    const isVideo = (msg.callKind || 'video') === 'video';
    const isOutgoing = msg.from === 'me';

    let title = '';
    if (isMissed) {
      title = isVideo ? 'Cuộc gọi video nhỡ' : 'Cuộc gọi thoại nhỡ';
    } else if (isOutgoing) {
      title = isVideo ? 'Cuộc gọi video đi' : 'Cuộc gọi thoại đi';
    } else {
      title = isVideo ? 'Cuộc gọi video đến' : 'Cuộc gọi thoại đến';
    }

    const subText = isMissed
      ? isOutgoing
        ? 'Người nhận không trả lời'
        : 'Bạn đã bỏ lỡ'
      : msg.duration || '0 phút 15 giây';

    const iconColor = isMissed ? '#E53935' : '#667282';

    // Authentic Zalo iOS call icon WITH directional arrow (matched directly to screenshot 3!)
    let callIcon = '';
    if (isVideo) {
      callIcon = `<svg width="15" height="15" viewBox="0 0 24 24" fill="${iconColor}">
        <rect x="2" y="6" width="14" height="12" rx="2.5"/>
        <path d="M16.5 10l5.5-3.2v10.4L16.5 14z"/>
      </svg>`;
    } else {
      const arrowPath = isOutgoing
        ? `<path d="M14.5 9.5L20 4m0 0h-4.2M20 4v4.2" stroke="${iconColor}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`
        : `<path d="M20 4l-5.5 5.5m0 0h4.2M14.5 9.5V5.3" stroke="${iconColor}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`;
      callIcon = `<svg width="15" height="15" viewBox="0 0 24 24">
        <path fill="${iconColor}" d="M6.4 10.6a14.8 14.8 0 0 0 7 7l2.2-2.2a1 1 0 0 1 1.02-.24c1.12.37 2.33.57 3.58.57a1 1 0 0 1 1 1v3.4a1 1 0 0 1-1 1C10.5 21.1 2.9 13.5 2.9 3.8a1 1 0 0 1 1-1h3.4a1 1 0 0 1 1 1c0 1.25.2 2.46.57 3.58a1 1 0 0 1-.25 1.02L6.4 10.6z"/>
        ${arrowPath}
      </svg>`;
    }

    return `
      <div class="zalo-call-card ${isMissed ? 'missed' : ''}">
        <div class="zalo-call-top">
          <div class="zalo-call-title">${escapeHtml(title)}</div>
          <div class="zalo-call-sub">${callIcon}<span>${escapeHtml(subText)}</span></div>
        </div>
        <div class="zalo-call-btn">GỌI LẠI</div>
        ${renderReactionHtml(msg)}
      </div>
    `;
  }

  function renderDeliveryHtml(deliveryStatus, lastMsgHasReaction = false) {
    if (!deliveryStatus || deliveryStatus === 'none') return '';
    const extraStyle = lastMsgHasReaction ? ' style="margin-top: 17px;"' : '';
    if (deliveryStatus === 'received') {
      return `<div class="zalo-delivery-row"${extraStyle}>
        <span class="zalo-delivery-pill">
          <svg width="13" height="10" viewBox="0 0 16 11" fill="none" stroke="#fff" stroke-width="1.95" stroke-linecap="round" stroke-linejoin="round">
            <polyline points="1.2 5.8 3.9 8.6 8.8 2.4"/>
            <polyline points="6.2 5.8 8.9 8.6 13.8 2.4"/>
          </svg>
          Đã nhận
        </span>
      </div>`;
    }
    if (deliveryStatus === 'sent') {
      return `<div class="zalo-delivery-row"${extraStyle}>
        <span class="zalo-delivery-pill">
          <svg width="11" height="10" viewBox="0 0 12 11" fill="none" stroke="#fff" stroke-width="1.95" stroke-linecap="round" stroke-linejoin="round">
            <polyline points="1.2 5.8 4.2 8.6 10.2 2.4"/>
          </svg>
          Đã gửi
        </span>
      </div>`;
    }
    return `<div class="zalo-delivery-row"${extraStyle}><span class="zalo-delivery-pill">Đã xem</span></div>`;
  }

  function renderMessagesListHtml(msgs) {
    let html = '';
    msgs.forEach((msg, i) => {
      if (msg.type === 'date') {
        html += `
          <div class="zalo-date-row">
            <span class="zalo-date-pill">${escapeHtml(msg.text || '28/10/2025')}</span>
          </div>
        `;
        return;
      }

      const prev = i > 0 ? msgs[i - 1] : null;
      const next = i < msgs.length - 1 ? msgs[i + 1] : null;
      const sameAsPrev = prev && prev.type !== 'date' && prev.from === msg.from;
      const sameAsNext = next && next.type !== 'date' && next.from === msg.from;
      const prevHadReaction = prev && prev.reaction && prev.reaction !== 'none';

      const showAvatar = msg.from === 'customer' && !sameAsPrev;

      let showTime = false;
      if (msg.timeMode === 'show') {
        showTime = Boolean(msg.time);
      } else if (msg.timeMode === 'hide') {
        showTime = false;
      } else {
        showTime = Boolean(msg.time) && !sameAsNext;
      }

      const roleClass = msg.from === 'me' ? 'outgoing' : 'incoming';
      const gapClass = i === 0 ? '' : prevHadReaction ? 'after-reaction' : sameAsPrev ? 'gap-group' : 'gap-new';

      let contentHtml = '';
      if (msg.type === 'text') {
        const reactClass =
          msg.reaction === 'empty_heart'
            ? 'has-empty-heart'
            : msg.reaction && msg.reaction !== 'none'
            ? 'has-reaction'
            : '';
        const timeClass = showTime ? 'has-time' : '';
        contentHtml = `<div class="zalo-bubble ${reactClass} ${timeClass}"><span class="zalo-bubble-text">${formatMessageText(msg.text, msg.blurPhone)}</span>${showTime ? `<span class="zalo-bubble-time">${escapeHtml(msg.time)}</span>` : ''}${renderReactionHtml(msg)}</div>`;
      } else if (msg.type === 'image') {
        contentHtml = renderImageMediaBlock(msg, showTime);
      } else if (msg.type === 'text_image') {
        contentHtml = `
          <div class="zalo-text-image-pair">
            ${msg.text ? `<div class="zalo-bubble"><span class="zalo-bubble-text">${formatMessageText(msg.text, msg.blurPhone)}</span></div>` : ''}
            ${renderImageMediaBlock(msg, showTime)}
          </div>
        `;
      } else if (msg.type === 'call' || msg.type === 'missed_call') {
        contentHtml = `${renderCallCardHtml(msg)}${showTime ? `<span class="zalo-ext-time">${escapeHtml(msg.time)}</span>` : ''}`;
      }

      html += `
        <div class="zalo-msg-row ${roleClass} ${gapClass}">
          ${msg.from === 'customer' ? `<div class="zalo-avatar-col">${showAvatar ? `<img class="zalo-avatar" src="${state.contact.avatar}" alt="" />` : ''}</div>` : ''}
          <div class="zalo-msg-stack">${contentHtml}</div>
        </div>
      `;
    });
    return html;
  }

  // ---------------- Render Zalo Phone Screen ----------------
  function renderPhoneHtml(screen, screenIdx, options = {}) {
    const { interactiveScroll = false, combinedMessages = null } = options;
    const displayName = getDisplayName();
    const battery = Math.max(5, Math.min(100, parseInt(screen.status.battery, 10) || 85));
    const isLow = battery <= 20;
    const icons = renderBottomInputIcons();

    const msgs = combinedMessages || screen.messages || [];
    const lastMsg = msgs.length ? msgs[msgs.length - 1] : null;
    const lastHasReaction = Boolean(lastMsg && lastMsg.reaction && lastMsg.reaction !== 'none');
    const messagesHtml = renderMessagesListHtml(msgs) + renderDeliveryHtml(screen.deliveryStatus, lastHasReaction);

    // Date overlap protection:
    // - 'safe': padding-top 38px (never overlaps text)
    // - 'subtle': padding-top 18px (touches only top edge <= 25% of first line, never covers full text)
    const topPad = screen.stickyDate ? (screen.dateOverlap === 'subtle' ? 18 : 38) : 10;

    const stickyDateHtml = screen.stickyDate
      ? `<div class="zalo-sticky-date-wrap">
          <span class="zalo-date-pill">
            ${escapeHtml(screen.stickyDate)}
            ${screen.circleStickyDate ? renderRedCircleSvg() : ''}
          </span>
        </div>`
      : '';

    const scrollBtnHtml = screen.showScrollBtn
      ? `<div class="zalo-scroll-down-btn">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#6B7482" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round">
            <polyline points="7.5 8 12 12.5 16.5 8"/>
            <polyline points="7.5 13.5 12 18 16.5 13.5"/>
          </svg>
        </div>`
      : '';

    const chatInnerStyle = interactiveScroll
      ? `padding-top: ${topPad}px;`
      : `transform: translateY(-${(Number(screen.autoBottomOffset) || 0) + (Number(screen.scrollOffset) || 0)}px); padding-top: ${topPad}px;`;

    return `
      <div class="zalo-phone" data-screen-index="${screenIdx}">
        <div class="zalo-top-bar">
          <div class="zalo-status-bar">
            <span class="zalo-status-time">${escapeHtml(screen.status.time || '11:33')}</span>
            <div class="zalo-status-icons">
              ${renderSignalSvg(screen.status.signal)}
              ${renderNetSvg(screen.status.net)}
              <span class="zalo-battery">
                <span class="zalo-battery-body ${isLow ? 'low' : ''}">
                  <span class="zalo-battery-fill" style="width:${battery}%"></span>
                  <span class="zalo-battery-pct">${battery}</span>
                </span>
                <span class="zalo-battery-cap"></span>
              </span>
            </div>
          </div>

          <div class="zalo-header">
            <div class="zalo-header-left">
              <span class="zalo-back-icon">${
                uiImg3x('back', 17.3) ||
                `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#ffffff" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
                  <polyline points="15 18 9 12 15 6"/>
                </svg>`
              }</span>
              <span class="zalo-contact-name">${escapeHtml(displayName)}</span>
            </div>
            <div class="zalo-header-actions">${renderHeaderIcons()}</div>
          </div>
        </div>

        <div class="zalo-chat-area ${interactiveScroll ? 'interactive-scroll' : ''}">
          ${!interactiveScroll ? stickyDateHtml : ''}
          <div class="zalo-chat-inner" style="${chatInnerStyle}">
            ${messagesHtml}
          </div>
          ${scrollBtnHtml}
        </div>

        <div class="zalo-bottom-bar">
          <div class="zalo-input-row">
            ${icons.sticker}
            <span class="zalo-input-placeholder">Tin nhắn</span>
            <div class="zalo-input-icons">
              ${icons.more}
              ${icons.mic}
              ${icons.gallery}
            </div>
          </div>
          <div class="zalo-home-indicator-wrap">
            <div class="zalo-home-indicator"></div>
          </div>
        </div>
      </div>
    `;
  }

  // ---------------- Unified Auto-Pagination Engine (Multi-Screen Mode) ----------------
  let lastPagination = { pages: [], msgPageMap: new Map() };

  function measureMessageHeights(msgs) {
    const map = new Map();
    if (!msgs.length) return map;
    const sandbox = document.createElement('div');
    sandbox.style.position = 'fixed';
    sandbox.style.left = '-99999px';
    sandbox.style.top = '0';
    sandbox.style.visibility = 'hidden';
    sandbox.innerHTML = `<div class="zalo-phone"><div class="zalo-chat-area"><div class="zalo-chat-inner">${renderMessagesListHtml(
      msgs
    )}</div></div></div>`;
    document.body.appendChild(sandbox);
    const inner = sandbox.querySelector('.zalo-chat-inner');
    const children = inner ? Array.from(inner.children) : [];
    msgs.forEach((m, idx) => {
      const el = children[idx];
      if (el) {
        const cs = window.getComputedStyle(el);
        const mt = parseFloat(cs.marginTop) || 0;
        const mb = parseFloat(cs.marginBottom) || 0;
        const extraReact = m.reaction && m.reaction !== 'none' ? 14 : 0;
        map.set(m.id, el.offsetHeight + mt + mb + extraReact);
      } else {
        map.set(m.id, 52);
      }
    });
    document.body.removeChild(sandbox);
    return map;
  }

  function computePaginatedScreens() {
    const allMsgs = Array.isArray(state.messages) ? state.messages : [];
    const msgPageMap = new Map();

    if (!allMsgs.length) {
      const meta0 = ensureScreenMeta(0);
      const pages = [{ ...meta0, messages: [] }];
      lastPagination = { pages, msgPageMap };
      return lastPagination;
    }

    const renderable = allMsgs.filter((m) => m.type !== 'page_break');
    const heights = measureMessageHeights(renderable);

    const pages = [];
    let pageIdx = 0;
    let curMsgs = [];
    let curMeta = ensureScreenMeta(0);
    let topPad = curMeta.stickyDate ? (curMeta.dateOverlap === 'subtle' ? 18 : 38) : 10;
    let maxChatH = 684 - topPad - 22; // 844 - 92(top) - 68(bottom) - topPad - bottom breathing
    let usedH = 0;

    function startNewPage(hintDate = '') {
      pages.push({ ...curMeta, messages: curMsgs });
      pageIdx += 1;
      curMsgs = [];
      curMeta = ensureScreenMeta(pageIdx, hintDate);
      if (hintDate && !curMeta.stickyDate) curMeta.stickyDate = hintDate;
      topPad = curMeta.stickyDate ? (curMeta.dateOverlap === 'subtle' ? 18 : 38) : 10;
      maxChatH = 684 - topPad - 22;
      usedH = 0;
    }

    for (const m of allMsgs) {
      if (m.type === 'page_break') {
        if (curMsgs.length > 0) {
          startNewPage(m.text || '');
        } else if (m.text) {
          curMeta.stickyDate = m.text;
        }
        msgPageMap.set(m.id, pageIdx);
        continue;
      }

      const h = heights.get(m.id) || 52;
      if (curMsgs.length > 0 && usedH + h > maxChatH) {
        startNewPage(curMeta.stickyDate);
      }
      curMsgs.push(m);
      usedH += h;
      msgPageMap.set(m.id, pageIdx);
    }

    pages.push({ ...curMeta, messages: curMsgs });

    // Anchor the last auto-split page to the bottom of the conversation (just like scrolling to the end on a real iPhone)
    // so the final message sits right above the input bar instead of floating mid-screen with empty gray space below.
    if (pages.length >= 2) {
      // Find the continuous segment starting after the last explicit page_break (or from index 0)
      let segStart = 0;
      for (let i = allMsgs.length - 1; i >= 0; i--) {
        if (allMsgs[i].type === 'page_break') {
          segStart = i + 1;
          break;
        }
      }
      const segMsgs = allMsgs.slice(segStart).filter((m) => m.type !== 'page_break');
      const lastPage = pages[pages.length - 1];
      const lastPageUsedH = lastPage.messages.reduce((sum, m) => sum + (heights.get(m.id) || 52), 0);

      // Only bottom-anchor when the last page is part of an auto-split segment and is not already full
      if (segMsgs.length > lastPage.messages.length && lastPageUsedH < maxChatH * 0.88) {
        // Measure exact rendered height of the continuous segment inside the last page's layout
        const lastTopPad = lastPage.stickyDate ? (lastPage.dateOverlap === 'subtle' ? 18 : 38) : 10;
        const sandbox = document.createElement('div');
        sandbox.style.position = 'fixed';
        sandbox.style.left = '-99999px';
        sandbox.style.top = '0';
        sandbox.style.visibility = 'hidden';
        const lastMsg = segMsgs[segMsgs.length - 1];
        const lastHasReact = Boolean(lastMsg && lastMsg.reaction && lastMsg.reaction !== 'none');
        sandbox.innerHTML = `<div class="zalo-phone"><div class="zalo-chat-area"><div class="zalo-chat-inner" style="padding-top:${lastTopPad}px;">${
          renderMessagesListHtml(segMsgs) + renderDeliveryHtml(lastPage.deliveryStatus, lastHasReact)
        }</div></div></div>`;
        document.body.appendChild(sandbox);
        const inner = sandbox.querySelector('.zalo-chat-inner');
        const segTotalH = inner ? inner.scrollHeight : 0;
        document.body.removeChild(sandbox);

        const chatViewportH = 684; // 844 - 92(top) - 68(bottom)
        if (segTotalH > chatViewportH) {
          lastPage.messages = segMsgs;
          lastPage.autoBottomOffset = Math.max(0, segTotalH - chatViewportH);
        }
      }
    }

    lastPagination = { pages, msgPageMap };
    return lastPagination;
  }

  // ---------------- Combined Messages for Phone Scroll Mode ----------------
  function getCombinedScrollMessages() {
    const combined = [];
    const meta0 = ensureScreenMeta(0);
    if (meta0.stickyDate) {
      combined.push({ id: `auto_date_0`, type: 'date', text: meta0.stickyDate });
    }
    (state.messages || []).forEach((m) => {
      if (m.type === 'page_break') {
        if (m.text) combined.push({ id: `pb_date_${m.id}`, type: 'date', text: m.text });
        return;
      }
      combined.push(m);
    });
    return combined;
  }

  // ---------------- Render Sidebar & Preview ----------------
  function getActiveScreenMeta(pageCount = 1) {
    if (state.activeScreenIndex >= pageCount) {
      state.activeScreenIndex = Math.max(0, pageCount - 1);
    }
    return ensureScreenMeta(state.activeScreenIndex);
  }

  function renderCapturedTray() {
    const tray = document.getElementById('captured-tray');
    const list = document.getElementById('captured-list');
    document.getElementById('captured-count').textContent = capturedFrames.length;
    tray.classList.toggle('hidden', capturedFrames.length === 0);

    list.innerHTML = capturedFrames
      .map(
        (f, i) => `
      <div class="captured-thumb-wrap">
        <img class="captured-thumb" src="${f.dataUrl}" data-dl-capture="${i}" title="Bấm để tải ảnh Capture #${i + 1}" />
        <button class="captured-thumb-del" data-del-capture="${i}" title="Xóa">✕</button>
        <span class="hint">#${i + 1}</span>
      </div>`
      )
      .join('');
  }

  function renderAll() {
    const { pages, msgPageMap } = computePaginatedScreens();
    const activeMeta = getActiveScreenMeta(pages.length);

    // 0. Project Name
    const projInput = document.getElementById('project-name');
    if (projInput && projInput.value !== (state.projectName || '')) {
      projInput.value = state.projectName || '';
    }
    updateProjectPlaceholder();

    // 1. Contact UI
    document.getElementById('contact-gender').value = state.contact.gender;
    document.getElementById('contact-name').value = state.contact.name;
    document.getElementById('avatar-preview').src = state.contact.avatar;
    document.getElementById('display-name-preview').innerHTML = `Hiển thị trên Zalo: <strong>${escapeHtml(getDisplayName())}</strong>`;

    // 2. Screen Tabs (auto-generated from paginated pages)
    const tabsEl = document.getElementById('screen-tabs');
    tabsEl.innerHTML = pages
      .map(
        (p, idx) => `
      <button type="button" class="screen-pill ${idx === state.activeScreenIndex ? 'active' : ''}" data-screen-tab="${idx}">
        Màn ${idx + 1} <span style="opacity:.75;font-weight:400;">(${p.messages.length})</span>
      </button>`
      )
      .join('');

    // 3. Screen Status & Options for selected screen
    document.getElementById('status-time').value = activeMeta.status.time;
    document.getElementById('status-battery').value = activeMeta.status.battery;
    document.getElementById('status-signal').value = activeMeta.status.signal;
    document.getElementById('status-net').value = activeMeta.status.net;
    document.getElementById('screen-sticky-date').value = activeMeta.stickyDate || '';
    document.getElementById('screen-delivery').value = activeMeta.deliveryStatus || 'none';
    document.getElementById('screen-date-overlap').value = activeMeta.dateOverlap || 'safe';
    document.getElementById('gallery-icon-color').value = state.galleryIconColor || 'gray';
    document.getElementById('screen-circle-date').checked = Boolean(activeMeta.circleStickyDate);
    document.getElementById('screen-show-scroll-btn').checked = activeMeta.showScrollBtn !== false;
    document.getElementById('screen-scroll-offset').value = activeMeta.scrollOffset || 0;
    document.getElementById('scroll-offset-val').textContent = activeMeta.scrollOffset || 0;

    // 4. Unified Continuous Message List
    const allMsgs = state.messages || [];
    document.getElementById('msg-count').textContent = allMsgs.length;
    const msgListEl = document.getElementById('msg-list');
    if (!allMsgs.length) {
      msgListEl.innerHTML = `<div class="hint" style="text-align:center;padding:14px;">Chưa có tin nhắn nào. Hãy thêm tin nhắn ở mục 3 — danh sách liền mạch và tự động tách trang khi dài.</div>`;
    } else {
      msgListEl.innerHTML = allMsgs
        .map((m, idx) => {
          const pIdx = msgPageMap.get(m.id) ?? 0;
          const pageTag = `<span class="badge-role" style="background:rgba(11,135,254,0.2);color:#93c5fd;">M${pIdx + 1}</span>`;
          const roleBadge =
            m.type === 'page_break'
              ? '<span class="badge-role date">📄 Sang màn mới</span>'
              : m.type === 'date'
              ? '<span class="badge-role date">Mốc ngày</span>'
              : m.from === 'me'
              ? '<span class="badge-role me">Mình</span>'
              : '<span class="badge-role customer">Khách</span>';

          const imgCount = Array.isArray(m.images) && m.images.length ? m.images.length : m.image ? 1 : 0;
          const imgLabel = imgCount > 1 ? `🖼 ${imgCount} ảnh` : '🖼 Ảnh';
          const typeMap = {
            text: '',
            image: imgLabel,
            text_image: `${imgLabel} + Tin`,
            call: `📞 ${m.callKind === 'audio' ? 'Gọi thoại' : 'Gọi video'} (${m.duration || ''})`,
            missed_call: `📵 ${m.callKind === 'audio' ? 'Gọi thoại nhỡ' : 'Gọi video nhỡ'}`,
            date: '',
            page_break: m.text ? `Mốc ngày: ${m.text}` : 'Ngắt sang màn tiếp theo',
          };
          const previewText = m.type === 'text' || m.type === 'date' ? m.text : `${typeMap[m.type]} ${m.type === 'page_break' ? '' : m.text || ''}`.trim();
          const reactTag =
            m.reaction === 'empty_heart'
              ? '🤍'
              : m.reaction && m.reaction !== 'none'
              ? `${REACTION_EMOJI_MAP[m.reaction] || '❤️'}${m.reactionCount}`
              : '';

          return `
            <div class="msg-item ${composerState.editingId === m.id ? 'editing' : ''}">
              <div class="msg-item-info">
                <div class="msg-item-meta">
                  ${state.previewMode === 'screens' ? pageTag : ''}
                  ${roleBadge}
                  <span>${escapeHtml(m.time || '')}</span>
                  ${reactTag ? `<span>${reactTag}</span>` : ''}
                </div>
                <div class="msg-item-text">${escapeHtml(previewText)}</div>
              </div>
              <div class="msg-item-actions">
                <button class="btn btn-icon" data-action="up" data-idx="${idx}" title="Lên">↑</button>
                <button class="btn btn-icon" data-action="down" data-idx="${idx}" title="Xuống">↓</button>
                <button class="btn btn-icon" data-action="edit" data-id="${m.id}" title="Sửa">✏️</button>
                <button class="btn btn-icon btn-danger" data-action="del" data-id="${m.id}" title="Xóa">✕</button>
              </div>
            </div>
          `;
        })
        .join('');
    }

    // 5. Preview Toolbar & Stage
    const isScrollMode = state.previewMode === 'scroll';
    document.getElementById('preview-mode').value = state.previewMode;
    document.getElementById('btn-capture-scroll').classList.toggle('hidden', !isScrollMode);
    document.getElementById('btn-capture-download').classList.toggle('hidden', !isScrollMode);
    document.getElementById('preview-zoom').value = state.previewZoom;
    document.getElementById('preview-zoom-val').textContent = `${state.previewZoom}%`;
    document.getElementById('preview-hint').textContent = isScrollMode
      ? 'Chế độ cuộn trượt liền mạch • Cuộn chuột trong khung điện thoại → bấm 📸 Capture khung này'
      : `Danh sách tin nhắn liền mạch • Tự động tách thành ${pages.length} màn hình khi dài`;

    const gridEl = document.getElementById('preview-grid');
    const scaleBox = document.getElementById('preview-scale-box');
    const zoom = state.previewZoom / 100;

    if (isScrollMode) {
      const combined = getCombinedScrollMessages();
      gridEl.classList.add('single-centered');
      gridEl.innerHTML = `
        <div class="phone-wrapper active">
          <div class="phone-wrapper-label">
            <span>📜 Chế độ cuộn trượt liền mạch (${allMsgs.filter((m) => m.type !== 'page_break').length} tin)</span>
          </div>
          <div class="phone-frame">
            ${renderPhoneHtml(activeMeta, state.activeScreenIndex, { interactiveScroll: true, combinedMessages: combined })}
          </div>
        </div>
      `;
      const chatScrollEl = gridEl.querySelector('.zalo-chat-area.interactive-scroll');
      if (chatScrollEl) {
        chatScrollEl.scrollTop = lastPhoneScrollTop;
        chatScrollEl.addEventListener('scroll', () => {
          lastPhoneScrollTop = chatScrollEl.scrollTop;
        });
      }
    } else {
      gridEl.classList.toggle('single-centered', pages.length === 1);
      gridEl.innerHTML = pages
        .map((p, idx) => {
          const isActive = idx === state.activeScreenIndex;
          return `
            <div class="phone-wrapper ${isActive ? 'active' : ''}" data-select-screen="${idx}">
              <div class="phone-wrapper-label">
                <span>Màn ${idx + 1} ${p.stickyDate ? `• ${escapeHtml(p.stickyDate)}` : ''}</span>
                ${isActive ? '<span style="color:#38bdf8;">(Đang chọn Status Bar)</span>' : ''}
              </div>
              <div class="phone-frame">
                ${renderPhoneHtml(p, idx)}
              </div>
            </div>
          `;
        })
        .join('');
    }

    gridEl.style.transform = `scale(${zoom})`;
    const numScreens = isScrollMode ? 1 : pages.length;
    const rawW = numScreens * 390 + Math.max(0, numScreens - 1) * 20;
    const rawH = 880;
    scaleBox.style.width = `${Math.ceil(rawW * zoom)}px`;
    scaleBox.style.height = `${Math.ceil(rawH * zoom)}px`;
    scaleBox.style.margin = numScreens === 1 ? '0 auto' : '0';

    renderCapturedTray();
  }

  // ---------------- Composer Helpers ----------------
  function syncComposerFields() {
    const type = document.getElementById('msg-type').value;
    const isMetaType = type === 'date' || type === 'page_break';
    const hasText = type === 'text' || type === 'text_image' || type === 'date' || type === 'page_break';
    const hasImg = type === 'image' || type === 'text_image';
    const isCall = type === 'call' || type === 'missed_call';

    document.getElementById('field-msg-text').classList.toggle('hidden', !hasText);
    document.getElementById('field-msg-image').classList.toggle('hidden', !hasImg);
    document.getElementById('field-msg-call').classList.toggle('hidden', !isCall);
    document.getElementById('field-msg-duration').classList.toggle('hidden', type !== 'call');
    document.getElementById('field-msg-time-row').classList.toggle('hidden', isMetaType);
    document.getElementById('field-msg-extras').classList.toggle('hidden', isMetaType);
    document.getElementById('field-msg-blur-row').classList.toggle('hidden', !(type === 'text' || type === 'text_image'));

    const textLabel = document.querySelector('label[for="msg-text"]');
    if (type === 'date') textLabel.textContent = 'Ngày hiển thị (VD: 28/10/2025)';
    else if (type === 'page_break') textLabel.textContent = 'Mốc ngày cho màn mới (có thể để trống)';
    else textLabel.textContent = 'Nội dung tin nhắn';

    const randomChecked = document.getElementById('msg-random-time').checked;
    document.getElementById('msg-time').disabled = randomChecked && !composerState.editingId;
  }

  function renderPendingImagesPreview() {
    const wrap = document.getElementById('msg-img-preview-wrap');
    const clearBtn = document.getElementById('btn-clear-msg-imgs');
    const list = composerState.pendingImages || [];
    wrap.classList.toggle('hidden', list.length === 0);
    if (clearBtn) clearBtn.classList.toggle('hidden', list.length === 0);

    wrap.innerHTML = list
      .map(
        (src, i) => `
      <div style="position:relative;display:inline-block;">
        <img src="${src}" style="width:52px;height:52px;object-fit:cover;border-radius:6px;border:1px solid #334155;display:block;" alt="" />
        <button type="button" data-remove-pending-img="${i}" style="position:absolute;top:-5px;right:-5px;width:17px;height:17px;border-radius:50%;border:none;background:#ef4444;color:#fff;font-size:10px;cursor:pointer;line-height:1;">✕</button>
      </div>`
      )
      .join('');
  }

  function resetComposer() {
    composerState.editingId = null;
    composerState.pendingImages = [];
    document.getElementById('msg-text').value = '';
    document.getElementById('input-msg-img').value = '';
    document.getElementById('msg-img-hd').checked = false;
    document.getElementById('msg-reaction').value = 'none';
    document.getElementById('msg-reaction-count').value = '1';
    document.getElementById('msg-blur-phone').checked = false;
    document.getElementById('btn-submit-msg').textContent = '+ Thêm tin nhắn';
    document.getElementById('btn-cancel-edit').classList.add('hidden');
    renderPendingImagesPreview();
    syncComposerFields();
  }

  function submitMessage() {
    const type = document.getElementById('msg-type').value;
    const text = document.getElementById('msg-text').value.trim();
    const useRandomTime = document.getElementById('msg-random-time').checked;
    let time = document.getElementById('msg-time').value.trim();

    if ((type === 'text' || type === 'date') && !text) {
      showToast('Đại ca nhập nội dung tin nhắn trước nhé!');
      return;
    }

    if (type !== 'date' && type !== 'page_break') {
      if ((useRandomTime && !composerState.editingId) || !time) {
        const lastTimedMsg = [...state.messages].reverse().find((m) => m.type !== 'date' && m.type !== 'page_break' && m.time);
        time = generateNextRandomTime(lastTimedMsg ? lastTimedMsg.time : null);
      }
    } else {
      time = '';
    }

    const payload = {
      id: composerState.editingId || uid(),
      from: composerState.sender,
      type,
      text,
      time,
      timeMode: document.getElementById('msg-time-mode').value,
      reaction: document.getElementById('msg-reaction').value,
      reactionCount: Math.max(1, parseInt(document.getElementById('msg-reaction-count').value, 10) || 1),
      blurPhone: document.getElementById('msg-blur-phone').checked,
      isHd: document.getElementById('msg-img-hd').checked,
      callKind: document.getElementById('msg-call-kind').value,
      duration: document.getElementById('msg-call-duration').value.trim() || generateRandomDuration(),
    };

    if (composerState.editingId) {
      const idx = state.messages.findIndex((m) => m.id === composerState.editingId);
      if (idx !== -1) {
        const imgs = composerState.pendingImages.length
          ? [...composerState.pendingImages]
          : Array.isArray(state.messages[idx].images)
          ? state.messages[idx].images
          : state.messages[idx].image
          ? [state.messages[idx].image]
          : [];
        payload.images = imgs;
        payload.image = imgs[0] || null;
        state.messages[idx] = payload;
      }
      showToast('Đã cập nhật tin nhắn');
    } else {
      payload.images = [...composerState.pendingImages];
      payload.image = payload.images[0] || null;
      const prevPagesCount = lastPagination.pages.length;
      state.messages.push(payload);
      const { pages } = computePaginatedScreens();
      if (state.previewMode === 'screens' && pages.length > prevPagesCount) {
        state.activeScreenIndex = pages.length - 1;
        showToast(`Đoạn chat dài quá khung → tự động tách sang Màn ${pages.length}`);
      }
    }

    resetComposer();
    renderAll();
  }

  function startEditMessage(msgId) {
    const msg = state.messages.find((m) => m.id === msgId);
    if (!msg) return;

    composerState.editingId = msg.id;
    composerState.sender = msg.from || 'customer';
    composerState.pendingImages = Array.isArray(msg.images) && msg.images.length ? [...msg.images] : msg.image ? [msg.image] : [];

    document.querySelectorAll('.sender-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.sender === composerState.sender);
    });
    document.getElementById('msg-type').value = msg.type;
    document.getElementById('msg-text').value = msg.text || '';
    document.getElementById('msg-time').value = msg.time || '';
    document.getElementById('msg-time-mode').value = msg.timeMode || 'auto';
    document.getElementById('msg-reaction').value = msg.reaction || 'none';
    document.getElementById('msg-reaction-count').value = msg.reactionCount || 1;
    document.getElementById('msg-blur-phone').checked = Boolean(msg.blurPhone);
    document.getElementById('msg-img-hd').checked = Boolean(msg.isHd);
    document.getElementById('msg-call-kind').value = msg.callKind || 'video';
    document.getElementById('msg-call-duration').value = msg.duration || '3 phút 13 giây';

    renderPendingImagesPreview();

    document.getElementById('btn-submit-msg').textContent = '💾 Lưu thay đổi';
    document.getElementById('btn-cancel-edit').classList.remove('hidden');
    syncComposerFields();
    renderAll();
  }

  // ---------------- Export PNG (@3x Single, Merged 2/3/4/All, & Scroll Capture) ----------------
  function getSafeSlug() {
    return (
      getDisplayName()
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-|-$/g, '') || 'zalo-feedback'
    );
  }

  async function renderPhoneMarkupToCanvas(phoneHtml) {
    const sandbox = document.createElement('div');
    sandbox.style.position = 'fixed';
    sandbox.style.left = '-99999px';
    sandbox.style.top = '0';
    sandbox.style.zIndex = '-1';
    sandbox.innerHTML = phoneHtml;
    document.body.appendChild(sandbox);

    const phoneEl = sandbox.querySelector('.zalo-phone');
    try {
      return await window.htmlToImage.toCanvas(phoneEl, {
        pixelRatio: 3,
        width: 390,
        height: 844,
        backgroundColor: '#e2e9f1',
        cacheBust: false,
      });
    } finally {
      document.body.removeChild(sandbox);
    }
  }

  async function renderScreenToCanvas(screenIndex) {
    const { pages } = computePaginatedScreens();
    const screen = pages[screenIndex] || pages[0];
    return await renderPhoneMarkupToCanvas(renderPhoneHtml(screen, screenIndex));
  }

  async function captureCurrentScrollFrame(downloadImmediately = false) {
    const activeMeta = ensureScreenMeta(state.activeScreenIndex);
    const combined = getCombinedScrollMessages();
    const scrollSnapshotScreen = {
      ...activeMeta,
      stickyDate: '',
      scrollOffset: Math.round(lastPhoneScrollTop),
      messages: combined,
    };

    showToast('📸 Đang chụp khung điện thoại @3x...');
    try {
      const canvas = await renderPhoneMarkupToCanvas(renderPhoneHtml(scrollSnapshotScreen, 0));
      const dataUrl = canvas.toDataURL('image/png');
      if (downloadImmediately) {
        downloadDataUrl(dataUrl, `${getSafeSlug()}-capture-${Date.now().toString().slice(-4)}.png`);
        showToast('✅ Đã chụp & tải ảnh PNG @3x!');
      } else {
        capturedFrames.push({ id: uid(), dataUrl, width: canvas.width, height: canvas.height });
        renderCapturedTray();
        showToast(`✅ Đã lưu Capture #${capturedFrames.length} vào khay bên dưới!`);
      }
    } catch (err) {
      console.error(err);
      showToast('❌ Lỗi chụp khung: ' + err.message);
    }
  }

  function downloadDataUrl(dataUrl, fileName) {
    const a = document.createElement('a');
    a.href = dataUrl;
    a.download = fileName;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  }

  function mergeCanvasesHorizontal(canvases) {
    const gap = 36;
    const singleW = canvases[0].width;
    const singleH = canvases[0].height;
    const totalW = singleW * canvases.length + gap * (canvases.length - 1);

    const merged = document.createElement('canvas');
    merged.width = totalW;
    merged.height = singleH;
    const ctx = merged.getContext('2d');
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, totalW, singleH);

    canvases.forEach((c, i) => {
      ctx.drawImage(c, i * (singleW + gap), 0);
    });
    return merged;
  }

  async function exportScreens(mode) {
    if (!window.htmlToImage) {
      showToast('Lỗi: Chưa tải được thư viện xuất ảnh!');
      return;
    }

    const { pages } = computePaginatedScreens();
    let indices = [];
    if (mode === 'single') {
      indices = [Math.min(state.activeScreenIndex, pages.length - 1)];
    } else if (mode === 'all') {
      indices = pages.map((_, i) => i);
    } else {
      const count = parseInt(mode, 10);
      if (pages.length < count) {
        showToast(`Hiện mới có ${pages.length} màn, cần ít nhất ${count} màn để ghép ${count}!`);
        return;
      }
      indices = Array.from({ length: count }, (_, i) => i);
    }

    showToast(`Đang xuất ảnh @3x (${indices.length} màn)...`);
    try {
      const canvases = [];
      for (const idx of indices) {
        canvases.push(await renderScreenToCanvas(idx));
      }

      const slug = getSafeSlug();
      if (canvases.length === 1) {
        downloadDataUrl(canvases[0].toDataURL('image/png'), `${slug}-man-${indices[0] + 1}.png`);
        showToast('✅ Đã xuất ảnh lẻ thành công!');
        return;
      }

      const merged = mergeCanvasesHorizontal(canvases);
      downloadDataUrl(merged.toDataURL('image/png'), `${slug}-ghep-${canvases.length}.png`);
      showToast(`✅ Đã xuất ảnh ghép ${canvases.length} màn thành công!`);
    } catch (err) {
      console.error(err);
      showToast('❌ Lỗi khi xuất ảnh: ' + err.message);
    }
  }

  async function exportCapturedMerged() {
    if (!capturedFrames.length) return;
    if (capturedFrames.length === 1) {
      downloadDataUrl(capturedFrames[0].dataUrl, `${getSafeSlug()}-capture-1.png`);
      showToast('✅ Đã tải ảnh Capture #1!');
      return;
    }
    const imgs = await Promise.all(
      capturedFrames.map(
        (f) =>
          new Promise((resolve) => {
            const img = new Image();
            img.onload = () => resolve(img);
            img.src = f.dataUrl;
          })
      )
    );
    const merged = mergeCanvasesHorizontal(imgs);
    downloadDataUrl(merged.toDataURL('image/png'), `${getSafeSlug()}-capture-ghep-${imgs.length}.png`);
    showToast(`✅ Đã ghép ${imgs.length} ảnh Capture thành công!`);
  }

  function canvasToBlob(canvas) {
    return new Promise((resolve) => canvas.toBlob((blob) => resolve(blob), 'image/png'));
  }

  async function exportProjectBundle() {
    if (!window.htmlToImage) {
      showToast('Lỗi: Chưa tải được thư viện xuất ảnh!');
      return;
    }
    const { pages } = computePaginatedScreens();
    const usedAutoName = !(state.projectName || '').trim();
    const projectSlug = slugifyName(getResolvedProjectName());

    // 1 screen => direct PNG download
    if (pages.length === 1) {
      showToast(`📦 Đang xuất dự án "${projectSlug}" (1 màn hình)...`);
      try {
        const canvas = await renderScreenToCanvas(0);
        downloadDataUrl(canvas.toDataURL('image/png'), `${projectSlug}.png`);
        if (usedAutoName) incrementProjectSeq();
        showToast(`✅ Đã xuất ${projectSlug}.png!`);
      } catch (err) {
        console.error(err);
        showToast('❌ Lỗi xuất dự án: ' + err.message);
      }
      return;
    }

    // >= 2 screens => organized folder ZIP (<projectSlug>/man-le/, <projectSlug>/ghep/, draft.json)
    if (!window.JSZip) {
      showToast('Lỗi: Chưa tải được thư viện nén thư mục JSZip!');
      return;
    }

    showToast(`📦 Đang xuất dự án "${projectSlug}" (${pages.length} màn chia thư mục)...`);
    try {
      const zip = new window.JSZip();
      const rootFolder = zip.folder(projectSlug);
      const singleFolder = rootFolder.folder('man-le');
      const mergedFolder = rootFolder.folder('ghep');

      const canvases = [];
      for (let i = 0; i < pages.length; i++) {
        const c = await renderScreenToCanvas(i);
        canvases.push(c);
        const blob = await canvasToBlob(c);
        singleFolder.file(`${String(i + 1).padStart(2, '0')}-${projectSlug}-man-${i + 1}.png`, blob);
      }

      const mergedCanvas = mergeCanvasesHorizontal(canvases);
      const mergedBlob = await canvasToBlob(mergedCanvas);
      mergedFolder.file(`${projectSlug}-ghep-${canvases.length}.png`, mergedBlob);

      // Include captured frames if any
      if (capturedFrames.length > 0) {
        const capFolder = rootFolder.folder('captured');
        capturedFrames.forEach((f, idx) => {
          const b64 = f.dataUrl.split(',')[1];
          capFolder.file(`capture-${String(idx + 1).padStart(2, '0')}.png`, b64, { base64: true });
        });
      }

      // Include editable JSON draft
      rootFolder.file(`${projectSlug}-draft.json`, JSON.stringify(state, null, 2));

      const zipBlob = await zip.generateAsync({ type: 'blob' });
      const zipUrl = URL.createObjectURL(zipBlob);
      downloadDataUrl(zipUrl, `${projectSlug}.zip`);
      setTimeout(() => URL.revokeObjectURL(zipUrl), 3000);

      if (usedAutoName) incrementProjectSeq();
      showToast(`✅ Đã xuất ${projectSlug}.zip (gồm man-le/, ghep/, và bản nháp)!`);
    } catch (err) {
      console.error(err);
      showToast('❌ Lỗi xuất dự án: ' + err.message);
    }
  }

  // ---------------- Trace from Script (Offline Parser) & Image (Side-by-Side + Gemini Vision AI) ----------------
  function applyContactFromLine(rawName) {
    const cleaned = String(rawName || '').trim();
    if (!cleaned) return;
    const m = cleaned.match(/^(anh|chị|chú|cô|bác|em)\s+(.+)$/i);
    if (m) {
      const gRaw = m[1];
      const gCap = gRaw.charAt(0).toUpperCase() + gRaw.slice(1).toLowerCase();
      state.contact.gender = gCap;
      state.contact.genderLowercase = gRaw === gRaw.toLowerCase();
      state.contact.name = m[2].trim();
    } else {
      state.contact.gender = '';
      state.contact.name = cleaned;
    }
  }

  function parseFeedbackScript(scriptText, replaceAll = true) {
    const lines = String(scriptText || '')
      .split(/\r?\n/)
      .map((l) => l.trim())
      .filter(Boolean);

    if (!lines.length) {
      showToast('Chưa có nội dung kịch bản!');
      return;
    }

    const simMode = pick(['dual', 'single']);
    const useWifi = Math.random() < 0.75;
    const mobileNet = pick(['4G', '5G', 'LTE']);
    let stMins = randInt(10 * 60, 21 * 60);
    let stBat = randInt(55, 94);

    function makeSyncedMeta(stickyDate) {
      const m = createEmptyScreenMeta(stickyDate);
      m.status = {
        time: formatHHMM(stMins),
        battery: stBat,
        signal: `${simMode}-${randInt(2, 4)}`,
        net: useWifi ? `wifi-${randInt(2, 3)}` : mobileNet,
      };
      stMins += randInt(0, 2);
      stBat = Math.max(12, stBat - randInt(0, 1));
      return m;
    }

    const parsedMessages = [];
    const parsedMeta = [];
    let currentDate = '24/10/2025';
    let lastMsgTime = null;
    const sampleImg = createSamplePhotoSvg('Ảnh khách gửi', 'Bấm Sửa để thay ảnh thật', '#475569', '#1e293b');

    for (const rawLine of lines) {
      // Project name line
      const projMatch = rawLine.match(/^(?:dự án|du an|project)\s*:\s*(.+)$/i);
      if (projMatch) {
        state.projectName = projMatch[1].trim();
        continue;
      }

      // Contact name line
      const nameMatch = rawLine.match(/^(?:tên|ten|khách hàng|name)\s*:\s*(.+)$/i);
      if (nameMatch) {
        applyContactFromLine(nameMatch[1]);
        continue;
      }

      // Ignore legacy screen dividers (--- Màn 1 ---); if it contains a date, treat as inline date pill
      const dividerMatch = rawLine.match(/^-{2,}\s*(.+?)\s*-{2,}$/);
      if (dividerMatch) {
        const dateInDiv = dividerMatch[1].match(/(\d{1,2}\/\d{1,2}\/\d{2,4})/);
        if (dateInDiv) {
          currentDate = dateInDiv[1];
          if (parsedMessages.length === 0) {
            parsedMeta.push(makeSyncedMeta(currentDate));
          } else {
            parsedMessages.push({ id: uid(), type: 'date', text: currentDate, from: 'customer', time: '' });
          }
          lastMsgTime = null;
        }
        continue;
      }

      // Date line: Ngày: 28/10/2025
      const dateMatch = rawLine.match(/^(?:ngày|ngay|date)\s*:\s*(.+)$/i);
      if (dateMatch) {
        currentDate = dateMatch[1].trim();
        if (parsedMessages.length === 0) {
          parsedMeta.push(makeSyncedMeta(currentDate));
        } else {
          parsedMessages.push({ id: uid(), type: 'date', text: currentDate, from: 'customer', time: '' });
        }
        continue;
      }

      // Message line: Khách: ... | Mình: ...
      let from = 'customer';
      let content = rawLine;
      const roleMatch = rawLine.match(/^(khách|khach|kh|k|a|c|mình|minh|shop|em|tv|m)\s*:\s*(.+)$/i);
      if (roleMatch) {
        const prefix = roleMatch[1].toLowerCase();
        from = ['mình', 'minh', 'shop', 'em', 'tv', 'm'].includes(prefix) ? 'me' : 'customer';
        content = roleMatch[2].trim();
      }

      let msgTime = null;
      content = content.replace(/\[(\d{1,2}:\d{2})\]/g, (_m, t) => {
        msgTime = t;
        return '';
      });
      if (!msgTime) {
        msgTime = generateNextRandomTime(lastMsgTime);
      }
      lastMsgTime = msgTime;

      let reaction = 'none';
      const reactRules = [
        [/\[(tim|heart|❤️)\]/i, 'heart'],
        [/\[(like|👍)\]/i, 'like'],
        [/\[(haha|😆)\]/i, 'haha'],
        [/\[(wow|😮)\]/i, 'wow'],
        [/\[(buồn|buon|khóc|khoc|sad|😢|😭)\]/i, 'sad'],
        [/\[(giận|gian|angry|😠)\]/i, 'angry'],
      ];
      for (const [re, val] of reactRules) {
        if (re.test(content)) {
          reaction = val;
          content = content.replace(re, '');
        }
      }

      let blurPhone = false;
      if (/\[(che\s*sdt|blur)\]/i.test(content)) {
        blurPhone = true;
        content = content.replace(/\[(che\s*sdt|blur)\]/i, '');
      }

      let type = 'text';
      let isHd = false;
      let callKind = 'video';
      let duration = generateRandomDuration();
      let image = null;

      const missedMatch = content.match(/\[(gọi|goi)\s*(video|thoại|thoai)?\s*(nhỡ|nho)\]/i);
      const callMatch = content.match(/\[(gọi|goi)\s*(video|thoại|thoai)?\s*([^\]]*)\]/i);
      const imgMatch = content.match(/\[(ảnh|anh|image)(\s*hd)?\]/i);

      if (missedMatch) {
        type = 'missed_call';
        callKind = missedMatch[2] && /tho/i.test(missedMatch[2]) ? 'audio' : 'video';
        content = content.replace(missedMatch[0], '');
      } else if (callMatch) {
        type = 'call';
        callKind = callMatch[2] && /tho/i.test(callMatch[2]) ? 'audio' : 'video';
        const durStr = (callMatch[3] || '').trim();
        if (durStr) duration = durStr;
        content = content.replace(callMatch[0], '');
      } else if (imgMatch) {
        isHd = Boolean(imgMatch[2]);
        image = sampleImg;
        content = content.replace(imgMatch[0], '').trim();
        type = content ? 'text_image' : 'image';
      }

      if (!parsedMeta.length) parsedMeta.push(makeSyncedMeta(currentDate));

      parsedMessages.push({
        id: uid(),
        from,
        type,
        text: content.trim(),
        image,
        images: image ? [image] : [],
        isHd,
        callKind,
        duration,
        time: msgTime,
        timeMode: type === 'image' || type === 'call' ? 'hide' : 'auto',
        reaction,
        reactionCount: 1,
        blurPhone,
      });
    }

    if (!parsedMessages.length) {
      showToast('Không nhận diện được tin nhắn nào từ kịch bản!');
      return;
    }

    if (replaceAll) {
      state.messages = parsedMessages;
      state.screenMeta = parsedMeta.length ? parsedMeta : [makeSyncedMeta(currentDate)];
      state.activeScreenIndex = 0;
    } else {
      state.messages.push(...parsedMessages);
    }

    closeTraceModal();
    resetComposer();
    renderAll();
    document.getElementById('preview-scroll').scrollLeft = 0;
    showToast(`✅ Đã dựng ${lastPagination.pages.length} màn hình nét @3x từ kịch bản!`);
  }

  async function pickBestGeminiModel(apiKey) {
    try {
      const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models?key=${encodeURIComponent(apiKey)}`);
      if (!res.ok) return 'gemini-2.0-flash';
      const data = await res.json();
      const models = (data.models || [])
        .filter((m) => Array.isArray(m.supportedGenerationMethods) && m.supportedGenerationMethods.includes('generateContent'))
        .map((m) => String(m.name || '').replace(/^models\//, ''));

      // Prefer newest stable Flash models (skip tts/image-gen/embedding/lite-only if full flash exists)
      const flashCandidates = models
        .filter((n) => /gemini/i.test(n) && /flash/i.test(n) && !/(tts|image|audio|embedding|thinking-exp-01)/i.test(n))
        .sort((a, b) => b.localeCompare(a, undefined, { numeric: true }));

      if (flashCandidates.length) return flashCandidates[0];
      const anyGemini = models.find((n) => /^gemini-/i.test(n) && !/(embedding|tts|imagen)/i.test(n));
      return anyGemini || 'gemini-2.0-flash';
    } catch (_) {
      return 'gemini-2.0-flash';
    }
  }

  async function runGeminiTraceFromImage() {
    if (!traceImageDataUrl) {
      showToast('Đại ca chọn hoặc dán ảnh feedback vào trước nhé!');
      return;
    }
    const apiKey = document.getElementById('gemini-api-key').value.trim();
    if (!apiKey) {
      showToast('Chưa có Gemini API Key — đại ca có thể dùng nút "🔍 OCR Miễn phí" không cần key!');
      return;
    }
    localStorage.setItem('zalo_studio_gemini_key', apiKey);

    const btn = document.getElementById('btn-trace-ai-run');
    const origLabel = btn.textContent;
    btn.disabled = true;
    btn.textContent = '⏳ Đang chọn model & đọc ảnh...';

    try {
      const modelName = await pickBestGeminiModel(apiKey);
      btn.textContent = `⏳ AI (${modelName}) đang đọc...`;
      const [meta, base64Data] = traceImageDataUrl.split(',');
      const mimeType = (meta.match(/data:([^;]+);/) || [])[1] || 'image/jpeg';

      const prompt = `Bạn là trợ lý bóc tách ảnh chụp tin nhắn Zalo iOS để dựng lại giao diện sắc nét.
Hãy đọc kỹ ảnh chụp (có thể gồm 1 hoặc nhiều màn hình ghép ngang) và trả về DUY NHẤT 1 JSON hợp lệ (không bọc markdown) theo đúng cấu trúc:
{
  "contactName": "tên hiển thị trên header Zalo, giữ nguyên viết hoa/thường",
  "screens": [
    {
      "statusTime": "16:38",
      "battery": 85,
      "stickyDate": "24/10/2025",
      "circleStickyDate": true,
      "messages": [
        {
          "from": "customer hoặc me",
          "type": "text | image | call | missed_call | date",
          "text": "nội dung tin nhắn chính xác từng chữ",
          "time": "15:44",
          "callKind": "video hoặc audio (chỉ khi type là call/missed_call)",
          "duration": "3 phút 13 giây (chỉ khi type là call)",
          "reaction": "none | heart | like | haha | wow | sad | angry",
          "blurPhone": false
        }
      ]
    }
  ]
}
Lưu ý: nếu thấy số điện thoại bị làm mờ hoặc dãy số điện thoại, đặt blurPhone: true. Giữ nguyên văn phong tự nhiên của khách hàng và shop.`;

      const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(modelName)}:generateContent?key=${encodeURIComponent(apiKey)}`;
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [
            {
              parts: [
                { text: prompt },
                { inlineData: { mimeType, data: base64Data } },
              ],
            },
          ],
          generationConfig: { responseMimeType: 'application/json' },
        }),
      });

      if (!res.ok) {
        const errText = await res.text();
        throw new Error(`Gemini API HTTP ${res.status}: ${errText.slice(0, 120)}`);
      }

      const data = await res.json();
      const rawJson = data?.candidates?.[0]?.content?.parts?.[0]?.text || '';
      const parsed = JSON.parse(rawJson.replace(/^```json\s*|\s*```$/g, '').trim());

      if (parsed.contactName) applyContactFromLine(parsed.contactName);

      const sampleImg = createSamplePhotoSvg('Ảnh khách gửi', 'Bấm Sửa để thay ảnh thật', '#475569', '#1e293b');
      const simMode = pick(['dual', 'single']);
      const newMessages = [];
      const newMeta = [];
      (parsed.screens || []).forEach((s, sIdx) => {
        const meta = createEmptyScreenMeta(s.stickyDate || '24/10/2025');
        meta.status = {
          time: s.statusTime || '16:38',
          battery: parseInt(s.battery, 10) || 85,
          signal: `${simMode}-${randInt(3, 4)}`,
          net: 'wifi-3',
        };
        meta.circleStickyDate = Boolean(s.circleStickyDate);
        newMeta.push(meta);
        if (sIdx > 0) {
          newMessages.push({ id: uid(), type: 'page_break', text: s.stickyDate || '', from: 'customer', time: '' });
        }
        (s.messages || []).forEach((m) => {
          newMessages.push({
            id: uid(),
            from: m.from === 'me' ? 'me' : 'customer',
            type: ['text', 'image', 'call', 'missed_call', 'date'].includes(m.type) ? m.type : 'text',
            text: m.text || '',
            image: m.type === 'image' ? sampleImg : null,
            images: m.type === 'image' ? [sampleImg] : [],
            isHd: m.type === 'image',
            callKind: m.callKind === 'audio' ? 'audio' : 'video',
            duration: m.duration || generateRandomDuration(),
            time: m.time || '',
            timeMode: m.type === 'image' || m.type === 'call' ? 'hide' : 'auto',
            reaction: ['heart', 'like', 'haha', 'wow', 'sad', 'angry'].includes(m.reaction) ? m.reaction : 'none',
            reactionCount: 1,
            blurPhone: Boolean(m.blurPhone),
          });
        });
      });

      if (!newMessages.length) throw new Error('AI không nhận diện được tin nhắn nào từ ảnh.');

      state.messages = newMessages;
      state.screenMeta = newMeta.length ? newMeta : [createEmptyScreenMeta('24/10/2025')];
      state.activeScreenIndex = 0;
      openRefPanelWithImage(traceImageDataUrl);
      closeTraceModal();
      resetComposer();
      renderAll();
      document.getElementById('preview-scroll').scrollLeft = 0;
      showToast(`✅ AI đã đồ lại xong ${lastPagination.pages.length} màn hình nét @3x!`);
    } catch (err) {
      console.error(err);
      showToast('❌ Lỗi AI đọc ảnh: ' + err.message);
    } finally {
      btn.disabled = false;
      btn.textContent = origLabel;
    }
  }

  function loadTesseractScript() {
    if (window.Tesseract) return Promise.resolve(window.Tesseract);
    return new Promise((resolve, reject) => {
      const s = document.createElement('script');
      s.src = 'https://cdn.jsdelivr.net/npm/tesseract.js@5/dist/tesseract.min.js';
      s.onload = () => resolve(window.Tesseract);
      s.onerror = () => reject(new Error('Không tải được bộ OCR Tesseract.js (cần có mạng ở lần quét đầu tiên)'));
      document.head.appendChild(s);
    });
  }

  async function runFreeOcrFromImage() {
    if (!traceImageDataUrl) {
      showToast('Đại ca chọn hoặc dán ảnh feedback vào trước nhé!');
      return;
    }
    const btn = document.getElementById('btn-trace-ocr-free');
    const origLabel = btn.textContent;
    btn.disabled = true;
    btn.textContent = '⏳ Đang tải OCR tiếng Việt...';

    try {
      const Tesseract = await loadTesseractScript();
      const img = await new Promise((resolve, reject) => {
        const im = new Image();
        im.onload = () => resolve(im);
        im.onerror = reject;
        im.src = traceImageDataUrl;
      });

      const canvas = document.createElement('canvas');
      canvas.width = img.naturalWidth;
      canvas.height = img.naturalHeight;
      const ctx = canvas.getContext('2d', { willReadFrequently: true });
      ctx.drawImage(img, 0, 0);

      btn.textContent = '⏳ Đang quét chữ (0%)...';
      const { data } = await Tesseract.recognize(traceImageDataUrl, 'vie', {
        logger: (m) => {
          if (m.status === 'recognizing text') {
            btn.textContent = `⏳ Đang quét (${Math.round((m.progress || 0) * 100)}%)...`;
          }
        },
      });

      const W = canvas.width;
      const H = canvas.height;
      const lines = (data.lines || [])
        .map((l) => ({
          text: String(l.text || '').replace(/\s+/g, ' ').trim(),
          bbox: l.bbox,
        }))
        .filter((l) => l.text.length >= 2);

      // Classify each OCR line by sampling background color around its bbox
      const messages = [];
      let detectedName = '';
      let detectedDate = '';
      let curBubble = null;

      function sampleBgKind(bbox) {
        const x0 = Math.max(0, Math.floor(bbox.x0));
        const y0 = Math.max(0, Math.floor(bbox.y0));
        const x1 = Math.min(W - 1, Math.ceil(bbox.x1));
        const y1 = Math.min(H - 1, Math.ceil(bbox.y1));
        // Sample border pixels around the line
        let blueHeader = 0;
        let lightBlueOut = 0;
        let whiteIn = 0;
        let total = 0;
        const stepX = Math.max(2, Math.floor((x1 - x0) / 10));
        for (let x = x0; x <= x1; x += stepX) {
          for (const y of [Math.max(0, y0 - 2), Math.min(H - 1, y1 + 2)]) {
            const p = ctx.getImageData(x, y, 1, 1).data;
            const [r, g, b] = [p[0], p[1], p[2]];
            total++;
            if (b > 200 && r < 60 && g > 110) blueHeader++;
            else if (b > 235 && g > 225 && r >= 185 && r <= 232 && b - r >= 18) lightBlueOut++;
            else if (r > 240 && g > 240 && b > 240) whiteIn++;
          }
        }
        if (blueHeader > total * 0.3) return 'header';
        if (lightBlueOut > whiteIn && lightBlueOut >= 2) return 'me';
        if (whiteIn >= 2) return 'customer';
        // Fallback by horizontal position
        const cx = (x0 + x1) / 2;
        return cx > W * 0.56 ? 'me' : 'customer';
      }

      for (const line of lines) {
        const yRatio = line.bbox.y0 / H;
        if (yRatio < 0.055 || yRatio > 0.91) continue; // skip status bar & bottom input bar
        if (/^Tin nhắn$/i.test(line.text)) continue;

        const kind = sampleBgKind(line.bbox);
        if (kind === 'header' || yRatio < 0.115) {
          if (!detectedName && line.text.length >= 2) {
            detectedName = line.text.replace(/^[<\s]+/, '').trim();
          }
          continue;
        }

        const dateM = line.text.match(/\b(\d{1,2}\/\d{1,2}\/\d{2,4})\b/);
        if (dateM && line.text.length <= 16) {
          if (!detectedDate) detectedDate = dateM[1];
          continue;
        }

        const timeOnly = line.text.match(/^(\d{1,2}:\d{2})$/);
        if (timeOnly && curBubble) {
          curBubble.time = timeOnly[1];
          continue;
        }

        // Merge consecutive lines close vertically with the same sender into 1 bubble
        const lineHeight = Math.max(12, line.bbox.y1 - line.bbox.y0);
        if (
          curBubble &&
          curBubble.from === kind &&
          line.bbox.y0 - curBubble._y1 < lineHeight * 1.15
        ) {
          curBubble.text += ' ' + line.text;
          curBubble._y1 = line.bbox.y1;
        } else {
          curBubble = {
            id: uid(),
            from: kind,
            type: 'text',
            text: line.text,
            time: generateNextRandomTime(messages.length ? messages[messages.length - 1].time : null),
            timeMode: 'auto',
            reaction: 'none',
            reactionCount: 1,
            blurPhone: /\b0\d{8,10}\b/.test(line.text),
            _y1: line.bbox.y1,
          };
          messages.push(curBubble);
        }
      }

      if (!messages.length) {
        throw new Error('OCR không đọc được dòng chữ rõ nào từ ảnh này (ảnh quá nhỏ hoặc mờ).');
      }

      if (detectedName) applyContactFromLine(detectedName);
      state.messages = messages.map(({ _y1, ...rest }) => rest);
      state.screenMeta = [createEmptyScreenMeta(detectedDate || '24/10/2025')];
      state.activeScreenIndex = 0;
      openRefPanelWithImage(traceImageDataUrl);
      closeTraceModal();
      resetComposer();
      renderAll();
      document.getElementById('preview-scroll').scrollLeft = 0;
      showToast(`✅ OCR miễn phí đã đọc ${state.messages.length} tin nhắn!`);
    } catch (err) {
      console.error(err);
      showToast('❌ Lỗi OCR: ' + err.message);
    } finally {
      btn.disabled = false;
      btn.textContent = origLabel;
    }
  }

  function openTraceModal(defaultTab = 'image') {
    document.getElementById('trace-modal').classList.remove('hidden');
    const savedKey = localStorage.getItem('zalo_studio_gemini_key') || '';
    document.getElementById('gemini-api-key').value = savedKey;
    const tabBtn = document.querySelector(`[data-trace-tab="${defaultTab}"]`);
    if (tabBtn) tabBtn.click();
  }

  function loadScriptFile(file) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      document.getElementById('trace-script-input').value = String(reader.result || '');
      const nameEl = document.getElementById('script-file-name');
      if (nameEl) nameEl.textContent = `Đã nạp file: ${file.name} — bấm "✨ Dựng ngay từ kịch bản" bên dưới`;
      showToast(`Đã đọc file ${file.name}`);
    };
    reader.readAsText(file, 'utf-8');
  }

  function closeTraceModal() {
    document.getElementById('trace-modal').classList.add('hidden');
  }

  function setTraceImageFile(file) {
    if (!file || !file.type.startsWith('image/')) return;
    const reader = new FileReader();
    reader.onload = () => {
      traceImageDataUrl = reader.result;
      document.getElementById('trace-img-preview').src = traceImageDataUrl;
      document.getElementById('trace-img-preview').classList.remove('hidden');
      document.getElementById('trace-dropzone-empty').classList.add('hidden');
    };
    reader.readAsDataURL(file);
  }

  function openRefPanelWithImage(dataUrl) {
    if (!dataUrl) return;
    document.getElementById('ref-panel-img').src = dataUrl;
    document.getElementById('ref-panel').classList.remove('hidden');
  }

  // ---------------- Event Bindings ----------------
  function bindEvents() {
    // Contact Gender & Name
    document.getElementById('contact-gender').addEventListener('change', (e) => {
      state.contact.gender = e.target.value;
      state.contact.genderLowercase = Math.random() < 0.5;
      renderAll();
    });

    document.getElementById('btn-random-case').addEventListener('click', () => {
      state.contact.genderLowercase = !state.contact.genderLowercase;
      renderAll();
    });

    document.getElementById('contact-name').addEventListener('input', (e) => {
      state.contact.name = e.target.value;
      renderAll();
    });

    // Avatar
    document.getElementById('btn-upload-avatar').addEventListener('click', () => {
      document.getElementById('input-avatar-file').click();
    });

    document.getElementById('input-avatar-file').addEventListener('change', (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        state.contact.avatar = reader.result;
        renderAll();
      };
      reader.readAsDataURL(file);
    });

    document.getElementById('btn-random-avatar').addEventListener('click', () => {
      const next = pick(AVATAR_PRESETS.filter((a) => a !== state.contact.avatar));
      state.contact.avatar = next || AVATAR_PRESETS[0];
      renderAll();
    });

    // Screen Tabs & Preview Click (selects which screen's Status Bar to edit)
    document.getElementById('screen-tabs').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-screen-tab]');
      if (!btn) return;
      state.activeScreenIndex = parseInt(btn.dataset.screenTab, 10);
      renderAll();
    });

    document.getElementById('preview-grid').addEventListener('click', (e) => {
      const wrap = e.target.closest('[data-select-screen]');
      if (!wrap) return;
      const idx = parseInt(wrap.dataset.selectScreen, 10);
      if (idx !== state.activeScreenIndex) {
        state.activeScreenIndex = idx;
        renderAll();
      }
    });

    // Status & Screen Options (operates on active screenMeta)
    document.getElementById('status-time').addEventListener('input', (e) => {
      ensureScreenMeta(state.activeScreenIndex).status.time = e.target.value;
      renderAll();
    });
    document.getElementById('status-battery').addEventListener('input', (e) => {
      ensureScreenMeta(state.activeScreenIndex).status.battery = e.target.value;
      renderAll();
    });
    document.getElementById('status-signal').addEventListener('change', (e) => {
      ensureScreenMeta(state.activeScreenIndex).status.signal = e.target.value;
      renderAll();
    });
    document.getElementById('status-net').addEventListener('change', (e) => {
      ensureScreenMeta(state.activeScreenIndex).status.net = e.target.value;
      renderAll();
    });
    document.getElementById('screen-sticky-date').addEventListener('input', (e) => {
      ensureScreenMeta(state.activeScreenIndex).stickyDate = e.target.value;
      renderAll();
    });
    document.getElementById('screen-delivery').addEventListener('change', (e) => {
      ensureScreenMeta(state.activeScreenIndex).deliveryStatus = e.target.value;
      renderAll();
    });
    document.getElementById('screen-date-overlap').addEventListener('change', (e) => {
      ensureScreenMeta(state.activeScreenIndex).dateOverlap = e.target.value;
      renderAll();
    });
    document.getElementById('gallery-icon-color').addEventListener('change', (e) => {
      state.galleryIconColor = e.target.value;
      renderAll();
    });
    document.getElementById('screen-circle-date').addEventListener('change', (e) => {
      ensureScreenMeta(state.activeScreenIndex).circleStickyDate = e.target.checked;
      renderAll();
    });
    document.getElementById('screen-show-scroll-btn').addEventListener('change', (e) => {
      ensureScreenMeta(state.activeScreenIndex).showScrollBtn = e.target.checked;
      renderAll();
    });
    document.getElementById('screen-scroll-offset').addEventListener('input', (e) => {
      ensureScreenMeta(state.activeScreenIndex).scrollOffset = parseInt(e.target.value, 10) || 0;
      renderAll();
    });
    document.getElementById('btn-reset-scroll').addEventListener('click', () => {
      ensureScreenMeta(state.activeScreenIndex).scrollOffset = 0;
      renderAll();
    });

    document.getElementById('btn-random-status').addEventListener('click', () => {
      ensureScreenMeta(state.activeScreenIndex).status = randomStatusBar();
      renderAll();
      showToast('Đã random Status Bar màn này');
    });

    document.getElementById('btn-random-all-status').addEventListener('click', () => {
      const { pages } = computePaginatedScreens();
      const simMode = pick(['dual', 'single']);
      const useWifi = Math.random() < 0.72;
      const mobileNet = pick(['4G', '5G', 'LTE']);
      let mins = randInt(9 * 60, 22 * 60);
      let bat = randInt(40, 96);
      pages.forEach((_p, idx) => {
        if (idx > 0) {
          mins += randInt(0, 2);
          bat = Math.max(12, bat - randInt(0, 1));
        }
        ensureScreenMeta(idx).status = {
          time: formatHHMM(mins),
          battery: bat,
          signal: `${simMode}-${randInt(2, 4)}`,
          net: useWifi ? `wifi-${randInt(2, 3)}` : mobileNet,
        };
      });
      renderAll();
      showToast(`Đã random đồng bộ ${pages.length} màn (${simMode === 'dual' ? '2 SIM' : '1 SIM'}, ${useWifi ? 'Wi-Fi' : mobileNet})`);
    });

    // Mode Tabs (Manual vs AI)
    document.querySelectorAll('.tab-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.tab-btn').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        const isAi = btn.dataset.mode === 'ai';
        document.getElementById('composer-manual').classList.toggle('hidden', isAi);
        document.getElementById('composer-ai').classList.toggle('hidden', !isAi);
      });
    });

    document.getElementById('btn-back-manual').addEventListener('click', () => {
      document.querySelector('.tab-btn[data-mode="manual"]').click();
    });

    // Composer Controls
    document.querySelectorAll('.sender-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        composerState.sender = btn.dataset.sender;
        document.querySelectorAll('.sender-btn').forEach((b) => b.classList.toggle('active', b === btn));
      });
    });

    document.getElementById('msg-type').addEventListener('change', syncComposerFields);
    document.getElementById('msg-random-time').addEventListener('change', syncComposerFields);

    document.getElementById('btn-pick-msg-img').addEventListener('click', () => {
      document.getElementById('input-msg-img').click();
    });

    document.getElementById('btn-clear-msg-imgs').addEventListener('click', () => {
      composerState.pendingImages = [];
      document.getElementById('input-msg-img').value = '';
      renderPendingImagesPreview();
    });

    document.getElementById('msg-img-preview-wrap').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-remove-pending-img]');
      if (!btn) return;
      const idx = parseInt(btn.dataset.removePendingImg, 10);
      composerState.pendingImages.splice(idx, 1);
      renderPendingImagesPreview();
    });

    document.getElementById('input-msg-img').addEventListener('change', (e) => {
      const files = Array.from(e.target.files || []).filter((f) => f.type.startsWith('image/'));
      if (!files.length) return;
      Promise.all(
        files.map(
          (file) =>
            new Promise((resolve) => {
              const reader = new FileReader();
              reader.onload = async () => {
                await preloadImageRatio(reader.result);
                resolve(reader.result);
              };
              reader.readAsDataURL(file);
            })
        )
      ).then((results) => {
        composerState.pendingImages.push(...results);
        document.getElementById('input-msg-img').value = '';
        renderPendingImagesPreview();
        showToast(`Đã chọn ${composerState.pendingImages.length} ảnh`);
      });
    });

    document.getElementById('btn-random-duration').addEventListener('click', () => {
      document.getElementById('msg-call-duration').value = generateRandomDuration();
    });

    document.getElementById('btn-submit-msg').addEventListener('click', submitMessage);
    document.getElementById('btn-cancel-edit').addEventListener('click', () => {
      resetComposer();
      renderAll();
    });

    document.getElementById('msg-text').addEventListener('keydown', (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') {
        e.preventDefault();
        submitMessage();
      }
    });

    // Message List Actions (operates on unified state.messages)
    document.getElementById('msg-list').addEventListener('click', (e) => {
      const btn = e.target.closest('button[data-action]');
      if (!btn) return;
      const action = btn.dataset.action;

      if (action === 'del') {
        state.messages = state.messages.filter((m) => m.id !== btn.dataset.id);
        if (composerState.editingId === btn.dataset.id) resetComposer();
        renderAll();
      } else if (action === 'edit') {
        startEditMessage(btn.dataset.id);
      } else if (action === 'up') {
        const idx = parseInt(btn.dataset.idx, 10);
        if (idx > 0) {
          [state.messages[idx - 1], state.messages[idx]] = [state.messages[idx], state.messages[idx - 1]];
          renderAll();
        }
      } else if (action === 'down') {
        const idx = parseInt(btn.dataset.idx, 10);
        if (idx < state.messages.length - 1) {
          [state.messages[idx + 1], state.messages[idx]] = [state.messages[idx], state.messages[idx + 1]];
          renderAll();
        }
      }
    });

    document.getElementById('btn-reroll-times').addEventListener('click', () => {
      let curTime = formatHHMM(randInt(8 * 60, 17 * 60));
      let hasStarted = false;
      state.messages.forEach((m) => {
        if (m.type === 'date' || m.type === 'page_break') {
          curTime = formatHHMM(randInt(8 * 60, 17 * 60));
          hasStarted = false;
          return;
        }
        if (hasStarted) curTime = generateNextRandomTime(curTime);
        hasStarted = true;
        m.time = curTime;
      });
      renderAll();
      showToast('Đã random lại giờ liền mạch tiến về tương lai (≤ 2 tiếng/bước)');
    });

    document.getElementById('btn-clear-msgs').addEventListener('click', () => {
      if (!confirm('Xóa toàn bộ tin nhắn?')) return;
      state.messages = [];
      state.activeScreenIndex = 0;
      resetComposer();
      renderAll();
    });

    // Preview toolbar
    document.getElementById('preview-mode').addEventListener('change', (e) => {
      state.previewMode = e.target.value;
      renderAll();
      document.getElementById('preview-scroll').scrollLeft = 0;
    });
    document.getElementById('preview-zoom').addEventListener('input', (e) => {
      state.previewZoom = parseInt(e.target.value, 10) || 80;
      renderAll();
    });

    // Scroll Mode Capture buttons & tray
    document.getElementById('btn-capture-scroll').addEventListener('click', () => captureCurrentScrollFrame(false));
    document.getElementById('btn-capture-download').addEventListener('click', () => captureCurrentScrollFrame(true));
    document.getElementById('btn-export-captured-merge').addEventListener('click', exportCapturedMerged);
    document.getElementById('btn-clear-captured').addEventListener('click', () => {
      capturedFrames = [];
      renderCapturedTray();
    });
    document.getElementById('captured-list').addEventListener('click', (e) => {
      const delBtn = e.target.closest('[data-del-capture]');
      if (delBtn) {
        capturedFrames.splice(parseInt(delBtn.dataset.delCapture, 10), 1);
        renderCapturedTray();
        return;
      }
      const dlImg = e.target.closest('[data-dl-capture]');
      if (dlImg) {
        const idx = parseInt(dlImg.dataset.dlCapture, 10);
        if (capturedFrames[idx]) {
          downloadDataUrl(capturedFrames[idx].dataUrl, `${getSafeSlug()}-capture-${idx + 1}.png`);
        }
      }
    });

    // Demo & Save/Load JSON
    document.getElementById('btn-load-demo').addEventListener('click', () => {
      state = buildDemoState();
      resetComposer();
      renderAll();
      document.getElementById('preview-scroll').scrollLeft = 0;
      showToast('Đã nạp dữ liệu mẫu 4 màn hình');
    });

    document.getElementById('btn-save-json').addEventListener('click', () => {
      const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      downloadDataUrl(url, 'zalo-feedback-draft.json');
      URL.revokeObjectURL(url);
      showToast('Đã lưu bản nháp JSON');
    });

    document.getElementById('btn-load-json').addEventListener('click', () => {
      document.getElementById('input-load-json').click();
    });

    document.getElementById('input-load-json').addEventListener('change', (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(reader.result);
          const migrated = migrateLegacyState(parsed);
          if (migrated) {
            state = migrated;
            resetComposer();
            renderAll();
            document.getElementById('preview-scroll').scrollLeft = 0;
            showToast('Đã mở bản nháp thành công');
          } else {
            showToast('File JSON không đúng định dạng');
          }
        } catch (err) {
          showToast('Lỗi đọc file JSON');
        }
      };
      reader.readAsText(file);
    });

    // Project Name
    document.getElementById('project-name').addEventListener('input', (e) => {
      state.projectName = e.target.value;
    });

    // Trace Modal & Reference Panel
    document.getElementById('btn-open-trace').addEventListener('click', () => openTraceModal('image'));
    document.getElementById('btn-open-trace-img').addEventListener('click', () => openTraceModal('image'));
    document.getElementById('btn-open-trace-script').addEventListener('click', () => openTraceModal('script'));
    document.getElementById('btn-close-trace').addEventListener('click', closeTraceModal);

    // Script .txt file dropzone
    const scriptDropzone = document.getElementById('script-dropzone');
    const scriptFileInput = document.getElementById('script-file-input');
    scriptDropzone.addEventListener('click', () => scriptFileInput.click());
    scriptFileInput.addEventListener('change', (e) => loadScriptFile(e.target.files?.[0]));
    scriptDropzone.addEventListener('dragover', (e) => {
      e.preventDefault();
      scriptDropzone.classList.add('dragover');
    });
    scriptDropzone.addEventListener('dragleave', () => scriptDropzone.classList.remove('dragover'));
    scriptDropzone.addEventListener('drop', (e) => {
      e.preventDefault();
      scriptDropzone.classList.remove('dragover');
      loadScriptFile(e.dataTransfer?.files?.[0]);
    });

    // Global drag & drop anywhere on window: drop image -> Image Cover tab; drop .txt/.md -> Script tab
    window.addEventListener('dragover', (e) => e.preventDefault());
    window.addEventListener('drop', (e) => {
      if (e.target.closest('#trace-dropzone') || e.target.closest('#script-dropzone')) return;
      e.preventDefault();
      const file = e.dataTransfer?.files?.[0];
      if (!file) return;
      if (file.type.startsWith('image/')) {
        openTraceModal('image');
        setTraceImageFile(file);
        showToast(`Đã nhận ảnh "${file.name}" — chọn Đồ tay hoặc AI Cover @3x!`);
      } else if (file.type === 'text/plain' || /\.(txt|md|csv)$/i.test(file.name)) {
        openTraceModal('script');
        loadScriptFile(file);
      }
    });
    document.getElementById('trace-modal').addEventListener('click', (e) => {
      if (e.target.id === 'trace-modal') closeTraceModal();
    });

    document.querySelectorAll('[data-trace-tab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('[data-trace-tab]').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        const isScript = btn.dataset.traceTab === 'script';
        document.getElementById('trace-pane-image').classList.toggle('hidden', isScript);
        document.getElementById('trace-pane-script').classList.toggle('hidden', !isScript);
      });
    });

    const dropzone = document.getElementById('trace-dropzone');
    const traceFileInput = document.getElementById('trace-img-input');
    dropzone.addEventListener('click', () => traceFileInput.click());
    traceFileInput.addEventListener('change', (e) => setTraceImageFile(e.target.files?.[0]));
    dropzone.addEventListener('dragover', (e) => {
      e.preventDefault();
      dropzone.classList.add('dragover');
    });
    dropzone.addEventListener('dragleave', () => dropzone.classList.remove('dragover'));
    dropzone.addEventListener('drop', (e) => {
      e.preventDefault();
      dropzone.classList.remove('dragover');
      setTraceImageFile(e.dataTransfer?.files?.[0]);
    });

    // Paste image directly when trace modal is open
    document.addEventListener('paste', (e) => {
      if (document.getElementById('trace-modal').classList.contains('hidden')) return;
      const items = e.clipboardData?.items || [];
      for (const it of items) {
        if (it.type.startsWith('image/')) {
          setTraceImageFile(it.getAsFile());
          showToast('Đã dán ảnh từ clipboard');
          break;
        }
      }
    });

    document.getElementById('btn-trace-sidebyside').addEventListener('click', () => {
      if (!traceImageDataUrl) {
        showToast('Đại ca chọn hoặc kéo ảnh feedback vào trước nhé!');
        return;
      }
      openRefPanelWithImage(traceImageDataUrl);
      closeTraceModal();
      showToast('Đã mở ảnh gốc song song bên cạnh để đại ca đồ lại');
    });

    document.getElementById('btn-trace-ocr-free').addEventListener('click', runFreeOcrFromImage);
    document.getElementById('btn-trace-ai-run').addEventListener('click', runGeminiTraceFromImage);

    document.getElementById('btn-close-ref').addEventListener('click', () => {
      document.getElementById('ref-panel').classList.add('hidden');
    });
    document.getElementById('ref-zoom').addEventListener('input', (e) => {
      const pct = parseInt(e.target.value, 10) || 100;
      document.getElementById('ref-panel-img').style.width = `${pct}%`;
    });

    document.getElementById('btn-fill-sample-script').addEventListener('click', () => {
      document.getElementById('trace-script-input').value = `Dự án: Feedback-Anh-Tuan-May-Keo-Gian
Tên: anh Tuấn - Hải Dương
Ngày: 24/10/2025
Khách: có dùng được máy không [15:44]
Mình: hiện tại bác có bị đau nhiều hay tê buốt xuống chân không ạ? [15:45]
Khách: đau lắm em. công việc anh lái xe tải mà
Khách: ngày ngồi xe mười mấy tiếng
Mình: năm nay anh bao nhiêu tuổi rồi ạ?
Khách: a 52 rồi, bị cỡ 6-7 năm đấy
Ngày: 28/10/2025
Khách: [ảnh HD]
Khách: a nhận rồi, vừa lắp xong luôn đây e [11:58]
Mình: dạ vâng ạ, có gì khó khăn anh cứ gọi em hỗ trợ nha [11:59]
Mình: giờ em gọi qua hướng dẫn anh sử dụng nha [tim]
Mình: [gọi video 3 phút 13 giây]
Ngày: 03/12/2025
Mình: đợt này lưng anh đã đỡ hơn nhiều chưa ạ? [16:58]
Khách: đỡ hẳn em ak, không bị buốt chân như trước nữa [19:18]
Khách: 0949827361 [che sdt]
Khách: a có ông bạn cùng chỗ làm cũng muốn mua em gọi thử xem [19:21]
Mình: em cảm ơn anh nhiều ạ [tim] [19:22]`;
    });

    document.getElementById('btn-parse-script').addEventListener('click', () => {
      const text = document.getElementById('trace-script-input').value;
      const replaceAll = document.getElementById('trace-script-replace').checked;
      parseFeedbackScript(text, replaceAll);
    });

    // Export Buttons
    document.getElementById('btn-export-project').addEventListener('click', exportProjectBundle);
    document.getElementById('btn-export-single').addEventListener('click', () => exportScreens('single'));
    document.getElementById('btn-export-2').addEventListener('click', () => exportScreens('2'));
    document.getElementById('btn-export-3').addEventListener('click', () => exportScreens('3'));
    document.getElementById('btn-export-4').addEventListener('click', () => exportScreens('4'));
    document.getElementById('btn-export-all').addEventListener('click', () => exportScreens('all'));
  }

  // ---------------- Init (Default: 1 empty screen) ----------------
  state = buildInitialSingleScreenState();
  bindEvents();
  syncComposerFields();
  renderAll();
})();
