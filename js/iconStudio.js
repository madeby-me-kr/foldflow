/**
 * FoldFlow v3.0 — 2026 스튜디오 트렌디 아이콘팩 4종 × 36개 = 총 144종 (100% 오리지널 기하학 벡터)
 * 1) soft_clay       — Soft Clay Matte (무료 · 코지 파스텔 클레이 입체, Cozy Light 방 깔맞춤)
 * 2) frosted_dark    — Frosted Dark Glass (무료 · 다크 프로스트 글래스 + 슬림 라인, Dark Desk/Lounge 깔맞춤)
 * 3) titanium_liquid — Titanium Liquid Glass (PRO · 2026 리퀴드 글래스 굴절 림)
 * 4) editorial_mono  — Editorial Monochrome (PRO · 성수·스위스 크림/잉크 미니멀)
 */
(function (root) {
  'use strict';

  var ICON_PACKS = [
    {
      id: 'soft_clay',
      name: 'Soft Clay Matte',
      koName: '소프트 클레이 매트',
      desc: '햇살 말차·버터 홈카페 방과 완벽하게 어우러지는 보송한 파스텔 3D 클레이 아이콘',
      pro: false,
      badge: '무료',
      pairTrack: 'Cozy Light 추천',
      swatches: ['#F6ECE0', '#DCE6D4', '#F3DED4', '#F4E8C6']
    },
    {
      id: 'frosted_dark',
      name: 'Frosted Dark Glass',
      koName: '프로스트 다크 글래스',
      desc: '미드나잇 데스크·재즈 서재 OLED 바탕 위에서 정갈하게 빛나는 반투명 다크 글래스',
      pro: false,
      badge: '무료',
      pairTrack: 'Dark Desk 추천',
      swatches: ['#181B20', '#242932', '#D4A574', '#E8E3D9']
    },
    {
      id: 'titanium_liquid',
      name: 'Titanium Liquid Glass',
      koName: '티타늄 리퀴드 글래스',
      desc: '2026 플래그십 리퀴드 글래스 렌즈 굴절 테두리와 브러시드 티타늄 질감',
      pro: true,
      badge: 'PRO',
      pairTrack: '2026 플래그십',
      swatches: ['#DDE3EC', '#B8C4D4', '#FFFFFF', '#2A3342']
    },
    {
      id: 'editorial_mono',
      name: 'Editorial Monochrome',
      koName: '에디토리얼 모노크롬',
      desc: '성수동 쇼룸·스위스 타이포 감성의 따뜻한 페이퍼 크림과 차콜 잉크 미니멀',
      pro: true,
      badge: 'PRO',
      pairTrack: '미니멀 감성',
      swatches: ['#F5EFE4', '#231F1B', '#C97A4B', '#DFD5C3']
    }
  ];

  // 36종 기본 시스템/생활 아이콘 (타사 로고 침해 0건, 100% 자체 기하학 심볼)
  var ICONS = [
    { id: 'phone', label: '전화', tint: 0 },
    { id: 'message', label: '메시지', tint: 1 },
    { id: 'camera', label: '카메라', tint: 2 },
    { id: 'gallery', label: '갤러리', tint: 3 },
    { id: 'chat', label: '채팅', tint: 1 },
    { id: 'video', label: '영상', tint: 2 },
    { id: 'feed', label: '피드', tint: 0 },
    { id: 'calendar', label: '캘린더', tint: 3 },
    { id: 'clock', label: '시계', tint: 0 },
    { id: 'alarm', label: '알람', tint: 2 },
    { id: 'settings', label: '설정', tint: 1 },
    { id: 'weather', label: '날씨', tint: 3 },
    { id: 'music', label: '음악', tint: 2 },
    { id: 'notes', label: '메모', tint: 3 },
    { id: 'calculator', label: '계산기', tint: 0 },
    { id: 'maps', label: '지도', tint: 1 },
    { id: 'browser', label: '브라우저', tint: 0 },
    { id: 'mail', label: '메일', tint: 2 },
    { id: 'store', label: '스토어', tint: 3 },
    { id: 'files', label: '파일', tint: 1 },
    { id: 'contacts', label: '연락처', tint: 0 },
    { id: 'wallet', label: '지갑', tint: 3 },
    { id: 'health', label: '헬스', tint: 2 },
    { id: 'search', label: '검색', tint: 1 },
    { id: 'voice', label: '음성녹음', tint: 2 },
    { id: 'translate', label: '번역', tint: 0 },
    { id: 'qr', label: 'QR스캔', tint: 1 },
    { id: 'bookmark', label: '북마크', tint: 3 },
    { id: 'checklist', label: '체크리스트', tint: 1 },
    { id: 'timer', label: '타이머', tint: 2 },
    { id: 'news', label: '뉴스', tint: 0 },
    { id: 'books', label: '책', tint: 3 },
    { id: 'games', label: '게임', tint: 2 },
    { id: 'shopping', label: '쇼핑', tint: 3 },
    { id: 'cloud', label: '클라우드', tint: 0 },
    { id: 'security', label: '보안', tint: 1 }
  ];

  function drawSquirclePath(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + w - r, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + r);
    ctx.lineTo(x + w, y + h - r);
    ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    ctx.lineTo(x + r, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - r);
    ctx.lineTo(x, y + r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.closePath();
  }

  function drawPackBackground(ctx, size, packId, tintIdx) {
    var pad = size * 0.055;
    var box = size - pad * 2;
    var r = box * 0.27;

    ctx.save();

    if (packId === 'soft_clay') {
      // 파스텔 클레이 매트: 부드러운 세이지·버터·피치·오트밀 팔레트 + 입체 하이라이트/음영
      var clayPairs = [
        ['#FBF4E9', '#E6D6BE', '#5D6E55', '#8DA282'],
        ['#EDF3E7', '#CFDDC5', '#4D6547', '#C88D5B'],
        ['#FAEDE6', '#E8CEC0', '#8C5943', '#D49A74'],
        ['#FBF4DF', '#E8D9B0', '#7D633A', '#6D8364']
      ];
      var p = clayPairs[tintIdx % clayPairs.length];

      // 소프트 드롭 그림자
      ctx.save();
      ctx.shadowColor = 'rgba(72, 56, 38, 0.16)';
      ctx.shadowBlur = size * 0.07;
      ctx.shadowOffsetY = size * 0.03;
      drawSquirclePath(ctx, pad, pad, box, box, r);
      var grad = ctx.createLinearGradient(pad, pad, pad + box, pad + box);
      grad.addColorStop(0, p[0]);
      grad.addColorStop(1, p[1]);
      ctx.fillStyle = grad;
      ctx.fill();
      ctx.restore();

      // 상단 클레이 베벨 하이라이트
      drawSquirclePath(ctx, pad, pad, box, box, r);
      ctx.clip();
      var topSpec = ctx.createRadialGradient(size * 0.34, size * 0.24, size * 0.02, size * 0.42, size * 0.35, size * 0.62);
      topSpec.addColorStop(0, 'rgba(255, 255, 255, 0.72)');
      topSpec.addColorStop(1, 'rgba(255, 255, 255, 0)');
      ctx.fillStyle = topSpec;
      ctx.fillRect(pad, pad, box, box);

      // 하단 내측 클레이 오클루전 림
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.65)';
      ctx.lineWidth = size * 0.018;
      drawSquirclePath(ctx, pad + size * 0.008, pad + size * 0.008, box - size * 0.016, box - size * 0.016, r * 0.96);
      ctx.stroke();

      ctx.restore();
      return { stroke: p[2], accent: p[3], fill: p[2], mode: 'clay' };
    }

    if (packId === 'frosted_dark') {
      // 다크 프로스트 글래스: OLED 차콜 + 반투명 유리 상단 광택 + 월넛/샴페인 골드 포인트
      var darkAccents = ['#DFB382', '#9BB8D4', '#C5B097', '#A4BE9C'];
      var accent = darkAccents[tintIdx % darkAccents.length];

      ctx.save();
      ctx.shadowColor = 'rgba(0, 0, 0, 0.42)';
      ctx.shadowBlur = size * 0.08;
      ctx.shadowOffsetY = size * 0.03;
      drawSquirclePath(ctx, pad, pad, box, box, r);
      var dg = ctx.createLinearGradient(pad, pad, pad + box, pad + box);
      dg.addColorStop(0, '#272B33');
      dg.addColorStop(0.55, '#181B21');
      dg.addColorStop(1, '#111317');
      ctx.fillStyle = dg;
      ctx.fill();
      ctx.restore();

      drawSquirclePath(ctx, pad, pad, box, box, r);
      ctx.clip();

      // 프로스트 상단 유리 반사
      var sheen = ctx.createLinearGradient(pad, pad, pad, pad + box * 0.55);
      sheen.addColorStop(0, 'rgba(255, 255, 255, 0.14)');
      sheen.addColorStop(1, 'rgba(255, 255, 255, 0)');
      ctx.fillStyle = sheen;
      ctx.fillRect(pad, pad, box, box * 0.55);

      // 미세 유리 외곽 테두리
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.16)';
      ctx.lineWidth = size * 0.014;
      drawSquirclePath(ctx, pad + size * 0.007, pad + size * 0.007, box - size * 0.014, box - size * 0.014, r * 0.97);
      ctx.stroke();

      ctx.restore();
      return { stroke: '#F2EFE9', accent: accent, fill: accent, mode: 'dark_glass' };
    }

    if (packId === 'titanium_liquid') {
      // 2026 리퀴드 글래스 + 브러시드 티타늄 굴절 림
      var liqAccents = ['#2B4C7E', '#3A6B6E', '#6B4E71', '#7A5B3E'];
      var la = liqAccents[tintIdx % liqAccents.length];

      ctx.save();
      ctx.shadowColor = 'rgba(30, 42, 62, 0.20)';
      ctx.shadowBlur = size * 0.07;
      ctx.shadowOffsetY = size * 0.028;
      drawSquirclePath(ctx, pad, pad, box, box, r);
      var lg = ctx.createLinearGradient(pad, pad, pad + box, pad + box);
      lg.addColorStop(0, '#F6F8FB');
      lg.addColorStop(0.45, '#E3E9F2');
      lg.addColorStop(1, '#C9D3E2');
      ctx.fillStyle = lg;
      ctx.fill();
      ctx.restore();

      drawSquirclePath(ctx, pad, pad, box, box, r);
      ctx.clip();

      // 리퀴드 렌즈 상단 아크 하이라이트
      var dome = ctx.createRadialGradient(size * 0.5, size * 0.16, size * 0.04, size * 0.5, size * 0.25, size * 0.62);
      dome.addColorStop(0, 'rgba(255, 255, 255, 0.92)');
      dome.addColorStop(0.55, 'rgba(255, 255, 255, 0.28)');
      dome.addColorStop(1, 'rgba(255, 255, 255, 0)');
      ctx.fillStyle = dome;
      ctx.fillRect(pad, pad, box, box);

      // 이중 굴절 림
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.85)';
      ctx.lineWidth = size * 0.022;
      drawSquirclePath(ctx, pad + size * 0.011, pad + size * 0.011, box - size * 0.022, box - size * 0.022, r * 0.95);
      ctx.stroke();

      ctx.strokeStyle = 'rgba(136, 156, 184, 0.35)';
      ctx.lineWidth = size * 0.008;
      drawSquirclePath(ctx, pad + size * 0.028, pad + size * 0.028, box - size * 0.056, box - size * 0.056, r * 0.90);
      ctx.stroke();

      ctx.restore();
      return { stroke: '#1E2736', accent: la, fill: la, mode: 'liquid' };
    }

    // editorial_mono — 성수·스위스 페이퍼 크림 & 차콜 잉크 미니멀
    drawSquirclePath(ctx, pad, pad, box, box, r);
    ctx.fillStyle = '#F7F1E6';
    ctx.fill();
    ctx.strokeStyle = '#DFD5C3';
    ctx.lineWidth = size * 0.014;
    ctx.stroke();

    // 미세 스위스 에디토리얼 우상단 테라코타 도트 포인트
    ctx.fillStyle = '#C97A4B';
    ctx.beginPath();
    ctx.arc(pad + box * 0.80, pad + box * 0.20, size * 0.026, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
    return { stroke: '#231F1B', accent: '#C97A4B', fill: '#231F1B', mode: 'editorial' };
  }

  function drawGlyph(ctx, iconId, size, palette) {
    var cx = size * 0.5;
    var cy = size * 0.5;
    var u = size * 0.215;

    ctx.save();
    ctx.strokeStyle = palette.stroke;
    ctx.fillStyle = palette.accent;
    ctx.lineWidth = size * (palette.mode === 'clay' ? 0.052 : 0.044);
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    switch (iconId) {
      case 'phone':
        ctx.beginPath();
        ctx.moveTo(cx - u * 0.65, cy - u * 0.72);
        ctx.quadraticCurveTo(cx - u * 0.85, cy + u * 0.15, cx - u * 0.15, cy + u * 0.65);
        ctx.quadraticCurveTo(cx + u * 0.35, cy + u * 0.92, cx + u * 0.74, cy + u * 0.55);
        ctx.lineTo(cx + u * 0.42, cy + u * 0.24);
        ctx.lineTo(cx + u * 0.18, cy + u * 0.38);
        ctx.quadraticCurveTo(cx - u * 0.16, cy + u * 0.16, cx - u * 0.36, cy - u * 0.18);
        ctx.lineTo(cx - u * 0.22, cy - u * 0.42);
        ctx.closePath();
        ctx.stroke();
        break;

      case 'message':
        drawSquirclePath(ctx, cx - u * 0.88, cy - u * 0.66, u * 1.76, u * 1.18, u * 0.34);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(cx - u * 0.32, cy + u * 0.52);
        ctx.lineTo(cx - u * 0.62, cy + u * 0.86);
        ctx.lineTo(cx + u * 0.05, cy + u * 0.52);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(cx - u * 0.36, cy - u * 0.08, u * 0.1, 0, Math.PI * 2);
        ctx.arc(cx, cy - u * 0.08, u * 0.1, 0, Math.PI * 2);
        ctx.arc(cx + u * 0.36, cy - u * 0.08, u * 0.1, 0, Math.PI * 2);
        ctx.fill();
        break;

      case 'camera':
        drawSquirclePath(ctx, cx - u * 0.9, cy - u * 0.52, u * 1.8, u * 1.24, u * 0.26);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(cx - u * 0.4, cy - u * 0.52);
        ctx.lineTo(cx - u * 0.24, cy - u * 0.78);
        ctx.lineTo(cx + u * 0.24, cy - u * 0.78);
        ctx.lineTo(cx + u * 0.4, cy - u * 0.52);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(cx, cy + u * 0.1, u * 0.36, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(cx + u * 0.54, cy - u * 0.22, u * 0.08, 0, Math.PI * 2);
        ctx.fill();
        break;

      case 'gallery':
        drawSquirclePath(ctx, cx - u * 0.86, cy - u * 0.76, u * 1.72, u * 1.52, u * 0.26);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(cx - u * 0.7, cy + u * 0.46);
        ctx.lineTo(cx - u * 0.2, cy - u * 0.06);
        ctx.lineTo(cx + u * 0.14, cy + u * 0.28);
        ctx.lineTo(cx + u * 0.44, cy + u * 0.02);
        ctx.lineTo(cx + u * 0.72, cy + u * 0.46);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(cx + u * 0.36, cy - u * 0.32, u * 0.16, 0, Math.PI * 2);
        ctx.fill();
        break;

      case 'chat':
        drawSquirclePath(ctx, cx - u * 0.92, cy - u * 0.76, u * 1.32, u * 0.98, u * 0.28);
        ctx.stroke();
        drawSquirclePath(ctx, cx - u * 0.26, cy - u * 0.12, u * 1.18, u * 0.9, u * 0.26);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(cx + u * 0.32, cy + u * 0.33, u * 0.13, 0, Math.PI * 2);
        ctx.fill();
        break;

      case 'video':
        drawSquirclePath(ctx, cx - u * 0.92, cy - u * 0.66, u * 1.84, u * 1.32, u * 0.30);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(cx - u * 0.2, cy - u * 0.32);
        ctx.lineTo(cx + u * 0.38, cy);
        ctx.lineTo(cx - u * 0.2, cy + u * 0.32);
        ctx.closePath();
        ctx.fill();
        break;

      case 'feed':
        drawSquirclePath(ctx, cx - u * 0.84, cy - u * 0.84, u * 0.72, u * 0.72, u * 0.18);
        ctx.stroke();
        drawSquirclePath(ctx, cx + u * 0.12, cy - u * 0.84, u * 0.72, u * 0.72, u * 0.18);
        ctx.fill();
        drawSquirclePath(ctx, cx - u * 0.84, cy + u * 0.12, u * 1.68, u * 0.72, u * 0.18);
        ctx.stroke();
        break;

      case 'calendar':
        drawSquirclePath(ctx, cx - u * 0.84, cy - u * 0.68, u * 1.68, u * 1.5, u * 0.24);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(cx - u * 0.84, cy - u * 0.18);
        ctx.lineTo(cx + u * 0.84, cy - u * 0.18);
        ctx.moveTo(cx - u * 0.42, cy - u * 0.9);
        ctx.lineTo(cx - u * 0.42, cy - u * 0.5);
        ctx.moveTo(cx + u * 0.42, cy - u * 0.9);
        ctx.lineTo(cx + u * 0.42, cy - u * 0.5);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(cx, cy + u * 0.32, u * 0.18, 0, Math.PI * 2);
        ctx.fill();
        break;

      case 'clock':
        ctx.beginPath();
        ctx.arc(cx, cy, u * 0.86, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(cx, cy - u * 0.48);
        ctx.lineTo(cx, cy);
        ctx.lineTo(cx + u * 0.4, cy + u * 0.22);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(cx, cy, u * 0.11, 0, Math.PI * 2);
        ctx.fill();
        break;

      case 'alarm':
        ctx.beginPath();
        ctx.arc(cx, cy + u * 0.08, u * 0.76, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(cx - u * 0.86, cy - u * 0.62);
        ctx.lineTo(cx - u * 0.48, cy - u * 0.88);
        ctx.moveTo(cx + u * 0.86, cy - u * 0.62);
        ctx.lineTo(cx + u * 0.48, cy - u * 0.88);
        ctx.moveTo(cx, cy - u * 0.3);
        ctx.lineTo(cx, cy + u * 0.08);
        ctx.lineTo(cx + u * 0.32, cy + u * 0.24);
        ctx.stroke();
        break;

      case 'settings':
        ctx.beginPath();
        ctx.arc(cx, cy, u * 0.36, 0, Math.PI * 2);
        ctx.stroke();
        for (var g = 0; g < 6; g++) {
          var ang = (g * Math.PI) / 3;
          ctx.beginPath();
          ctx.moveTo(cx + Math.cos(ang) * u * 0.6, cy + Math.sin(ang) * u * 0.6);
          ctx.lineTo(cx + Math.cos(ang) * u * 0.88, cy + Math.sin(ang) * u * 0.88);
          ctx.stroke();
        }
        ctx.beginPath();
        ctx.arc(cx, cy, u * 0.12, 0, Math.PI * 2);
        ctx.fill();
        break;

      case 'weather':
        ctx.beginPath();
        ctx.arc(cx + u * 0.3, cy - u * 0.3, u * 0.36, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.moveTo(cx - u * 0.66, cy + u * 0.56);
        ctx.lineTo(cx + u * 0.56, cy + u * 0.56);
        ctx.arc(cx + u * 0.48, cy + u * 0.22, u * 0.34, Math.PI * 0.5, -Math.PI * 0.5, true);
        ctx.arc(cx - u * 0.04, cy + u * 0.02, u * 0.44, 0, Math.PI, true);
        ctx.arc(cx - u * 0.56, cy + u * 0.28, u * 0.28, -Math.PI * 0.5, Math.PI * 0.5, true);
        ctx.closePath();
        ctx.stroke();
        break;

      case 'music':
        ctx.beginPath();
        ctx.moveTo(cx - u * 0.28, cy + u * 0.52);
        ctx.lineTo(cx - u * 0.28, cy - u * 0.62);
        ctx.lineTo(cx + u * 0.66, cy - u * 0.82);
        ctx.lineTo(cx + u * 0.66, cy + u * 0.34);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(cx - u * 0.5, cy + u * 0.54, u * 0.24, 0, Math.PI * 2);
        ctx.arc(cx + u * 0.44, cy + u * 0.36, u * 0.24, 0, Math.PI * 2);
        ctx.fill();
        break;

      case 'notes':
        drawSquirclePath(ctx, cx - u * 0.74, cy - u * 0.86, u * 1.48, u * 1.72, u * 0.22);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(cx - u * 0.38, cy - u * 0.34);
        ctx.lineTo(cx + u * 0.38, cy - u * 0.34);
        ctx.moveTo(cx - u * 0.38, cy + u * 0.04);
        ctx.lineTo(cx + u * 0.38, cy + u * 0.04);
        ctx.moveTo(cx - u * 0.38, cy + u * 0.42);
        ctx.lineTo(cx + u * 0.08, cy + u * 0.42);
        ctx.stroke();
        break;

      case 'calculator':
        drawSquirclePath(ctx, cx - u * 0.76, cy - u * 0.86, u * 1.52, u * 1.72, u * 0.24);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(cx - u * 0.46, cy - u * 0.44);
        ctx.lineTo(cx + u * 0.46, cy - u * 0.44);
        ctx.stroke();
        for (var r = 0; r < 2; r++) {
          for (var c = 0; c < 3; c++) {
            ctx.beginPath();
            ctx.arc(cx - u * 0.4 + c * u * 0.4, cy + u * 0.04 + r * u * 0.44, u * 0.1, 0, Math.PI * 2);
            ctx.fill();
          }
        }
        break;

      case 'maps':
        ctx.beginPath();
        ctx.moveTo(cx, cy + u * 0.86);
        ctx.quadraticCurveTo(cx - u * 0.74, cy + u * 0.04, cx - u * 0.64, cy - u * 0.28);
        ctx.arc(cx, cy - u * 0.26, u * 0.64, Math.PI, 0, false);
        ctx.quadraticCurveTo(cx + u * 0.74, cy + u * 0.04, cx, cy + u * 0.86);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(cx, cy - u * 0.24, u * 0.22, 0, Math.PI * 2);
        ctx.fill();
        break;

      case 'browser':
        ctx.beginPath();
        ctx.arc(cx, cy, u * 0.86, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.ellipse(cx, cy, u * 0.38, u * 0.86, 0, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(cx - u * 0.82, cy);
        ctx.lineTo(cx + u * 0.82, cy);
        ctx.stroke();
        break;

      case 'mail':
        drawSquirclePath(ctx, cx - u * 0.9, cy - u * 0.64, u * 1.8, u * 1.28, u * 0.22);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(cx - u * 0.78, cy - u * 0.46);
        ctx.lineTo(cx, cy + u * 0.12);
        ctx.lineTo(cx + u * 0.78, cy - u * 0.46);
        ctx.stroke();
        break;

      case 'store':
        drawSquirclePath(ctx, cx - u * 0.78, cy - u * 0.34, u * 1.56, u * 1.18, u * 0.22);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(cx, cy - u * 0.34, u * 0.42, Math.PI, 0, false);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(cx, cy + u * 0.26, u * 0.16, 0, Math.PI * 2);
        ctx.fill();
        break;

      case 'files':
        ctx.beginPath();
        ctx.moveTo(cx - u * 0.86, cy - u * 0.56);
        ctx.lineTo(cx - u * 0.22, cy - u * 0.56);
        ctx.lineTo(cx, cy - u * 0.34);
        ctx.lineTo(cx + u * 0.86, cy - u * 0.34);
        ctx.lineTo(cx + u * 0.86, cy + u * 0.68);
        ctx.lineTo(cx - u * 0.86, cy + u * 0.68);
        ctx.closePath();
        ctx.stroke();
        break;

      case 'contacts':
        ctx.beginPath();
        ctx.arc(cx, cy - u * 0.34, u * 0.36, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(cx, cy + u * 0.86, u * 0.74, Math.PI * 1.16, Math.PI * 1.84, false);
        ctx.stroke();
        break;

      case 'wallet':
        drawSquirclePath(ctx, cx - u * 0.9, cy - u * 0.6, u * 1.8, u * 1.24, u * 0.24);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(cx - u * 0.9, cy - u * 0.16);
        ctx.lineTo(cx + u * 0.9, cy - u * 0.16);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(cx + u * 0.44, cy + u * 0.24, u * 0.14, 0, Math.PI * 2);
        ctx.fill();
        break;

      case 'health':
        ctx.beginPath();
        ctx.moveTo(cx, cy + u * 0.74);
        ctx.bezierCurveTo(cx - u * 1.1, cy + u * 0.08, cx - u * 0.9, cy - u * 0.88, cx, cy - u * 0.3);
        ctx.bezierCurveTo(cx + u * 0.9, cy - u * 0.88, cx + u * 1.1, cy + u * 0.08, cx, cy + u * 0.74);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(cx, cy - u * 0.05, u * 0.14, 0, Math.PI * 2);
        ctx.fill();
        break;

      case 'search':
        ctx.beginPath();
        ctx.arc(cx - u * 0.16, cy - u * 0.16, u * 0.58, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(cx + u * 0.28, cy + u * 0.28);
        ctx.lineTo(cx + u * 0.8, cy + u * 0.8);
        ctx.stroke();
        break;

      case 'voice':
        drawSquirclePath(ctx, cx - u * 0.3, cy - u * 0.84, u * 0.6, u * 1.06, u * 0.3);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(cx, cy + u * 0.04, u * 0.58, 0.1 * Math.PI, 0.9 * Math.PI, false);
        ctx.moveTo(cx, cy + u * 0.62);
        ctx.lineTo(cx, cy + u * 0.88);
        ctx.moveTo(cx - u * 0.32, cy + u * 0.88);
        ctx.lineTo(cx + u * 0.32, cy + u * 0.88);
        ctx.stroke();
        break;

      case 'translate':
        ctx.beginPath();
        ctx.moveTo(cx - u * 0.74, cy - u * 0.52);
        ctx.lineTo(cx + u * 0.16, cy - u * 0.52);
        ctx.moveTo(cx - u * 0.29, cy - u * 0.8);
        ctx.lineTo(cx - u * 0.29, cy - u * 0.52);
        ctx.moveTo(cx - u * 0.02, cy - u * 0.52);
        ctx.quadraticCurveTo(cx - u * 0.14, cy + u * 0.1, cx - u * 0.68, cy + u * 0.36);
        ctx.moveTo(cx - u * 0.52, cy - u * 0.22);
        ctx.lineTo(cx + u * 0.04, cy + u * 0.3);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(cx + u * 0.18, cy + u * 0.78);
        ctx.lineTo(cx + u * 0.5, cy - u * 0.02);
        ctx.lineTo(cx + u * 0.82, cy + u * 0.78);
        ctx.moveTo(cx + u * 0.3, cy + u * 0.5);
        ctx.lineTo(cx + u * 0.7, cy + u * 0.5);
        ctx.stroke();
        break;

      case 'qr':
        var q = u * 0.76;
        var l = u * 0.36;
        ctx.beginPath();
        ctx.moveTo(cx - q, cy - q + l); ctx.lineTo(cx - q, cy - q); ctx.lineTo(cx - q + l, cy - q);
        ctx.moveTo(cx + q - l, cy - q); ctx.lineTo(cx + q, cy - q); ctx.lineTo(cx + q, cy - q + l);
        ctx.moveTo(cx - q, cy + q - l); ctx.lineTo(cx - q, cy + q); ctx.lineTo(cx - q + l, cy + q);
        ctx.moveTo(cx + q - l, cy + q); ctx.lineTo(cx + q, cy + q); ctx.lineTo(cx + q, cy + q - l);
        ctx.stroke();
        drawSquirclePath(ctx, cx - u * 0.28, cy - u * 0.28, u * 0.56, u * 0.56, u * 0.12);
        ctx.fill();
        break;

      case 'bookmark':
        ctx.beginPath();
        ctx.moveTo(cx - u * 0.56, cy - u * 0.82);
        ctx.lineTo(cx + u * 0.56, cy - u * 0.82);
        ctx.lineTo(cx + u * 0.56, cy + u * 0.82);
        ctx.lineTo(cx, cy + u * 0.42);
        ctx.lineTo(cx - u * 0.56, cy + u * 0.82);
        ctx.closePath();
        ctx.stroke();
        break;

      case 'checklist':
        ctx.beginPath();
        ctx.moveTo(cx - u * 0.74, cy - u * 0.36);
        ctx.lineTo(cx - u * 0.52, cy - u * 0.14);
        ctx.lineTo(cx - u * 0.22, cy - u * 0.52);
        ctx.moveTo(cx + u * 0.04, cy - u * 0.32);
        ctx.lineTo(cx + u * 0.76, cy - u * 0.32);
        ctx.moveTo(cx - u * 0.74, cy + u * 0.34);
        ctx.lineTo(cx - u * 0.52, cy + u * 0.56);
        ctx.lineTo(cx - u * 0.22, cy + u * 0.18);
        ctx.moveTo(cx + u * 0.04, cy + u * 0.38);
        ctx.lineTo(cx + u * 0.76, cy + u * 0.38);
        ctx.stroke();
        break;

      case 'timer':
        ctx.beginPath();
        ctx.arc(cx, cy + u * 0.12, u * 0.74, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(cx - u * 0.28, cy - u * 0.86);
        ctx.lineTo(cx + u * 0.28, cy - u * 0.86);
        ctx.moveTo(cx, cy + u * 0.12);
        ctx.lineTo(cx + u * 0.36, cy - u * 0.22);
        ctx.stroke();
        break;

      case 'news':
        drawSquirclePath(ctx, cx - u * 0.84, cy - u * 0.74, u * 1.68, u * 1.48, u * 0.22);
        ctx.stroke();
        ctx.fillRect(cx - u * 0.54, cy - u * 0.42, u * 0.52, u * 0.48);
        ctx.beginPath();
        ctx.moveTo(cx + u * 0.14, cy - u * 0.32);
        ctx.lineTo(cx + u * 0.56, cy - u * 0.32);
        ctx.moveTo(cx + u * 0.14, cy + u * 0.04);
        ctx.lineTo(cx + u * 0.56, cy + u * 0.04);
        ctx.moveTo(cx - u * 0.52, cy + u * 0.38);
        ctx.lineTo(cx + u * 0.56, cy + u * 0.38);
        ctx.stroke();
        break;

      case 'books':
        ctx.beginPath();
        ctx.moveTo(cx, cy - u * 0.54);
        ctx.quadraticCurveTo(cx - u * 0.45, cy - u * 0.76, cx - u * 0.86, cy - u * 0.56);
        ctx.lineTo(cx - u * 0.86, cy + u * 0.62);
        ctx.quadraticCurveTo(cx - u * 0.45, cy + u * 0.42, cx, cy + u * 0.66);
        ctx.quadraticCurveTo(cx + u * 0.45, cy + u * 0.42, cx + u * 0.86, cy + u * 0.62);
        ctx.lineTo(cx + u * 0.86, cy - u * 0.56);
        ctx.quadraticCurveTo(cx + u * 0.45, cy - u * 0.76, cx, cy - u * 0.54);
        ctx.moveTo(cx, cy - u * 0.54);
        ctx.lineTo(cx, cy + u * 0.66);
        ctx.stroke();
        break;

      case 'games':
        drawSquirclePath(ctx, cx - u * 0.9, cy - u * 0.52, u * 1.8, u * 1.04, u * 0.46);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(cx - u * 0.56, cy);
        ctx.lineTo(cx - u * 0.16, cy);
        ctx.moveTo(cx - u * 0.36, cy - u * 0.2);
        ctx.lineTo(cx - u * 0.36, cy + u * 0.2);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(cx + u * 0.32, cy - u * 0.12, u * 0.1, 0, Math.PI * 2);
        ctx.arc(cx + u * 0.54, cy + u * 0.12, u * 0.1, 0, Math.PI * 2);
        ctx.fill();
        break;

      case 'shopping':
        ctx.beginPath();
        ctx.moveTo(cx - u * 0.86, cy - u * 0.56);
        ctx.lineTo(cx - u * 0.58, cy - u * 0.56);
        ctx.lineTo(cx - u * 0.36, cy + u * 0.3);
        ctx.lineTo(cx + u * 0.68, cy + u * 0.3);
        ctx.lineTo(cx + u * 0.84, cy - u * 0.24);
        ctx.lineTo(cx - u * 0.48, cy - u * 0.24);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(cx - u * 0.22, cy + u * 0.68, u * 0.14, 0, Math.PI * 2);
        ctx.arc(cx + u * 0.52, cy + u * 0.68, u * 0.14, 0, Math.PI * 2);
        ctx.fill();
        break;

      case 'cloud':
        ctx.beginPath();
        ctx.moveTo(cx - u * 0.56, cy + u * 0.52);
        ctx.lineTo(cx + u * 0.56, cy + u * 0.52);
        ctx.arc(cx + u * 0.52, cy + u * 0.18, u * 0.34, Math.PI * 0.5, -Math.PI * 0.5, true);
        ctx.arc(cx - u * 0.04, cy - u * 0.06, u * 0.46, 0, Math.PI, true);
        ctx.arc(cx - u * 0.54, cy + u * 0.22, u * 0.3, -Math.PI * 0.5, Math.PI * 0.5, true);
        ctx.closePath();
        ctx.stroke();
        break;

      case 'security':
      default:
        ctx.beginPath();
        ctx.moveTo(cx, cy - u * 0.86);
        ctx.lineTo(cx + u * 0.72, cy - u * 0.52);
        ctx.lineTo(cx + u * 0.64, cy + u * 0.24);
        ctx.quadraticCurveTo(cx + u * 0.48, cy + u * 0.68, cx, cy + u * 0.88);
        ctx.quadraticCurveTo(cx - u * 0.48, cy + u * 0.68, cx - u * 0.64, cy + u * 0.24);
        ctx.lineTo(cx - u * 0.72, cy - u * 0.52);
        ctx.closePath();
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(cx - u * 0.26, cy + u * 0.04);
        ctx.lineTo(cx - u * 0.04, cy + u * 0.26);
        ctx.lineTo(cx + u * 0.34, cy - u * 0.18);
        ctx.stroke();
        break;
    }

    ctx.restore();
  }

  function renderIconToCanvas(canvas, packId, iconObj, size) {
    var s = size || canvas.width || 128;
    canvas.width = s;
    canvas.height = s;
    var ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, s, s);
    var palette = drawPackBackground(ctx, s, packId, iconObj.tint || 0);
    drawGlyph(ctx, iconObj.id, s, palette);
    return canvas;
  }

  function renderIconPngDataUrl(packId, iconObj, size) {
    var canvas = document.createElement('canvas');
    renderIconToCanvas(canvas, packId, iconObj, size || 512);
    return canvas.toDataURL('image/png');
  }

  function getPackById(id) {
    for (var i = 0; i < ICON_PACKS.length; i++) {
      if (ICON_PACKS[i].id === id) return ICON_PACKS[i];
    }
    return ICON_PACKS[0];
  }

  var api = {
    ICON_PACKS: ICON_PACKS,
    ICONS: ICONS,
    getPackById: getPackById,
    renderIconToCanvas: renderIconToCanvas,
    renderIconPngDataUrl: renderIconPngDataUrl
  };

  if (root && typeof root === 'object') root.FoldFlowIcons = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
