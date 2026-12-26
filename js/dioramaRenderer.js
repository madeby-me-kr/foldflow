/**
 * FoldFlow v3.0 — 3D 디오라마 북-오픈 힌지 & 시네마틱 라이브 레이어 Canvas 렌더러
 * - 4종 1024×1024 3D 아이소메트릭 마스터 에셋 로드 및 캐싱
 * - 중앙 방 모서리(x=50%)를 힌지 축으로 0°~180° 자연스러운 3D 북-오픈 펼침/접힘 표현
 * - 시간대/조명 컬러그레이딩(Day / Golden-Warm / Blue-OLED) + 절제된 시네마틱 라이브 모션
 * - 커버용(1080×2520) / 펼침용(2176×1812) 4K 맞춤 HD PNG & 굿락 홈업용 투명 아이콘 PNG 생성
 */
(function (root) {
  'use strict';

  var imageCache = Object.create(null);

  function loadImage(src) {
    if (imageCache[src]) return imageCache[src];
    var entry = { img: null, loaded: false, failed: false, listeners: [] };
    imageCache[src] = entry;

    if (typeof Image === 'undefined') return entry;
    var im = new Image();
    im.decoding = 'async';
    im.onload = function () {
      entry.img = im;
      entry.loaded = true;
      entry.listeners.forEach(function (fn) { try { fn(im); } catch (_e) {} });
      entry.listeners = [];
    };
    im.onerror = function () {
      entry.failed = true;
      entry.listeners = [];
    };
    im.src = src;
    return entry;
  }

  function preloadAllRooms(catalog) {
    if (!catalog || !catalog.ROOMS) return;
    catalog.ROOMS.forEach(function (room) {
      loadImage(room.asset);
    });
  }

  // 결정론적 난수 (매 프레임 일정한 시네마틱 파티클 분포)
  function hash01(n) {
    var x = Math.sin(n * 127.1 + 311.7) * 43758.5453123;
    return x - Math.floor(x);
  }

  function clamp(v, lo, hi) {
    return v < lo ? lo : (v > hi ? hi : v);
  }

  /**
   * 1:1 마스터 디오라마가 캔버스 (W, H) 위에 그려지는 기준 사각형(cover-aware safe framing) 계산
   * - 펼침(가로넓음/정사각): 디오라마 전체 방이 여유 있게 꽉 차도록 배치
   * - 접힘(세로 길음 9:21): 상단 시계 여백을 살리면서 방 중앙이 예쁘게 중앙 하단에 안착
   */
  function computeDioramaRect(w, h, foldDeg, parallaxX, parallaxY) {
    var openRatio = clamp(foldDeg / 180, 0, 1);
    var aspect = h / Math.max(1, w);
    var isPortraitCover = aspect > 1.38;

    var size;
    var offsetY;
    if (isPortraitCover) {
      // 커버 스크린: 방이 좌우 잘리지 않고 시계 공간 확보 (1.06x ~ 1.18x width)
      size = w * (1.28 - openRatio * 0.14);
      offsetY = (h - size) * 0.56;
    } else {
      // 펼침 메인 스크린(6:5 등): 3D 아이소메트릭 방 전체가 스튜디오 구도로 딱 맞음
      var base = Math.max(w, h) * 0.98;
      size = base * (0.94 + openRatio * 0.06);
      offsetY = (h - size) * 0.48;
    }

    var offsetX = (w - size) * 0.5 + (parallaxX || 0) * w * 0.018;
    offsetY += (parallaxY || 0) * h * 0.014;
    return { x: offsetX, y: offsetY, size: size };
  }

  /**
   * 마스터 이미지 좌표(0~1, 0~1)를 현재 캔버스 픽셀 좌표로 변환 (소품 핫스팟 핀 정밀 매핑용)
   */
  function mapNormalizedPropToCanvas(nx, ny, w, h, foldDeg, parallaxX, parallaxY) {
    var rect = computeDioramaRect(w, h, foldDeg, parallaxX, parallaxY);
    var openRatio = clamp(foldDeg / 180, 0, 1);
    var halfScale = 0.56 + 0.44 * Math.sin(openRatio * Math.PI * 0.5);
    var centerX = rect.x + rect.size * 0.5;
    var dx = (nx - 0.5) * rect.size * halfScale;
    // 북-오픈 시 가장자리가 살짝 위로 들리는 미세 원근감
    var lift = Math.abs(nx - 0.5) * (1 - openRatio) * rect.size * 0.045;
    return {
      x: centerX + dx,
      y: rect.y + ny * rect.size - lift
    };
  }

  /**
   * 3D 북-오픈 힌지 분할 렌더링 (좌반면 0..0.5 / 우반면 0.5..1.0)
   * 접힐수록 중앙 방 모서리(x=50%)를 축으로 좌우가 입체적으로 접히며 스파인 음영 & 하이라이트 발생
   */
  function drawBookOpenDiorama(ctx, img, rect, w, h, foldDeg, bloomPhase, edition) {
    var openRatio = clamp(foldDeg / 180, 0, 1);
    var eased = Math.sin(openRatio * Math.PI * 0.5);
    // 0도일 때도 방 형태가 아름답게 보이도록 0.58 ~ 1.00 수평 원근 압축
    var halfScaleX = 0.58 + 0.42 * eased;
    var skewY = (1 - eased) * 0.075; // 책처럼 안쪽으로 살짝 접히는 원근 기울기
    var bloomZoom = 1 + Math.sin(clamp(bloomPhase, 0, 1) * Math.PI) * 0.025;

    var sw = img.naturalWidth || img.width;
    var sh = img.naturalHeight || img.height;
    var halfSw = sw * 0.5;
    var halfDw = rect.size * 0.5 * halfScaleX * bloomZoom;
    var dh = rect.size * bloomZoom;
    var cx = rect.x + rect.size * 0.5;
    var topY = rect.y - (dh - rect.size) * 0.5;

    ctx.save();
    if (edition.filterCss && edition.filterCss !== 'none' && 'filter' in ctx) {
      ctx.filter = edition.filterCss;
    }

    // 좌측 벽면 (x: 0..50% -> cx - halfDw .. cx)
    ctx.save();
    ctx.translate(cx, topY);
    ctx.transform(1, -skewY, 0, 1, 0, 0);
    ctx.drawImage(img, 0, 0, halfSw, sh, -halfDw, 0, halfDw + 0.8, dh);
    ctx.restore();

    // 우측 벽면 (x: 50%..100% -> cx .. cx + halfDw)
    ctx.save();
    ctx.translate(cx, topY);
    ctx.transform(1, skewY, 0, 1, 0, 0);
    ctx.drawImage(img, halfSw, 0, halfSw, sh, -0.8, 0, halfDw + 0.8, dh);
    ctx.restore();

    ctx.restore();

    // 중앙 힌지(방 모서리) 미세 입체 그림자 & 빛 반사 (접힐 때 뚜렷, 180도 펼칠 때 부드럽게 사라짐)
    var creaseStrength = (1 - eased) * 0.52 + Math.sin(clamp(bloomPhase, 0, 1) * Math.PI) * 0.14;
    if (creaseStrength > 0.015) {
      var spineWidth = Math.max(18, w * 0.075);
      var spineGrad = ctx.createLinearGradient(cx - spineWidth, 0, cx + spineWidth, 0);
      spineGrad.addColorStop(0, 'rgba(0,0,0,0)');
      spineGrad.addColorStop(0.42, 'rgba(0,0,0,' + (creaseStrength * 0.36).toFixed(3) + ')');
      spineGrad.addColorStop(0.5, 'rgba(0,0,0,' + (creaseStrength * 0.62).toFixed(3) + ')');
      spineGrad.addColorStop(0.54, 'rgba(255,248,236,' + (creaseStrength * 0.24).toFixed(3) + ')');
      spineGrad.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.save();
      ctx.fillStyle = spineGrad;
      ctx.fillRect(cx - spineWidth, 0, spineWidth * 2, h);
      ctx.restore();
    }

    // Unfold Bloom 순간 중앙 모서리에서 퍼지는 부드러운 스튜디오 빛결
    if (bloomPhase > 0.01 && bloomPhase < 0.99) {
      var bAlpha = Math.sin(bloomPhase * Math.PI) * 0.28;
      var rad = Math.max(w, h) * (0.18 + bloomPhase * 0.42);
      var bloomGrad = ctx.createRadialGradient(cx, h * 0.52, 4, cx, h * 0.52, rad);
      bloomGrad.addColorStop(0, edition.uiMode === 'dark' ? 'rgba(255, 224, 178, ' + bAlpha.toFixed(3) + ')' : 'rgba(255, 252, 244, ' + (bAlpha * 1.15).toFixed(3) + ')');
      bloomGrad.addColorStop(1, 'rgba(255, 255, 255, 0)');
      ctx.save();
      ctx.globalCompositeOperation = 'screen';
      ctx.fillStyle = bloomGrad;
      ctx.fillRect(0, 0, w, h);
      ctx.restore();
    }
  }

  /**
   * 4종 방별 절제된 시네마틱 라이브 모션 레이어 (과장된 네온 0%, 은은한 살아있는 디오라마 감성!)
   */
  function drawAmbientEffects(ctx, edition, rect, w, h, t, foldDeg, parallaxX, parallaxY) {
    var type = edition.ambientType;
    var breathe = 0.5 + 0.5 * Math.sin(t * 1.15);

    ctx.save();

    if (type === 'sunroom') {
      // 1) 아치 창문에서 대각선으로 비치는 부드러운 햇살 샤프트
      var winPt = mapNormalizedPropToCanvas(0.63, 0.56, w, h, foldDeg, parallaxX, parallaxY);
      var floorPt = mapNormalizedPropToCanvas(0.46, 0.74, w, h, foldDeg, parallaxX, parallaxY);
      var beamGrad = ctx.createLinearGradient(winPt.x, winPt.y - rect.size * 0.08, floorPt.x, floorPt.y + rect.size * 0.06);
      beamGrad.addColorStop(0, 'rgba(255, 245, 214, ' + (0.14 + breathe * 0.07).toFixed(3) + ')');
      beamGrad.addColorStop(1, 'rgba(255, 245, 214, 0)');
      ctx.globalCompositeOperation = 'screen';
      ctx.fillStyle = beamGrad;
      ctx.beginPath();
      ctx.moveTo(winPt.x - rect.size * 0.05, winPt.y - rect.size * 0.08);
      ctx.lineTo(winPt.x + rect.size * 0.06, winPt.y + rect.size * 0.05);
      ctx.lineTo(floorPt.x + rect.size * 0.08, floorPt.y + rect.size * 0.07);
      ctx.lineTo(floorPt.x - rect.size * 0.12, floorPt.y - rect.size * 0.01);
      ctx.closePath();
      ctx.fill();

      // 2) 떠다니는 미세 햇살 먼지 입자
      for (var i = 0; i < 18; i++) {
        var u = (hash01(i * 3.1) + t * (0.014 + hash01(i + 9) * 0.012)) % 1;
        var px = winPt.x - u * rect.size * 0.24 + Math.sin(t * 0.9 + i) * 7;
        var py = winPt.y - rect.size * 0.04 + u * rect.size * 0.22 + Math.cos(t * 0.7 + i) * 5;
        var alpha = Math.sin(u * Math.PI) * (0.35 + 0.45 * hash01(i + 20));
        ctx.fillStyle = edition.particleColor.replace(/[\d.]+\)$/, alpha.toFixed(3) + ')');
        ctx.beginPath();
        ctx.arc(px, py, 1.1 + hash01(i + 5) * 1.4, 0, Math.PI * 2);
        ctx.fill();
      }

      // 3) 말차잔 은은한 김
      var cupPt = mapNormalizedPropToCanvas(0.354, 0.665, w, h, foldDeg, parallaxX, parallaxY);
      drawSteamWisps(ctx, cupPt.x, cupPt.y, rect.size * 0.045, t, 0.34);

      // 4) LP 턴테이블 미세 회전 광택
      var lpPt = mapNormalizedPropToCanvas(0.415, 0.653, w, h, foldDeg, parallaxX, parallaxY);
      ctx.strokeStyle = 'rgba(255, 248, 232, ' + (0.24 + 0.16 * Math.sin(t * 2.4)).toFixed(3) + ')';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.ellipse(lpPt.x, lpPt.y, rect.size * 0.018, rect.size * 0.010, 0, t * 1.8, t * 1.8 + 1.1);
      ctx.stroke();
    } else if (type === 'cafe') {
      // 1) 라떼잔에서 부드럽게 피어오르는 김
      var lattePt = mapNormalizedPropToCanvas(0.568, 0.548, w, h, foldDeg, parallaxX, parallaxY);
      drawSteamWisps(ctx, lattePt.x, lattePt.y, rect.size * 0.068, t, 0.48);

      // 2) 창문 햇살과 미세 먼지 입자
      var cw = mapNormalizedPropToCanvas(0.65, 0.46, w, h, foldDeg, parallaxX, parallaxY);
      var cf = mapNormalizedPropToCanvas(0.48, 0.72, w, h, foldDeg, parallaxX, parallaxY);
      ctx.globalCompositeOperation = 'screen';
      var cg = ctx.createRadialGradient(cw.x, cw.y, 4, cw.x, cw.y, rect.size * 0.26);
      cg.addColorStop(0, 'rgba(255, 240, 206, ' + (0.14 + breathe * 0.07).toFixed(3) + ')');
      cg.addColorStop(1, 'rgba(255, 240, 206, 0)');
      ctx.fillStyle = cg;
      ctx.fillRect(0, 0, w, h);

      for (var j = 0; j < 16; j++) {
        var uj = (hash01(j * 4.7) + t * (0.012 + hash01(j + 4) * 0.01)) % 1;
        var jx = cw.x - uj * (cw.x - cf.x) + Math.sin(t * 0.8 + j) * 8;
        var jy = cw.y + uj * (cf.y - cw.y) + Math.cos(t * 0.65 + j) * 5;
        var aj = Math.sin(uj * Math.PI) * 0.58;
        ctx.fillStyle = edition.particleColor.replace(/[\d.]+\)$/, aj.toFixed(3) + ')');
        ctx.beginPath();
        ctx.arc(jx, jy, 1.0 + hash01(j + 12) * 1.4, 0, Math.PI * 2);
        ctx.fill();
      }
    } else if (type === 'desk') {
      // 1) 커브드 울트라와이드 모니터 은은한 오로라 숨쉬기
      var monPt = mapNormalizedPropToCanvas(0.50, 0.476, w, h, foldDeg, parallaxX, parallaxY);
      ctx.globalCompositeOperation = 'screen';
      var driftX = Math.sin(t * 0.75) * rect.size * 0.055;
      var monGrad = ctx.createRadialGradient(monPt.x + driftX, monPt.y, 2, monPt.x, monPt.y, rect.size * 0.13);
      var mTint = edition.moodCode === 2 ? 'rgba(130, 186, 255, ' : (edition.moodCode === 1 ? 'rgba(255, 188, 118, ' : 'rgba(196, 224, 248, ');
      monGrad.addColorStop(0, mTint + (0.20 + breathe * 0.10).toFixed(3) + ')');
      monGrad.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = monGrad;
      ctx.beginPath();
      ctx.ellipse(monPt.x, monPt.y, rect.size * 0.115, rect.size * 0.048, 0, 0, Math.PI * 2);
      ctx.fill();

      // 2) 월넛 코브 조명 & 데스크 램프 따뜻한 맥동
      var lampPt = mapNormalizedPropToCanvas(0.642, 0.486, w, h, foldDeg, parallaxX, parallaxY);
      var lampGrad = ctx.createRadialGradient(lampPt.x, lampPt.y, 2, lampPt.x, lampPt.y, rect.size * 0.14);
      lampGrad.addColorStop(0, 'rgba(255, 212, 152, ' + (0.18 + breathe * 0.09).toFixed(3) + ')');
      lampGrad.addColorStop(1, 'rgba(255, 212, 152, 0)');
      ctx.fillStyle = lampGrad;
      ctx.fillRect(lampPt.x - rect.size * 0.15, lampPt.y - rect.size * 0.15, rect.size * 0.30, rect.size * 0.30);

      // 3) 미세한 스튜디오 빛 먼지
      for (var k = 0; k < 14; k++) {
        var uk = (hash01(k * 6.3) + t * 0.015) % 1;
        var kx = monPt.x + (hash01(k + 33) - 0.5) * rect.size * 0.42 + Math.sin(t + k) * 6;
        var ky = monPt.y - rect.size * 0.18 + uk * rect.size * 0.34;
        var ak = Math.sin(uk * Math.PI) * 0.45;
        ctx.fillStyle = edition.particleColor.replace(/[\d.]+\)$/, ak.toFixed(3) + ')');
        ctx.beginPath();
        ctx.arc(kx, ky, 1.0 + hash01(k + 7) * 1.1, 0, Math.PI * 2);
        ctx.fill();
      }
    } else if (type === 'jazz') {
      // 1) 3단 시티뷰 창문 영역 클리핑 후 빗방울 & 부드러운 도시 보케 반짝임
      var p1 = mapNormalizedPropToCanvas(0.575, 0.275, w, h, foldDeg, parallaxX, parallaxY);
      var p2 = mapNormalizedPropToCanvas(0.778, 0.355, w, h, foldDeg, parallaxX, parallaxY);
      var p3 = mapNormalizedPropToCanvas(0.778, 0.612, w, h, foldDeg, parallaxX, parallaxY);
      var p4 = mapNormalizedPropToCanvas(0.575, 0.532, w, h, foldDeg, parallaxX, parallaxY);

      ctx.save();
      ctx.beginPath();
      ctx.moveTo(p1.x, p1.y);
      ctx.lineTo(p2.x, p2.y);
      ctx.lineTo(p3.x, p3.y);
      ctx.lineTo(p4.x, p4.y);
      ctx.closePath();
      ctx.clip();

      // 창밖 은은한 보케 맥동
      ctx.globalCompositeOperation = 'screen';
      for (var b = 0; b < 7; b++) {
        var bx = p1.x + (p2.x - p1.x) * (0.14 + hash01(b * 9.1) * 0.72);
        var by = p1.y + (p3.y - p1.y) * (0.28 + hash01(b * 5.7) * 0.58);
        var bPulse = 0.16 + 0.18 * Math.sin(t * (0.9 + hash01(b) * 0.8) + b * 2.1);
        var bRad = rect.size * (0.015 + hash01(b + 11) * 0.016);
        var bg = ctx.createRadialGradient(bx, by, 1, bx, by, bRad);
        bg.addColorStop(0, 'rgba(255, 206, 132, ' + bPulse.toFixed(3) + ')');
        bg.addColorStop(1, 'rgba(255, 206, 132, 0)');
        ctx.fillStyle = bg;
        ctx.beginPath();
        ctx.arc(bx, by, bRad, 0, Math.PI * 2);
        ctx.fill();
      }

      // 창문을 타고 천천히 흐르는 빗방울 줄기
      ctx.strokeStyle = 'rgba(218, 234, 255, 0.42)';
      ctx.lineCap = 'round';
      for (var r = 0; r < 24; r++) {
        var rxRatio = hash01(r * 7.3);
        var speed = 0.08 + hash01(r + 17) * 0.14;
        var ryRatio = (hash01(r * 2.9) + t * speed) % 1;
        var topX = p1.x + (p2.x - p1.x) * rxRatio;
        var topY = p1.y + (p2.y - p1.y) * rxRatio;
        var botY = p4.y + (p3.y - p4.y) * rxRatio;
        var yCurr = topY + (botY - topY) * ryRatio;
        var len = 5 + hash01(r + 41) * 10;
        ctx.lineWidth = 0.9 + hash01(r + 3) * 0.8;
        ctx.beginPath();
        ctx.moveTo(topX, yCurr - len);
        ctx.lineTo(topX + Math.sin(ryRatio * 9 + r) * 0.8, yCurr);
        ctx.stroke();
        // 빗방울 끝 물방울 하이라이트
        ctx.fillStyle = 'rgba(235, 245, 255, 0.65)';
        ctx.beginPath();
        ctx.arc(topX, yCurr, 1.15, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();

      // 2) 황동 플로어 램프 따뜻한 온기 맥동
      var bLamp = mapNormalizedPropToCanvas(0.272, 0.514, w, h, foldDeg, parallaxX, parallaxY);
      ctx.globalCompositeOperation = 'screen';
      var lg = ctx.createRadialGradient(bLamp.x, bLamp.y, 2, bLamp.x, bLamp.y, rect.size * 0.19);
      lg.addColorStop(0, 'rgba(255, 198, 118, ' + (0.24 + breathe * 0.11).toFixed(3) + ')');
      lg.addColorStop(0.5, 'rgba(232, 152, 74, ' + (0.09 + breathe * 0.05).toFixed(3) + ')');
      lg.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = lg;
      ctx.beginPath();
      ctx.arc(bLamp.x, bLamp.y, rect.size * 0.19, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.restore();
  }

  function drawSteamWisps(ctx, x, y, height, t, baseAlpha) {
    ctx.save();
    ctx.globalCompositeOperation = 'screen';
    ctx.lineCap = 'round';
    for (var s = 0; s < 3; s++) {
      var phase = (t * 0.38 + s * 0.33) % 1;
      var alpha = Math.sin(phase * Math.PI) * baseAlpha;
      ctx.strokeStyle = 'rgba(255, 252, 246, ' + alpha.toFixed(3) + ')';
      ctx.lineWidth = 1.6 + (1 - phase) * 1.4;
      ctx.beginPath();
      var startY = y - phase * height * 0.25;
      var endY = startY - height * (0.55 + phase * 0.45);
      var sway = Math.sin(t * 1.6 + s * 2.1) * 5;
      ctx.moveTo(x + (s - 1) * 4, startY);
      ctx.quadraticCurveTo(x + (s - 1) * 4 + sway, (startY + endY) * 0.5, x + (s - 1) * 3 - sway * 0.7, endY);
      ctx.stroke();
    }
    ctx.restore();
  }

  function drawColorGradeAndVignette(ctx, edition, w, h) {
    // 시간대/조명 스튜디오 컬러그레이딩 오버레이
    if (edition.gradeTint) {
      ctx.save();
      ctx.globalCompositeOperation = edition.gradeBlend || 'soft-light';
      ctx.fillStyle = edition.gradeTint;
      ctx.fillRect(0, 0, w, h);
      ctx.restore();
    }

    // 절제된 가장자리 비네트
    var vig = ctx.createRadialGradient(w * 0.5, h * 0.52, Math.min(w, h) * 0.28, w * 0.5, h * 0.52, Math.max(w, h) * 0.78);
    vig.addColorStop(0, 'rgba(0,0,0,0)');
    vig.addColorStop(1, 'rgba(12,10,8,' + (edition.vignetteAlpha || 0.16).toFixed(3) + ')');
    ctx.save();
    ctx.fillStyle = vig;
    ctx.fillRect(0, 0, w, h);
    ctx.restore();
  }

  function drawTouchRipples(ctx, ripples, edition, nowSec) {
    if (!ripples || !ripples.length) return;
    ctx.save();
    ctx.globalCompositeOperation = 'screen';
    for (var i = ripples.length - 1; i >= 0; i--) {
      var rp = ripples[i];
      var age = nowSec - rp.startSec;
      if (age < 0 || age > 1.15) {
        ripples.splice(i, 1);
        continue;
      }
      var p = age / 1.15;
      var eased = 1 - Math.pow(1 - p, 3);
      var radius = 12 + eased * rp.maxRadius;
      var alpha = (1 - p) * 0.55;
      ctx.strokeStyle = edition.rippleColor.replace(/[\d.]+\)$/, alpha.toFixed(3) + ')');
      ctx.lineWidth = Math.max(1.2, (1 - p) * 3.0);
      ctx.beginPath();
      ctx.arc(rp.x, rp.y, radius, 0, Math.PI * 2);
      ctx.stroke();

      var glow = ctx.createRadialGradient(rp.x, rp.y, 1, rp.x, rp.y, radius * 0.7);
      glow.addColorStop(0, edition.rippleColor.replace(/[\d.]+\)$/, (alpha * 0.42).toFixed(3) + ')'));
      glow.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(rp.x, rp.y, radius * 0.7, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  /**
   * 메인 프레임 렌더링 함수
   */
  function renderFrame(ctx, w, h, state) {
    var edition = state.edition;
    var foldDeg = typeof state.foldDeg === 'number' ? state.foldDeg : 180;
    var t = typeof state.timeSec === 'number' ? state.timeSec : 0;
    var bloomPhase = typeof state.bloomPhase === 'number' ? state.bloomPhase : 0;
    var px = state.parallaxX || 0;
    var py = state.parallaxY || 0;

    // 1) 마스터 디오라마 배경색과 완벽히 이어지는 스튜디오 배경 채움
    ctx.save();
    ctx.fillStyle = edition.backdrop || '#EBDCC3';
    ctx.fillRect(0, 0, w, h);
    ctx.restore();

    var rect = computeDioramaRect(w, h, foldDeg, px, py);
    var entry = loadImage(edition.asset);

    if (entry.loaded && entry.img) {
      drawBookOpenDiorama(ctx, entry.img, rect, w, h, foldDeg, bloomPhase, edition);
      drawAmbientEffects(ctx, edition, rect, w, h, t, foldDeg, px, py);
    } else {
      // 이미지 로딩 직전 깔끔한 스튜디오 플레이스홀더
      var g = ctx.createRadialGradient(w * 0.5, h * 0.5, 12, w * 0.5, h * 0.5, Math.max(w, h) * 0.6);
      g.addColorStop(0, edition.glowColor || 'rgba(255,255,255,0.16)');
      g.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);
    }

    drawColorGradeAndVignette(ctx, edition, w, h);
    drawTouchRipples(ctx, state.ripples, edition, t);

    return rect;
  }

  /**
   * 커버용(1080×2520) 또는 펼침용(2176×1812) 4K 맞춤 HD PNG 데이터 URL 생성
   */
  function exportDioramaPng(edition, mode) {
    var isCover = mode === 'cover';
    var w = isCover ? 1080 : 2176;
    var h = isCover ? 2520 : 1812;
    var canvas = document.createElement('canvas');
    canvas.width = w;
    canvas.height = h;
    var ctx = canvas.getContext('2d');
    renderFrame(ctx, w, h, {
      edition: edition,
      foldDeg: isCover ? 148 : 180,
      timeSec: 1.8,
      bloomPhase: 0,
      parallaxX: 0,
      parallaxY: 0,
      ripples: []
    });
    return {
      dataUrl: canvas.toDataURL('image/png'),
      width: w,
      height: h,
      fileName: 'foldflow-v3-' + edition.id + '-' + (isCover ? 'cover-1080x2520' : 'unfold-2176x1812') + '.png'
    };
  }

  /**
   * 굿락 홈업(Home Up) / 테마파크 소품 터치 폰꾸용 100% 투명 512×512 PNG 생성
   */
  function exportTransparentPropIconPng(withSubtleGuide) {
    var canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 512;
    var ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, 512, 512);
    if (withSubtleGuide) {
      // 위치 맞추기용 극미세 가이드 링 버전 (선택 시)
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.26)';
      ctx.lineWidth = 4;
      ctx.setLineDash([14, 14]);
      ctx.beginPath();
      ctx.arc(256, 256, 180, 0, Math.PI * 2);
      ctx.stroke();
    }
    return {
      dataUrl: canvas.toDataURL('image/png'),
      width: 512,
      height: 512,
      fileName: withSubtleGuide ? 'foldflow-homeup-guide-ring-512.png' : 'foldflow-homeup-transparent-icon-512.png'
    };
  }

  var api = {
    loadImage: loadImage,
    preloadAllRooms: preloadAllRooms,
    computeDioramaRect: computeDioramaRect,
    mapNormalizedPropToCanvas: mapNormalizedPropToCanvas,
    renderFrame: renderFrame,
    exportDioramaPng: exportDioramaPng,
    exportTransparentPropIconPng: exportTransparentPropIconPng
  };

  if (root && typeof root === 'object') root.FoldFlowRenderer = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
