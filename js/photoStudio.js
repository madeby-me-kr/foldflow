/**
 * FoldFlow v2.0 「내 사진 듀얼 힌지 스튜디오 (My Photo Dual Studio)」
 * - 100% 온디바이스 로컬 처리 (서버 전송 0건)
 * - 커버/펼침 개별 사진 또는 1장 자동 듀얼 크롭(9:21 & 6:5)
 * - 4종 시그니처 오버레이 프레임(힌지 네온 글로우 / 사이버 HUD / 자개 테두리 / 미니멀 시계)
 * - 내장 샘플 데모 3종 + 원클릭 HD PNG 저장(커버 1080x2520 / 펼침 2176x1812)
 */
(function (root) {
  'use strict';

  var OVERLAY_FRAMES = [
    { id: 'hinge_neon', name: '힌지 네온 글로우', desc: '중앙 접힘선을 따라 빛나는 시안·바이올렛 네온 아우라' },
    { id: 'cyber_hud', name: '사이버 HUD', desc: '모서리 테크니컬 브래킷과 힌지 텔레메트리 눈금' },
    { id: 'najeon_border', name: '자개 테두리', desc: '전통 흑칠·오색 자개 펄 장식과 단아한 모서리 문양' },
    { id: 'minimal_clock', name: '미니멀 시계', desc: '감각적인 타이포 시계·날짜 워터마크 레이아웃' }
  ];

  var SAMPLE_DEMOS = [
    { id: 'neon_seoul', name: '샘플 1 · 네온 야경' },
    { id: 'moon_hanok', name: '샘플 2 · 달빛 산수' },
    { id: 'aurora_peak', name: '샘플 3 · 오로라 설산' }
  ];

  function createProceduralSampleCanvas(sampleId) {
    var c = document.createElement('canvas');
    c.width = 1440;
    c.height = 1440;
    var ctx = c.getContext('2d');
    var w = c.width;
    var h = c.height;

    if (sampleId === 'moon_hanok') {
      var bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#0B1026');
      bg.addColorStop(0.55, '#1D294D');
      bg.addColorStop(1, '#090B14');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);

      var moon = ctx.createRadialGradient(w * 0.5, h * 0.34, 20, w * 0.5, h * 0.34, 340);
      moon.addColorStop(0, '#FFFBEB');
      moon.addColorStop(0.32, 'rgba(253,230,138,0.65)');
      moon.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = moon;
      ctx.beginPath();
      ctx.arc(w * 0.5, h * 0.34, 340, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#FEF9C3';
      ctx.beginPath();
      ctx.arc(w * 0.5, h * 0.34, 118, 0, Math.PI * 2);
      ctx.fill();

      // Layered ink-wash mountain ridges
      var layers = [
        { y: 0.62, amp: 95, col: '#131C38' },
        { y: 0.72, amp: 80, col: '#0C1326' },
        { y: 0.83, amp: 55, col: '#060914' }
      ];
      layers.forEach(function (ly, idx) {
        ctx.fillStyle = ly.col;
        ctx.beginPath();
        ctx.moveTo(0, h);
        for (var x = 0; x <= w; x += 24) {
          var nx = x / w;
          var py = h * ly.y - Math.sin(nx * Math.PI * (2.2 + idx * 0.7) + idx) * ly.amp - Math.cos(nx * 9 + idx) * 28;
          ctx.lineTo(x, py);
        }
        ctx.lineTo(w, h);
        ctx.closePath();
        ctx.fill();
      });

      // Traditional tiled pavilion roof silhouette
      ctx.fillStyle = '#04060D';
      ctx.beginPath();
      ctx.moveTo(w * 0.28, h * 0.74);
      ctx.quadraticCurveTo(w * 0.5, h * 0.61, w * 0.72, h * 0.74);
      ctx.lineTo(w * 0.66, h * 0.77);
      ctx.lineTo(w * 0.34, h * 0.77);
      ctx.closePath();
      ctx.fill();
      ctx.fillRect(w * 0.38, h * 0.76, w * 0.24, h * 0.14);
      ctx.fillStyle = 'rgba(253, 224, 71, 0.75)';
      ctx.fillRect(w * 0.45, h * 0.80, w * 0.10, h * 0.06);
    } else if (sampleId === 'aurora_peak') {
      var bg2 = ctx.createLinearGradient(0, 0, w, h);
      bg2.addColorStop(0, '#040B1A');
      bg2.addColorStop(0.6, '#0A253A');
      bg2.addColorStop(1, '#040812');
      ctx.fillStyle = bg2;
      ctx.fillRect(0, 0, w, h);

      // Aurora ribbons
      for (var r = 0; r < 3; r++) {
        var g = ctx.createLinearGradient(0, h * 0.1, w, h * 0.58);
        g.addColorStop(0, 'rgba(16,185,129,0.52)');
        g.addColorStop(0.5, 'rgba(34,211,238,0.45)');
        g.addColorStop(1, 'rgba(168,85,247,0.38)');
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.moveTo(0, h * (0.48 + r * 0.05));
        for (var x2 = 0; x2 <= w; x2 += 30) {
          var nx2 = x2 / w;
          var y2 = h * (0.24 + r * 0.07) + Math.sin(nx2 * 6 + r * 1.4) * 95;
          ctx.lineTo(x2, y2);
        }
        ctx.lineTo(w, h * 0.65);
        ctx.lineTo(0, h * 0.65);
        ctx.closePath();
        ctx.fill();
      }
      // Snow-capped twin peaks
      ctx.fillStyle = '#091122';
      ctx.beginPath();
      ctx.moveTo(0, h);
      ctx.lineTo(0, h * 0.72);
      ctx.lineTo(w * 0.30, h * 0.46);
      ctx.lineTo(w * 0.52, h * 0.66);
      ctx.lineTo(w * 0.74, h * 0.42);
      ctx.lineTo(w, h * 0.68);
      ctx.lineTo(w, h);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = 'rgba(224,242,254,0.85)';
      ctx.beginPath();
      ctx.moveTo(w * 0.30, h * 0.46);
      ctx.lineTo(w * 0.24, h * 0.54);
      ctx.lineTo(w * 0.30, h * 0.52);
      ctx.lineTo(w * 0.36, h * 0.55);
      ctx.closePath();
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(w * 0.74, h * 0.42);
      ctx.lineTo(w * 0.67, h * 0.51);
      ctx.lineTo(w * 0.74, h * 0.49);
      ctx.lineTo(w * 0.81, h * 0.52);
      ctx.closePath();
      ctx.fill();
    } else {
      // neon_seoul default
      var bg3 = ctx.createLinearGradient(0, 0, w, h);
      bg3.addColorStop(0, '#09071C');
      bg3.addColorStop(0.5, '#1A1038');
      bg3.addColorStop(1, '#070B18');
      ctx.fillStyle = bg3;
      ctx.fillRect(0, 0, w, h);

      // Glowing sunset nebula & city bokeh
      var orb1 = ctx.createRadialGradient(w * 0.32, h * 0.36, 10, w * 0.32, h * 0.36, 420);
      orb1.addColorStop(0, 'rgba(236,72,153,0.65)');
      orb1.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = orb1;
      ctx.fillRect(0, 0, w, h);

      var orb2 = ctx.createRadialGradient(w * 0.70, h * 0.42, 10, w * 0.70, h * 0.42, 440);
      orb2.addColorStop(0, 'rgba(34,211,238,0.62)');
      orb2.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = orb2;
      ctx.fillRect(0, 0, w, h);

      // Skyline towers + glowing neon windows
      for (var tIdx = 0; tIdx < 16; tIdx++) {
        var tw = w / 16 + 4;
        var tx = tIdx * (w / 16);
        var th = h * (0.28 + ((tIdx * 19) % 11) * 0.036);
        ctx.fillStyle = '#070A16';
        ctx.fillRect(tx, h - th, tw, th);
        for (var wy = h - th + 24; wy < h - 40; wy += 36) {
          for (var wx = tx + 14; wx < tx + tw - 18; wx += 22) {
            if ((tIdx * 5 + wy) % 3 !== 0) {
              ctx.fillStyle = (tIdx + wy) % 2 === 0 ? 'rgba(56,189,248,0.65)' : 'rgba(251,113,133,0.6)';
              ctx.fillRect(wx, wy, 10, 16);
            }
          }
        }
      }
      // Horizon bridge light streak
      var bridge = ctx.createLinearGradient(0, h * 0.78, w, h * 0.78);
      bridge.addColorStop(0, 'rgba(244,114,182,0.1)');
      bridge.addColorStop(0.5, 'rgba(34,211,238,0.9)');
      bridge.addColorStop(1, 'rgba(250,204,21,0.2)');
      ctx.fillStyle = bridge;
      ctx.fillRect(0, h * 0.78, w, 10);
    }

    // Subtle stars across top half
    for (var s = 0; s < 40; s++) {
      var sx = (((s * 137) % 1000) / 1000) * w;
      var sy = (((s * 293) % 520) / 1000) * h;
      ctx.fillStyle = 'rgba(255,255,255,0.65)';
      ctx.beginPath();
      ctx.arc(sx, sy, s % 4 === 0 ? 3.2 : 1.8, 0, Math.PI * 2);
      ctx.fill();
    }
    return c;
  }

  function drawCoverFittedImage(ctx, img, w, h, zoom, offsetXNorm) {
    if (!img || !img.width || !img.height) return;
    var z = Math.max(1, Math.min(2.2, Number(zoom || 1)));
    var ox = Math.max(-0.4, Math.min(0.4, Number(offsetXNorm || 0)));
    var scale = Math.max(w / img.width, h / img.height) * z;
    var dw = img.width * scale;
    var dh = img.height * scale;
    var dx = (w - dw) * 0.5 + ox * w;
    var dy = (h - dh) * 0.5;
    ctx.drawImage(img, dx, dy, dw, dh);
  }

  function drawOverlayFrame(ctx, w, h, frameId, mode) {
    var minS = Math.min(w, h);
    var cx = w * 0.5;
    ctx.save();

    if (frameId === 'hinge_neon') {
      // Outer subtle neon rim
      var pad = minS * 0.035;
      var rimGrad = ctx.createLinearGradient(0, 0, w, h);
      rimGrad.addColorStop(0, '#22D3EE');
      rimGrad.addColorStop(0.5, '#A855F7');
      rimGrad.addColorStop(1, '#F472B6');
      ctx.strokeStyle = rimGrad;
      ctx.lineWidth = Math.max(3, minS * 0.011);
      ctx.strokeRect(pad, pad, w - pad * 2, h - pad * 2);

      // Central hinge energy aura beam (vivid on unfold)
      var beamW = minS * (mode === 'unfold' ? 0.09 : 0.045);
      var beam = ctx.createLinearGradient(cx - beamW, 0, cx + beamW, 0);
      beam.addColorStop(0, 'rgba(34,211,238,0)');
      beam.addColorStop(0.46, 'rgba(34,211,238,0.48)');
      beam.addColorStop(0.5, 'rgba(255,255,255,0.92)');
      beam.addColorStop(0.54, 'rgba(168,85,247,0.48)');
      beam.addColorStop(1, 'rgba(168,85,247,0)');
      ctx.globalCompositeOperation = 'screen';
      ctx.fillStyle = beam;
      ctx.fillRect(cx - beamW, pad, beamW * 2, h - pad * 2);
    } else if (frameId === 'cyber_hud') {
      var p = minS * 0.045;
      var corner = minS * 0.085;
      ctx.strokeStyle = '#00E5FF';
      ctx.lineWidth = Math.max(2.5, minS * 0.0085);
      ctx.lineCap = 'square';
      // 4 tactical brackets
      var pts = [
        [p, p + corner, p, p, p + corner, p],
        [w - p - corner, p, w - p, p, w - p, p + corner],
        [p, h - p - corner, p, h - p, p + corner, h - p],
        [w - p - corner, h - p, w - p, h - p, w - p, h - p - corner]
      ];
      pts.forEach(function (q) {
        ctx.beginPath();
        ctx.moveTo(q[0], q[1]);
        ctx.lineTo(q[2], q[3]);
        ctx.lineTo(q[4], q[5]);
        ctx.stroke();
      });
      // Center hinge telemetry ruler ticks
      ctx.strokeStyle = 'rgba(0, 229, 255, 0.55)';
      ctx.lineWidth = Math.max(1.5, minS * 0.0035);
      for (var y = h * 0.16; y <= h * 0.84; y += minS * 0.048) {
        var len = (Math.round(y) % 2 === 0) ? minS * 0.03 : minS * 0.015;
        ctx.beginPath();
        ctx.moveTo(cx - len, y);
        ctx.lineTo(cx + len, y);
        ctx.stroke();
      }
      ctx.fillStyle = 'rgba(6, 12, 24, 0.72)';
      ctx.fillRect(cx - minS * 0.22, h - p - minS * 0.075, minS * 0.44, minS * 0.055);
      ctx.fillStyle = '#7DD3FC';
      ctx.font = '800 ' + Math.round(minS * 0.025) + 'px sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(mode === 'cover' ? 'DUAL HUD · COVER 9:21' : 'DUAL HUD · UNFOLD 6:5', cx, h - p - minS * 0.047);
    } else if (frameId === 'najeon_border') {
      var np = minS * 0.04;
      var inner = minS * 0.064;
      var pearl = ctx.createLinearGradient(0, 0, w, h);
      pearl.addColorStop(0, '#2DD4BF');
      pearl.addColorStop(0.35, '#C084FC');
      pearl.addColorStop(0.7, '#F9A8D4');
      pearl.addColorStop(1, '#FDE68A');

      ctx.strokeStyle = pearl;
      ctx.lineWidth = Math.max(3, minS * 0.011);
      ctx.strokeRect(np, np, w - np * 2, h - np * 2);
      ctx.lineWidth = Math.max(1.5, minS * 0.004);
      ctx.strokeRect(inner, inner, w - inner * 2, h - inner * 2);

      // Corner pearl flower inlays
      var inlays = [
        [inner, inner],
        [w - inner, inner],
        [inner, h - inner],
        [w - inner, h - inner]
      ];
      inlays.forEach(function (pt) {
        ctx.fillStyle = pearl;
        ctx.beginPath();
        ctx.arc(pt[0], pt[1], minS * 0.022, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#070812';
        ctx.beginPath();
        ctx.arc(pt[0], pt[1], minS * 0.009, 0, Math.PI * 2);
        ctx.fill();
      });
    } else if (frameId === 'minimal_clock') {
      // Soft top vignette for clock legibility
      var topV = ctx.createLinearGradient(0, 0, 0, h * 0.34);
      topV.addColorStop(0, 'rgba(3, 7, 18, 0.72)');
      topV.addColorStop(1, 'rgba(3, 7, 18, 0)');
      ctx.fillStyle = topV;
      ctx.fillRect(0, 0, w, h * 0.34);

      var now = new Date();
      var hh = String(now.getHours()).padStart(2, '0');
      var mm = String(now.getMinutes()).padStart(2, '0');
      ctx.fillStyle = '#FFFFFF';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'top';
      ctx.font = '900 ' + Math.round(minS * 0.145) + 'px sans-serif';
      ctx.fillText(hh + ':' + mm, cx, h * 0.085);

      ctx.fillStyle = 'rgba(226,232,240,0.88)';
      ctx.font = '700 ' + Math.round(minS * 0.036) + 'px sans-serif';
      ctx.fillText('FOLDFLOW DUAL STUDIO', cx, h * 0.085 + minS * 0.155);
    }

    ctx.restore();
  }

  function renderStudioPreview(canvas, opts) {
    opts = opts || {};
    var mode = opts.mode === 'cover' ? 'cover' : 'unfold';
    var w = canvas.width;
    var h = canvas.height;
    var ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = '#050814';
    ctx.fillRect(0, 0, w, h);

    if (opts.image) {
      drawCoverFittedImage(ctx, opts.image, w, h, opts.zoom || 1, opts.offsetX || 0);
    }
    drawOverlayFrame(ctx, w, h, opts.frameId || 'hinge_neon', mode);
  }

  function exportStudioHdDataUrl(opts) {
    opts = opts || {};
    var mode = opts.mode === 'cover' ? 'cover' : 'unfold';
    var width = mode === 'cover' ? 1080 : 2176;
    var height = mode === 'cover' ? 2520 : 1812;
    var c = document.createElement('canvas');
    c.width = width;
    c.height = height;
    renderStudioPreview(c, {
      image: opts.image,
      mode: mode,
      frameId: opts.frameId || 'hinge_neon',
      zoom: opts.zoom || 1,
      offsetX: opts.offsetX || 0
    });
    return {
      dataUrl: c.toDataURL('image/png'),
      width: width,
      height: height,
      fileName: 'FoldFlow_MyPhoto_' + mode + '_' + (opts.frameId || 'hinge_neon') + '_' + width + 'x' + height + '.png'
    };
  }

  var api = {
    OVERLAY_FRAMES: OVERLAY_FRAMES,
    SAMPLE_DEMOS: SAMPLE_DEMOS,
    createProceduralSampleCanvas: createProceduralSampleCanvas,
    renderStudioPreview: renderStudioPreview,
    exportStudioHdDataUrl: exportStudioHdDataUrl
  };

  if (root && typeof root === 'object') root.FoldFlowPhotoStudio = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
