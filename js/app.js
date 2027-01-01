/**
 * FoldFlow v3.0 — 3D 디오라마 투트랙 스튜디오 메인 앱 컨트롤러
 */
(function () {
  'use strict';

  var STORAGE_KEY = 'foldflow_v3_studio_state';
  var catalog = window.FoldFlowCatalog;
  var renderer = window.FoldFlowRenderer;
  var iconStudio = window.FoldFlowIcons;
  var photoStudio = window.FoldFlowPhotoStudio;
  var admob = window.FoldFlowAdMob;

  var state = {
    activeTab: 'diorama',
    trackFilter: 'all',
    editionId: 'cozy_matcha_day',
    formFactor: 'unfold',
    foldDeg: 180,
    targetFoldDeg: 180,
    bloomStartMs: 0,
    showPropPins: false,
    selectedPropId: 'matcha_lp',
    speed: 'normal',
    fpsCap: 60,
    manualThemeMode: null,
    selectedPackId: 'soft_clay',
    photoFrameId: 'editorial_cream',
    photoCoverSource: null,
    photoUnfoldSource: null,
    unlockedIds: {},
    parallaxX: 0,
    parallaxY: 0,
    ripples: []
  };

  var pendingUnlock = null;
  var toastTimer = null;
  var animTimeSec = 0;
  var lastFrameMs = 0;

  function loadPersistedState() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      var parsed = JSON.parse(raw);
      if (parsed.editionId && catalog.getEditionById(parsed.editionId)) {
        state.editionId = parsed.editionId;
      }
      if (parsed.speed) state.speed = parsed.speed;
      if (parsed.fpsCap === 30 || parsed.fpsCap === 60) state.fpsCap = parsed.fpsCap;
      if (parsed.selectedPackId) state.selectedPackId = parsed.selectedPackId;
      if (parsed.photoFrameId) state.photoFrameId = parsed.photoFrameId;
      if (parsed.unlockedIds && typeof parsed.unlockedIds === 'object') {
        state.unlockedIds = parsed.unlockedIds;
      }
    } catch (_e) {}
  }

  function savePersistedState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        editionId: state.editionId,
        speed: state.speed,
        fpsCap: state.fpsCap,
        selectedPackId: state.selectedPackId,
        photoFrameId: state.photoFrameId,
        unlockedIds: state.unlockedIds
      }));
    } catch (_e) {}
  }

  function isUnlocked(id, isPro) {
    return !isPro || Boolean(state.unlockedIds[id]);
  }

  function showToast(msg) {
    var el = document.getElementById('toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('is-visible');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      el.classList.remove('is-visible');
    }, 2600);
  }

  function getNativeFoldFlowPlugin() {
    var cap = window.Capacitor;
    if (!cap || !cap.Plugins || !cap.Plugins.FoldFlow) return null;
    var isNative = typeof cap.isNativePlatform === 'function' ? cap.isNativePlatform() : Boolean(cap.isNative);
    return isNative ? cap.Plugins.FoldFlow : null;
  }

  function triggerWebDownload(dataUrl, fileName) {
    var a = document.createElement('a');
    a.href = dataUrl;
    a.download = fileName;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  }

  async function savePng(dataUrl, fileName, subfolder) {
    var plugin = getNativeFoldFlowPlugin();
    if (plugin && typeof plugin.saveImageToGallery === 'function') {
      try {
        var res = await plugin.saveImageToGallery({
          base64: dataUrl,
          fileName: fileName,
          subfolder: subfolder || 'Diorama'
        });
        if (res && res.ok) {
          showToast('갤러리 저장 완료: Pictures/FoldFlow/' + (subfolder || 'Diorama'));
          return true;
        }
      } catch (err) {
        showToast('저장 오류: ' + (err && err.message ? err.message : '권한 확인 필요'));
        return false;
      }
    }
    triggerWebDownload(dataUrl, fileName);
    showToast('PNG 저장 완료: ' + fileName);
    return true;
  }

  function applyAdaptiveTheme(edition) {
    var mode = state.manualThemeMode || edition.uiMode || 'light';
    document.body.setAttribute('data-studio-theme', mode);
    var btn = document.getElementById('themeModeBtn');
    if (btn) btn.textContent = mode === 'dark' ? '다크' : '라이트';
    var frame = document.getElementById('deviceFrame');
    if (frame) {
      var moodUi = edition.moodCode === 2 ? 'dark' : edition.uiMode;
      frame.setAttribute('data-mood-ui', moodUi);
    }
    var metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) metaTheme.setAttribute('content', mode === 'dark' ? '#0B0C0F' : '#F6F1E8');
  }

  function getCurrentEdition() {
    return catalog.getEditionById(state.editionId);
  }

  function getCurrentRoom() {
    var ed = getCurrentEdition();
    return catalog.getRoomById(ed.roomId);
  }

  function openUnlockModal(title, desc, onConfirm) {
    pendingUnlock = onConfirm;
    var modal = document.getElementById('unlockModal');
    document.getElementById('unlockModalTitle').textContent = title;
    document.getElementById('unlockModalDesc').textContent = desc;
    var confirmBtn = document.getElementById('unlockConfirmBtn');
    confirmBtn.textContent = (admob && admob.isNativeAvailable()) ? '광고 보고 영구 해제' : '무료 체험 잠금 해제';
    modal.classList.add('is-open');
  }

  function isPlayNativeFoldFlow() {
    try {
      if (window.Capacitor && typeof window.Capacitor.isNativePlatform === 'function' && window.Capacitor.isNativePlatform()) return true;
      if (window.Capacitor && window.Capacitor.platform && window.Capacitor.platform !== 'web') return true;
      var ua = (navigator.userAgent || '').toLowerCase();
      if (ua.indexOf(' wv)') !== -1 || ua.indexOf('; wv)') !== -1) return true;
    } catch (e) {}
    return false;
  }

  function sendFoldFlowHubEvent(slot) {
    try {
      if (typeof fetch !== 'function') return;
      fetch('https://gtbrikxybxvgmavpfkdq.supabase.co/rest/v1/rpc/log_hub_event', {
        method: 'POST',
        mode: 'cors',
        credentials: 'omit',
        keepalive: true,
        headers: {
          'Content-Type': 'application/json',
          'apikey': 'sb_publishable_YUt9P77bd1Aq2rR2TqSE3g_mLvS_LJW'
        },
        body: JSON.stringify({
          p_page: '/foldflow/',
          p_event_type: 'app_banner_click',
          p_target: 'foldflow_' + slot + '_' + (isPlayNativeFoldFlow() ? 'play' : 'web'),
          p_utm_source: 'foldflow',
          p_utm_medium: slot,
          p_referrer_host: window.location.hostname || ''
        })
      }).catch(function () {});
    } catch (e) {}
  }

  function openProNoticeModal(slot) {
    var modal = document.getElementById('proNoticeModal');
    var link = document.getElementById('proNoticeLink');
    if (link && isPlayNativeFoldFlow()) {
      link.style.display = 'none';
    }
    if (modal) modal.classList.add('is-open');
    sendFoldFlowHubEvent(slot || 'pro_badge');
  }

  function closeProNoticeModal() {
    var modal = document.getElementById('proNoticeModal');
    if (modal) modal.classList.remove('is-open');
  }

  (function initProNoticeAndFooter() {
    var isNative = isPlayNativeFoldFlow();
    var footerLink = document.getElementById('ffHubFooterLink');
    if (footerLink) {
      if (isNative) {
        footerLink.removeAttribute('href');
        footerLink.textContent = '© 불편해서만듦 (MadeByMeKr)';
      } else {
        footerLink.addEventListener('click', function () {
          sendFoldFlowHubEvent('footer');
        });
      }
    }
    var proLink = document.getElementById('proNoticeLink');
    if (proLink) {
      if (isNative) {
        proLink.style.display = 'none';
      } else {
        proLink.addEventListener('click', function () {
          sendFoldFlowHubEvent('pro_news');
        });
      }
    }
    var closeBtn = document.getElementById('proNoticeCloseBtn');
    if (closeBtn) closeBtn.addEventListener('click', closeProNoticeModal);
    var modal = document.getElementById('proNoticeModal');
    if (modal) {
      modal.addEventListener('click', function (ev) {
        if (ev.target === modal) closeProNoticeModal();
      });
    }
    var activeBadge = document.getElementById('activeEditionBadge');
    if (activeBadge) {
      activeBadge.style.cursor = 'pointer';
      activeBadge.addEventListener('click', function () {
        if (activeBadge.classList.contains('badge-pro')) {
          openProNoticeModal('active_badge');
        }
      });
    }
  })();

  function closeUnlockModal() {
    pendingUnlock = null;
    var modal = document.getElementById('unlockModal');
    if (modal) modal.classList.remove('is-open');
  }

  async function executeRewardedUnlock(itemId, itemLabel, onDone) {
    var res = admob ? await admob.showRewardedUnlockAd() : { ok: true, rewarded: true, webDemo: true };
    if (res && res.rewarded) {
      state.unlockedIds[itemId] = true;
      savePersistedState();
      showToast(itemLabel + ' 영구 잠금 해제 완료!');
      if (typeof onDone === 'function') onDone();
    } else {
      showToast('광고 시청이 완료되지 않아 잠금 해제가 취소되었습니다.');
    }
  }

  function switchTab(tabId) {
    state.activeTab = tabId;
    document.querySelectorAll('.nav-tab').forEach(function (btn) {
      var active = btn.getAttribute('data-tab') === tabId;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', active ? 'true' : 'false');
    });
    document.querySelectorAll('.tab-panel').forEach(function (panel) {
      panel.classList.toggle('is-active', panel.id === 'tab-' + tabId);
    });
    if (tabId === 'icons') renderIconsGrid();
    if (tabId === 'props') renderPropStudio();
    if (tabId === 'photo') renderPhotoPreviews();
  }

  function selectRoom(roomId) {
    var editions = catalog.getEditionsForRoom(roomId);
    if (!editions.length) return;
    // 해당 방의 오리지널 무료 에디션(code 0)으로 자연스럽게 전환
    state.editionId = editions[0].id;
    var room = catalog.getRoomById(roomId);
    state.selectedPropId = room.props[0].id;
    state.bloomStartMs = performance.now();
    savePersistedState();
    updateDioramaUI();
  }

  function selectEdition(editionId) {
    var ed = catalog.getEditionById(editionId);
    if (!isUnlocked(ed.id, ed.pro)) {
      openUnlockModal(
        ed.displayName + ' 잠금 해제',
        '보상형 광고 1편을 시청하면 [' + ed.displayName + '] 3D 조명 에디션을 이 기기에서 영구적으로 적용·저장할 수 있습니다.',
        function () {
          executeRewardedUnlock(ed.id, ed.displayName, function () {
            state.editionId = ed.id;
            state.bloomStartMs = performance.now();
            savePersistedState();
            updateDioramaUI();
          });
        }
      );
      return;
    }
    state.editionId = ed.id;
    state.bloomStartMs = performance.now();
    savePersistedState();
    updateDioramaUI();
  }

  function renderRoomsGrid() {
    var container = document.getElementById('roomsGrid');
    if (!container) return;
    var currentRoom = getCurrentRoom();
    var rooms = catalog.ROOMS.filter(function (r) {
      return state.trackFilter === 'all' || r.track === state.trackFilter;
    });
    container.innerHTML = '';
    rooms.forEach(function (room) {
      var card = document.createElement('button');
      card.type = 'button';
      card.className = 'room-card' + (room.id === currentRoom.id ? ' is-selected' : '');
      card.setAttribute('data-room-id', room.id);
      card.innerHTML =
        '<div class="room-thumb-wrap">' +
          '<img class="room-thumb" src="' + room.thumb + '" alt="' + room.title + '" loading="lazy" />' +
          '<span class="room-track-tag">' + room.trackLabel + '</span>' +
        '</div>' +
        '<div class="room-card-body">' +
          '<h3 class="room-card-title">' + room.title + '</h3>' +
          '<p class="room-card-meta">3가지 시간대 조명 · 소품 핀 4곳</p>' +
        '</div>';
      card.addEventListener('click', function () {
        selectRoom(room.id);
      });
      container.appendChild(card);
    });
  }

  function renderMoodPills() {
    var row = document.getElementById('moodPillsRow');
    if (!row) return;
    var ed = getCurrentEdition();
    var moods = catalog.getEditionsForRoom(ed.roomId);
    row.innerHTML = '';
    moods.forEach(function (m) {
      var unlocked = isUnlocked(m.id, m.pro);
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'mood-pill' + (m.id === ed.id ? ' is-active' : '');
      btn.setAttribute('data-edition-id', m.id);
      btn.innerHTML =
        '<span class="mood-pill-left">' +
          '<span class="mood-dot" style="background:' + m.swatch + '"></span>' +
          '<span class="mood-pill-name">' + m.moodShort + '</span>' +
        '</span>' +
        '<span class="badge ' + (unlocked ? 'badge-free' : 'badge-pro') + '">' + (unlocked ? (m.pro ? '해제됨' : '무료') : 'PRO') + '</span>';
      btn.addEventListener('click', function (ev) {
        if (ev.target && ev.target.classList && ev.target.classList.contains('badge-pro')) {
          ev.stopPropagation();
          openProNoticeModal('mood_badge');
          return;
        }
        selectEdition(m.id);
      });
      row.appendChild(btn);
    });
  }

  function renderPropPinsOverlay() {
    var layer = document.getElementById('propPinsLayer');
    var canvas = document.getElementById('dioramaCanvas');
    if (!layer || !canvas) return;
    layer.hidden = !state.showPropPins;
    if (!state.showPropPins) return;

    var room = getCurrentRoom();
    var cw = canvas.clientWidth || 400;
    var ch = canvas.clientHeight || 360;

    layer.innerHTML = '';
    room.props.forEach(function (prop) {
      var pt = renderer.mapNormalizedPropToCanvas(prop.x, prop.y, cw, ch, state.foldDeg, state.parallaxX, state.parallaxY);
      var pin = document.createElement('button');
      pin.type = 'button';
      pin.className = 'prop-pin' + (prop.id === state.selectedPropId ? ' is-selected' : '');
      pin.style.left = Math.max(14, Math.min(86, (pt.x / cw) * 100)).toFixed(1) + '%';
      pin.style.top = Math.max(14, Math.min(88, (pt.y / ch) * 100)).toFixed(1) + '%';
      pin.textContent = prop.label;
      pin.addEventListener('click', function (ev) {
        ev.stopPropagation();
        state.selectedPropId = prop.id;
        renderPropPinsOverlay();
        showToast(prop.label + ' → 추천: ' + prop.appSuggestion);
      });
      layer.appendChild(pin);
    });
  }

  function renderPropStudio() {
    var room = getCurrentRoom();
    var summary = document.getElementById('propRoomSummary');
    if (summary) {
      summary.textContent = '현재 선택 방: ' + room.title + ' · 원하는 소품 위에 투명 아이콘을 얹어 1분 홈업 폰꾸를 완성하세요.';
    }
    var grid = document.getElementById('propCardsGrid');
    if (!grid) return;
    grid.innerHTML = '';
    room.props.forEach(function (prop) {
      var card = document.createElement('button');
      card.type = 'button';
      card.className = 'prop-card' + (prop.id === state.selectedPropId ? ' is-selected' : '');
      card.innerHTML =
        '<h3 class="prop-card-title">' + prop.label + '</h3>' +
        '<p class="prop-card-app">' + prop.appSuggestion + '</p>' +
        '<p class="prop-card-tip">' + prop.tip + '</p>';
      card.addEventListener('click', function () {
        state.selectedPropId = prop.id;
        renderPropStudio();
        showToast(prop.label + ' 선택됨 · 투명 아이콘 PNG 저장 후 배치하세요');
      });
      grid.appendChild(card);
    });
  }

  function renderPackSelector() {
    var grid = document.getElementById('packSelectorGrid');
    if (!grid) return;
    grid.innerHTML = '';
    iconStudio.ICON_PACKS.forEach(function (pack) {
      var unlocked = isUnlocked('pack_' + pack.id, pack.pro);
      var card = document.createElement('button');
      card.type = 'button';
      card.className = 'pack-card' + (pack.id === state.selectedPackId ? ' is-selected' : '');
      card.setAttribute('data-pack-id', pack.id);
      var dots = pack.swatches.map(function (c) {
        return '<span class="swatch-dot" style="background:' + c + '"></span>';
      }).join('');
      card.innerHTML =
        '<div class="pack-card-top">' +
          '<span class="pack-name">' + pack.name + '</span>' +
          '<span class="badge ' + (unlocked ? 'badge-free' : 'badge-pro') + '">' + (unlocked ? (pack.pro ? '해제됨' : '무료') : 'PRO') + '</span>' +
        '</div>' +
        '<p class="pack-desc">' + pack.desc + '</p>' +
        '<div class="swatch-row">' + dots + '<span style="font-size:10.5px;color:var(--text-muted);margin-left:4px;">' + pack.pairTrack + '</span></div>';
      card.addEventListener('click', function () {
        selectIconPack(pack.id);
      });
      grid.appendChild(card);
    });
  }

  function selectIconPack(packId) {
    var pack = iconStudio.getPackById(packId);
    if (!isUnlocked('pack_' + pack.id, pack.pro)) {
      openUnlockModal(
        pack.name + ' 아이콘팩 잠금 해제',
        '보상형 광고 1편을 시청하면 [' + pack.koName + '] 36종 512×512 PNG 아이콘을 영구적으로 저장할 수 있습니다.',
        function () {
          executeRewardedUnlock('pack_' + pack.id, pack.name, function () {
            state.selectedPackId = pack.id;
            savePersistedState();
            renderPackSelector();
            renderIconsGrid();
          });
        }
      );
      return;
    }
    state.selectedPackId = pack.id;
    savePersistedState();
    renderPackSelector();
    renderIconsGrid();
  }

  function renderIconsGrid() {
    var grid = document.getElementById('iconsGrid');
    if (!grid) return;
    var pack = iconStudio.getPackById(state.selectedPackId);
    var hint = document.getElementById('activePackHint');
    if (hint) hint.textContent = pack.name + ' (' + pack.koName + ') · 36종 아이콘 — 개별 탭으로 512×512 PNG 저장';

    grid.innerHTML = '';
    iconStudio.ICONS.forEach(function (iconObj) {
      var tile = document.createElement('button');
      tile.type = 'button';
      tile.className = 'icon-tile';
      tile.setAttribute('aria-label', iconObj.label + ' 아이콘 PNG 저장');

      var c = document.createElement('canvas');
      iconStudio.renderIconToCanvas(c, pack.id, iconObj, 128);
      var lbl = document.createElement('span');
      lbl.className = 'icon-tile-label';
      lbl.textContent = iconObj.label;

      tile.appendChild(c);
      tile.appendChild(lbl);
      tile.addEventListener('click', function () {
        var dataUrl = iconStudio.renderIconPngDataUrl(pack.id, iconObj, 512);
        savePng(dataUrl, 'foldflow-' + pack.id + '-' + iconObj.id + '.png', 'Icons_' + pack.id);
      });
      grid.appendChild(tile);
    });
  }

  function renderFrameSelector() {
    var row = document.getElementById('frameSelectorRow');
    if (!row) return;
    row.innerHTML = '';
    photoStudio.FRAMES.forEach(function (fr) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'frame-chip' + (fr.id === state.photoFrameId ? ' is-active' : '');
      btn.innerHTML = '<span class="frame-chip-title">' + fr.name + '</span><span class="frame-chip-sub">' + fr.desc + '</span>';
      btn.addEventListener('click', function () {
        state.photoFrameId = fr.id;
        savePersistedState();
        renderFrameSelector();
        renderPhotoPreviews();
      });
      row.appendChild(btn);
    });
  }

  function renderPhotoPreviews() {
    var coverCanvas = document.getElementById('photoCoverCanvas');
    var unfoldCanvas = document.getElementById('photoUnfoldCanvas');
    if (!coverCanvas || !unfoldCanvas) return;
    if (!state.photoCoverSource) {
      state.photoCoverSource = photoStudio.createStudioSampleCanvas('warm_gallery');
    }
    if (!state.photoUnfoldSource) {
      state.photoUnfoldSource = state.photoCoverSource;
    }
    photoStudio.renderPhotoComposition(coverCanvas, state.photoCoverSource, state.photoFrameId, 'cover');
    photoStudio.renderPhotoComposition(unfoldCanvas, state.photoUnfoldSource, state.photoFrameId, 'unfold');
  }

  function updateDioramaUI() {
    var ed = getCurrentEdition();
    applyAdaptiveTheme(ed);

    document.getElementById('activeEditionTitle').textContent = ed.displayName;
    document.getElementById('activeEditionSubtitle').textContent = ed.subtitle;
    var badge = document.getElementById('activeEditionBadge');
    var unlocked = isUnlocked(ed.id, ed.pro);
    badge.className = 'badge ' + (unlocked ? 'badge-free' : 'badge-pro');
    badge.textContent = unlocked ? (ed.pro ? 'PRO 해제됨' : '무료') : 'PRO';

    renderMoodPills();
    renderRoomsGrid();
    renderPropPinsOverlay();
    renderPropStudio();
  }

  function setFormFactor(mode) {
    state.formFactor = mode;
    var frame = document.getElementById('deviceFrame');
    if (frame) frame.setAttribute('data-form', mode);
    document.getElementById('modeCoverBtn').classList.toggle('is-active', mode === 'cover');
    document.getElementById('modeUnfoldBtn').classList.toggle('is-active', mode === 'unfold');

    state.targetFoldDeg = mode === 'cover' ? 42 : 180;
    state.bloomStartMs = performance.now();
    var slider = document.getElementById('hingeSlider');
    var readout = document.getElementById('hingeReadout');
    if (slider) slider.value = String(state.targetFoldDeg);
    if (readout) readout.textContent = state.targetFoldDeg + '°';

    setTimeout(renderPropPinsOverlay, 360);
  }

  function resizeDioramaCanvas() {
    var canvas = document.getElementById('dioramaCanvas');
    if (!canvas) return;
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var rect = canvas.getBoundingClientRect();
    if (rect.width < 10 || rect.height < 10) return;
    var targetW = Math.round(rect.width * dpr);
    var targetH = Math.round(rect.height * dpr);
    if (canvas.width !== targetW || canvas.height !== targetH) {
      canvas.width = targetW;
      canvas.height = targetH;
    }
  }

  function animationLoop(nowMs) {
    requestAnimationFrame(animationLoop);
    if (document.hidden) return;

    var minInterval = state.fpsCap <= 30 ? 32 : 15;
    if (lastFrameMs && (nowMs - lastFrameMs) < minInterval) return;
    var dt = lastFrameMs ? Math.min(0.08, (nowMs - lastFrameMs) / 1000) : 0.016;
    lastFrameMs = nowMs;

    var speedMul = state.speed === 'calm' ? 0.58 : (state.speed === 'lively' ? 1.45 : 1.0);
    animTimeSec += dt * speedMul;

    // 부드러운 힌지 각도 보간
    var diff = state.targetFoldDeg - state.foldDeg;
    if (Math.abs(diff) > 0.25) {
      state.foldDeg += diff * Math.min(1, dt * 9.5);
      if (state.showPropPins) renderPropPinsOverlay();
    } else {
      state.foldDeg = state.targetFoldDeg;
    }

    var bloomPhase = state.bloomStartMs ? Math.min(1, (nowMs - state.bloomStartMs) / 900) : 0;
    if (bloomPhase >= 1) state.bloomStartMs = 0;

    if (state.activeTab === 'diorama') {
      var canvas = document.getElementById('dioramaCanvas');
      if (canvas) {
        resizeDioramaCanvas();
        var ctx = canvas.getContext('2d');
        renderer.renderFrame(ctx, canvas.width, canvas.height, {
          edition: getCurrentEdition(),
          foldDeg: state.foldDeg,
          timeSec: animTimeSec,
          bloomPhase: bloomPhase,
          parallaxX: state.parallaxX,
          parallaxY: state.parallaxY,
          ripples: state.ripples
        });
      }
    }
  }

  async function openGoodLockShortcut() {
    var plugin = getNativeFoldFlowPlugin();
    if (plugin && typeof plugin.openGoodLockOrThemePark === 'function') {
      try {
        var res = await plugin.openGoodLockOrThemePark();
        if (res && res.opened) {
          showToast('Good Lock 실행 완료 (' + res.packageName + ')');
          return;
        }
        showToast('Galaxy Store에서 Good Lock · Home Up · Theme Park를 설치해 주세요.');
        return;
      } catch (_e) {}
    }
    showToast('Android 기기에서 Good Lock(Home Up / Theme Park)을 바로 실행합니다.');
  }

  function handlePhotoFile(file, target) {
    if (!file) return;
    var reader = new FileReader();
    reader.onload = function () {
      var im = new Image();
      im.onload = function () {
        if (target === 'single') {
          state.photoCoverSource = im;
          state.photoUnfoldSource = im;
          showToast('커버 & 펼침 자동 듀얼 크롭 완료 (로컬 처리)');
        } else if (target === 'cover') {
          state.photoCoverSource = im;
          showToast('커버 사진 적용 완료');
        } else {
          state.photoUnfoldSource = im;
          showToast('펼침 사진 적용 완료');
        }
        renderPhotoPreviews();
      };
      im.src = String(reader.result || '');
    };
    reader.readAsDataURL(file);
  }

  function bindEvents() {
    document.querySelectorAll('.nav-tab').forEach(function (btn) {
      btn.addEventListener('click', function () {
        switchTab(btn.getAttribute('data-tab'));
      });
    });

    document.getElementById('themeModeBtn').addEventListener('click', function () {
      var curr = document.body.getAttribute('data-studio-theme') || 'light';
      state.manualThemeMode = curr === 'dark' ? 'light' : 'dark';
      applyAdaptiveTheme(getCurrentEdition());
    });

    document.getElementById('modeCoverBtn').addEventListener('click', function () {
      setFormFactor('cover');
    });
    document.getElementById('modeUnfoldBtn').addEventListener('click', function () {
      setFormFactor('unfold');
    });

    document.getElementById('togglePinsBtn').addEventListener('click', function () {
      state.showPropPins = !state.showPropPins;
      var btn = document.getElementById('togglePinsBtn');
      btn.classList.toggle('is-active', state.showPropPins);
      btn.setAttribute('aria-pressed', state.showPropPins ? 'true' : 'false');
      renderPropPinsOverlay();
      showToast(state.showPropPins ? '소품 핫스팟 핀 표시됨 (소품을 탭해 추천 앱 확인)' : '소품 핀 숨김');
    });

    document.getElementById('jumpToPinsBtn').addEventListener('click', function () {
      state.showPropPins = true;
      var btn = document.getElementById('togglePinsBtn');
      btn.classList.add('is-active');
      btn.setAttribute('aria-pressed', 'true');
      switchTab('diorama');
      setTimeout(renderPropPinsOverlay, 80);
    });

    var slider = document.getElementById('hingeSlider');
    slider.addEventListener('input', function () {
      var val = Number(slider.value);
      state.targetFoldDeg = val;
      state.foldDeg = val;
      document.getElementById('hingeReadout').textContent = val + '°';
      var frame = document.getElementById('deviceFrame');
      var targetForm = val < 72 ? 'cover' : 'unfold';
      if (state.formFactor !== targetForm) {
        state.formFactor = targetForm;
        frame.setAttribute('data-form', targetForm);
        document.getElementById('modeCoverBtn').classList.toggle('is-active', targetForm === 'cover');
        document.getElementById('modeUnfoldBtn').classList.toggle('is-active', targetForm === 'unfold');
      }
      renderPropPinsOverlay();
    });

    // 캔버스 터치 리플 + 마우스 미세 패럴랙스
    var canvas = document.getElementById('dioramaCanvas');
    canvas.addEventListener('pointerdown', function (ev) {
      var rect = canvas.getBoundingClientRect();
      var sx = canvas.width / Math.max(1, rect.width);
      var sy = canvas.height / Math.max(1, rect.height);
      state.ripples.push({
        x: (ev.clientX - rect.left) * sx,
        y: (ev.clientY - rect.top) * sy,
        startSec: animTimeSec,
        maxRadius: Math.min(canvas.width, canvas.height) * 0.22
      });
    });

    canvas.addEventListener('pointermove', function (ev) {
      var rect = canvas.getBoundingClientRect();
      if (rect.width < 10) return;
      state.parallaxX = ((ev.clientX - rect.left) / rect.width - 0.5) * 2;
      state.parallaxY = ((ev.clientY - rect.top) / rect.height - 0.5) * 2;
    });

    canvas.addEventListener('pointerleave', function () {
      state.parallaxX = 0;
      state.parallaxY = 0;
    });

    // 트랙 필터 (전체 / Cozy Light / Dark Lounge)
    document.querySelectorAll('.filter-chip').forEach(function (chip) {
      chip.addEventListener('click', function () {
        state.trackFilter = chip.getAttribute('data-track');
        document.querySelectorAll('.filter-chip').forEach(function (c) {
          c.classList.toggle('is-active', c === chip);
        });
        renderRoomsGrid();
      });
    });

    // 속도 / FPS 설정
    document.querySelectorAll('#speedGroup .segment-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.speed = btn.getAttribute('data-speed');
        document.querySelectorAll('#speedGroup .segment-btn').forEach(function (b) {
          b.classList.toggle('is-active', b === btn);
        });
        savePersistedState();
      });
    });

    document.querySelectorAll('#fpsGroup .segment-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.fpsCap = Number(btn.getAttribute('data-fps'));
        document.querySelectorAll('#fpsGroup .segment-btn').forEach(function (b) {
          b.classList.toggle('is-active', b === btn);
        });
        savePersistedState();
      });
    });

    // 라이브 배경화면 적용
    document.getElementById('applyLiveBtn').addEventListener('click', async function () {
      var ed = getCurrentEdition();
      var plugin = getNativeFoldFlowPlugin();
      if (plugin && typeof plugin.applyLiveWallpaper === 'function') {
        try {
          await plugin.applyLiveWallpaper({
            themeId: ed.id,
            speed: state.speed,
            accentIndex: ed.moodCode,
            fpsCap: state.fpsCap
          });
          showToast(ed.displayName + ' 라이브 배경화면 설정 화면을 열었습니다.');
          return;
        } catch (err) {
          showToast('라이브 배경화면 실행 실패: ' + (err && err.message ? err.message : ''));
          return;
        }
      }
      showToast('Android 앱에서 [' + ed.displayName + '] 3D 라이브 배경화면이 즉시 적용됩니다.');
    });

    // 커버 / 펼침 HD PNG 저장
    document.getElementById('saveCoverPngBtn').addEventListener('click', function () {
      var out = renderer.exportDioramaPng(getCurrentEdition(), 'cover');
      savePng(out.dataUrl, out.fileName, 'Diorama_HD');
    });

    document.getElementById('saveUnfoldPngBtn').addEventListener('click', function () {
      var out = renderer.exportDioramaPng(getCurrentEdition(), 'unfold');
      savePng(out.dataUrl, out.fileName, 'Diorama_HD');
    });

    // 소품 폰꾸 투명 아이콘 & 가이드링 저장
    document.getElementById('downloadTransparentIconBtn').addEventListener('click', function () {
      var out = renderer.exportTransparentPropIconPng(false);
      savePng(out.dataUrl, out.fileName, 'HomeUp_Props');
    });
    document.getElementById('downloadGuideRingBtn').addEventListener('click', function () {
      var out = renderer.exportTransparentPropIconPng(true);
      savePng(out.dataUrl, out.fileName, 'HomeUp_Props');
    });
    document.getElementById('openGoodLockPropsBtn').addEventListener('click', openGoodLockShortcut);
    document.getElementById('openThemeParkBtn').addEventListener('click', openGoodLockShortcut);

    // 아이콘팩 액션
    document.getElementById('matchRoomPackBtn').addEventListener('click', function () {
      var room = getCurrentRoom();
      selectIconPack(room.recommendedIconPack);
      showToast(room.title + '에 어울리는 아이콘팩으로 맞췄습니다.');
    });

    document.getElementById('exportPackAllBtn').addEventListener('click', async function () {
      var pack = iconStudio.getPackById(state.selectedPackId);
      var plugin = getNativeFoldFlowPlugin();
      if (plugin && typeof plugin.saveImageToGallery === 'function') {
        showToast(pack.name + ' 36종 저장 중...');
        var okCount = 0;
        for (var i = 0; i < iconStudio.ICONS.length; i++) {
          var ic = iconStudio.ICONS[i];
          var url = iconStudio.renderIconPngDataUrl(pack.id, ic, 512);
          try {
            var res = await plugin.saveImageToGallery({
              base64: url,
              fileName: 'foldflow-' + pack.id + '-' + ic.id + '.png',
              subfolder: 'Icons_' + pack.id
            });
            if (res && res.ok) okCount++;
          } catch (_e) {}
        }
        showToast(pack.name + ' ' + okCount + '/36종 저장 완료! (Pictures/FoldFlow/Icons_' + pack.id + ')');
      } else {
        // 웹에서는 대표 아이콘 샘플 저장 + 개별 클릭 안내
        var first = iconStudio.ICONS[0];
        triggerWebDownload(iconStudio.renderIconPngDataUrl(pack.id, first, 512), 'foldflow-' + pack.id + '-' + first.id + '.png');
        showToast('웹에서는 아이콘을 클릭해 개별 512px PNG 저장 · 앱에서는 36종 일괄 갤러리 저장!');
      }
    });

    // 내 사진 듀얼 스튜디오
    document.getElementById('photoSingleInput').addEventListener('change', function (e) {
      handlePhotoFile(e.target.files && e.target.files[0], 'single');
    });
    document.getElementById('photoCoverInput').addEventListener('change', function (e) {
      handlePhotoFile(e.target.files && e.target.files[0], 'cover');
    });
    document.getElementById('photoUnfoldInput').addEventListener('change', function (e) {
      handlePhotoFile(e.target.files && e.target.files[0], 'unfold');
    });
    document.getElementById('sampleWarmBtn').addEventListener('click', function () {
      var c = photoStudio.createStudioSampleCanvas('warm_gallery');
      state.photoCoverSource = c;
      state.photoUnfoldSource = c;
      renderPhotoPreviews();
      showToast('햇살 아틀리에 샘플 적용됨');
    });
    document.getElementById('sampleDarkBtn').addEventListener('click', function () {
      var c = photoStudio.createStudioSampleCanvas('dark_arch');
      state.photoCoverSource = c;
      state.photoUnfoldSource = c;
      renderPhotoPreviews();
      showToast('미드나잇 아치 샘플 적용됨');
    });
    document.getElementById('savePhotoCoverBtn').addEventListener('click', function () {
      var out = photoStudio.exportPhotoPng(state.photoCoverSource, state.photoFrameId, 'cover');
      savePng(out.dataUrl, out.fileName, 'MyPhoto_Dual');
    });
    document.getElementById('savePhotoUnfoldBtn').addEventListener('click', function () {
      var out = photoStudio.exportPhotoPng(state.photoUnfoldSource, state.photoFrameId, 'unfold');
      savePng(out.dataUrl, out.fileName, 'MyPhoto_Dual');
    });
    document.getElementById('resetPhotoBtn').addEventListener('click', function () {
      var c = photoStudio.createStudioSampleCanvas('warm_gallery');
      state.photoCoverSource = c;
      state.photoUnfoldSource = c;
      state.photoFrameId = 'editorial_cream';
      renderFrameSelector();
      renderPhotoPreviews();
      showToast('기본 샘플로 초기화되었습니다.');
    });

    // 보상형 잠금 해제 모달
    document.getElementById('unlockCancelBtn').addEventListener('click', closeUnlockModal);
    document.getElementById('unlockConfirmBtn').addEventListener('click', function () {
      var cb = pendingUnlock;
      closeUnlockModal();
      if (typeof cb === 'function') cb();
    });
    document.getElementById('unlockModal').addEventListener('click', function (ev) {
      if (ev.target && ev.target.id === 'unlockModal') closeUnlockModal();
    });

    window.addEventListener('resize', function () {
      resizeDioramaCanvas();
      if (state.showPropPins) renderPropPinsOverlay();
    });
  }

  function registerServiceWorker() {
    if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1')) {
      navigator.serviceWorker.register('./sw.js').catch(function () {});
    }
  }

  function init() {
    loadPersistedState();
    renderer.preloadAllRooms(catalog);
    bindEvents();
    updateDioramaUI();
    renderPackSelector();
    renderIconsGrid();
    renderFrameSelector();
    renderPhotoPreviews();

    if (admob && typeof admob.initAndShowBottomBanner === 'function') {
      admob.initAndShowBottomBanner().catch(function () {});
    }
    registerServiceWorker();
    requestAnimationFrame(animationLoop);

    // 테스트·릴스 촬영용 안정적 API 노출
    window.FoldFlowApp = {
      state: state,
      selectRoom: selectRoom,
      selectEdition: selectEdition,
      setFormFactor: setFormFactor,
      switchTab: switchTab,
      setFoldDeg: function (deg) {
        var clamped = Math.max(0, Math.min(180, Number(deg) || 0));
        state.foldDeg = clamped;
        state.targetFoldDeg = clamped;
        var sl = document.getElementById('hingeSlider');
        var ro = document.getElementById('hingeReadout');
        if (sl) sl.value = String(Math.round(clamped));
        if (ro) ro.textContent = Math.round(clamped) + '°';
        renderPropPinsOverlay();
      },
      setShowPins: function (on) {
        state.showPropPins = Boolean(on);
        var btn = document.getElementById('togglePinsBtn');
        if (btn) {
          btn.classList.toggle('is-active', state.showPropPins);
          btn.setAttribute('aria-pressed', state.showPropPins ? 'true' : 'false');
        }
        renderPropPinsOverlay();
      },
      unlockAllForPreview: function () {
        catalog.EDITIONS.forEach(function (e) { state.unlockedIds[e.id] = true; });
        iconStudio.ICON_PACKS.forEach(function (p) { state.unlockedIds['pack_' + p.id] = true; });
        updateDioramaUI();
        renderPackSelector();
      }
    };
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
