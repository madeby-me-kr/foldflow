/**
 * FoldFlow 6종 굿락(Theme Park) 호환 오리지널 아이콘팩 엔진 (각 36개 = 총 216개 벡터 생성)
 * - 100% 자체 기하학 Canvas 벡터 렌더링 (512x512 PNG), 타사 상표·로고 0건!
 * - 무료 2종: neon-glass, fold-minimal
 * - Pro 4종: liquid-aurora, cyber-mono, pastel-clay, obsidian-gold (보상형 광고 1편 영구 잠금 해제)
 */
(function (root) {
  'use strict';

  var ICON_PACKS = [
    {
      id: 'neon-glass',
      name: '네온 글래스',
      enName: 'Neon Glass',
      folderName: 'NeonGlass',
      tier: 'free',
      badge: '무료',
      desc: '딥 스페이스 유리 타일 위 선명한 시안·바이올렛 네온 라인',
      style: {
        bgStart: '#0F172A',
        bgEnd: '#1E1B4B',
        border: '#38BDF8',
        stroke: '#E0F2FE',
        accent: '#22D3EE',
        glow: 'rgba(56, 189, 248, 0.45)',
        mode: 'glass'
      }
    },
    {
      id: 'fold-minimal',
      name: '다크 미니멀',
      enName: 'Fold Minimal',
      folderName: 'FoldMinimal',
      tier: 'free',
      badge: '무료',
      desc: 'OLED 절전에 최적화된 매트 차콜과 정교한 화이트 기하학 심볼',
      style: {
        bgStart: '#111318',
        bgEnd: '#1C1F26',
        border: '#334155',
        stroke: '#F8FAFC',
        accent: '#94A3B8',
        glow: 'rgba(248, 250, 252, 0.14)',
        mode: 'minimal'
      }
    },
    {
      id: 'liquid-aurora',
      name: '리퀴드 오로라',
      enName: 'Liquid Aurora',
      folderName: 'LiquidAurora',
      tier: 'pro',
      badge: 'PRO',
      desc: '에메랄드·아쿠아·인디고 오로라 그라데이션 광채 아이콘',
      style: {
        bgStart: '#064E3B',
        bgEnd: '#312E81',
        border: '#34D399',
        stroke: '#FFFFFF',
        accent: '#67E8F9',
        glow: 'rgba(52, 211, 153, 0.48)',
        mode: 'aurora'
      }
    },
    {
      id: 'cyber-mono',
      name: '사이버 모노',
      enName: 'Cyber Mono',
      folderName: 'CyberMono',
      tier: 'pro',
      badge: 'PRO',
      desc: '퓨어 블랙 바탕과 하이테크 마젠타·화이트 테크니컬 엣지',
      style: {
        bgStart: '#050509',
        bgEnd: '#140A1E',
        border: '#EC4899',
        stroke: '#FFFFFF',
        accent: '#F472B6',
        glow: 'rgba(236, 72, 153, 0.5)',
        mode: 'cyber'
      }
    },
    {
      id: 'pastel-clay',
      name: '파스텔 클레이',
      enName: 'Pastel Clay',
      folderName: 'PastelClay',
      tier: 'pro',
      badge: 'PRO',
      desc: '부드러운 입체 하이라이트가 살아있는 소프트 라벤더·피치 클레이',
      style: {
        bgStart: '#F5E8FF',
        bgEnd: '#FCE7F3',
        border: '#C084FC',
        stroke: '#3B1D5A',
        accent: '#EC4899',
        glow: 'rgba(192, 132, 252, 0.35)',
        mode: 'clay'
      }
    },
    {
      id: 'obsidian-gold',
      name: '옵시디언 골드',
      enName: 'Obsidian Gold',
      folderName: 'ObsidianGold',
      tier: 'pro',
      badge: 'PRO',
      desc: '흑요석 텍스처 위 고급 샴페인 골드 라인이 빛나는 프리미엄 팩',
      style: {
        bgStart: '#0B0A08',
        bgEnd: '#1D1810',
        border: '#D4AF37',
        stroke: '#FDE68A',
        accent: '#D4AF37',
        glow: 'rgba(212, 175, 55, 0.44)',
        mode: 'gold'
      }
    }
  ];

  // 36종 자체 기하학 시스템·생활 아이콘 (타사 로고 0건)
  var ICON_ITEMS = [
    { id: 'phone', label: '전화' },
    { id: 'message', label: '메시지' },
    { id: 'camera', label: '카메라' },
    { id: 'gallery', label: '갤러리' },
    { id: 'chat', label: '채팅' },
    { id: 'video', label: '영상' },
    { id: 'feed', label: '피드' },
    { id: 'calendar', label: '캘린더' },
    { id: 'clock', label: '시계' },
    { id: 'alarm', label: '알람' },
    { id: 'settings', label: '설정' },
    { id: 'weather', label: '날씨' },
    { id: 'music', label: '음악' },
    { id: 'memo', label: '메모' },
    { id: 'calculator', label: '계산기' },
    { id: 'map', label: '지도' },
    { id: 'browser', label: '브라우저' },
    { id: 'mail', label: '메일' },
    { id: 'store', label: '스토어' },
    { id: 'files', label: '파일' },
    { id: 'contacts', label: '연락처' },
    { id: 'wallet', label: '지갑' },
    { id: 'health', label: '헬스' },
    { id: 'search', label: '검색' },
    { id: 'voice', label: '음성녹음' },
    { id: 'translate', label: '번역' },
    { id: 'qr', label: 'QR스캔' },
    { id: 'bookmark', label: '북마크' },
    { id: 'checklist', label: '체크리스트' },
    { id: 'timer', label: '타이머' },
    { id: 'news', label: '뉴스' },
    { id: 'book', label: '책' },
    { id: 'game', label: '게임' },
    { id: 'shopping', label: '쇼핑' },
    { id: 'cloud', label: '클라우드' },
    { id: 'security', label: '보안' }
  ];

  function getPackById(id) {
    for (var i = 0; i < ICON_PACKS.length; i++) {
      if (ICON_PACKS[i].id === id) return ICON_PACKS[i];
    }
    return ICON_PACKS[0];
  }

  function roundedRectPath(ctx, x, y, w, h, r) {
    var rad = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + rad, y);
    ctx.lineTo(x + w - rad, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + rad);
    ctx.lineTo(x + w, y + h - rad);
    ctx.quadraticCurveTo(x + w, y + h, x + w - rad, y + h);
    ctx.lineTo(x + rad, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - rad);
    ctx.lineTo(x, y + rad);
    ctx.quadraticCurveTo(x, y, x + rad, y);
    ctx.closePath();
  }

  function drawSymbol(ctx, iconId, s, st) {
    var cx = s * 0.5;
    var cy = s * 0.5;
    var u = s * 0.25; // unit radius

    ctx.save();
    ctx.strokeStyle = st.stroke;
    ctx.fillStyle = st.accent;
    ctx.lineWidth = s * 0.056;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    switch (iconId) {
      case 'phone':
        ctx.beginPath();
        ctx.moveTo(cx - u * 0.55, cy - u * 0.72);
        ctx.quadraticCurveTo(cx - u * 0.85, cy + u * 0.15, cx - u * 0.12, cy + u * 0.65);
        ctx.quadraticCurveTo(cx + u * 0.45, cy + u * 0.92, cx + u * 0.72, cy + u * 0.48);
        ctx.lineTo(cx + u * 0.42, cy + u * 0.22);
        ctx.lineTo(cx + u * 0.18, cy + u * 0.36);
        ctx.quadraticCurveTo(cx - u * 0.18, cy + u * 0.18, cx - u * 0.36, cy - u * 0.22);
        ctx.lineTo(cx - u * 0.2, cy - u * 0.44);
        ctx.closePath();
        ctx.stroke();
        break;

      case 'message':
        roundedRectPath(ctx, cx - u * 0.85, cy - u * 0.68, u * 1.7, u * 1.15, u * 0.32);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(cx - u * 0.42, cy + u * 0.47);
        ctx.lineTo(cx - u * 0.62, cy + u * 0.82);
        ctx.lineTo(cx - u * 0.05, cy + u * 0.47);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(cx - u * 0.36, cy - u * 0.1, s * 0.028, 0, Math.PI * 2);
        ctx.arc(cx, cy - u * 0.1, s * 0.028, 0, Math.PI * 2);
        ctx.arc(cx + u * 0.36, cy - u * 0.1, s * 0.028, 0, Math.PI * 2);
        ctx.fill();
        break;

      case 'camera':
        roundedRectPath(ctx, cx - u * 0.9, cy - u * 0.55, u * 1.8, u * 1.25, u * 0.28);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(cx - u * 0.36, cy - u * 0.55);
        ctx.lineTo(cx - u * 0.2, cy - u * 0.82);
        ctx.lineTo(cx + u * 0.2, cy - u * 0.82);
        ctx.lineTo(cx + u * 0.36, cy - u * 0.55);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(cx, cy + u * 0.08, u * 0.36, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(cx, cy + u * 0.08, u * 0.14, 0, Math.PI * 2);
        ctx.fill();
        break;

      case 'gallery':
        roundedRectPath(ctx, cx - u * 0.85, cy - u * 0.72, u * 1.7, u * 1.44, u * 0.24);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(cx - u * 0.72, cy + u * 0.52);
        ctx.lineTo(cx - u * 0.2, cy - u * 0.06);
        ctx.lineTo(cx + u * 0.14, cy + u * 0.26);
        ctx.lineTo(cx + u * 0.44, cy - u * 0.14);
        ctx.lineTo(cx + u * 0.76, cy + u * 0.52);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(cx - u * 0.38, cy - u * 0.32, u * 0.16, 0, Math.PI * 2);
        ctx.fill();
        break;

      case 'chat':
        roundedRectPath(ctx, cx - u * 0.88, cy - u * 0.72, u * 1.25, u * 0.92, u * 0.28);
        ctx.stroke();
        roundedRectPath(ctx, cx - u * 0.3, cy - u * 0.12, u * 1.18, u * 0.86, u * 0.26);
        ctx.strokeStyle = st.accent;
        ctx.stroke();
        break;

      case 'video':
        roundedRectPath(ctx, cx - u * 0.9, cy - u * 0.62, u * 1.8, u * 1.24, u * 0.28);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(cx - u * 0.2, cy - u * 0.32);
        ctx.lineTo(cx + u * 0.36, cy);
        ctx.lineTo(cx - u * 0.2, cy + u * 0.32);
        ctx.closePath();
        ctx.fill();
        break;

      case 'feed':
        roundedRectPath(ctx, cx - u * 0.82, cy - u * 0.82, u * 0.72, u * 0.72, u * 0.16);
        ctx.stroke();
        roundedRectPath(ctx, cx + u * 0.1, cy - u * 0.82, u * 0.72, u * 0.72, u * 0.16);
        ctx.fill();
        roundedRectPath(ctx, cx - u * 0.82, cy + u * 0.1, u * 0.72, u * 0.72, u * 0.16);
        ctx.fill();
        roundedRectPath(ctx, cx + u * 0.1, cy + u * 0.1, u * 0.72, u * 0.72, u * 0.16);
        ctx.stroke();
        break;

      case 'calendar':
        roundedRectPath(ctx, cx - u * 0.82, cy - u * 0.65, u * 1.64, u * 1.45, u * 0.24);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(cx - u * 0.82, cy - u * 0.18);
        ctx.lineTo(cx + u * 0.82, cy - u * 0.18);
        ctx.moveTo(cx - u * 0.4, cy - u * 0.88);
        ctx.lineTo(cx - u * 0.4, cy - u * 0.48);
        ctx.moveTo(cx + u * 0.4, cy - u * 0.88);
        ctx.lineTo(cx + u * 0.4, cy - u * 0.48);
        ctx.stroke();
        roundedRectPath(ctx, cx - u * 0.24, cy + u * 0.08, u * 0.48, u * 0.42, u * 0.1);
        ctx.fill();
        break;

      case 'clock':
        ctx.beginPath();
        ctx.arc(cx, cy, u * 0.86, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(cx, cy - u * 0.5);
        ctx.lineTo(cx, cy);
        ctx.lineTo(cx + u * 0.44, cy + u * 0.22);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(cx, cy, u * 0.12, 0, Math.PI * 2);
        ctx.fill();
        break;

      case 'alarm':
        ctx.beginPath();
        ctx.arc(cx, cy + u * 0.08, u * 0.72, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(cx - u * 0.78, cy - u * 0.54);
        ctx.lineTo(cx - u * 0.42, cy - u * 0.84);
        ctx.moveTo(cx + u * 0.78, cy - u * 0.54);
        ctx.lineTo(cx + u * 0.42, cy - u * 0.84);
        ctx.moveTo(cx, cy - u * 0.3);
        ctx.lineTo(cx, cy + u * 0.08);
        ctx.lineTo(cx + u * 0.34, cy + u * 0.08);
        ctx.stroke();
        break;

      case 'settings':
        for (var g = 0; g < 8; g++) {
          var ga = (g * Math.PI) / 4;
          ctx.beginPath();
          ctx.moveTo(cx + Math.cos(ga) * u * 0.56, cy + Math.sin(ga) * u * 0.56);
          ctx.lineTo(cx + Math.cos(ga) * u * 0.86, cy + Math.sin(ga) * u * 0.86);
          ctx.stroke();
        }
        ctx.beginPath();
        ctx.arc(cx, cy, u * 0.55, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(cx, cy, u * 0.22, 0, Math.PI * 2);
        ctx.fill();
        break;

      case 'weather':
        ctx.beginPath();
        ctx.arc(cx + u * 0.25, cy - u * 0.3, u * 0.34, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.arc(cx - u * 0.3, cy + u * 0.22, u * 0.38, Math.PI * 0.5, Math.PI * 1.5);
        ctx.arc(cx + u * 0.02, cy + u * 0.06, u * 0.42, Math.PI * 1.05, Math.PI * 1.95);
        ctx.arc(cx + u * 0.4, cy + u * 0.28, u * 0.32, Math.PI * 1.5, Math.PI * 0.5);
        ctx.closePath();
        ctx.stroke();
        break;

      case 'music':
        ctx.beginPath();
        ctx.moveTo(cx - u * 0.24, cy + u * 0.44);
        ctx.lineTo(cx - u * 0.24, cy - u * 0.62);
        ctx.lineTo(cx + u * 0.62, cy - u * 0.82);
        ctx.lineTo(cx + u * 0.62, cy + u * 0.26);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(cx - u * 0.46, cy + u * 0.48, u * 0.24, 0, Math.PI * 2);
        ctx.arc(cx + u * 0.4, cy + u * 0.3, u * 0.24, 0, Math.PI * 2);
        ctx.fill();
        break;

      case 'memo':
        roundedRectPath(ctx, cx - u * 0.72, cy - u * 0.84, u * 1.44, u * 1.68, u * 0.22);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(cx - u * 0.38, cy - u * 0.32);
        ctx.lineTo(cx + u * 0.38, cy - u * 0.32);
        ctx.moveTo(cx - u * 0.38, cy + u * 0.06);
        ctx.lineTo(cx + u * 0.38, cy + u * 0.06);
        ctx.moveTo(cx - u * 0.38, cy + u * 0.44);
        ctx.lineTo(cx + u * 0.1, cy + u * 0.44);
        ctx.stroke();
        break;

      case 'calculator':
        roundedRectPath(ctx, cx - u * 0.74, cy - u * 0.86, u * 1.48, u * 1.72, u * 0.24);
        ctx.stroke();
        roundedRectPath(ctx, cx - u * 0.46, cy - u * 0.58, u * 0.92, u * 0.36, u * 0.08);
        ctx.fill();
        for (var r = 0; r < 2; r++) {
          for (var c = 0; c < 3; c++) {
            ctx.beginPath();
            ctx.arc(cx - u * 0.36 + c * u * 0.36, cy + u * 0.14 + r * u * 0.38, u * 0.09, 0, Math.PI * 2);
            ctx.fill();
          }
        }
        break;

      case 'map':
        ctx.beginPath();
        ctx.moveTo(cx, cy + u * 0.84);
        ctx.bezierCurveTo(cx - u * 0.78, cy + u * 0.18, cx - u * 0.72, cy - u * 0.82, cx, cy - u * 0.82);
        ctx.bezierCurveTo(cx + u * 0.72, cy - u * 0.82, cx + u * 0.78, cy + u * 0.18, cx, cy + u * 0.84);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(cx, cy - u * 0.18, u * 0.25, 0, Math.PI * 2);
        ctx.fill();
        break;

      case 'browser':
        ctx.beginPath();
        ctx.arc(cx, cy, u * 0.84, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(cx - u * 0.82, cy);
        ctx.lineTo(cx + u * 0.82, cy);
        ctx.ellipse(cx, cy, u * 0.4, u * 0.84, 0, 0, Math.PI * 2);
        ctx.stroke();
        break;

      case 'mail':
        roundedRectPath(ctx, cx - u * 0.88, cy - u * 0.62, u * 1.76, u * 1.24, u * 0.22);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(cx - u * 0.76, cy - u * 0.44);
        ctx.lineTo(cx, cy + u * 0.14);
        ctx.lineTo(cx + u * 0.76, cy - u * 0.44);
        ctx.stroke();
        break;

      case 'store':
        roundedRectPath(ctx, cx - u * 0.78, cy - u * 0.38, u * 1.56, u * 1.2, u * 0.22);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(cx, cy - u * 0.38, u * 0.4, Math.PI, 0);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(cx - u * 0.2, cy + u * 0.02);
        ctx.lineTo(cx + u * 0.24, cy + u * 0.24);
        ctx.lineTo(cx - u * 0.2, cy + u * 0.46);
        ctx.closePath();
        ctx.fill();
        break;

      case 'files':
        ctx.beginPath();
        ctx.moveTo(cx - u * 0.86, cy - u * 0.56);
        ctx.lineTo(cx - u * 0.18, cy - u * 0.56);
        ctx.lineTo(cx + u * 0.04, cy - u * 0.32);
        ctx.lineTo(cx + u * 0.86, cy - u * 0.32);
        ctx.lineTo(cx + u * 0.86, cy + u * 0.68);
        ctx.lineTo(cx - u * 0.86, cy + u * 0.68);
        ctx.closePath();
        ctx.stroke();
        break;

      case 'contacts':
        ctx.beginPath();
        ctx.arc(cx, cy - u * 0.32, u * 0.34, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(cx, cy + u * 0.88, u * 0.72, Math.PI * 1.15, Math.PI * 1.85);
        ctx.stroke();
        break;

      case 'wallet':
        roundedRectPath(ctx, cx - u * 0.88, cy - u * 0.56, u * 1.76, u * 1.18, u * 0.24);
        ctx.stroke();
        roundedRectPath(ctx, cx + u * 0.18, cy - u * 0.18, u * 0.7, u * 0.44, u * 0.14);
        ctx.fill();
        break;

      case 'health':
        ctx.beginPath();
        ctx.moveTo(cx, cy + u * 0.74);
        ctx.bezierCurveTo(cx - u * 0.98, cy + u * 0.15, cx - u * 0.94, cy - u * 0.75, cx - u * 0.36, cy - u * 0.72);
        ctx.bezierCurveTo(cx - u * 0.08, cy - u * 0.7, cx, cy - u * 0.4, cx, cy - u * 0.4);
        ctx.bezierCurveTo(cx, cy - u * 0.4, cx + u * 0.08, cy - u * 0.7, cx + u * 0.36, cy - u * 0.72);
        ctx.bezierCurveTo(cx + u * 0.94, cy - u * 0.75, cx + u * 0.98, cy + u * 0.15, cx, cy + u * 0.74);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(cx - u * 0.38, cy - u * 0.02);
        ctx.lineTo(cx - u * 0.12, cy - u * 0.02);
        ctx.lineTo(cx, cy - u * 0.28);
        ctx.lineTo(cx + u * 0.14, cy + u * 0.22);
        ctx.lineTo(cx + u * 0.38, cy - u * 0.02);
        ctx.strokeStyle = st.accent;
        ctx.stroke();
        break;

      case 'search':
        ctx.beginPath();
        ctx.arc(cx - u * 0.14, cy - u * 0.14, u * 0.58, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(cx + u * 0.28, cy + u * 0.28);
        ctx.lineTo(cx + u * 0.8, cy + u * 0.8);
        ctx.stroke();
        break;

      case 'voice':
        roundedRectPath(ctx, cx - u * 0.28, cy - u * 0.82, u * 0.56, u * 0.96, u * 0.28);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(cx, cy - u * 0.06, u * 0.58, 0.15, Math.PI - 0.15);
        ctx.moveTo(cx, cy + u * 0.52);
        ctx.lineTo(cx, cy + u * 0.84);
        ctx.moveTo(cx - u * 0.36, cy + u * 0.84);
        ctx.lineTo(cx + u * 0.36, cy + u * 0.84);
        ctx.stroke();
        break;

      case 'translate':
        ctx.beginPath();
        ctx.moveTo(cx - u * 0.76, cy - u * 0.44);
        ctx.lineTo(cx + u * 0.1, cy - u * 0.44);
        ctx.moveTo(cx - u * 0.34, cy - u * 0.72);
        ctx.lineTo(cx - u * 0.34, cy - u * 0.44);
        ctx.moveTo(cx - u * 0.62, cy + u * 0.28);
        ctx.quadraticCurveTo(cx - u * 0.16, cy - u * 0.02, cx - u * 0.06, cy - u * 0.44);
        ctx.moveTo(cx - u * 0.54, cy - u * 0.28);
        ctx.lineTo(cx - u * 0.04, cy + u * 0.24);
        ctx.stroke();
        ctx.strokeStyle = st.accent;
        ctx.beginPath();
        ctx.moveTo(cx + u * 0.18, cy + u * 0.72);
        ctx.lineTo(cx + u * 0.48, cy - u * 0.08);
        ctx.lineTo(cx + u * 0.78, cy + u * 0.72);
        ctx.moveTo(cx + u * 0.28, cy + u * 0.46);
        ctx.lineTo(cx + u * 0.68, cy + u * 0.46);
        ctx.stroke();
        break;

      case 'qr':
        roundedRectPath(ctx, cx - u * 0.78, cy - u * 0.78, u * 0.58, u * 0.58, u * 0.1);
        ctx.stroke();
        roundedRectPath(ctx, cx + u * 0.2, cy - u * 0.78, u * 0.58, u * 0.58, u * 0.1);
        ctx.stroke();
        roundedRectPath(ctx, cx - u * 0.78, cy + u * 0.2, u * 0.58, u * 0.58, u * 0.1);
        ctx.stroke();
        roundedRectPath(ctx, cx + u * 0.2, cy + u * 0.2, u * 0.28, u * 0.28, u * 0.06);
        ctx.fill();
        roundedRectPath(ctx, cx + u * 0.52, cy + u * 0.52, u * 0.28, u * 0.28, u * 0.06);
        ctx.fill();
        break;

      case 'bookmark':
        ctx.beginPath();
        ctx.moveTo(cx - u * 0.56, cy - u * 0.82);
        ctx.lineTo(cx + u * 0.56, cy - u * 0.82);
        ctx.lineTo(cx + u * 0.56, cy + u * 0.82);
        ctx.lineTo(cx, cy + u * 0.36);
        ctx.lineTo(cx - u * 0.56, cy + u * 0.82);
        ctx.closePath();
        ctx.stroke();
        break;

      case 'checklist':
        ctx.beginPath();
        ctx.moveTo(cx - u * 0.78, cy - u * 0.38);
        ctx.lineTo(cx - u * 0.56, cy - u * 0.16);
        ctx.lineTo(cx - u * 0.24, cy - u * 0.58);
        ctx.moveTo(cx - u * 0.78, cy + u * 0.34);
        ctx.lineTo(cx - u * 0.56, cy + u * 0.56);
        ctx.lineTo(cx - u * 0.24, cy + u * 0.14);
        ctx.strokeStyle = st.accent;
        ctx.stroke();
        ctx.strokeStyle = st.stroke;
        ctx.beginPath();
        ctx.moveTo(cx + u * 0.02, cy - u * 0.34);
        ctx.lineTo(cx + u * 0.82, cy - u * 0.34);
        ctx.moveTo(cx + u * 0.02, cy + u * 0.38);
        ctx.lineTo(cx + u * 0.82, cy + u * 0.38);
        ctx.stroke();
        break;

      case 'timer':
        ctx.beginPath();
        ctx.arc(cx, cy + u * 0.14, u * 0.72, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(cx - u * 0.3, cy - u * 0.82);
        ctx.lineTo(cx + u * 0.3, cy - u * 0.82);
        ctx.moveTo(cx, cy - u * 0.82);
        ctx.lineTo(cx, cy - u * 0.58);
        ctx.moveTo(cx, cy + u * 0.14);
        ctx.lineTo(cx + u * 0.36, cy - u * 0.22);
        ctx.stroke();
        break;

      case 'news':
        roundedRectPath(ctx, cx - u * 0.84, cy - u * 0.72, u * 1.68, u * 1.44, u * 0.2);
        ctx.stroke();
        roundedRectPath(ctx, cx - u * 0.54, cy - u * 0.42, u * 0.54, u * 0.46, u * 0.08);
        ctx.fill();
        ctx.beginPath();
        ctx.moveTo(cx + u * 0.18, cy - u * 0.34);
        ctx.lineTo(cx + u * 0.56, cy - u * 0.34);
        ctx.moveTo(cx + u * 0.18, cy - u * 0.02);
        ctx.lineTo(cx + u * 0.56, cy - u * 0.02);
        ctx.moveTo(cx - u * 0.54, cy + u * 0.36);
        ctx.lineTo(cx + u * 0.56, cy + u * 0.36);
        ctx.stroke();
        break;

      case 'book':
        ctx.beginPath();
        ctx.moveTo(cx, cy - u * 0.56);
        ctx.quadraticCurveTo(cx - u * 0.45, cy - u * 0.74, cx - u * 0.84, cy - u * 0.52);
        ctx.lineTo(cx - u * 0.84, cy + u * 0.64);
        ctx.quadraticCurveTo(cx - u * 0.45, cy + u * 0.44, cx, cy + u * 0.66);
        ctx.quadraticCurveTo(cx + u * 0.45, cy + u * 0.44, cx + u * 0.84, cy + u * 0.64);
        ctx.lineTo(cx + u * 0.84, cy - u * 0.52);
        ctx.quadraticCurveTo(cx + u * 0.45, cy - u * 0.74, cx, cy - u * 0.56);
        ctx.lineTo(cx, cy + u * 0.66);
        ctx.stroke();
        break;

      case 'game':
        roundedRectPath(ctx, cx - u * 0.9, cy - u * 0.48, u * 1.8, u * 1.0, u * 0.45);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(cx - u * 0.56, cy + u * 0.02);
        ctx.lineTo(cx - u * 0.18, cy + u * 0.02);
        ctx.moveTo(cx - u * 0.37, cy - u * 0.18);
        ctx.lineTo(cx - u * 0.37, cy + u * 0.22);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(cx + u * 0.28, cy - u * 0.08, u * 0.1, 0, Math.PI * 2);
        ctx.arc(cx + u * 0.54, cy + u * 0.12, u * 0.1, 0, Math.PI * 2);
        ctx.fill();
        break;

      case 'shopping':
        ctx.beginPath();
        ctx.moveTo(cx - u * 0.88, cy - u * 0.58);
        ctx.lineTo(cx - u * 0.54, cy - u * 0.58);
        ctx.lineTo(cx - u * 0.32, cy + u * 0.3);
        ctx.lineTo(cx + u * 0.66, cy + u * 0.3);
        ctx.lineTo(cx + u * 0.84, cy - u * 0.28);
        ctx.lineTo(cx - u * 0.44, cy - u * 0.28);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(cx - u * 0.22, cy + u * 0.68, u * 0.14, 0, Math.PI * 2);
        ctx.arc(cx + u * 0.52, cy + u * 0.68, u * 0.14, 0, Math.PI * 2);
        ctx.fill();
        break;

      case 'cloud':
        ctx.beginPath();
        ctx.arc(cx - u * 0.36, cy + u * 0.18, u * 0.38, Math.PI * 0.5, Math.PI * 1.5);
        ctx.arc(cx, cy - u * 0.08, u * 0.46, Math.PI * 1.05, Math.PI * 1.95);
        ctx.arc(cx + u * 0.44, cy + u * 0.22, u * 0.34, Math.PI * 1.5, Math.PI * 0.5);
        ctx.closePath();
        ctx.stroke();
        break;

      case 'security':
        ctx.beginPath();
        ctx.moveTo(cx, cy - u * 0.86);
        ctx.lineTo(cx + u * 0.72, cy - u * 0.54);
        ctx.lineTo(cx + u * 0.72, cy + u * 0.06);
        ctx.quadraticCurveTo(cx + u * 0.68, cy + u * 0.62, cx, cy + u * 0.88);
        ctx.quadraticCurveTo(cx - u * 0.68, cy + u * 0.62, cx - u * 0.72, cy + u * 0.06);
        ctx.lineTo(cx - u * 0.72, cy - u * 0.54);
        ctx.closePath();
        ctx.stroke();
        ctx.strokeStyle = st.accent;
        ctx.beginPath();
        ctx.moveTo(cx - u * 0.28, cy + u * 0.02);
        ctx.lineTo(cx - u * 0.05, cy + u * 0.26);
        ctx.lineTo(cx + u * 0.34, cy - u * 0.22);
        ctx.stroke();
        break;

      default:
        ctx.beginPath();
        ctx.arc(cx, cy, u * 0.6, 0, Math.PI * 2);
        ctx.stroke();
    }
    ctx.restore();
  }

  function renderIconToCanvas(canvas, packId, iconId, size) {
    var s = Number(size || canvas.width || 128);
    if (canvas.width !== s) canvas.width = s;
    if (canvas.height !== s) canvas.height = s;
    var ctx = canvas.getContext('2d');
    var pack = getPackById(packId);
    var st = pack.style;

    ctx.clearRect(0, 0, s, s);
    ctx.save();

    // Squircle icon background (Samsung One UI / Theme Park harmonious radius)
    var pad = s * 0.04;
    var box = s - pad * 2;
    var radius = s * 0.27;
    roundedRectPath(ctx, pad, pad, box, box, radius);
    var bgGrad = ctx.createLinearGradient(0, 0, s, s);
    bgGrad.addColorStop(0, st.bgStart);
    bgGrad.addColorStop(1, st.bgEnd);
    ctx.fillStyle = bgGrad;
    ctx.fill();

    // Inner aesthetic highlight / glow
    ctx.save();
    ctx.clip();
    var radGlow = ctx.createRadialGradient(s * 0.28, s * 0.2, 0, s * 0.45, s * 0.45, s * 0.72);
    radGlow.addColorStop(0, st.glow);
    radGlow.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = radGlow;
    ctx.fillRect(0, 0, s, s);

    if (st.mode === 'clay') {
      // Soft top sheen for clay style
      var sheen = ctx.createLinearGradient(0, 0, 0, s * 0.45);
      sheen.addColorStop(0, 'rgba(255,255,255,0.65)');
      sheen.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = sheen;
      ctx.fillRect(0, 0, s, s * 0.45);
    } else if (st.mode === 'glass' || st.mode === 'aurora') {
      var glassSheen = ctx.createLinearGradient(0, 0, s * 0.7, s * 0.5);
      glassSheen.addColorStop(0, 'rgba(255,255,255,0.22)');
      glassSheen.addColorStop(0.5, 'rgba(255,255,255,0.03)');
      glassSheen.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = glassSheen;
      ctx.fillRect(0, 0, s, s);
    }
    ctx.restore();

    // Crisp outer rim
    roundedRectPath(ctx, pad + s * 0.014, pad + s * 0.014, box - s * 0.028, box - s * 0.028, radius - s * 0.012);
    ctx.strokeStyle = st.border;
    ctx.lineWidth = Math.max(1.5, s * 0.024);
    ctx.stroke();

    // Crisp symbol
    drawSymbol(ctx, iconId, s, st);
    ctx.restore();
    return canvas;
  }

  function exportIconPngDataUrl(packId, iconId) {
    var pack = getPackById(packId);
    var canvas = document.createElement('canvas');
    renderIconToCanvas(canvas, pack.id, iconId, 512);
    return {
      dataUrl: canvas.toDataURL('image/png'),
      fileName: 'FoldFlow_' + pack.folderName + '_' + iconId + '_512.png',
      folderName: pack.folderName
    };
  }

  var api = {
    ICON_PACKS: ICON_PACKS,
    ICON_ITEMS: ICON_ITEMS,
    getPackById: getPackById,
    renderIconToCanvas: renderIconToCanvas,
    exportIconPngDataUrl: exportIconPngDataUrl
  };

  if (root && typeof root === 'object') root.FoldFlowIcons = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
