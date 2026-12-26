/**
 * FoldFlow v2.0 메인 UI 컨트롤러
 * - 바이럴 시그니처 16종 라이브 배경화면 + 인터랙티브 폴드 힌지(0~180°) + 터치 파문
 * - 내 사진 듀얼 힌지 스튜디오 (100% 온디바이스 로컬 크롭 + 4종 오버레이 프레임 + HD PNG 저장)
 * - 6팩×36개(216종) 굿락 호환 오리지널 아이콘팩 + AdMob 배너/보상형 잠금 해제
 */
(function () {
  'use strict';

  var STORAGE_KEY = 'foldflow_state_v2';
  var BLOOM_DURATION_MS = 900;

  var Themes = window.FoldFlowThemes;
  var Studio = window.FoldFlowPhotoStudio;
  var Icons = window.FoldFlowIcons;
  var Bridge = window.FoldFlowBridge;
  var AdMob = window.FoldFlowAdMob;

  var defaultState = {
    activeTab: 'wallpapers',
    themeId: 'xray_teardown',
    speed: 'normal',
    accentIndex: 0,
    fpsCap: 60,
    hingeAngle: 180,
    packId: 'neon-glass',
    studioMode: 'unfold',
    studioFrameId: 'hinge_neon',
    studioSampleId: 'neon_seoul',
    studioZoom: 100,
    studioPanX: 0,
    unlockedThemes: [],
    unlockedPacks: []
  };

  var state = loadState();
  var bloomStartMs = performance.now();
  var lastFrameMs = 0;
  var animStartMs = performance.now();
  var lastFoldBucket = state.hingeAngle < 90 ? 'cover' : 'unfold';
  var toastTimer = null;
  var isExportingBatch = false;
  var touchRipples = [];

  // Studio in-memory images (100% on-device, never uploaded)
  var studioCoverImage = null;
  var studioUnfoldImage = null;

  // DOM refs
  var envBadge = document.getElementById('envBadge');
  var navTabs = Array.prototype.slice.call(document.querySelectorAll('.nav-tab'));
  var tabPanels = {
    wallpapers: document.getElementById('tab-wallpapers'),
    studio: document.getElementById('tab-studio'),
    icons: document.getElementById('tab-icons'),
    guide: document.getElementById('tab-guide')
  };

  var foldDeviceFrame = document.getElementById('foldDeviceFrame');
  var wallpaperCanvas = document.getElementById('wallpaperCanvas');
  var wallpaperCtx = wallpaperCanvas.getContext('2d');
  var previewClock = document.getElementById('previewClock');
  var previewDate = document.getElementById('previewDate');
  var hingeStatusPill = document.getElementById('hingeStatusPill');
  var btnModeCover = document.getElementById('btnModeCover');
  var btnModeUnfold = document.getElementById('btnModeUnfold');
  var btnReplayBloom = document.getElementById('btnReplayBloom');
  var hingeSlider = document.getElementById('hingeSlider');
  var hingeAngleText = document.getElementById('hingeAngleText');

  var selectedThemeTitle = document.getElementById('selectedThemeTitle');
  var selectedThemeDesc = document.getElementById('selectedThemeDesc');
  var selectedThemeBadge = document.getElementById('selectedThemeBadge');
  var speedGroup = document.getElementById('speedGroup');
  var accentGroup = document.getElementById('accentGroup');
  var fpsGroup = document.getElementById('fpsGroup');
  var btnApplyWallpaper = document.getElementById('btnApplyWallpaper');
  var btnExportCover = document.getElementById('btnExportCover');
  var btnExportUnfold = document.getElementById('btnExportUnfold');
  var themeUnlockCount = document.getElementById('themeUnlockCount');
  var themeGrid = document.getElementById('themeGrid');

  // My Photo Dual Studio DOM refs
  var btnStudioCover = document.getElementById('btnStudioCover');
  var btnStudioUnfold = document.getElementById('btnStudioUnfold');
  var studioDeviceFrame = document.getElementById('studioDeviceFrame');
  var studioCanvas = document.getElementById('studioCanvas');
  var studioStatusPill = document.getElementById('studioStatusPill');
  var studioZoom = document.getElementById('studioZoom');
  var studioZoomVal = document.getElementById('studioZoomVal');
  var studioPanX = document.getElementById('studioPanX');
  var studioPanVal = document.getElementById('studioPanVal');
  var btnStudioExportCover = document.getElementById('btnStudioExportCover');
  var btnStudioExportUnfold = document.getElementById('btnStudioExportUnfold');
  var inputPhotoDual = document.getElementById('inputPhotoDual');
  var inputPhotoCover = document.getElementById('inputPhotoCover');
  var inputPhotoUnfold = document.getElementById('inputPhotoUnfold');
  var studioSampleGroup = document.getElementById('studioSampleGroup');
  var studioFrameGrid = document.getElementById('studioFrameGrid');

  // Icon Packs DOM refs
  var packSelectorGrid = document.getElementById('packSelectorGrid');
  var selectedPackTitle = document.getElementById('selectedPackTitle');
  var selectedPackDesc = document.getElementById('selectedPackDesc');
  var selectedPackBadge = document.getElementById('selectedPackBadge');
  var btnExportPack = document.getElementById('btnExportPack');
  var btnOpenThemePark = document.getElementById('btnOpenThemePark');
  var btnOpenGuideModal = document.getElementById('btnOpenGuideModal');
  var exportProgress = document.getElementById('exportProgress');
  var iconGrid = document.getElementById('iconGrid');

  var btnGuideOpenTP = document.getElementById('btnGuideOpenTP');
  var btnResetUnlocks = document.getElementById('btnResetUnlocks');

  var appModal = document.getElementById('appModal');
  var modalTitle = document.getElementById('modalTitle');
  var modalBody = document.getElementById('modalBody');
  var modalPrimaryBtn = document.getElementById('modalPrimaryBtn');
  var modalSecondaryBtn = document.getElementById('modalSecondaryBtn');
  var toastEl = document.getElementById('toast');

  function loadState() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return Object.assign({}, defaultState);
      var parsed = JSON.parse(raw);
      return Object.assign({}, defaultState, parsed, {
        unlockedThemes: Array.isArray(parsed.unlockedThemes) ? parsed.unlockedThemes : [],
        unlockedPacks: Array.isArray(parsed.unlockedPacks) ? parsed.unlockedPacks : []
      });
    } catch (_e) {
      return Object.assign({}, defaultState);
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (_e) {}
  }

  function isThemeUnlocked(theme) {
    if (!theme || theme.tier === 'free') return true;
    return state.unlockedThemes.indexOf(theme.id) >= 0;
  }

  function isPackUnlocked(pack) {
    if (!pack || pack.tier === 'free') return true;
    return state.unlockedPacks.indexOf(pack.id) >= 0;
  }

  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toastEl.classList.remove('is-visible');
    }, 2600);
  }

  function openModal(opts) {
    modalTitle.textContent = opts.title || '안내';
    modalBody.innerHTML = opts.html || '';
    modalPrimaryBtn.textContent = opts.primaryText || '확인';
    modalPrimaryBtn.onclick = function () {
      closeModal();
      if (typeof opts.onPrimary === 'function') opts.onPrimary();
    };
    if (opts.secondaryText) {
      modalSecondaryBtn.style.display = 'inline-block';
      modalSecondaryBtn.textContent = opts.secondaryText;
      modalSecondaryBtn.onclick = function () {
        closeModal();
        if (typeof opts.onSecondary === 'function') opts.onSecondary();
      };
    } else {
      modalSecondaryBtn.style.display = 'none';
      modalSecondaryBtn.onclick = null;
    }
    appModal.classList.add('is-open');
  }

  function closeModal() {
    appModal.classList.remove('is-open');
  }

  appModal.addEventListener('click', function (e) {
    if (e.target === appModal) closeModal();
  });

  function triggerBloom() {
    bloomStartMs = performance.now();
  }

  function switchTab(tabId) {
    if (!tabPanels[tabId]) tabId = 'wallpapers';
    state.activeTab = tabId;
    navTabs.forEach(function (btn) {
      var active = btn.getAttribute('data-tab') === tabId;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', active ? 'true' : 'false');
    });
    Object.keys(tabPanels).forEach(function (k) {
      tabPanels[k].classList.toggle('is-active', k === tabId);
    });
    if (tabId === 'studio') {
      renderStudioCanvas();
    }
    saveState();
  }

  function updateDeviceFrameGeometry() {
    var angle = Number(state.hingeAngle);
    var unfold = angle / 180;
    var w = Math.round(126 + unfold * 168);
    var h = Math.round(270 - unfold * 22);
    foldDeviceFrame.style.width = w + 'px';
    foldDeviceFrame.style.height = h + 'px';

    var targetCanvasW = w * 2;
    var targetCanvasH = h * 2;
    if (wallpaperCanvas.width !== targetCanvasW || wallpaperCanvas.height !== targetCanvasH) {
      wallpaperCanvas.width = targetCanvasW;
      wallpaperCanvas.height = targetCanvasH;
    }

    hingeSlider.value = String(angle);
    var label = angle <= 18
      ? angle + '° (접힘 커버)'
      : (angle >= 162 ? angle + '° (완전 펼침)' : angle + '° (플렉스 전환)');
    hingeAngleText.textContent = label;

    var pillText = angle < 65
      ? '커버 9:21 · ' + angle + '°'
      : (angle > 140 ? '메인 펼침 6:5 · ' + angle + '°' : '힌지 블룸 · ' + angle + '°');
    hingeStatusPill.textContent = pillText;

    btnModeCover.classList.toggle('is-active', angle < 90);
    btnModeUnfold.classList.toggle('is-active', angle >= 90);

    var bucket = angle < 90 ? 'cover' : 'unfold';
    if (bucket !== lastFoldBucket) {
      lastFoldBucket = bucket;
      triggerBloom();
    }
  }

  function updateClockText() {
    var now = new Date();
    var hh = String(now.getHours()).padStart(2, '0');
    var mm = String(now.getMinutes()).padStart(2, '0');
    previewClock.textContent = hh + ':' + mm;
    previewDate.textContent = 'FoldFlow Live · ' + state.fpsCap + 'fps';
  }

  function renderSelectedThemeControls() {
    var theme = Themes.getThemeById(state.themeId);
    var unlocked = isThemeUnlocked(theme);

    selectedThemeTitle.textContent = theme.name;
    selectedThemeDesc.textContent = theme.desc;

    selectedThemeBadge.className = 'tier-tag ' + (
      theme.tier === 'free' ? 'is-free' : (unlocked ? 'is-unlocked' : 'is-pro-locked')
    );
    selectedThemeBadge.textContent = theme.tier === 'free'
      ? '무료 즉시 적용'
      : (unlocked ? 'PRO 해제 완료' : 'PRO · 광고 1편 영구 해제');

    Array.prototype.forEach.call(speedGroup.querySelectorAll('.chip-btn'), function (btn) {
      btn.classList.toggle('is-active', btn.getAttribute('data-speed') === state.speed);
    });

    Array.prototype.forEach.call(fpsGroup.querySelectorAll('.chip-btn'), function (btn) {
      btn.classList.toggle('is-active', Number(btn.getAttribute('data-fps')) === Number(state.fpsCap));
    });

    accentGroup.innerHTML = '';
    theme.accents.forEach(function (acc, idx) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'swatch-btn' + (idx === state.accentIndex ? ' is-active' : '');
      btn.innerHTML =
        '<span class="swatch-dot" style="background:linear-gradient(135deg,' + acc.colors[1] + ',' + acc.colors[2] + ');"></span>' +
        '<span>' + acc.name + '</span>';
      btn.addEventListener('click', function () {
        state.accentIndex = idx;
        saveState();
        renderSelectedThemeControls();
        triggerBloom();
      });
      accentGroup.appendChild(btn);
    });

    if (unlocked) {
      btnApplyWallpaper.classList.remove('is-reward');
      btnApplyWallpaper.textContent = Bridge.isNative()
        ? '라이브 배경화면 바로 적용'
        : '라이브 배경화면 적용 (Android 안내)';
    } else {
      btnApplyWallpaper.classList.add('is-reward');
      btnApplyWallpaper.textContent = Bridge.isNative()
        ? '🎬 보상형 광고 1편 보고 영구 잠금 해제'
        : '✨ 웹 체험 영구 잠금 해제 (무료 미리보기)';
    }

    var freeCount = Themes.THEMES.filter(function (t) { return t.tier === 'free'; }).length;
    var unlockedCount = freeCount + state.unlockedThemes.length;
    themeUnlockCount.textContent = '사용 가능 ' + unlockedCount + ' / ' + Themes.THEMES.length + '종';
  }

  function getBadgeInfo(theme, unlocked) {
    if (theme.tier === 'free') {
      if (theme.featured) return { cls: 'viral', label: theme.badge || 'VIRAL' };
      return { cls: 'free', label: '무료' };
    }
    return unlocked ? { cls: 'unlocked', label: '해제됨' } : { cls: 'pro', label: 'PRO' };
  }

  function renderThemeGallery() {
    themeGrid.innerHTML = '';
    Themes.THEMES.forEach(function (theme, idx) {
      var unlocked = isThemeUnlocked(theme);
      var card = document.createElement('button');
      card.type = 'button';
      card.className = 'theme-card' + (theme.id === state.themeId ? ' is-selected' : '');
      card.setAttribute('data-theme-id', theme.id);

      var b = getBadgeInfo(theme, unlocked);
      card.innerHTML =
        '<div class="theme-thumb-wrap">' +
          '<canvas class="theme-thumb-canvas" width="240" height="165"></canvas>' +
          '<span class="theme-card-badge ' + b.cls + '">' + b.label + '</span>' +
        '</div>' +
        '<div class="theme-card-name">' + theme.name + '</div>' +
        '<div class="theme-card-meta">' + theme.enName + '</div>';

      var thumbCanvas = card.querySelector('.theme-thumb-canvas');
      var thumbCtx = thumbCanvas.getContext('2d');
      Themes.renderWallpaperFrame(thumbCtx, 240, 165, {
        themeId: theme.id,
        accentIndex: 0,
        speed: 'normal',
        timeSec: 1.8 + idx * 0.45,
        hingeAngle: 180,
        bloomProgress: 1,
        showHingeCue: false
      });

      card.addEventListener('click', function () {
        state.themeId = theme.id;
        state.accentIndex = 0;
        saveState();
        triggerBloom();
        renderSelectedThemeControls();
        renderThemeGallerySelection();
      });

      themeGrid.appendChild(card);
    });
  }

  function renderThemeGallerySelection() {
    Array.prototype.forEach.call(themeGrid.querySelectorAll('.theme-card'), function (el) {
      var id = el.getAttribute('data-theme-id');
      var theme = Themes.getThemeById(id);
      var unlocked = isThemeUnlocked(theme);
      el.classList.toggle('is-selected', id === state.themeId);
      var badge = el.querySelector('.theme-card-badge');
      if (badge) {
        var b = getBadgeInfo(theme, unlocked);
        badge.className = 'theme-card-badge ' + b.cls;
        badge.textContent = b.label;
      }
    });
  }

  async function handleUnlockTheme(theme) {
    if (isThemeUnlocked(theme)) return true;
    var res = await AdMob.showRewardedUnlockAd();
    if (res && res.rewarded) {
      if (state.unlockedThemes.indexOf(theme.id) < 0) {
        state.unlockedThemes.push(theme.id);
        saveState();
      }
      renderSelectedThemeControls();
      renderThemeGallerySelection();
      triggerBloom();
      showToast(
        res.webDemo
          ? '[' + theme.name + '] 웹 체험 잠금 해제 완료! (앱에서는 보상형 광고 1편으로 영구 해제)'
          : '[' + theme.name + '] 영구 잠금 해제가 완료되었습니다!'
      );
      return true;
    }
    showToast('보상형 광고를 끝까지 시청해야 잠금이 해제됩니다.');
    return false;
  }

  async function handleUnlockPack(pack) {
    if (isPackUnlocked(pack)) return true;
    var res = await AdMob.showRewardedUnlockAd();
    if (res && res.rewarded) {
      if (state.unlockedPacks.indexOf(pack.id) < 0) {
        state.unlockedPacks.push(pack.id);
        saveState();
      }
      renderPackSelector();
      renderSelectedPackInfo();
      showToast(
        res.webDemo
          ? '[' + pack.name + '] 아이콘팩 웹 체험 잠금 해제 완료!'
          : '[' + pack.name + '] 아이콘팩 영구 잠금 해제 완료!'
      );
      return true;
    }
    showToast('보상형 광고를 끝까지 시청해야 잠금이 해제됩니다.');
    return false;
  }

  async function handleApplyLiveWallpaper() {
    var theme = Themes.getThemeById(state.themeId);
    if (!isThemeUnlocked(theme)) {
      await handleUnlockTheme(theme);
      return;
    }

    var res = await Bridge.applyLiveWallpaper({
      themeId: state.themeId,
      speed: state.speed,
      accentIndex: state.accentIndex,
      fpsCap: state.fpsCap
    });

    if (res && res.ok) {
      showToast('안드로이드 라이브 배경화면 적용 화면을 열었습니다!');
    } else {
      openModal({
        title: '안드로이드 라이브 배경화면 안내',
        html:
          '<p>현재 <strong>웹 시뮬레이터(PWA)</strong>에서 미리보기 중입니다.</p>' +
          '<p>Google Play의 <strong>FoldFlow Android 앱</strong>에서는 지금 선택한 <b>' + theme.name + '</b> 테마가 <code>FoldLiveWallpaperService</code>로 홈·잠금 화면에 실시간 적용되며, 펼칠 때 0.9초 Unfold Bloom과 터치 파문이 자동 실행됩니다.</p>' +
          '<p>지금 바로 정적 고해상도 PNG로 저장해 배경으로 사용하실 수도 있습니다.</p>',
        primaryText: '펼침 HD PNG 바로 저장',
        secondaryText: '닫기',
        onPrimary: function () {
          handleExportStaticWallpaper('unfold');
        }
      });
    }
  }

  async function handleExportStaticWallpaper(mode) {
    var theme = Themes.getThemeById(state.themeId);
    if (!isThemeUnlocked(theme)) {
      var ok = await handleUnlockTheme(theme);
      if (!ok) return;
    }

    var elapsed = (performance.now() - animStartMs) / 1000;
    var exported = Themes.exportStaticWallpaperDataUrl({
      themeId: state.themeId,
      accentIndex: state.accentIndex,
      speed: state.speed,
      timeSec: elapsed,
      mode: mode
    });

    var res = await Bridge.saveImage(exported.dataUrl, exported.fileName, 'Wallpapers');
    if (res && res.ok) {
      var sizeLabel = mode === 'cover' ? '1080×2520 커버' : '2176×1812 펼침';
      showToast(sizeLabel + ' HD 배경화면 PNG 저장 완료!');
    } else {
      showToast('이미지 저장에 실패했습니다. 다시 시도해 주세요.');
    }
  }

  /* =========================================================================
   * MY PHOTO DUAL HINGE STUDIO
   * ========================================================================= */
  function loadSampleIntoStudio(sampleId, notify) {
    state.studioSampleId = sampleId;
    var sampleCanvas = Studio.createProceduralSampleCanvas(sampleId);
    studioCoverImage = sampleCanvas;
    studioUnfoldImage = sampleCanvas;
    saveState();
    renderStudioControls();
    renderStudioCanvas();
    if (notify) {
      showToast('샘플 이미지가 듀얼 스튜디오에 적용되었습니다!');
    }
  }

  function handleLocalFileUpload(file, target) {
    if (!file) return;
    var reader = new FileReader();
    reader.onload = function (ev) {
      var img = new Image();
      img.onload = function () {
        if (target === 'dual') {
          studioCoverImage = img;
          studioUnfoldImage = img;
          showToast('1장 자동 듀얼 크롭(커버 9:21 + 펼침 6:5) 적용 완료!');
        } else if (target === 'cover') {
          studioCoverImage = img;
          state.studioMode = 'cover';
          showToast('커버 전용 사진이 로컬에 적용되었습니다!');
        } else {
          studioUnfoldImage = img;
          state.studioMode = 'unfold';
          showToast('펼침 전용 사진이 로컬에 적용되었습니다!');
        }
        renderStudioControls();
        renderStudioCanvas();
      };
      img.src = ev.target.result;
    };
    reader.readAsDataURL(file);
  }

  function getActiveStudioFrameMeta() {
    for (var i = 0; i < Studio.OVERLAY_FRAMES.length; i++) {
      if (Studio.OVERLAY_FRAMES[i].id === state.studioFrameId) return Studio.OVERLAY_FRAMES[i];
    }
    return Studio.OVERLAY_FRAMES[0];
  }

  function renderStudioCanvas() {
    var mode = state.studioMode === 'cover' ? 'cover' : 'unfold';
    var w = mode === 'cover' ? 126 : 294;
    var h = mode === 'cover' ? 270 : 248;
    studioDeviceFrame.style.width = w + 'px';
    studioDeviceFrame.style.height = h + 'px';
    if (studioCanvas.width !== w * 2 || studioCanvas.height !== h * 2) {
      studioCanvas.width = w * 2;
      studioCanvas.height = h * 2;
    }

    var img = mode === 'cover' ? (studioCoverImage || studioUnfoldImage) : (studioUnfoldImage || studioCoverImage);
    Studio.renderStudioPreview(studioCanvas, {
      image: img,
      mode: mode,
      frameId: state.studioFrameId,
      zoom: Number(state.studioZoom || 100) / 100,
      offsetX: Number(state.studioPanX || 0) / 100
    });

    var frameMeta = getActiveStudioFrameMeta();
    studioStatusPill.textContent = (mode === 'cover' ? '내 사진 커버 9:21 · ' : '내 사진 펼침 6:5 · ') + frameMeta.name;
    btnStudioCover.classList.toggle('is-active', mode === 'cover');
    btnStudioUnfold.classList.toggle('is-active', mode === 'unfold');
  }

  function renderStudioControls() {
    studioZoom.value = String(state.studioZoom);
    studioZoomVal.textContent = state.studioZoom + '%';
    studioPanX.value = String(state.studioPanX);
    studioPanVal.textContent = state.studioPanX === 0 ? '중앙' : (state.studioPanX > 0 ? '우측 +' + state.studioPanX + '%' : '좌측 ' + state.studioPanX + '%');

    studioSampleGroup.innerHTML = '';
    Studio.SAMPLE_DEMOS.forEach(function (sm) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'chip-btn' + (state.studioSampleId === sm.id ? ' is-active' : '');
      btn.setAttribute('data-sample-id', sm.id);
      btn.textContent = sm.name;
      btn.addEventListener('click', function () {
        loadSampleIntoStudio(sm.id, true);
      });
      studioSampleGroup.appendChild(btn);
    });

    studioFrameGrid.innerHTML = '';
    Studio.OVERLAY_FRAMES.forEach(function (fr) {
      var card = document.createElement('button');
      card.type = 'button';
      card.className = 'frame-card' + (state.studioFrameId === fr.id ? ' is-selected' : '');
      card.setAttribute('data-frame-id', fr.id);
      card.innerHTML =
        '<div class="frame-card-title">' + fr.name + '</div>' +
        '<div class="frame-card-desc">' + fr.desc + '</div>';
      card.addEventListener('click', function () {
        state.studioFrameId = fr.id;
        saveState();
        renderStudioControls();
        renderStudioCanvas();
      });
      studioFrameGrid.appendChild(card);
    });
  }

  async function handleExportStudioImage(mode) {
    var img = mode === 'cover' ? (studioCoverImage || studioUnfoldImage) : (studioUnfoldImage || studioCoverImage);
    var exported = Studio.exportStudioHdDataUrl({
      image: img,
      mode: mode,
      frameId: state.studioFrameId,
      zoom: Number(state.studioZoom || 100) / 100,
      offsetX: Number(state.studioPanX || 0) / 100
    });
    var res = await Bridge.saveImage(exported.dataUrl, exported.fileName, 'MyPhotoDual');
    if (res && res.ok) {
      var label = mode === 'cover' ? '내 사진 커버(1080×2520)' : '내 사진 펼침(2176×1812)';
      showToast(label + ' HD PNG 저장 완료!');
    } else {
      showToast('이미지 저장에 실패했습니다.');
    }
  }

  /* =========================================================================
   * ICON PACKS STUDIO (6 PACKS × 36 = 216 ORIGINAL VECTOR ICONS)
   * ========================================================================= */
  function renderPackSelector() {
    packSelectorGrid.innerHTML = '';
    var previewIcons = ['phone', 'camera', 'music', 'settings'];

    Icons.ICON_PACKS.forEach(function (pack) {
      var unlocked = isPackUnlocked(pack);
      var card = document.createElement('button');
      card.type = 'button';
      card.className = 'pack-card' + (pack.id === state.packId ? ' is-selected' : '');
      card.setAttribute('data-pack-id', pack.id);

      var badgeCls = pack.tier === 'free' ? 'is-free' : (unlocked ? 'is-unlocked' : 'is-pro-locked');
      var badgeTxt = pack.tier === 'free' ? '무료' : (unlocked ? '해제됨' : 'PRO');

      card.innerHTML =
        '<div class="pack-card-top">' +
          '<span class="pack-card-name">' + pack.name + '</span>' +
          '<span class="tier-tag ' + badgeCls + '" style="font-size:10px; padding:2px 7px;">' + badgeTxt + '</span>' +
        '</div>' +
        '<div class="pack-mini-strip"></div>' +
        '<div class="pack-card-desc">' + pack.desc + '</div>';

      var strip = card.querySelector('.pack-mini-strip');
      previewIcons.forEach(function (iconId) {
        var c = document.createElement('canvas');
        c.className = 'pack-mini-canvas';
        Icons.renderIconToCanvas(c, pack.id, iconId, 72);
        strip.appendChild(c);
      });

      card.addEventListener('click', function () {
        state.packId = pack.id;
        saveState();
        renderPackSelector();
        renderSelectedPackInfo();
        renderIconGrid();
      });

      packSelectorGrid.appendChild(card);
    });
  }

  function renderSelectedPackInfo() {
    var pack = Icons.getPackById(state.packId);
    var unlocked = isPackUnlocked(pack);

    selectedPackTitle.textContent = pack.name + ' (' + Icons.ICON_ITEMS.length + '종)';
    selectedPackDesc.textContent = pack.desc + ' · 각 아이콘을 탭하면 512×512 PNG가 즉시 저장됩니다.';

    selectedPackBadge.className = 'tier-tag ' + (
      pack.tier === 'free' ? 'is-free' : (unlocked ? 'is-unlocked' : 'is-pro-locked')
    );
    selectedPackBadge.textContent = pack.tier === 'free'
      ? '무료 팩'
      : (unlocked ? 'PRO 해제 완료' : 'PRO · 광고 1편 영구 해제');

    if (unlocked) {
      btnExportPack.classList.remove('is-reward');
      btnExportPack.textContent = Bridge.isNative()
        ? '36종 아이콘팩 갤러리 일괄 저장 (Pictures/FoldFlow/' + pack.folderName + ')'
        : '대표 아이콘 PNG 저장 & 36종 굿락 가이드';
    } else {
      btnExportPack.classList.add('is-reward');
      btnExportPack.textContent = Bridge.isNative()
        ? '🎬 보상형 광고 1편 보고 [' + pack.name + '] 영구 해제'
        : '✨ [' + pack.name + '] 웹 체험 영구 잠금 해제';
    }
  }

  function renderIconGrid() {
    iconGrid.innerHTML = '';
    var pack = Icons.getPackById(state.packId);
    Icons.ICON_ITEMS.forEach(function (item) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'icon-tile';
      btn.setAttribute('data-icon-id', item.id);
      btn.title = pack.name + ' - ' + item.label + ' (512×512 PNG 저장)';

      var c = document.createElement('canvas');
      c.className = 'icon-tile-canvas';
      Icons.renderIconToCanvas(c, pack.id, item.id, 104);

      var label = document.createElement('span');
      label.className = 'icon-tile-label';
      label.textContent = item.label;

      btn.appendChild(c);
      btn.appendChild(label);

      btn.addEventListener('click', async function () {
        if (!isPackUnlocked(pack)) {
          var ok = await handleUnlockPack(pack);
          if (!ok) return;
        }
        var exp = Icons.exportIconPngDataUrl(pack.id, item.id);
        var res = await Bridge.saveImage(exp.dataUrl, exp.fileName, exp.folderName);
        if (res && res.ok) {
          showToast('[' + item.label + '] 512×512 PNG 저장 완료!');
        }
      });

      iconGrid.appendChild(btn);
    });
  }

  async function handleExportPack() {
    if (isExportingBatch) return;
    var pack = Icons.getPackById(state.packId);
    if (!isPackUnlocked(pack)) {
      await handleUnlockPack(pack);
      return;
    }

    if (Bridge.isNative()) {
      isExportingBatch = true;
      btnExportPack.disabled = true;
      var savedCount = 0;
      try {
        for (var i = 0; i < Icons.ICON_ITEMS.length; i++) {
          var item = Icons.ICON_ITEMS[i];
          exportProgress.textContent = '갤러리 저장 중... (' + (i + 1) + ' / ' + Icons.ICON_ITEMS.length + ')';
          var exp = Icons.exportIconPngDataUrl(pack.id, item.id);
          var res = await Bridge.saveImage(exp.dataUrl, exp.fileName, exp.folderName);
          if (res && res.ok) savedCount++;
        }
        exportProgress.textContent = '완료! Pictures/FoldFlow/' + pack.folderName + ' 폴더에 ' + savedCount + '개 저장됨';
        showToast(pack.name + ' 36종 아이콘이 갤러리에 저장되었습니다!');
      } finally {
        isExportingBatch = false;
        btnExportPack.disabled = false;
      }
    } else {
      var sample = Icons.exportIconPngDataUrl(pack.id, 'phone');
      await Bridge.saveImage(sample.dataUrl, sample.fileName, sample.folderName);
      exportProgress.textContent = '웹 미리보기: 대표 아이콘 PNG 다운로드 완료 (아래 36개 아이콘을 개별 탭해 512×512 PNG 저장 가능)';
      showToast('대표 512×512 PNG 저장 완료! 아래 36개 아이콘도 개별 저장 가능합니다.');
    }
  }

  async function handleOpenThemePark() {
    var res = await Bridge.openGoodLockOrThemePark();
    if (res && res.opened) {
      showToast('Theme Park / Good Lock을 실행했습니다!');
    } else {
      openModal({
        title: 'Good Lock · Theme Park 적용 안내',
        html:
          '<p>기기에 <strong>Good Lock</strong> 또는 <strong>Theme Park</strong> 앱이 설치되어 있지 않거나 웹 환경에서 실행 중입니다.</p>' +
          '<ol style="padding-left:18px; margin:8px 0;">' +
            '<li>Galaxy Store에서 <b>Good Lock</b> 및 <b>Theme Park</b> 모듈을 설치하세요.</li>' +
            '<li>FoldFlow에서 <b>[36종 아이콘팩 갤러리 일괄 저장]</b>으로 PNG를 저장하세요.</li>' +
            '<li><b>Theme Park → 아이콘 → 새로 만들기</b>에서 <code>FoldFlow</code> 폴더의 아이콘을 적용하세요.</li>' +
          '</ol>' +
          '<p style="font-size:12px; color:#94A3B8;">※ FoldFlow는 삼성전자/Good Lock과 비제휴 독립 유틸리티입니다.</p>',
        primaryText: '적용 가이드 탭 보기',
        secondaryText: '닫기',
        onPrimary: function () {
          switchTab('guide');
        }
      });
    }
  }

  function showGuideModal() {
    openModal({
      title: '굿락(Theme Park) 3단계 아이콘 적용법',
      html:
        '<ol style="padding-left:18px; margin:4px 0 10px; line-height:1.7;">' +
          '<li><strong>1단계:</strong> FoldFlow에서 팩을 선택하고 <b>갤러리 저장</b> (<code>Pictures/FoldFlow/팩이름/</code>)</li>' +
          '<li><strong>2단계:</strong> <b>Theme Park → 아이콘 → 새로 만들기</b> 진입</li>' +
          '<li><strong>3단계:</strong> 갤러리에서 저장된 512×512 PNG 선택 후 적용 완료!</li>' +
        '</ol>',
      primaryText: '확인'
    });
  }

  /* Animation Loop (Honors 30fps / 60fps power-saving cap & touch ripples) */
  function animationLoop(nowMs) {
    requestAnimationFrame(animationLoop);
    if (document.hidden || state.activeTab !== 'wallpapers') return;

    var minInterval = state.fpsCap <= 30 ? 33.3 : 16.0;
    if (nowMs - lastFrameMs < minInterval) return;
    lastFrameMs = nowMs;

    var elapsedSec = (nowMs - animStartMs) / 1000;
    var bloomProgress = Math.min(1, Math.max(0, (nowMs - bloomStartMs) / BLOOM_DURATION_MS));

    var activeRipples = [];
    for (var i = 0; i < touchRipples.length; i++) {
      var age = (nowMs - touchRipples[i].bornMs) / 1000;
      if (age < 1.35) {
        activeRipples.push({ nx: touchRipples[i].nx, ny: touchRipples[i].ny, ageSec: age });
      }
    }
    if (activeRipples.length !== touchRipples.length) {
      touchRipples = touchRipples.filter(function (r) { return (nowMs - r.bornMs) < 1350; });
    }

    Themes.renderWallpaperFrame(wallpaperCtx, wallpaperCanvas.width, wallpaperCanvas.height, {
      themeId: state.themeId,
      accentIndex: state.accentIndex,
      speed: state.speed,
      timeSec: elapsedSec,
      hingeAngle: state.hingeAngle,
      bloomProgress: bloomProgress,
      showHingeCue: true,
      ripples: activeRipples
    });
  }

  /* Event Wiring */
  navTabs.forEach(function (btn) {
    btn.addEventListener('click', function () {
      switchTab(btn.getAttribute('data-tab'));
    });
  });

  wallpaperCanvas.addEventListener('pointerdown', function (e) {
    var rect = wallpaperCanvas.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    var nx = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    var ny = Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height));
    touchRipples.push({ nx: nx, ny: ny, bornMs: performance.now() });
    if (touchRipples.length > 6) touchRipples.shift();
  });

  btnModeCover.addEventListener('click', function () {
    state.hingeAngle = 0;
    saveState();
    updateDeviceFrameGeometry();
    triggerBloom();
  });

  btnModeUnfold.addEventListener('click', function () {
    state.hingeAngle = 180;
    saveState();
    updateDeviceFrameGeometry();
    triggerBloom();
  });

  btnReplayBloom.addEventListener('click', function () {
    triggerBloom();
    showToast('0.9초 Unfold Bloom 애니메이션 재생!');
  });

  hingeSlider.addEventListener('input', function () {
    state.hingeAngle = Number(hingeSlider.value);
    saveState();
    updateDeviceFrameGeometry();
  });

  Array.prototype.forEach.call(speedGroup.querySelectorAll('.chip-btn'), function (btn) {
    btn.addEventListener('click', function () {
      state.speed = btn.getAttribute('data-speed');
      saveState();
      renderSelectedThemeControls();
    });
  });

  Array.prototype.forEach.call(fpsGroup.querySelectorAll('.chip-btn'), function (btn) {
    btn.addEventListener('click', function () {
      state.fpsCap = Number(btn.getAttribute('data-fps'));
      saveState();
      renderSelectedThemeControls();
      updateClockText();
    });
  });

  btnApplyWallpaper.addEventListener('click', handleApplyLiveWallpaper);
  btnExportCover.addEventListener('click', function () { handleExportStaticWallpaper('cover'); });
  btnExportUnfold.addEventListener('click', function () { handleExportStaticWallpaper('unfold'); });

  // Studio events
  btnStudioCover.addEventListener('click', function () {
    state.studioMode = 'cover';
    saveState();
    renderStudioCanvas();
  });
  btnStudioUnfold.addEventListener('click', function () {
    state.studioMode = 'unfold';
    saveState();
    renderStudioCanvas();
  });
  studioZoom.addEventListener('input', function () {
    state.studioZoom = Number(studioZoom.value);
    saveState();
    renderStudioControls();
    renderStudioCanvas();
  });
  studioPanX.addEventListener('input', function () {
    state.studioPanX = Number(studioPanX.value);
    saveState();
    renderStudioControls();
    renderStudioCanvas();
  });
  inputPhotoDual.addEventListener('change', function (e) {
    handleLocalFileUpload(e.target.files && e.target.files[0], 'dual');
  });
  inputPhotoCover.addEventListener('change', function (e) {
    handleLocalFileUpload(e.target.files && e.target.files[0], 'cover');
  });
  inputPhotoUnfold.addEventListener('change', function (e) {
    handleLocalFileUpload(e.target.files && e.target.files[0], 'unfold');
  });
  btnStudioExportCover.addEventListener('click', function () { handleExportStudioImage('cover'); });
  btnStudioExportUnfold.addEventListener('click', function () { handleExportStudioImage('unfold'); });

  btnExportPack.addEventListener('click', handleExportPack);
  btnOpenThemePark.addEventListener('click', handleOpenThemePark);
  btnOpenGuideModal.addEventListener('click', showGuideModal);
  btnGuideOpenTP.addEventListener('click', handleOpenThemePark);

  btnResetUnlocks.addEventListener('click', function () {
    state.unlockedThemes = [];
    state.unlockedPacks = [];
    saveState();
    renderSelectedThemeControls();
    renderThemeGallerySelection();
    renderPackSelector();
    renderSelectedPackInfo();
    showToast('PRO 체험 잠금 해제 상태를 초기화했습니다.');
  });

  /* Init */
  function init() {
    envBadge.textContent = Bridge.isNative() ? 'Android 네이티브' : '웹 시뮬레이터';
    loadSampleIntoStudio(state.studioSampleId || 'neon_seoul', false);
    switchTab(state.activeTab || 'wallpapers');
    updateDeviceFrameGeometry();
    updateClockText();
    setInterval(updateClockText, 15000);
    renderSelectedThemeControls();
    renderThemeGallery();
    renderPackSelector();
    renderSelectedPackInfo();
    renderIconGrid();
    triggerBloom();

    Themes.renderWallpaperFrame(wallpaperCtx, wallpaperCanvas.width, wallpaperCanvas.height, {
      themeId: state.themeId,
      accentIndex: state.accentIndex,
      speed: state.speed,
      timeSec: 2.2,
      hingeAngle: state.hingeAngle,
      bloomProgress: 1,
      showHingeCue: true
    });

    requestAnimationFrame(animationLoop);

    if (AdMob && typeof AdMob.initAndShowBottomBanner === 'function') {
      AdMob.initAndShowBottomBanner();
    }

    if ('serviceWorker' in navigator && !Bridge.isNative()) {
      navigator.serviceWorker.register('./sw.js').catch(function () {});
    }
  }

  init();
})();
