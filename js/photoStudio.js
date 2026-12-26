/**
 * FoldFlow v3.0 — 내 사진 듀얼 힌지 스튜디오 (100% 온디바이스 로컬 처리)
 * - 서버 업로드 0건, 이용자 기기 Canvas 메모리에서만 크롭/프레임 합성
 * - 2026 스튜디오 4종 프레임: 매거진 크림, 프로스트 글래스 HUD, 북-폴드 스파인 글로우, 미니멀 타임스탬프
 */
(function (root) {
  'use strict';

  var FRAMES = [
    { id: 'editorial_cream', name: '매거진 크림', desc: '성수 쇼룸 화보 매트 보더' },
    { id: 'frosted_glass', name: '프로스트 글래스', desc: '2026 반투명 유리 시계 HUD' },
    { id: 'hinge_shadow', name: '북-폴드 스파인', desc: '중앙 접힘선 입체 음영' },
    { id: 'minimal_clean', name: '미니멀 클린', desc: '여백 없는 미니멀 타임스탬프' }
  ];

  function createStudioSampleCanvas(kind) {
    var c = document.createElement('canvas');
    c.width = 1200;
    c.height = 1200;
    var ctx = c.getContext('2d');

    if (kind === 'dark_arch') {
      var bg = ctx.createLinearGradient(0, 0, 1200, 1200);
      bg.addColorStop(0, '#14171D');
      bg.addColorStop(0.5, '#1F242D');
      bg.addColorStop(1, '#0C0E12');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, 1200, 1200);

      // 따뜻한 건축 아치 실루엣
      var glow = ctx.createRadialGradient(600, 560, 40, 600, 560, 520);
      glow.addColorStop(0, 'rgba(224, 174, 118, 0.42)');
      glow.addColorStop(0.6, 'rgba(134, 96, 62, 0.14)');
      glow.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, 1200, 1200);

      ctx.strokeStyle = 'rgba(242, 214, 178, 0.28)';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.arc(600, 560, 310, Math.PI, 0, false);
      ctx.lineTo(910, 1020);
      ctx.lineTo(290, 1020);
      ctx.closePath();
      ctx.stroke();

      ctx.fillStyle = 'rgba(248, 238, 224, 0.72)';
      ctx.font = '600 44px -apple-system, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('MIDNIGHT STUDIO SAMPLE', 600, 580);
      return c;
    }

    // warm_gallery — 따뜻한 햇살 아틀리에 샘플
    var bg2 = ctx.createLinearGradient(0, 0, 1200, 1200);
    bg2.addColorStop(0, '#F5ECE0');
    bg2.addColorStop(0.55, '#E9DAC4');
    bg2.addColorStop(1, '#D9C5A8');
    ctx.fillStyle = bg2;
    ctx.fillRect(0, 0, 1200, 1200);

    var sun = ctx.createRadialGradient(840, 320, 30, 840, 320, 620);
    sun.addColorStop(0, 'rgba(255, 250, 236, 0.85)');
    sun.addColorStop(0.5, 'rgba(244, 214, 168, 0.28)');
    sun.addColorStop(1, 'rgba(244, 214, 168, 0)');
    ctx.fillStyle = sun;
    ctx.fillRect(0, 0, 1200, 1200);

    // 부드러운 세라믹 보태니컬 실루엣
    ctx.fillStyle = '#8EA382';
    ctx.beginPath();
    ctx.ellipse(520, 680, 160, 210, -0.25, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#D49A72';
    ctx.beginPath();
    ctx.arc(700, 600, 145, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#FFF9EF';
    ctx.beginPath();
    ctx.roundRect(410, 760, 380, 210, 48);
    ctx.fill();

    ctx.fillStyle = '#4A4138';
    ctx.font = '600 38px -apple-system, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('SUNLIT ATELIER SAMPLE', 600, 882);
    return c;
  }

  function drawCoverFit(ctx, source, x, y, w, h) {
    var sw = source.naturalWidth || source.width;
    var sh = source.naturalHeight || source.height;
    if (!sw || !sh) return;
    var scale = Math.max(w / sw, h / sh);
    var dw = sw * scale;
    var dh = sh * scale;
    ctx.drawImage(source, x + (w - dw) * 0.5, y + (h - dh) * 0.5, dw, dh);
  }

  function drawFrameOverlay(ctx, w, h, frameId, isCover) {
    ctx.save();
    var minDim = Math.min(w, h);

    if (frameId === 'editorial_cream') {
      var border = Math.round(minDim * 0.055);
      var bot = Math.round(minDim * 0.115);
      ctx.fillStyle = '#F7F1E6';
      ctx.fillRect(0, 0, w, border);
      ctx.fillRect(0, 0, border, h);
      ctx.fillRect(w - border, 0, border, h);
      ctx.fillRect(0, h - bot, w, bot);

      ctx.strokeStyle = 'rgba(35, 31, 27, 0.14)';
      ctx.lineWidth = Math.max(1, minDim * 0.0025);
      ctx.strokeRect(border, border, w - border * 2, h - border - bot);

      ctx.fillStyle = '#3B342D';
      ctx.font = '600 ' + Math.round(minDim * 0.028) + 'px -apple-system, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(isCover ? 'FOLDFLOW STUDIO · COVER EDITION' : 'FOLDFLOW STUDIO · DUAL UNFOLD EDITION', w * 0.5, h - bot * 0.42);
    } else if (frameId === 'frosted_glass') {
      var pad = Math.round(minDim * 0.045);
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.42)';
      ctx.lineWidth = Math.max(2, minDim * 0.004);
      ctx.beginPath();
      ctx.roundRect(pad, pad, w - pad * 2, h - pad * 2, minDim * 0.055);
      ctx.stroke();

      // 상단 프로스트 글래스 시계 필
      var pillW = Math.round(w * (isCover ? 0.62 : 0.34));
      var pillH = Math.round(minDim * 0.11);
      var pillX = (w - pillW) * 0.5;
      var pillY = pad + Math.round(minDim * 0.06);
      ctx.fillStyle = 'rgba(20, 22, 26, 0.36)';
      ctx.beginPath();
      ctx.roundRect(pillX, pillY, pillW, pillH, pillH * 0.5);
      ctx.fill();
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.38)';
      ctx.lineWidth = Math.max(1.5, minDim * 0.0025);
      ctx.stroke();

      ctx.fillStyle = 'rgba(255, 255, 255, 0.94)';
      ctx.font = '700 ' + Math.round(pillH * 0.48) + 'px -apple-system, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('12:30', w * 0.5, pillY + pillH * 0.52);
    } else if (frameId === 'hinge_shadow') {
      var spineW = Math.max(24, w * 0.075);
      var grad = ctx.createLinearGradient(w * 0.5 - spineW, 0, w * 0.5 + spineW, 0);
      grad.addColorStop(0, 'rgba(0,0,0,0)');
      grad.addColorStop(0.45, 'rgba(0,0,0,0.28)');
      grad.addColorStop(0.5, 'rgba(0,0,0,0.44)');
      grad.addColorStop(0.55, 'rgba(255,250,240,0.22)');
      grad.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = grad;
      ctx.fillRect(w * 0.5 - spineW, 0, spineW * 2, h);
    } else {
      // minimal_clean
      ctx.fillStyle = 'rgba(255, 255, 255, 0.88)';
      ctx.shadowColor = 'rgba(0, 0, 0, 0.32)';
      ctx.shadowBlur = minDim * 0.025;
      ctx.font = '300 ' + Math.round(minDim * 0.072) + 'px -apple-system, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('12:30', w * 0.5, h * 0.16);
    }

    ctx.restore();
  }

  function renderPhotoComposition(canvas, source, frameId, mode) {
    var isCover = mode === 'cover';
    var w = canvas.width;
    var h = canvas.height;
    var ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, w, h);
    if (source) {
      drawCoverFit(ctx, source, 0, 0, w, h);
    } else {
      var fallback = createStudioSampleCanvas('warm_gallery');
      drawCoverFit(ctx, fallback, 0, 0, w, h);
    }
    drawFrameOverlay(ctx, w, h, frameId || 'editorial_cream', isCover);
    return canvas;
  }

  function exportPhotoPng(source, frameId, mode) {
    var isCover = mode === 'cover';
    var c = document.createElement('canvas');
    c.width = isCover ? 1080 : 2176;
    c.height = isCover ? 2520 : 1812;
    renderPhotoComposition(c, source, frameId, mode);
    return {
      dataUrl: c.toDataURL('image/png'),
      width: c.width,
      height: c.height,
      fileName: 'foldflow-v3-myphoto-' + frameId + '-' + (isCover ? 'cover-1080x2520' : 'unfold-2176x1812') + '.png'
    };
  }

  var api = {
    FRAMES: FRAMES,
    createStudioSampleCanvas: createStudioSampleCanvas,
    renderPhotoComposition: renderPhotoComposition,
    exportPhotoPng: exportPhotoPng
  };

  if (root && typeof root === 'object') root.FoldFlowPhotoStudio = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
