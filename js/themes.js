/**
 * FoldFlow v2.0 바이럴 시그니처 16종 듀얼 스크린 라이브 배경화면 렌더링 엔진
 * - Cover (9:21) <-> Unfold (6:5) 0°~180° 힌지 연동 + 0.9s Unfold Bloom + 터치 파문
 * - 100% 오프라인 프로시저럴 HTML5 Canvas 2D 렌더링 (타사 상표/IP/외부 CDN 0건)
 * - 무료 6종 + PRO 10종 (AdMob 보상형 광고 1편 시청 시 영구 잠금 해제)
 */
(function (root) {
  'use strict';

  var THEMES = [
    {
      id: 'xray_teardown',
      name: 'X-Ray 투명 기판 테어다운',
      enName: 'X-Ray Transparent PCB',
      tier: 'free',
      badge: 'VIRAL',
      featured: true,
      desc: '접힘은 다크 티타늄 회로, 펼치면 힌지 기어 회전·골드 PCB·코어 칩셋·네온 데이터 펄스가 전개',
      accents: [
        { name: '골드 시안 PCB', colors: ['#05070E', '#F59E0B', '#22D3EE', '#38BDF8'] },
        { name: '에메랄드 실리콘', colors: ['#040B0A', '#10B981', '#34D399', '#FBBF24'] },
        { name: '크림슨 오버클럭', colors: ['#0D050A', '#F43F5E', '#A855F7', '#38BDF8'] }
      ]
    },
    {
      id: 'cyber_cockpit',
      name: '사이버 메카닉 콕핏 게이트',
      enName: 'Cyber Mech Cockpit Gate',
      tier: 'free',
      badge: 'VIRAL',
      featured: true,
      desc: '힌지 각도에 연동해 중앙 기계 셔터가 양옆으로 열리며 홀로그램 레이더·HUD 링·에너지 코어 부팅',
      accents: [
        { name: '홀로그램 시안', colors: ['#040814', '#00E5FF', '#3B82F6', '#F59E0B'] },
        { name: '네오 앰버 HUD', colors: ['#0E0805', '#F59E0B', '#EF4444', '#38BDF8'] },
        { name: '바이올렛 코어', colors: ['#090416', '#A855F7', '#EC4899', '#22D3EE'] }
      ]
    },
    {
      id: 'najeon_moonlight',
      name: '한국 자개·달빛 나전',
      enName: 'Najeon Pearl Moonlight',
      tier: 'free',
      badge: 'K-ART',
      featured: true,
      desc: '흑칠 바탕 위 무지개 자개 펄 파도·보름달·학 실루엣이 펼침에 따라 부채처럼 펼쳐지는 K-감성',
      accents: [
        { name: '오색 자개 펄', colors: ['#05050B', '#2DD4BF', '#C084FC', '#F9A8D4'] },
        { name: '청자 에메랄드', colors: ['#040B0D', '#10B981', '#67E8F9', '#FDE68A'] },
        { name: '궁중 금박 나전', colors: ['#09060B', '#F59E0B', '#F472B6', '#38BDF8'] }
      ]
    },
    {
      id: 'retro_pixel_world',
      name: '레트로 픽셀 듀얼 월드',
      enName: 'Retro 8-Bit Dual World',
      tier: 'free',
      badge: '8-BIT',
      featured: true,
      desc: '커버는 미니 도트 콘솔 감성, 펼치면 8비트 네온 픽셀 스카이라인과 별똥별 파노라마 확장',
      accents: [
        { name: '네온 아케이드', colors: ['#0A061C', '#EC4899', '#22D3EE', '#FACC15'] },
        { name: '게임보이 민트', colors: ['#051410', '#10B981', '#A7F3D0', '#38BDF8'] },
        { name: '선셋 카세트', colors: ['#140814', '#FB7185', '#F59E0B', '#A855F7'] }
      ]
    },
    {
      id: 'starry_swirl_pd',
      name: '별이 빛나는 소용돌이 밤',
      enName: 'Starry Swirl Night',
      tier: 'pro',
      badge: 'PRO',
      featured: true,
      desc: '후기인상파 감성의 밤하늘을 프로시저럴 캔버스 유동 붓터치와 황금빛 별 소용돌이로 구현',
      accents: [
        { name: '코발트 골드', colors: ['#07122B', '#3B82F6', '#FACC15', '#93C5FD'] },
        { name: '미드나잇 아쿠아', colors: ['#061626', '#06B6D4', '#FDE047', '#A5B4FC'] },
        { name: '로얄 인디고', colors: ['#0D0B28', '#6366F1', '#FBBF24', '#F472B6'] }
      ]
    },
    {
      id: 'lofi_rain_window',
      name: '로파이 비 오는 창가',
      enName: 'Lo-Fi Rainy Window',
      tier: 'pro',
      badge: 'PRO',
      featured: true,
      desc: '빗방울이 흐르는 심야 창가와 따뜻한 도시 보케 불빛, 터치 파문과 힌지 와이드 뷰 힐링 테마',
      accents: [
        { name: '심야 카페 앰버', colors: ['#080C18', '#F59E0B', '#38BDF8', '#FB7185'] },
        { name: '새벽 레인 블루', colors: ['#050B18', '#60A5FA', '#2DD4BF', '#C084FC'] },
        { name: '비 오는 네온', colors: ['#0C0717', '#F472B6', '#22D3EE', '#FDE047'] }
      ]
    },
    {
      id: 'neon_koi_pond',
      name: '네온 잉어 연못',
      enName: 'Neon Koi Pond',
      tier: 'free',
      badge: '무료',
      desc: '검은 옥색 수면 위 터치 파문과 두 마리 발광 잉어가 힌지를 가로지르며 유영하는 힐링 수면',
      accents: [
        { name: '홍백 골드', colors: ['#041418', '#0E7490', '#FB7185', '#FDE047'] },
        { name: '코랄 선샤인', colors: ['#05121B', '#0284C7', '#FB923C', '#FEF08A'] },
        { name: '제이드 핑크', colors: ['#061614', '#0D9488', '#F472B6', '#67E8F9'] }
      ]
    },
    {
      id: 'aurora-fold',
      name: '오로라 폴드 웨이브',
      enName: 'Aurora Fold Wave',
      tier: 'free',
      badge: '무료',
      desc: '딥 인디고·에메랄드·시안 실크 리본이 힌지를 따라 펼쳐지는 클래식 오로라',
      accents: [
        { name: '에메랄드 시안', colors: ['#050816', '#10B981', '#22D3EE', '#6366F1'] },
        { name: '바이올렛 로즈', colors: ['#070618', '#8B5CF6', '#EC4899', '#38BDF8'] },
        { name: '선셋 티얼', colors: ['#041014', '#14B8A6', '#F59E0B', '#06B6D4'] }
      ]
    },
    {
      id: 'prism-hinge',
      name: '프리즘 힌지 라이트',
      enName: 'Prism Hinge Light',
      tier: 'pro',
      badge: 'PRO',
      desc: '접힘선 중앙에서 펼칠 때 무지개빛 프리즘 광선이 좌우로 개화하는 광채',
      accents: [
        { name: '스펙트럼 블루', colors: ['#070814', '#38BDF8', '#A855F7', '#F472B6'] },
        { name: '민트 앰버', colors: ['#070B14', '#2DD4BF', '#3B82F6', '#FBBF24'] },
        { name: '코랄 프리즘', colors: ['#100717', '#FB7185', '#C084FC', '#60A5FA'] }
      ]
    },
    {
      id: 'cyber-grid',
      name: '네온 호라이즌 그리드',
      enName: 'Neon Horizon Grid',
      tier: 'pro',
      badge: 'PRO',
      desc: '펼침 시 와이드 3D 레트로 웨이브 지평선과 네온 선셋이 확장',
      accents: [
        { name: '신스 마젠타', colors: ['#090418', '#EC4899', '#22D3EE', '#A855F7'] },
        { name: '사이버 민트', colors: ['#050A18', '#10B981', '#38BDF8', '#818CF8'] },
        { name: '솔라 펄스', colors: ['#140610', '#F59E0B', '#F43F5E', '#E879F9'] }
      ]
    },
    {
      id: 'liquid-obsidian',
      name: '리퀴드 옵시디언 골드',
      enName: 'Liquid Obsidian Gold',
      tier: 'pro',
      badge: 'PRO',
      desc: '깊은 흑요석 유체 금속 위를 흐르는 24K 금박 파동과 메탈 광택',
      accents: [
        { name: '로얄 골드', colors: ['#08080A', '#D4AF37', '#FDE68A', '#52525B'] },
        { name: '티타늄 실버', colors: ['#080A0D', '#E2E8F0', '#94A3B8', '#38BDF8'] },
        { name: '코퍼 브론즈', colors: ['#0F0908', '#EA580C', '#FDBA74', '#78350F'] }
      ]
    },
    {
      id: 'cherry-breeze',
      name: '봄빛 벚꽃 바람',
      enName: 'Cherry Blossom Breeze',
      tier: 'pro',
      badge: 'PRO',
      desc: '화면을 펼칠 때 밤하늘 벚꽃잎 회오리가 부드럽게 흩날리는 블룸',
      accents: [
        { name: '야간 벚꽃', colors: ['#180D1B', '#F9A8D4', '#F472B6', '#FDF2F8'] },
        { name: '라벤더 블룸', colors: ['#131122', '#C4B5FD', '#FBCFE8', '#FFFFFF'] },
        { name: '피치 골드', colors: ['#1C1016', '#FDA4AF', '#FDE68A', '#FFF1F2'] }
      ]
    },
    {
      id: 'cosmic-orbit',
      name: '코스믹 성운 궤도',
      enName: 'Cosmic Nebula Orbit',
      tier: 'pro',
      badge: 'PRO',
      desc: '행성 고리와 미세 별가루가 듀얼 스크린 시야로 깊게 펼쳐지는 우주',
      accents: [
        { name: '인디고 성운', colors: ['#050714', '#6366F1', '#22D3EE', '#E879F9'] },
        { name: '슈퍼노바', colors: ['#070514', '#A855F7', '#F472B6', '#FDE047'] },
        { name: '딥 스페이스', colors: ['#030B14', '#0EA5E9', '#34D399', '#93C5FD'] }
      ]
    },
    {
      id: 'glass-ripples',
      name: '글래스모피즘 물결',
      enName: 'Glassmorphism Ripples',
      tier: 'pro',
      badge: 'PRO',
      desc: '반투명 유리 구체들이 힌지 축을 넘어 리프랙션 빛을 반사하는 모션',
      accents: [
        { name: '아이스 글래스', colors: ['#09111E', '#38BDF8', '#818CF8', '#2DD4BF'] },
        { name: '오팔 핑크', colors: ['#110D1E', '#C084FC', '#F472B6', '#60A5FA'] },
        { name: '에메랄드 버블', colors: ['#081617', '#34D399', '#22D3EE', '#A7F3D0'] }
      ]
    },
    {
      id: 'seoul-neon',
      name: '서울 야경 네온 레인',
      enName: 'Seoul Neon Rain',
      tier: 'pro',
      badge: 'PRO',
      desc: '비 내리는 서울 밤거리의 네온 빗방울과 몽환적 도시 보케 라이트',
      accents: [
        { name: '을지로 네온', colors: ['#090B16', '#FF2E93', '#00E5FF', '#FFB800'] },
        { name: '한강 미드나잇', colors: ['#080D18', '#38BDF8', '#A855F7', '#34D399'] },
        { name: '남산 노을', colors: ['#140914', '#FB7185', '#F59E0B', '#67E8F9'] }
      ]
    },
    {
      id: 'arctic-crystal',
      name: '아크틱 크리스탈',
      enName: 'Arctic Crystal',
      tier: 'pro',
      badge: 'PRO',
      desc: '빙하 다이아몬드 파셋이 펼침 각도에 따라 투명하게 굴절하는 광채',
      accents: [
        { name: '글레이셔 블루', colors: ['#050E1A', '#67E8F9', '#E0F2FE', '#3B82F6'] },
        { name: '아이스 민트', colors: ['#07111B', '#5EEAD4', '#CCFBF1', '#0284C7'] },
        { name: '프로스트 인디고', colors: ['#0B0E1D', '#A5B4FC', '#E0E7FF', '#38BDF8'] }
      ]
    }
  ];

  function hexToRgba(hex, alpha) {
    var clean = String(hex || '#FFFFFF').replace('#', '');
    if (clean.length === 3) {
      clean = clean[0] + clean[0] + clean[1] + clean[1] + clean[2] + clean[2];
    }
    var n = parseInt(clean, 16);
    var r = (n >> 16) & 255;
    var g = (n >> 8) & 255;
    var b = n & 255;
    return 'rgba(' + r + ',' + g + ',' + b + ',' + Math.max(0, Math.min(1, alpha)) + ')';
  }

  function getThemeById(id) {
    if (id === 'midnight-koi') id = 'neon_koi_pond';
    for (var i = 0; i < THEMES.length; i++) {
      if (THEMES[i].id === id) return THEMES[i];
    }
    return THEMES[0];
  }

  function getSpeedFactor(speed) {
    if (speed === 'slow') return 0.55;
    if (speed === 'dynamic') return 1.65;
    return 1.0;
  }

  function easeOutElasticSoft(x) {
    var t = Math.max(0, Math.min(1, x));
    if (t >= 1) return 1;
    var inv = 1 - t;
    return 1 - inv * inv * inv * (0.75 + 0.25 * Math.cos(t * Math.PI * 1.2));
  }

  function renderWallpaperFrame(ctx, width, height, opts) {
    opts = opts || {};
    var theme = getThemeById(opts.themeId);
    var accentIndex = Math.max(0, Math.min(2, Number(opts.accentIndex || 0)));
    var pal = theme.accents[accentIndex].colors;
    var t = Number(opts.timeSec || 0) * getSpeedFactor(opts.speed || 'normal');
    var hingeAngle = Math.max(0, Math.min(180, Number(opts.hingeAngle !== undefined ? opts.hingeAngle : 180)));
    var unfold = hingeAngle / 180;
    var bloomRaw = Math.max(0, Math.min(1, Number(opts.bloomProgress !== undefined ? opts.bloomProgress : 1)));
    var bloom = easeOutElasticSoft(bloomRaw);
    var spread = (0.30 + 0.70 * unfold) * (0.45 + 0.55 * bloom);
    var cx = width * 0.5;
    var cy = height * 0.5;
    var minSide = Math.min(width, height);

    ctx.save();
    var bgGrad = ctx.createLinearGradient(0, 0, width, height);
    bgGrad.addColorStop(0, pal[0]);
    bgGrad.addColorStop(1, '#020308');
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, width, height);

    switch (theme.id) {
      case 'xray_teardown':
        drawXrayTeardown(ctx, width, height, t, bloom, unfold, pal);
        break;
      case 'cyber_cockpit':
        drawCyberCockpit(ctx, width, height, t, bloom, unfold, pal);
        break;
      case 'najeon_moonlight':
        drawNajeonMoonlight(ctx, width, height, t, bloom, unfold, pal);
        break;
      case 'retro_pixel_world':
        drawRetroPixelWorld(ctx, width, height, t, bloom, unfold, pal);
        break;
      case 'starry_swirl_pd':
        drawStarrySwirl(ctx, width, height, t, bloom, spread, pal);
        break;
      case 'lofi_rain_window':
        drawLofiRainWindow(ctx, width, height, t, bloom, unfold, pal);
        break;
      case 'neon_koi_pond':
        drawNeonKoiPond(ctx, width, height, t, bloom, spread, pal);
        break;
      case 'aurora-fold':
        drawAuroraFold(ctx, width, height, t, bloom, spread, pal);
        break;
      case 'prism-hinge':
        drawPrismHinge(ctx, width, height, t, bloom, spread, pal);
        break;
      case 'cyber-grid':
        drawCyberGrid(ctx, width, height, t, bloom, spread, pal);
        break;
      case 'liquid-obsidian':
        drawLiquidObsidian(ctx, width, height, t, bloom, spread, pal);
        break;
      case 'cherry-breeze':
        drawCherryBreeze(ctx, width, height, t, bloom, spread, pal);
        break;
      case 'cosmic-orbit':
        drawCosmicOrbit(ctx, width, height, t, bloom, spread, pal);
        break;
      case 'glass-ripples':
        drawGlassRipples(ctx, width, height, t, bloom, spread, pal);
        break;
      case 'seoul-neon':
        drawSeoulNeon(ctx, width, height, t, bloom, spread, pal);
        break;
      case 'arctic-crystal':
        drawArcticCrystal(ctx, width, height, t, bloom, spread, pal);
        break;
      default:
        drawXrayTeardown(ctx, width, height, t, bloom, unfold, pal);
    }

    // Touch ripples (interactive tap feedback)
    if (Array.isArray(opts.ripples) && opts.ripples.length > 0) {
      ctx.save();
      ctx.globalCompositeOperation = 'screen';
      for (var rIdx = 0; rIdx < opts.ripples.length; rIdx++) {
        var rp = opts.ripples[rIdx];
        var age = Number(rp.ageSec || 0);
        if (age >= 0 && age < 1.35) {
          var prog = age / 1.35;
          var rx = rp.nx * width;
          var ry = rp.ny * height;
          var rad = minSide * (0.04 + prog * 0.34);
          ctx.strokeStyle = hexToRgba(pal[2], (1 - prog) * 0.85);
          ctx.lineWidth = Math.max(1.5, minSide * 0.005 * (1 - prog * 0.5));
          ctx.beginPath();
          ctx.arc(rx, ry, rad, 0, Math.PI * 2);
          ctx.stroke();

          ctx.strokeStyle = hexToRgba(pal[1], (1 - prog) * 0.45);
          ctx.beginPath();
          ctx.arc(rx, ry, rad * 0.62, 0, Math.PI * 2);
          ctx.stroke();
        }
      }
      ctx.restore();
    }

    // Subtle 3D fold crease shadow & hinge light when partially unfolded (15deg~172deg)
    if (opts.showHingeCue !== false && hingeAngle > 15 && hingeAngle < 172) {
      var creaseAlpha = Math.sin(((hingeAngle - 15) / 157) * Math.PI) * 0.36;
      var creaseGrad = ctx.createLinearGradient(cx - width * 0.075, 0, cx + width * 0.075, 0);
      creaseGrad.addColorStop(0, 'rgba(0,0,0,0)');
      creaseGrad.addColorStop(0.42, 'rgba(0,0,0,' + creaseAlpha.toFixed(3) + ')');
      creaseGrad.addColorStop(0.5, hexToRgba(pal[2], creaseAlpha * 1.2));
      creaseGrad.addColorStop(0.58, 'rgba(0,0,0,' + creaseAlpha.toFixed(3) + ')');
      creaseGrad.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = creaseGrad;
      ctx.fillRect(cx - width * 0.075, 0, width * 0.15, height);
    }

    // 0.9s Unfold Bloom radial energy burst from center hinge
    if (bloomRaw < 0.99) {
      var pulse = Math.sin(bloomRaw * Math.PI);
      var glowR = Math.max(width, height) * (0.16 + 0.56 * bloomRaw);
      var bloomGrad = ctx.createRadialGradient(cx, cy, 0, cx, cy, glowR);
      bloomGrad.addColorStop(0, hexToRgba('#FFFFFF', 0.36 * pulse));
      bloomGrad.addColorStop(0.32, hexToRgba(pal[2], 0.46 * pulse));
      bloomGrad.addColorStop(0.7, hexToRgba(pal[1], 0.2 * pulse));
      bloomGrad.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.globalCompositeOperation = 'screen';
      ctx.fillStyle = bloomGrad;
      ctx.fillRect(0, 0, width, height);

      ctx.strokeStyle = hexToRgba(pal[2], 0.55 * pulse);
      ctx.lineWidth = Math.max(1.5, minSide * 0.004);
      ctx.beginPath();
      ctx.arc(cx, cy, minSide * (0.1 + 0.45 * bloomRaw), 0, Math.PI * 2);
      ctx.stroke();
      ctx.globalCompositeOperation = 'source-over';
    }

    ctx.restore();
  }

  /* =========================================================================
   * VIRAL SIGNATURE THEME 1: X-Ray 투명 기판 테어다운 (xray_teardown)
   * ========================================================================= */
  function drawGear(ctx, gx, gy, outerR, teeth, rot, strokeCol, fillCol) {
    ctx.save();
    ctx.translate(gx, gy);
    ctx.rotate(rot);
    var innerR = outerR * 0.76;
    ctx.beginPath();
    for (var i = 0; i < teeth * 2; i++) {
      var a = (i * Math.PI) / teeth;
      var r = i % 2 === 0 ? outerR : innerR;
      if (i === 0) ctx.moveTo(Math.cos(a) * r, Math.sin(a) * r);
      else ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
    }
    ctx.closePath();
    ctx.fillStyle = fillCol;
    ctx.fill();
    ctx.strokeStyle = strokeCol;
    ctx.lineWidth = Math.max(1.2, outerR * 0.08);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(0, 0, outerR * 0.34, 0, Math.PI * 2);
    ctx.fillStyle = '#050812';
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }

  function drawXrayTeardown(ctx, w, h, t, bloom, unfold, pal) {
    var cx = w * 0.5;
    var cy = h * 0.5;
    var minS = Math.min(w, h);
    var reveal = Math.max(0.18, unfold * bloom);

    ctx.save();
    // Subtle dark titanium brushed grid
    ctx.strokeStyle = 'rgba(148,163,184,0.06)';
    ctx.lineWidth = 1;
    var step = Math.max(18, Math.round(minS * 0.065));
    for (var gx = step; gx < w; gx += step) {
      ctx.beginPath();
      ctx.moveTo(gx, 0);
      ctx.lineTo(gx, h);
      ctx.stroke();
    }
    for (var gy = step; gy < h; gy += step) {
      ctx.beginPath();
      ctx.moveTo(0, gy);
      ctx.lineTo(w, gy);
      ctx.stroke();
    }

    // Symmetrical left & right PCB board silhouettes & copper coils
    var boardPad = minS * 0.06;
    var halfGap = minS * (0.045 + 0.02 * unfold);
    for (var side = -1; side <= 1; side += 2) {
      var bx = side < 0 ? boardPad : cx + halfGap;
      var bw = Math.max(10, cx - halfGap - boardPad);
      ctx.fillStyle = 'rgba(12, 18, 32, 0.85)';
      ctx.strokeStyle = hexToRgba(pal[1], 0.24 + 0.25 * reveal);
      ctx.lineWidth = Math.max(1.2, minS * 0.003);
      ctx.fillRect(bx, boardPad, bw, h - boardPad * 2);
      ctx.strokeRect(bx, boardPad, bw, h - boardPad * 2);

      // Wireless charging coil / copper ring on right or left sub-module
      var coilX = cx + side * (w * (0.24 + 0.05 * unfold));
      var coilY = side < 0 ? h * 0.68 : h * 0.34;
      var coilR = minS * (0.11 + 0.03 * reveal);
      for (var cr = 0; cr < 5; cr++) {
        ctx.strokeStyle = hexToRgba(pal[1], (0.16 + 0.28 * reveal) * (1 - cr * 0.12));
        ctx.lineWidth = Math.max(1.2, minS * 0.004);
        ctx.beginPath();
        ctx.arc(coilX, coilY, coilR * (0.42 + cr * 0.14), 0, Math.PI * 2);
        ctx.stroke();
      }

      // Corner titanium micro-screws
      var corners = [
        [bx + 14, boardPad + 14],
        [bx + bw - 14, boardPad + 14],
        [bx + 14, h - boardPad - 14],
        [bx + bw - 14, h - boardPad - 14]
      ];
      for (var cIdx = 0; cIdx < corners.length; cIdx++) {
        ctx.fillStyle = 'rgba(203,213,225,0.28)';
        ctx.beginPath();
        ctx.arc(corners[cIdx][0], corners[cIdx][1], Math.max(2, minS * 0.008), 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // Gold PCB circuit traces radiating symmetrically from central hinge bus
    var traceCount = 10;
    for (var ti = 0; ti < traceCount; ti++) {
      var ny = 0.12 + (ti / (traceCount - 1)) * 0.76;
      var ty = h * ny;
      var elbow = w * (0.16 + ((ti * 7) % 5) * 0.045) * reveal;
      var dy = ((ti % 2 === 0 ? 1 : -1) * h * 0.045);

      for (var s = -1; s <= 1; s += 2) {
        var x1 = cx + s * (halfGap * 0.7);
        var x2 = cx + s * elbow;
        var x3 = cx + s * (w * 0.45 * reveal);
        ctx.strokeStyle = hexToRgba(pal[1], 0.22 + 0.38 * reveal);
        ctx.lineWidth = Math.max(1.2, minS * 0.0038);
        ctx.beginPath();
        ctx.moveTo(x1, ty);
        ctx.lineTo(x2, ty);
        ctx.lineTo(x2 + s * minS * 0.03, ty + dy);
        ctx.lineTo(x3, ty + dy);
        ctx.stroke();

        // Solder pad node
        ctx.fillStyle = hexToRgba(pal[1], 0.75 * reveal);
        ctx.beginPath();
        ctx.arc(x3, ty + dy, Math.max(2.2, minS * 0.0075), 0, Math.PI * 2);
        ctx.fill();

        // Neon data pulse traveling along trace
        var pulseP = ((t * (0.65 + (ti % 3) * 0.18) + ti * 0.17) % 1);
        var px, py;
        if (pulseP < 0.45) {
          var sub = pulseP / 0.45;
          px = x1 + (x2 - x1) * sub;
          py = ty;
        } else {
          var sub2 = (pulseP - 0.45) / 0.55;
          px = x2 + (x3 - x2) * sub2;
          py = ty + dy * Math.min(1, sub2 * 3);
        }
        ctx.fillStyle = pal[2];
        ctx.beginPath();
        ctx.arc(px, py, Math.max(2.5, minS * 0.0095), 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // Central mechanical spine + rotating twin hinge gears synced to hingeAngle & time
    var spineW = minS * 0.052;
    var spineGrad = ctx.createLinearGradient(cx - spineW, 0, cx + spineW, 0);
    spineGrad.addColorStop(0, '#090D18');
    spineGrad.addColorStop(0.5, '#1E293B');
    spineGrad.addColorStop(1, '#090D18');
    ctx.fillStyle = spineGrad;
    ctx.fillRect(cx - spineW * 0.5, 0, spineW, h);

    var gearAngle = unfold * Math.PI * 2.2 + t * 0.9;
    var gearR = minS * (0.056 + 0.015 * reveal);
    var gearYs = [h * 0.22, h * 0.78];
    for (var gi = 0; gi < gearYs.length; gi++) {
      var gyPos = gearYs[gi];
      drawGear(ctx, cx - gearR * 0.78, gyPos, gearR, 10, gearAngle, hexToRgba(pal[1], 0.9), 'rgba(30,41,59,0.92)');
      drawGear(ctx, cx + gearR * 0.78, gyPos, gearR, 10, -gearAngle + 0.31, hexToRgba(pal[2], 0.9), 'rgba(15,23,42,0.92)');
    }

    // Abstract Octa-Core Silicon Processor Die at Center (100% original geometric die, zero logos)
    var cpuS = minS * (0.17 + 0.06 * reveal);
    var cpuGlow = ctx.createRadialGradient(cx, cy, 0, cx, cy, cpuS * 1.45);
    cpuGlow.addColorStop(0, hexToRgba(pal[2], 0.55 * reveal));
    cpuGlow.addColorStop(0.5, hexToRgba(pal[1], 0.22 * reveal));
    cpuGlow.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = cpuGlow;
    ctx.beginPath();
    ctx.arc(cx, cy, cpuS * 1.45, 0, Math.PI * 2);
    ctx.fill();

    // CPU pins
    ctx.strokeStyle = hexToRgba(pal[1], 0.85);
    ctx.lineWidth = Math.max(1.5, minS * 0.004);
    for (var pin = -3; pin <= 3; pin++) {
      var off = pin * (cpuS * 0.13);
      ctx.beginPath();
      ctx.moveTo(cx - cpuS * 0.62, cy + off);
      ctx.lineTo(cx + cpuS * 0.62, cy + off);
      ctx.moveTo(cx + off, cy - cpuS * 0.62);
      ctx.lineTo(cx + off, cy + cpuS * 0.62);
      ctx.stroke();
    }
    ctx.fillStyle = '#070B16';
    ctx.strokeStyle = pal[2];
    ctx.lineWidth = Math.max(2, minS * 0.006);
    ctx.fillRect(cx - cpuS * 0.5, cy - cpuS * 0.5, cpuS, cpuS);
    ctx.strokeRect(cx - cpuS * 0.5, cy - cpuS * 0.5, cpuS, cpuS);

    // Inner glowing core diamond
    var corePulse = 0.72 + 0.28 * Math.sin(t * 3.2);
    ctx.fillStyle = hexToRgba(pal[2], 0.88 * corePulse);
    ctx.beginPath();
    ctx.moveTo(cx, cy - cpuS * 0.26);
    ctx.lineTo(cx + cpuS * 0.26, cy);
    ctx.lineTo(cx, cy + cpuS * 0.26);
    ctx.lineTo(cx - cpuS * 0.26, cy);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  /* =========================================================================
   * VIRAL SIGNATURE THEME 2: 사이버 메카닉 콕핏 게이트 (cyber_cockpit)
   * ========================================================================= */
  function drawCyberCockpit(ctx, w, h, t, bloom, unfold, pal) {
    var cx = w * 0.5;
    var cy = h * 0.5;
    var minS = Math.min(w, h);
    var gateOpen = Math.max(0.04, Math.min(1, unfold * bloom));

    ctx.save();
    // 1) Interior Energy Core & Holographic Radar HUD (revealed behind shutter doors)
    var coreR = minS * (0.14 + 0.10 * gateOpen);
    var coreGlow = ctx.createRadialGradient(cx, cy, 0, cx, cy, minS * 0.52);
    coreGlow.addColorStop(0, '#FFFFFF');
    coreGlow.addColorStop(0.16, hexToRgba(pal[1], 0.92));
    coreGlow.addColorStop(0.45, hexToRgba(pal[2], 0.42));
    coreGlow.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = coreGlow;
    ctx.fillRect(0, 0, w, h);

    // Concentric rotating HUD targeting rings
    for (var ring = 1; ring <= 4; ring++) {
      var r = minS * (0.11 + ring * 0.082 * (0.55 + 0.45 * gateOpen));
      var rot = t * (ring % 2 === 0 ? 0.85 : -0.62) + ring;
      ctx.strokeStyle = hexToRgba(ring === 3 ? pal[3] : pal[1], 0.78 - ring * 0.12);
      ctx.lineWidth = Math.max(1.5, minS * (ring === 2 ? 0.007 : 0.0035));
      for (var seg = 0; seg < 4; seg++) {
        var sa = rot + (seg * Math.PI) / 2;
        ctx.beginPath();
        ctx.arc(cx, cy, r, sa, sa + Math.PI * 0.34);
        ctx.stroke();
      }
    }

    // Rotating Hologram Radar Sweep Cone
    var sweepA = t * 1.65;
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(sweepA);
    var sweepGrad = ctx.createLinearGradient(0, 0, minS * 0.38, 0);
    sweepGrad.addColorStop(0, hexToRgba(pal[1], 0.55));
    sweepGrad.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = sweepGrad;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.arc(0, 0, minS * 0.38, -0.35, 0.35);
    ctx.closePath();
    ctx.fill();
    ctx.restore();

    // Telemetry audio/reactor waveform bars on left & right HUD wings
    ctx.fillStyle = hexToRgba(pal[1], 0.75 * gateOpen);
    for (var b = 0; b < 10; b++) {
      var bh = minS * (0.025 + 0.055 * (0.5 + 0.5 * Math.sin(t * 4.5 + b * 0.75)));
      var bxL = cx - minS * 0.36 + b * (minS * 0.016);
      var bxR = cx + minS * 0.36 - b * (minS * 0.016);
      ctx.fillRect(bxL, h * 0.76 - bh, minS * 0.009, bh);
      ctx.fillRect(bxR, h * 0.76 - bh, minS * 0.009, bh);
    }

    // Central hexagonal energy core
    ctx.strokeStyle = '#FFFFFF';
    ctx.lineWidth = Math.max(2, minS * 0.006);
    ctx.beginPath();
    for (var hIdx = 0; hIdx < 6; hIdx++) {
      var ha = (hIdx * Math.PI) / 3 + t * 0.4;
      var hx = cx + Math.cos(ha) * coreR * 0.52;
      var hy = cy + Math.sin(ha) * coreR * 0.52;
      if (hIdx === 0) ctx.moveTo(hx, hy);
      else ctx.lineTo(hx, hy);
    }
    ctx.closePath();
    ctx.stroke();

    // 2) Twin Mechanical Shutter Gates sliding open left & right based on hingeAngle!
    var slideOffset = (w * 0.44) * gateOpen;
    var leftEdge = cx - slideOffset;
    var rightEdge = cx + slideOffset;
    var notch = minS * 0.06;

    // Left armored door
    ctx.fillStyle = '#0A1020';
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(leftEdge, 0);
    ctx.lineTo(leftEdge - notch, cy - notch * 1.4);
    ctx.lineTo(leftEdge, cy);
    ctx.lineTo(leftEdge - notch, cy + notch * 1.4);
    ctx.lineTo(leftEdge, h);
    ctx.lineTo(0, h);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = pal[1];
    ctx.lineWidth = Math.max(2, minS * 0.007);
    ctx.stroke();

    // Right armored door
    ctx.beginPath();
    ctx.moveTo(w, 0);
    ctx.lineTo(rightEdge, 0);
    ctx.lineTo(rightEdge + notch, cy - notch * 1.4);
    ctx.lineTo(rightEdge, cy);
    ctx.lineTo(rightEdge + notch, cy + notch * 1.4);
    ctx.lineTo(rightEdge, h);
    ctx.lineTo(w, h);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = pal[3];
    ctx.stroke();

    // Caution light ticks along door edges
    ctx.fillStyle = pal[3];
    for (var k = 0; k < 5; k++) {
      var ky = h * (0.14 + k * 0.18);
      ctx.fillRect(Math.max(0, leftEdge - minS * 0.032), ky, minS * 0.016, minS * 0.04);
      ctx.fillRect(Math.min(w - minS * 0.016, rightEdge + minS * 0.016), ky, minS * 0.016, minS * 0.04);
    }
    ctx.restore();
  }

  /* =========================================================================
   * VIRAL SIGNATURE THEME 3: 한국 자개·달빛 나전 (najeon_moonlight)
   * ========================================================================= */
  function drawCraneSilhouette(ctx, x, y, scale, wingPhase, color) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(scale, scale);
    ctx.fillStyle = color;
    ctx.strokeStyle = color;
    ctx.lineWidth = 2.4;
    ctx.lineCap = 'round';
    var flap = Math.sin(wingPhase) * 9;
    ctx.beginPath();
    ctx.moveTo(-24, -6 + flap);
    ctx.quadraticCurveTo(-8, -16 + flap * 0.4, 0, 0);
    ctx.quadraticCurveTo(10, -14 - flap * 0.4, 24, -4 - flap);
    ctx.quadraticCurveTo(10, 4, 0, 4);
    ctx.quadraticCurveTo(-10, 4, -24, -6 + flap);
    ctx.fill();
    // Slender neck & tail
    ctx.beginPath();
    ctx.moveTo(0, 1);
    ctx.lineTo(15, -10);
    ctx.moveTo(-2, 3);
    ctx.lineTo(-15, 11);
    ctx.stroke();
    ctx.restore();
  }

  function drawNajeonMoonlight(ctx, w, h, t, bloom, unfold, pal) {
    var cx = w * 0.5;
    var cy = h * 0.5;
    var minS = Math.min(w, h);
    var fanOpen = 0.28 + 0.72 * unfold * bloom;

    ctx.save();
    // Black lacquer (`흑칠`) base with subtle pearl sheen
    var lacquer = ctx.createRadialGradient(cx, h * 0.34, 0, cx, h * 0.45, Math.max(w, h) * 0.72);
    lacquer.addColorStop(0, '#101424');
    lacquer.addColorStop(0.55, '#070812');
    lacquer.addColorStop(1, '#020205');
    ctx.fillStyle = lacquer;
    ctx.fillRect(0, 0, w, h);

    // Luminous Full Moon behind pearl mist
    var moonY = h * 0.32;
    var moonR = minS * (0.14 + 0.04 * fanOpen);
    var moonHalo = ctx.createRadialGradient(cx, moonY, moonR * 0.3, cx, moonY, moonR * 2.5);
    moonHalo.addColorStop(0, 'rgba(255, 250, 232, 0.92)');
    moonHalo.addColorStop(0.32, hexToRgba(pal[1], 0.32));
    moonHalo.addColorStop(0.65, hexToRgba(pal[2], 0.16));
    moonHalo.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = moonHalo;
    ctx.beginPath();
    ctx.arc(cx, moonY, moonR * 2.5, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#FFFBEB';
    ctx.beginPath();
    ctx.arc(cx, moonY, moonR * 0.72, 0, Math.PI * 2);
    ctx.fill();

    // Iridescent Mother-of-Pearl Folding Fan Ribs opening from bottom hinge!
    var fanPivotY = h * 0.88;
    var ribCount = 13;
    var maxSpan = Math.PI * (0.28 + 0.58 * fanOpen);
    for (var i = 0; i < ribCount; i++) {
      var frac = ribCount === 1 ? 0.5 : i / (ribCount - 1);
      var ang = -Math.PI * 0.5 + (frac - 0.5) * maxSpan;
      var ribLen = Math.min(w, h) * (0.48 + 0.16 * fanOpen);
      var ex = cx + Math.cos(ang) * ribLen;
      var ey = fanPivotY + Math.sin(ang) * ribLen;

      var shimmer = 0.55 + 0.45 * Math.sin(t * 1.4 + i * 0.65);
      var colA = pal[1 + (i % 3)];
      var colB = pal[1 + ((i + 1) % 3)];
      var rg = ctx.createLinearGradient(cx, fanPivotY, ex, ey);
      rg.addColorStop(0, hexToRgba(colA, 0.12));
      rg.addColorStop(0.55, hexToRgba(colA, 0.42 * shimmer));
      rg.addColorStop(1, hexToRgba(colB, 0.78 * shimmer));

      ctx.strokeStyle = rg;
      ctx.lineWidth = Math.max(2, minS * 0.011);
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(cx, fanPivotY);
      ctx.lineTo(ex, ey);
      ctx.stroke();

      // Pearl inlay flower dot at rib tip
      ctx.fillStyle = hexToRgba(colB, 0.9 * shimmer);
      ctx.beginPath();
      ctx.arc(ex, ey, Math.max(2.5, minS * 0.01), 0, Math.PI * 2);
      ctx.fill();
    }

    // Mother-of-pearl concentric ocean wave arcs (자개 파도)
    for (var wv = 0; wv < 4; wv++) {
      var wy = h * (0.66 + wv * 0.075);
      var waveGrad = ctx.createLinearGradient(0, wy, w, wy);
      waveGrad.addColorStop(0, hexToRgba(pal[1], 0.65));
      waveGrad.addColorStop(0.35, hexToRgba(pal[2], 0.85));
      waveGrad.addColorStop(0.7, hexToRgba(pal[3], 0.85));
      waveGrad.addColorStop(1, hexToRgba(pal[1], 0.65));

      ctx.strokeStyle = waveGrad;
      ctx.lineWidth = Math.max(2, minS * 0.0075);
      ctx.beginPath();
      for (var s = 0; s <= 32; s++) {
        var nx = s / 32;
        var px = nx * w;
        var py = wy + Math.sin(nx * 8.5 + t * (0.9 + wv * 0.15) + wv) * (minS * 0.025 * fanOpen);
        if (s === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();
    }

    // Graceful Korean cranes gliding symmetrically across the moonlit sky
    var craneShift = Math.sin(t * 0.65) * w * 0.05;
    drawCraneSilhouette(ctx, cx - w * (0.14 + 0.12 * fanOpen) + craneShift, h * 0.38, minS * 0.0022, t * 3.1, '#E0F2FE');
    drawCraneSilhouette(ctx, cx + w * (0.16 + 0.10 * fanOpen) - craneShift, h * 0.29, minS * 0.0018, t * 3.1 + 1.4, '#F5D0FE');

    // Floating iridescent pearl dust motes
    for (var d = 0; d < 22; d++) {
      var dx = (((d * 73) % 100) / 100) * w;
      var dy = (((d * 41 + t * 14) % 100) / 100) * h;
      var da = 0.25 + 0.65 * (0.5 + 0.5 * Math.sin(t * 2.4 + d));
      ctx.fillStyle = hexToRgba(pal[1 + (d % 3)], da);
      ctx.beginPath();
      ctx.arc(dx, dy, Math.max(1.4, minS * 0.0042), 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  /* =========================================================================
   * VIRAL SIGNATURE THEME 4: 레트로 픽셀 듀얼 월드 (retro_pixel_world)
   * ========================================================================= */
  function drawRetroPixelWorld(ctx, w, h, t, bloom, unfold, pal) {
    var cx = w * 0.5;
    var minS = Math.min(w, h);
    var px = Math.max(4, Math.round(minS * 0.018)); // crisp pixel grid unit
    var horizonY = Math.round((h * 0.64) / px) * px;

    ctx.save();
    // 8-bit stepped twilight sky bands
    var bands = ['#0A0520', '#180B3B', '#2E1159', '#5A1B6E', '#9D2A6B'];
    var bandH = Math.ceil(horizonY / bands.length);
    for (var bi = 0; bi < bands.length; bi++) {
      ctx.fillStyle = bands[bi];
      ctx.fillRect(0, bi * bandH, w, bandH + 1);
    }

    // Pixelated retro sun / moon
    var sunR = Math.round((minS * (0.13 + 0.05 * unfold * bloom)) / px) * px;
    var sunY = horizonY - sunR * 0.55;
    for (var sy = -sunR; sy <= sunR; sy += px) {
      var span = Math.floor(Math.sqrt(Math.max(0, sunR * sunR - sy * sy)) / px) * px;
      ctx.fillStyle = sy < 0 ? pal[3] : pal[1];
      ctx.fillRect(Math.round((cx - span) / px) * px, Math.round((sunY + sy) / px) * px, span * 2, px);
    }

    // Twinkling pixel stars & shooting star
    for (var st = 0; st < 28; st++) {
      var sx = Math.floor((((st * 97) % 100) / 100) * w / px) * px;
      var sy2 = Math.floor((((st * 43) % 45) / 100) * h / px) * px;
      var on = Math.sin(t * 3.5 + st * 1.7) > -0.2;
      if (on) {
        ctx.fillStyle = st % 3 === 0 ? pal[2] : '#FFFFFF';
        ctx.fillRect(sx, sy2, px, px);
      }
    }

    // Shooting pixel comet across unfolded panorama
    var cometP = (t * 0.42) % 1;
    var cometX = Math.floor((cometP * w) / px) * px;
    var cometY = Math.floor((h * 0.16 + cometP * h * 0.14) / px) * px;
    for (var ct = 0; ct < 5; ct++) {
      ctx.fillStyle = hexToRgba(pal[3], 1 - ct * 0.18);
      ctx.fillRect(cometX - ct * px, cometY - Math.floor(ct * 0.5) * px, px, px);
    }

    // 8-bit Neon Pixel City Skyline Panorama (expands wider as screen unfolds!)
    var cols = Math.ceil(w / (px * 4)) + 1;
    for (var c = 0; c < cols; c++) {
      var bW = px * 4;
      var bX = c * bW;
      var distC = Math.abs((bX + bW * 0.5 - cx) / Math.max(1, w * 0.5));
      var bBlocks = 3 + ((c * 13 + 5) % 8) + Math.round((1 - distC) * 4 * unfold);
      var bH = bBlocks * px * 2;
      var bTop = horizonY - bH;

      ctx.fillStyle = '#0A0D1E';
      ctx.fillRect(bX, bTop, bW - px * 0.3, bH + h - horizonY);
      ctx.fillStyle = hexToRgba(c % 2 === 0 ? pal[2] : pal[1], 0.55);
      ctx.fillRect(bX, bTop, bW - px * 0.3, px * 0.5);

      // Lit pixel windows
      for (var wy = bTop + px; wy < horizonY - px; wy += px * 2) {
        for (var wx = bX + px * 0.5; wx < bX + bW - px * 1.2; wx += px * 1.5) {
          var lit = ((c * 7 + Math.floor(wy / px) * 11 + Math.floor(t * 0.6)) % 5) !== 0;
          if (lit) {
            ctx.fillStyle = ((c + Math.floor(wy / px)) % 3 === 0) ? pal[3] : pal[2];
            ctx.fillRect(wx, wy, px * 0.85, px * 0.9);
          }
        }
      }
    }

    // Water pixel reflection below horizon
    ctx.fillStyle = '#070818';
    ctx.fillRect(0, horizonY, w, h - horizonY);
    for (var rw = 0; rw < 14; rw++) {
      var ry = horizonY + rw * px * 1.6;
      var shift = Math.round(Math.sin(t * 2.2 + rw) * px * 2);
      ctx.fillStyle = hexToRgba(rw % 2 === 0 ? pal[1] : pal[2], 0.45 - rw * 0.025);
      ctx.fillRect(cx - sunR * (1 - rw * 0.05) + shift, ry, sunR * 2 * (1 - rw * 0.05), px * 0.7);
    }

    // Cover-mode retro handheld D-pad / pixel badge hint when folded
    if (unfold < 0.45) {
      var badgeAlpha = (0.45 - unfold) / 0.45;
      ctx.fillStyle = hexToRgba('#0F172A', 0.82 * badgeAlpha);
      ctx.strokeStyle = hexToRgba(pal[2], 0.9 * badgeAlpha);
      ctx.lineWidth = 2;
      var bw2 = minS * 0.54;
      var bh2 = minS * 0.18;
      ctx.fillRect(cx - bw2 * 0.5, h * 0.74, bw2, bh2);
      ctx.strokeRect(cx - bw2 * 0.5, h * 0.74, bw2, bh2);
      // Pixel heart & D-pad dots
      ctx.fillStyle = hexToRgba(pal[1], badgeAlpha);
      ctx.fillRect(cx - bw2 * 0.34, h * 0.74 + bh2 * 0.4, px * 2.2, px * 0.9);
      ctx.fillRect(cx - bw2 * 0.34 + px * 0.65, h * 0.74 + bh2 * 0.4 - px * 0.65, px * 0.9, px * 2.2);
      ctx.fillStyle = hexToRgba(pal[3], badgeAlpha);
      ctx.fillRect(cx + bw2 * 0.16, h * 0.74 + bh2 * 0.42, px, px);
      ctx.fillRect(cx + bw2 * 0.28, h * 0.74 + bh2 * 0.32, px, px);
    }
    ctx.restore();
  }

  /* =========================================================================
   * VIRAL SIGNATURE THEME 5: 별이 빛나는 소용돌이 밤 (starry_swirl_pd)
   * ========================================================================= */
  function drawStarrySwirl(ctx, w, h, t, bloom, spread, pal) {
    var cx = w * 0.5;
    var cy = h * 0.42;
    var minS = Math.min(w, h);

    ctx.save();
    // Deep cobalt oil-paint sky gradient
    var sky = ctx.createLinearGradient(0, 0, 0, h);
    sky.addColorStop(0, pal[0]);
    sky.addColorStop(0.65, '#102A63');
    sky.addColorStop(1, '#050B18');
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, w, h);

    // Procedural swirling brushstroke ribbons (Van Gogh public-domain night sky inspiration)
    var swirlCenters = [
      { x: cx - w * 0.18 * spread, y: cy - h * 0.04, r: minS * 0.26, dir: 1 },
      { x: cx + w * 0.18 * spread, y: cy + h * 0.05, r: minS * 0.22, dir: -1 },
      { x: cx, y: cy - h * 0.14, r: minS * 0.19, dir: 1 }
    ];

    ctx.lineCap = 'round';
    for (var sc = 0; sc < swirlCenters.length; sc++) {
      var c = swirlCenters[sc];
      for (var arm = 0; arm < 3; arm++) {
        var baseA = t * 0.55 * c.dir + (arm * Math.PI * 2) / 3;
        for (var seg = 0; seg < 16; seg++) {
          var p = seg / 16;
          var a1 = baseA + p * Math.PI * 2.2 * c.dir;
          var a2 = a1 + 0.22 * c.dir;
          var r = c.r * (0.2 + p * 0.95) * bloom;
          ctx.strokeStyle = hexToRgba(seg % 3 === 0 ? pal[2] : (seg % 2 === 0 ? pal[3] : pal[1]), 0.65 * (1 - p * 0.35));
          ctx.lineWidth = Math.max(2.2, minS * (0.015 - p * 0.006));
          ctx.beginPath();
          ctx.arc(c.x, c.y, Math.max(2, r), Math.min(a1, a2), Math.max(a1, a2));
          ctx.stroke();
        }
      }
    }

    // Glowing golden swirling stars & crescent moon
    var stars = [
      [0.2, 0.22, 0.06],
      [0.46, 0.18, 0.052],
      [0.78, 0.24, 0.085],
      [0.32, 0.44, 0.045],
      [0.64, 0.40, 0.05]
    ];
    for (var si = 0; si < stars.length; si++) {
      var sx = w * stars[si][0];
      var sy = h * stars[si][1];
      var sr = minS * stars[si][2] * bloom;
      var halo = ctx.createRadialGradient(sx, sy, 0, sx, sy, sr * 1.9);
      halo.addColorStop(0, '#FEF9C3');
      halo.addColorStop(0.38, hexToRgba(pal[2], 0.72));
      halo.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = halo;
      ctx.beginPath();
      ctx.arc(sx, sy, sr * 1.9, 0, Math.PI * 2);
      ctx.fill();

      // Dashed painterly ring around each star
      ctx.strokeStyle = hexToRgba(pal[2], 0.78);
      ctx.lineWidth = Math.max(1.8, minS * 0.006);
      for (var d = 0; d < 6; d++) {
        var da = t * 0.7 + (d * Math.PI) / 3;
        ctx.beginPath();
        ctx.arc(sx, sy, sr * 0.95, da, da + 0.32);
        ctx.stroke();
      }
    }

    // Rolling dark cypress & village hill silhouette at bottom
    ctx.fillStyle = '#040812';
    ctx.beginPath();
    ctx.moveTo(0, h);
    ctx.lineTo(0, h * 0.76);
    ctx.quadraticCurveTo(w * 0.25, h * 0.68, w * 0.5, h * 0.75);
    ctx.quadraticCurveTo(w * 0.78, h * 0.82, w, h * 0.72);
    ctx.lineTo(w, h);
    ctx.closePath();
    ctx.fill();

    // Tall flame-like cypress silhouette on left
    ctx.fillStyle = '#02050B';
    ctx.beginPath();
    ctx.moveTo(w * 0.14, h);
    ctx.quadraticCurveTo(w * 0.08, h * 0.62, w * 0.17, h * 0.38);
    ctx.quadraticCurveTo(w * 0.23, h * 0.62, w * 0.22, h);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  /* =========================================================================
   * VIRAL SIGNATURE THEME 6: 로파이 비 오는 창가 (lofi_rain_window)
   * ========================================================================= */
  function drawLofiRainWindow(ctx, w, h, t, bloom, unfold, pal) {
    var minS = Math.min(w, h);
    ctx.save();
    // Warm blurred midnight city bokeh outside the window
    var nightBg = ctx.createLinearGradient(0, 0, 0, h);
    nightBg.addColorStop(0, pal[0]);
    nightBg.addColorStop(0.65, '#12192E');
    nightBg.addColorStop(1, '#080A14');
    ctx.fillStyle = nightBg;
    ctx.fillRect(0, 0, w, h);

    // Distant city block silhouettes
    ctx.fillStyle = '#090D1A';
    var bCount = 9;
    for (var b = 0; b < bCount; b++) {
      var bw = w / bCount + 4;
      var bh = h * (0.28 + ((b * 29) % 14) * 0.02);
      ctx.fillRect(b * (w / bCount), h - bh, bw, bh);
    }

    // Soft glowing street/cafe bokeh circles
    ctx.globalCompositeOperation = 'screen';
    for (var bk = 0; bk < 18; bk++) {
      var bx = (((bk * 79) % 100) / 100) * w;
      var by = h * (0.30 + (((bk * 43) % 58) / 100));
      var br = minS * (0.04 + (bk % 4) * 0.022) * bloom;
      var col = pal[1 + (bk % 3)];
      var pulse = 0.72 + 0.28 * Math.sin(t * 1.4 + bk);
      var bg = ctx.createRadialGradient(bx, by, 0, bx, by, Math.max(1, br));
      bg.addColorStop(0, hexToRgba(col, 0.65 * pulse));
      bg.addColorStop(0.6, hexToRgba(col, 0.22 * pulse));
      bg.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = bg;
      ctx.beginPath();
      ctx.arc(bx, by, Math.max(1, br), 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalCompositeOperation = 'source-over';

    // Sliding glistening glass raindrops & streaks
    ctx.lineCap = 'round';
    for (var r = 0; r < 34; r++) {
      var rx = (((r * 61 + 11) % 100) / 100) * w;
      var speedR = 52 + (r % 5) * 26;
      var ry = (((t * speedR) + r * 87) % (h + 100)) - 50;
      var trail = minS * (0.04 + (r % 3) * 0.028);
      ctx.strokeStyle = 'rgba(226, 232, 240, 0.24)';
      ctx.lineWidth = Math.max(1.2, minS * 0.003);
      ctx.beginPath();
      ctx.moveTo(rx, ry - trail);
      ctx.lineTo(rx, ry);
      ctx.stroke();

      // Refracted droplet bead
      ctx.fillStyle = hexToRgba(r % 2 === 0 ? pal[1] : pal[2], 0.62);
      ctx.beginPath();
      ctx.arc(rx, ry, Math.max(2, minS * (0.0055 + (r % 3) * 0.002)), 0, Math.PI * 2);
      ctx.fill();
    }

    // Minimalist cozy dark window mullion frame (widens gracefully when unfolded)
    var frameW = Math.max(8, minS * 0.024);
    ctx.fillStyle = 'rgba(6, 9, 18, 0.86)';
    ctx.fillRect(0, 0, w, frameW);
    ctx.fillRect(0, h - frameW * 1.4, w, frameW * 1.4);
    ctx.fillRect(0, 0, frameW, h);
    ctx.fillRect(w - frameW, 0, frameW, h);
    // Horizontal windowsill crossbar
    ctx.fillRect(0, h * 0.68, w, frameW * 0.65);
    if (unfold > 0.45) {
      ctx.fillStyle = 'rgba(6, 9, 18, 0.58)';
      ctx.fillRect(w * 0.5 - frameW * 0.25, 0, frameW * 0.5, h);
    }
    ctx.restore();
  }

  /* =========================================================================
   * VIRAL SIGNATURE THEME 7 + CLASSIC FAVORITES
   * ========================================================================= */
  function drawNeonKoiPond(ctx, w, h, t, bloom, spread, pal) {
    var cx = w * 0.5;
    var cy = h * 0.5;
    var minS = Math.min(w, h);
    ctx.save();
    var pond = ctx.createRadialGradient(cx, cy, 0, cx, cy, Math.max(w, h) * 0.65);
    pond.addColorStop(0, hexToRgba(pal[1], 0.42));
    pond.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = pond;
    ctx.fillRect(0, 0, w, h);

    for (var r = 0; r < 5; r++) {
      var phase = (t * 0.32 + r * 0.2) % 1;
      var rad = minS * (0.07 + phase * 0.56 * (0.62 + 0.38 * spread));
      ctx.strokeStyle = hexToRgba(pal[1], (1 - phase) * 0.62);
      ctx.lineWidth = Math.max(1.5, minS * 0.004);
      ctx.beginPath();
      ctx.arc(cx, cy, rad, 0, Math.PI * 2);
      ctx.stroke();
    }

    var ox = w * (0.24 + 0.14 * spread) * bloom;
    var oy = h * 0.22 * bloom;
    for (var k = 0; k < 2; k++) {
      var baseA = t * 0.72 + (k === 0 ? 0 : Math.PI);
      var fishColor = k === 0 ? pal[2] : pal[3];
      var hx = cx + Math.cos(baseA) * ox;
      var hy = cy + Math.sin(baseA) * oy;
      var glow = ctx.createRadialGradient(hx, hy, 0, hx, hy, minS * 0.16);
      glow.addColorStop(0, hexToRgba(fishColor, 0.45));
      glow.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(hx, hy, minS * 0.16, 0, Math.PI * 2);
      ctx.fill();

      for (var s = 0; s < 12; s++) {
        var a = baseA - s * 0.095;
        var sway = Math.sin(t * 4.8 - s * 0.55) * (s * minS * 0.003);
        var px = cx + Math.cos(a) * ox + sway;
        var py = cy + Math.sin(a) * oy;
        var radSeg = Math.max(2, minS * (0.036 - s * 0.0024));
        ctx.fillStyle = hexToRgba(fishColor, 0.94 - s * 0.065);
        ctx.beginPath();
        ctx.arc(px, py, radSeg, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    ctx.restore();
  }

  function drawAuroraFold(ctx, w, h, t, bloom, spread, pal) {
    ctx.save();
    ctx.globalCompositeOperation = 'screen';
    for (var b = 0; b < 4; b++) {
      var yBase = h * (0.24 + b * 0.15);
      var amp = h * (0.065 + 0.045 * spread);
      ctx.beginPath();
      ctx.moveTo(0, h);
      var steps = 36;
      for (var i = 0; i <= steps; i++) {
        var nx = i / steps;
        var x = nx * w;
        var distC = Math.abs(nx - 0.5) * 2;
        var w1 = Math.sin(nx * 5.2 + t * (0.85 + b * 0.2) + b * 1.3);
        var w2 = Math.cos(nx * 9.6 - t * 0.6 + b * 0.9);
        var y = yBase + (w1 * amp + w2 * amp * 0.32) * (1 - distC * 0.22 * (1 - spread));
        ctx.lineTo(x, y);
      }
      ctx.lineTo(w, h);
      ctx.closePath();
      var g = ctx.createLinearGradient(0, yBase - amp * 1.4, w, yBase + h * 0.38);
      g.addColorStop(0, hexToRgba(pal[1 + (b % 3)], 0.52 - b * 0.07));
      g.addColorStop(0.55, hexToRgba(pal[1 + ((b + 1) % 3)], 0.24));
      g.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = g;
      ctx.fill();
    }
    var aura = ctx.createRadialGradient(w * 0.5, h * 0.44, 0, w * 0.5, h * 0.44, Math.max(w, h) * 0.52 * bloom);
    aura.addColorStop(0, hexToRgba(pal[2], 0.42));
    aura.addColorStop(0.5, hexToRgba(pal[3], 0.18));
    aura.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = aura;
    ctx.fillRect(0, 0, w, h);
    ctx.restore();
  }

  function drawPrismHinge(ctx, w, h, t, bloom, spread, pal) {
    var cx = w * 0.5;
    var cy = h * 0.5;
    ctx.save();
    ctx.globalCompositeOperation = 'screen';
    var rays = 16;
    for (var i = 0; i < rays; i++) {
      var side = i % 2 === 0 ? 1 : -1;
      var idx = Math.floor(i / 2);
      var angle = (idx - 3.5) * 0.18 + Math.sin(t * 0.8 + i * 0.7) * 0.08;
      var reach = w * (0.42 + 0.58 * spread) * bloom;
      var ex = cx + side * reach;
      var ey = cy + Math.tan(angle) * reach * 0.75;
      var col = pal[1 + (i % 3)];
      var lg = ctx.createLinearGradient(cx, cy, ex, ey);
      lg.addColorStop(0, hexToRgba(col, 0.88));
      lg.addColorStop(0.55, hexToRgba(pal[1 + ((i + 1) % 3)], 0.35));
      lg.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.strokeStyle = lg;
      ctx.lineWidth = Math.max(2, w * 0.022 * (1 - idx * 0.07));
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(ex, ey);
      ctx.stroke();
    }
    var beamW = Math.max(8, w * 0.06);
    var beam = ctx.createLinearGradient(cx - beamW, 0, cx + beamW, 0);
    beam.addColorStop(0, 'rgba(255,255,255,0)');
    beam.addColorStop(0.35, hexToRgba(pal[1], 0.75));
    beam.addColorStop(0.5, 'rgba(255,255,255,0.95)');
    beam.addColorStop(0.65, hexToRgba(pal[3], 0.75));
    beam.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = beam;
    ctx.fillRect(cx - beamW, 0, beamW * 2, h);
    ctx.restore();
  }

  function drawCyberGrid(ctx, w, h, t, bloom, spread, pal) {
    var horizonY = h * 0.47;
    var cx = w * 0.5;
    var minS = Math.min(w, h);
    ctx.save();
    var skyGlow = ctx.createRadialGradient(cx, horizonY, 0, cx, horizonY, w * 0.7);
    skyGlow.addColorStop(0, hexToRgba(pal[3], 0.45));
    skyGlow.addColorStop(0.5, hexToRgba(pal[1], 0.18));
    skyGlow.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = skyGlow;
    ctx.fillRect(0, 0, w, horizonY + h * 0.1);

    var sunR = minS * (0.16 + 0.08 * spread) * bloom;
    var sunY = horizonY - sunR * 0.25;
    ctx.save();
    ctx.beginPath();
    ctx.arc(cx, sunY, Math.max(1, sunR), 0, Math.PI * 2);
    ctx.clip();
    var sunGrad = ctx.createLinearGradient(cx, sunY - sunR, cx, sunY + sunR);
    sunGrad.addColorStop(0, '#FFF5B8');
    sunGrad.addColorStop(0.45, pal[1]);
    sunGrad.addColorStop(1, pal[3]);
    ctx.fillStyle = sunGrad;
    ctx.fillRect(cx - sunR, sunY - sunR, sunR * 2, sunR * 2);
    ctx.fillStyle = pal[0];
    for (var stripe = 0; stripe < 5; stripe++) {
      var sy = sunY + sunR * (0.12 + stripe * 0.17);
      ctx.fillRect(cx - sunR, sy, sunR * 2, sunR * (0.03 + stripe * 0.012));
    }
    ctx.restore();

    ctx.strokeStyle = pal[2];
    ctx.lineWidth = Math.max(1.5, minS * 0.004);
    ctx.beginPath();
    ctx.moveTo(0, horizonY);
    ctx.lineTo(w, horizonY);
    ctx.stroke();

    ctx.strokeStyle = hexToRgba(pal[2], 0.65);
    ctx.lineWidth = Math.max(1.2, minS * 0.0025);
    for (var c = -12; c <= 12; c++) {
      var tx = cx + c * (w * 0.052);
      var bx = cx + c * (w * (0.15 + 0.16 * spread));
      ctx.beginPath();
      ctx.moveTo(tx, horizonY);
      ctx.lineTo(bx, h);
      ctx.stroke();
    }
    for (var row = 0; row < 13; row++) {
      var p = ((row / 13) + t * 0.24) % 1;
      var y = horizonY + p * p * (h - horizonY);
      ctx.strokeStyle = hexToRgba(pal[1], 0.22 + p * 0.72);
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
      ctx.stroke();
    }
    ctx.restore();
  }

  function drawLiquidObsidian(ctx, w, h, t, bloom, spread, pal) {
    var cx = w * 0.5;
    var cy = h * 0.5;
    var minS = Math.min(w, h);
    ctx.save();
    for (var i = 0; i < 7; i++) {
      var ph = t * 0.58 + i * 0.92;
      var ox = cx + Math.cos(ph) * w * (0.26 * spread);
      var oy = cy + Math.sin(ph * 0.85) * h * 0.27;
      var rad = minS * (0.22 + 0.07 * Math.sin(ph * 1.3)) * bloom;
      var grad = ctx.createRadialGradient(ox - rad * 0.28, oy - rad * 0.28, rad * 0.06, ox, oy, Math.max(1, rad));
      grad.addColorStop(0, hexToRgba(pal[2], 0.88));
      grad.addColorStop(0.35, hexToRgba(pal[1], 0.55));
      grad.addColorStop(0.72, hexToRgba(pal[3], 0.22));
      grad.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(ox, oy, Math.max(1, rad), 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.strokeStyle = hexToRgba(pal[2], 0.52);
    ctx.lineWidth = Math.max(1.5, minS * 0.004);
    ctx.beginPath();
    for (var x = 0; x <= 32; x++) {
      var nx = x / 32;
      var py = cy + Math.sin(nx * 6 + t * 1.1) * h * 0.14 * spread;
      if (x === 0) ctx.moveTo(0, py);
      else ctx.lineTo(nx * w, py);
    }
    ctx.stroke();
    ctx.restore();
  }

  function drawCherryBreeze(ctx, w, h, t, bloom, spread, pal) {
    var cx = w * 0.5;
    var cy = h * 0.5;
    var minS = Math.min(w, h);
    ctx.save();
    var glow = ctx.createRadialGradient(cx, cy * 0.85, 0, cx, cy, Math.max(w, h) * 0.65);
    glow.addColorStop(0, hexToRgba(pal[2], 0.34));
    glow.addColorStop(0.55, hexToRgba(pal[1], 0.12));
    glow.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, w, h);

    for (var i = 0; i < 38; i++) {
      var progress = ((t * (0.12 + (i % 5) * 0.022)) + i / 38) % 1;
      var swirl = Math.sin(t * 1.25 + i * 1.7) * w * 0.17 * spread * bloom;
      var px = (((i * 97) % 100) / 100) * w + swirl;
      var py = progress * (h + 60) - 30;
      var sz = minS * (0.014 + (i % 4) * 0.0045);
      ctx.save();
      ctx.translate(px, py);
      ctx.rotate((t * 0.9 + i * 0.7) % (Math.PI * 2));
      ctx.fillStyle = hexToRgba(pal[1 + (i % 3)], 0.82);
      ctx.beginPath();
      ctx.ellipse(0, 0, sz, sz * 0.52, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
    ctx.restore();
  }

  function drawCosmicOrbit(ctx, w, h, t, bloom, spread, pal) {
    var cx = w * 0.5;
    var cy = h * 0.5;
    var minS = Math.min(w, h);
    ctx.save();
    var neb = ctx.createRadialGradient(cx, cy, 0, cx, cy, Math.max(w, h) * 0.6);
    neb.addColorStop(0, hexToRgba(pal[1], 0.42));
    neb.addColorStop(0.45, hexToRgba(pal[3], 0.18));
    neb.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = neb;
    ctx.fillRect(0, 0, w, h);

    for (var s = 0; s < 56; s++) {
      var sx = (((s * 137) % 1000) / 1000) * w;
      var sy = (((s * 293) % 1000) / 1000) * h;
      var tw = 0.35 + 0.65 * (0.5 + 0.5 * Math.sin(t * 2.2 + s));
      ctx.fillStyle = hexToRgba('#FFFFFF', tw);
      ctx.beginPath();
      ctx.arc(sx, sy, s % 4 === 0 ? 2.2 : 1.2, 0, Math.PI * 2);
      ctx.fill();
    }

    for (var ring = 1; ring <= 3; ring++) {
      var rx = w * (0.16 + ring * 0.115 * spread) * bloom;
      var ry = rx * 0.4;
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate((-18 + ring * 9) * (Math.PI / 180));
      ctx.strokeStyle = hexToRgba(pal[1 + (ring % 3)], 0.62);
      ctx.lineWidth = Math.max(1.5, minS * 0.0035);
      ctx.beginPath();
      ctx.ellipse(0, 0, Math.max(1, rx), Math.max(1, ry), 0, 0, Math.PI * 2);
      ctx.stroke();
      var ang = t * (0.95 / ring) + ring * 2.1;
      ctx.fillStyle = pal[1 + (ring % 3)];
      ctx.beginPath();
      ctx.arc(Math.cos(ang) * rx, Math.sin(ang) * ry, minS * (0.013 + ring * 0.003), 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    var coreR = minS * 0.11 * bloom;
    var core = ctx.createRadialGradient(cx - coreR * 0.3, cy - coreR * 0.3, 0, cx, cy, Math.max(1, coreR));
    core.addColorStop(0, '#FFFFFF');
    core.addColorStop(0.35, pal[2]);
    core.addColorStop(1, pal[1]);
    ctx.fillStyle = core;
    ctx.beginPath();
    ctx.arc(cx, cy, Math.max(1, coreR), 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function drawGlassRipples(ctx, w, h, t, bloom, spread, pal) {
    var minS = Math.min(w, h);
    ctx.save();
    for (var i = 0; i < 8; i++) {
      var a = t * 0.52 + i * 0.85;
      var gx = w * 0.5 + Math.cos(a) * w * 0.31 * spread;
      var gy = h * 0.5 + Math.sin(a * 1.15) * h * 0.28;
      var r = minS * (0.12 + (i % 3) * 0.05) * bloom;
      var g = ctx.createRadialGradient(gx - r * 0.32, gy - r * 0.32, r * 0.05, gx, gy, Math.max(1, r));
      g.addColorStop(0, 'rgba(255,255,255,0.62)');
      g.addColorStop(0.45, hexToRgba(pal[1 + (i % 3)], 0.42));
      g.addColorStop(1, 'rgba(255,255,255,0.04)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(gx, gy, Math.max(1, r), 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = 'rgba(255,255,255,0.38)';
      ctx.lineWidth = Math.max(1.2, minS * 0.003);
      ctx.stroke();
    }
    ctx.restore();
  }

  function drawSeoulNeon(ctx, w, h, t, bloom, spread, pal) {
    var minS = Math.min(w, h);
    ctx.save();
    ctx.fillStyle = '#050710';
    var cols = 12;
    for (var c = 0; c < cols; c++) {
      var bw = w / cols + 2;
      var bh = h * (0.14 + ((c * 37) % 10) * 0.022);
      ctx.fillRect(c * (w / cols), h - bh, bw, bh);
    }
    ctx.globalCompositeOperation = 'screen';
    for (var b = 0; b < 16; b++) {
      var bx = (((b * 83) % 100) / 100) * w;
      var by = h * (0.24 + (((b * 47) % 58) / 100));
      var br = minS * (0.045 + (b % 4) * 0.02) * bloom;
      var bg = ctx.createRadialGradient(bx, by, 0, bx, by, Math.max(1, br));
      bg.addColorStop(0, hexToRgba(pal[1 + (b % 3)], 0.65));
      bg.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = bg;
      ctx.beginPath();
      ctx.arc(bx, by, Math.max(1, br), 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.lineCap = 'round';
    ctx.lineWidth = Math.max(1.5, minS * 0.004);
    for (var r = 0; r < 28; r++) {
      var rx = (((r * 41) % 100) / 100) * w;
      var ry = (((t * (220 + (r % 4) * 65)) + r * 89) % (h + 160)) - 80;
      var len = minS * (0.08 + (r % 3) * 0.045 * spread);
      ctx.strokeStyle = hexToRgba(pal[1 + (r % 3)], 0.72);
      ctx.beginPath();
      ctx.moveTo(rx, ry);
      ctx.lineTo(rx - len * 0.12, ry + len);
      ctx.stroke();
    }
    ctx.restore();
  }

  function drawArcticCrystal(ctx, w, h, t, bloom, spread, pal) {
    var cx = w * 0.5;
    var cy = h * 0.5;
    var maxR = Math.min(w, h) * (0.35 + 0.13 * spread) * bloom;
    ctx.save();
    for (var f = 0; f < 6; f++) {
      var a = (f * Math.PI) / 3 + t * 0.25;
      var na = ((f + 1) * Math.PI) / 3 + t * 0.25;
      var x1 = cx + Math.cos(a) * maxR;
      var y1 = cy + Math.sin(a) * maxR;
      var x2 = cx + Math.cos(na) * maxR * 0.88;
      var y2 = cy + Math.sin(na) * maxR * 0.88;
      var g = ctx.createLinearGradient(cx, cy, x1, y1);
      g.addColorStop(0, hexToRgba(pal[2], 0.78));
      g.addColorStop(1, hexToRgba(pal[1 + (f % 2)], 0.24));
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = 'rgba(255,255,255,0.52)';
      ctx.lineWidth = Math.max(1.2, maxR * 0.008);
      ctx.stroke();
    }
    ctx.restore();
  }

  function exportStaticWallpaperDataUrl(opts) {
    opts = opts || {};
    var mode = opts.mode === 'cover' ? 'cover' : 'unfold';
    var width = mode === 'cover' ? 1080 : 2176;
    var height = mode === 'cover' ? 2520 : 1812;
    var canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    var ctx = canvas.getContext('2d');
    renderWallpaperFrame(ctx, width, height, {
      themeId: opts.themeId || 'xray_teardown',
      accentIndex: opts.accentIndex || 0,
      speed: opts.speed || 'normal',
      timeSec: opts.timeSec || 2.4,
      hingeAngle: mode === 'cover' ? 0 : 180,
      bloomProgress: 1,
      showHingeCue: false
    });
    return {
      dataUrl: canvas.toDataURL('image/png'),
      width: width,
      height: height,
      fileName: 'FoldFlow_' + (opts.themeId || 'xray_teardown') + '_' + mode + '_' + width + 'x' + height + '.png'
    };
  }

  var api = {
    THEMES: THEMES,
    getThemeById: getThemeById,
    renderWallpaperFrame: renderWallpaperFrame,
    exportStaticWallpaperDataUrl: exportStaticWallpaperDataUrl
  };

  if (root && typeof root === 'object') root.FoldFlowThemes = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
