/**
 * FoldFlow v3.0 — 3D 아이소메트릭 디오라마 투트랙 카탈로그
 * 4대 스튜디오 마스터 3D 방 × 3가지 시간대/조명 에디션 = 총 12종 라이브 컬렉션
 * 각 방의 핵심 소품 4곳은 실제 1024×1024 마스터 아트워크의 정확한 비율 좌표(x, y)에 매핑됨
 */
(function (root) {
  'use strict';

  var ROOMS = [
    {
      id: 'cozy_matcha',
      track: 'cozy',
      trackLabel: 'Cozy Light',
      title: '햇살 말차 데스크 룸',
      subtitle: '오후 햇살이 드는 세이지 그린 아치 창문과 LP 턴테이블',
      asset: './assets/dioramas/diorama_cozy_matcha.jpg',
      thumb: './assets/dioramas/diorama_cozy_matcha_thumb.jpg',
      drawableName: 'diorama_cozy_matcha',
      backdrop: '#EBDCC3',
      uiMode: 'light',
      ambientType: 'sunroom',
      recommendedIconPack: 'soft_clay',
      props: [
        {
          id: 'matcha_lp',
          label: 'LP 턴테이블',
          x: 0.485,
          y: 0.628,
          appSuggestion: '음악 앱 (YouTube Music · Spotify · 멜론)',
          tip: '투명 아이콘을 턴테이블 위에 올리면 LP판을 탭해 바로 음악을 재생할 수 있어요.'
        },
        {
          id: 'matcha_cat',
          label: '창가 고양이',
          x: 0.695,
          y: 0.665,
          appSuggestion: '날씨 · 시계 · 힐링 위젯',
          tip: '창틀 위 고양이 자리에 투명 날씨/알람 아이콘을 배치하면 감성 홈 화면 완성!'
        },
        {
          id: 'matcha_frame',
          label: '벽면 액자',
          x: 0.340,
          y: 0.510,
          appSuggestion: '갤러리 · 사진 앨범',
          tip: '벽면 액자를 누르면 갤러리나 최애 사진 위젯이 열리도록 홈업(Home Up)에서 배치해 보세요.'
        },
        {
          id: 'matcha_cup',
          label: '말차잔',
          x: 0.285,
          y: 0.725,
          appSuggestion: '메모 · 투두 · 카페 타이머',
          tip: '책상 위 말차잔을 탭하면 오늘의 메모나 루틴 체크리스트가 바로 열리게 꾸며보세요.'
        }
      ]
    },
    {
      id: 'cozy_cafe',
      track: 'cozy',
      trackLabel: 'Cozy Light',
      title: '버터 크림 홈카페',
      subtitle: '김이 모락모락 나는 라떼와 버터 옐로 에스프레소 바',
      asset: './assets/dioramas/diorama_cozy_cafe.jpg',
      thumb: './assets/dioramas/diorama_cozy_cafe_thumb.jpg',
      drawableName: 'diorama_cozy_cafe',
      backdrop: '#E9D9C0',
      uiMode: 'light',
      ambientType: 'cafe',
      recommendedIconPack: 'soft_clay',
      props: [
        {
          id: 'cafe_machine',
          label: '에스프레소',
          x: 0.410,
          y: 0.575,
          appSuggestion: '시계 · 알람 · 포모도로 타이머',
          tip: '에스프레소 머신을 누르면 아침 알람이나 집중 타이머가 켜지는 위트 있는 홈 화면!'
        },
        {
          id: 'cafe_latte',
          label: '라떼잔',
          x: 0.615,
          y: 0.525,
          appSuggestion: '음악 · 카페 재즈 플레이리스트',
          tip: '김이 올라오는 라떼잔 위에 투명 음악 앱 아이콘을 겹쳐 감성 홈카페를 완성하세요.'
        },
        {
          id: 'cafe_shelf',
          label: '머그 선반',
          x: 0.280,
          y: 0.435,
          appSuggestion: '캘린더 · 메모 · 리마인더',
          tip: '벽 선반 자리에 캘린더나 메모 앱을 숨겨두면 깔끔한 미니멀 방이 유지됩니다.'
        },
        {
          id: 'cafe_croissant',
          label: '크루아상',
          x: 0.705,
          y: 0.640,
          appSuggestion: '메시지 · 채팅 · 피드',
          tip: '테이블 위 크루아상을 탭해 자주 쓰는 메신저나 피드를 열어보세요.'
        }
      ]
    },
    {
      id: 'dark_desk',
      track: 'dark',
      trackLabel: 'Dark Desk & Lounge',
      title: '미드나잇 프로 데스크',
      subtitle: 'OLED 블랙 월넛 루버와 커브드 울트라와이드 스튜디오',
      asset: './assets/dioramas/diorama_dark_desk.jpg',
      thumb: './assets/dioramas/diorama_dark_desk_thumb.jpg',
      drawableName: 'diorama_dark_desk',
      backdrop: '#111316',
      uiMode: 'dark',
      ambientType: 'desk',
      recommendedIconPack: 'frosted_dark',
      props: [
        {
          id: 'desk_monitor',
          label: '커브드 모니터',
          x: 0.500,
          y: 0.428,
          appSuggestion: '브라우저 · 유튜브 · 업무 허브',
          tip: '폴드 중앙 힌지에 딱 걸친 모니터 화면 위에 투명 브라우저/영상 아이콘을 올려보세요.'
        },
        {
          id: 'desk_keyboard',
          label: '키보드',
          x: 0.486,
          y: 0.618,
          appSuggestion: '메모 · 메신저 · AI 어시스턴트',
          tip: '키보드를 탭하면 메모장이나 메신저가 즉시 열리도록 배치하면 실용성 만점!'
        },
        {
          id: 'desk_speaker',
          label: '스피커',
          x: 0.295,
          y: 0.530,
          appSuggestion: '음악 · 팟캐스트 · 라디오',
          tip: '스피커 유닛 자리에 투명 음악 앱 아이콘을 얹어 직관적인 오디오 숏컷을 만드세요.'
        },
        {
          id: 'desk_lamp',
          label: '데스크 램프',
          x: 0.725,
          y: 0.515,
          appSuggestion: '설정 · 스마트홈 · 모드/루틴',
          tip: '데스크 스탠드를 누르면 스마트홈이나 기기 설정이 열리도록 연결해 보세요.'
        }
      ]
    },
    {
      id: 'dark_jazz',
      track: 'dark',
      trackLabel: 'Dark Desk & Lounge',
      title: '비 오는 다크 우드 재즈 서재',
      subtitle: '빗방울 맺힌 시티뷰 창문, 황동 플로어 램프, 듀얼 LP 바',
      asset: './assets/dioramas/diorama_dark_jazz.jpg',
      thumb: './assets/dioramas/diorama_dark_jazz_thumb.jpg',
      drawableName: 'diorama_dark_jazz',
      backdrop: '#08090B',
      uiMode: 'dark',
      ambientType: 'jazz',
      recommendedIconPack: 'frosted_dark',
      props: [
        {
          id: 'jazz_lp',
          label: 'LP 턴테이블',
          x: 0.480,
          y: 0.548,
          appSuggestion: '음악 · 재즈 플레이리스트',
          tip: '월넛 장식장 위 LP 턴테이블을 누르면 밤에 어울리는 음악 앱이 바로 켜집니다.'
        },
        {
          id: 'jazz_window',
          label: '비 오는 창문',
          x: 0.725,
          y: 0.425,
          appSuggestion: '날씨 · 시계 · 캘린더',
          tip: '빗방울과 보케가 흐르는 창문 위에 투명 날씨 앱을 올려 몰입감을 극대화하세요.'
        },
        {
          id: 'jazz_lamp',
          label: '황동 램프',
          x: 0.235,
          y: 0.465,
          appSuggestion: '스마트홈 · 설정 · 손전등',
          tip: '은은하게 숨 쉬는 황동 스탠드를 탭해 조명 제어 또는 설정 앱을 바로 열어보세요.'
        },
        {
          id: 'jazz_chair',
          label: '라운지 체어',
          x: 0.345,
          y: 0.695,
          appSuggestion: '전자책 · 메모 · 뉴스',
          tip: '안락한 가죽 체어와 테이블 자리에 독서 앱이나 메모 앱을 배치하면 완벽한 서재 홈!'
        }
      ]
    }
  ];

  // 각 마스터 방 × 3가지 시간대/조명 에디션 = 총 12종
  var MOOD_TEMPLATES = {
    cozy: [
      {
        suffix: 'day',
        code: 0,
        name: '오리지널 데이',
        shortLabel: '오리지널',
        badge: '무료',
        pro: false,
        swatch: '#EBDCC3',
        filterCss: 'none',
        gradeTint: 'rgba(255, 245, 224, 0.04)',
        gradeBlend: 'soft-light',
        vignetteAlpha: 0.10,
        particleColor: 'rgba(255, 246, 220, 0.72)',
        glowColor: 'rgba(255, 232, 184, 0.24)',
        rippleColor: 'rgba(255, 250, 238, 0.62)'
      },
      {
        suffix: 'golden',
        code: 1,
        name: '골든 아워 노을',
        shortLabel: '골든 아워',
        badge: 'PRO',
        pro: true,
        swatch: '#E6B37E',
        filterCss: 'sepia(0.24) saturate(1.22) brightness(0.96) contrast(1.04)',
        gradeTint: 'rgba(238, 152, 74, 0.22)',
        gradeBlend: 'soft-light',
        vignetteAlpha: 0.22,
        particleColor: 'rgba(255, 212, 148, 0.80)',
        glowColor: 'rgba(246, 168, 92, 0.34)',
        rippleColor: 'rgba(255, 218, 164, 0.65)'
      },
      {
        suffix: 'blue',
        code: 2,
        name: '블루 아워 새벽',
        shortLabel: '블루 아워',
        badge: 'PRO',
        pro: true,
        swatch: '#8AA0BE',
        filterCss: 'brightness(0.76) contrast(1.08) saturate(0.86) hue-rotate(-14deg)',
        gradeTint: 'rgba(42, 74, 132, 0.34)',
        gradeBlend: 'multiply',
        vignetteAlpha: 0.34,
        particleColor: 'rgba(216, 232, 255, 0.68)',
        glowColor: 'rgba(138, 178, 242, 0.26)',
        rippleColor: 'rgba(214, 232, 255, 0.56)'
      }
    ],
    dark: [
      {
        suffix: 'midnight',
        code: 0,
        name: '오리지널 미드나잇',
        shortLabel: '오리지널',
        badge: '무료',
        pro: false,
        swatch: '#1B1E24',
        filterCss: 'none',
        gradeTint: 'rgba(212, 165, 116, 0.05)',
        gradeBlend: 'soft-light',
        vignetteAlpha: 0.22,
        particleColor: 'rgba(245, 216, 174, 0.65)',
        glowColor: 'rgba(232, 178, 116, 0.28)',
        rippleColor: 'rgba(242, 214, 174, 0.52)'
      },
      {
        suffix: 'amber',
        code: 1,
        name: '웜 앰버 라운지',
        shortLabel: '웜 앰버',
        badge: 'PRO',
        pro: true,
        swatch: '#6B4729',
        filterCss: 'sepia(0.22) saturate(1.26) brightness(1.04) contrast(1.06)',
        gradeTint: 'rgba(224, 134, 52, 0.20)',
        gradeBlend: 'soft-light',
        vignetteAlpha: 0.26,
        particleColor: 'rgba(255, 198, 128, 0.78)',
        glowColor: 'rgba(248, 160, 74, 0.38)',
        rippleColor: 'rgba(255, 206, 146, 0.58)'
      },
      {
        suffix: 'oled',
        code: 2,
        name: '딥 나이트 OLED',
        shortLabel: '딥 OLED',
        badge: 'PRO',
        pro: true,
        swatch: '#0D1729',
        filterCss: 'brightness(0.86) contrast(1.16) saturate(0.92) hue-rotate(12deg)',
        gradeTint: 'rgba(26, 62, 128, 0.26)',
        gradeBlend: 'multiply',
        vignetteAlpha: 0.40,
        particleColor: 'rgba(182, 214, 255, 0.64)',
        glowColor: 'rgba(116, 168, 245, 0.30)',
        rippleColor: 'rgba(186, 218, 255, 0.54)'
      }
    ]
  };

  var EDITIONS = [];
  ROOMS.forEach(function (room) {
    var moods = MOOD_TEMPLATES[room.track];
    moods.forEach(function (mood) {
      EDITIONS.push({
        id: room.id + '_' + mood.suffix,
        roomId: room.id,
        track: room.track,
        trackLabel: room.trackLabel,
        roomTitle: room.title,
        subtitle: room.subtitle,
        moodSuffix: mood.suffix,
        moodCode: mood.code,
        moodName: mood.name,
        moodShort: mood.shortLabel,
        displayName: room.title + ' · ' + mood.shortLabel,
        pro: mood.pro,
        badge: mood.badge,
        swatch: mood.swatch,
        asset: room.asset,
        thumb: room.thumb,
        drawableName: room.drawableName,
        backdrop: room.backdrop,
        uiMode: room.uiMode,
        ambientType: room.ambientType,
        recommendedIconPack: room.recommendedIconPack,
        props: room.props,
        filterCss: mood.filterCss,
        gradeTint: mood.gradeTint,
        gradeBlend: mood.gradeBlend,
        vignetteAlpha: mood.vignetteAlpha,
        particleColor: mood.particleColor,
        glowColor: mood.glowColor,
        rippleColor: mood.rippleColor
      });
    });
  });

  function getRoomById(roomId) {
    for (var i = 0; i < ROOMS.length; i++) {
      if (ROOMS[i].id === roomId) return ROOMS[i];
    }
    return ROOMS[0];
  }

  function getEditionById(editionId) {
    for (var i = 0; i < EDITIONS.length; i++) {
      if (EDITIONS[i].id === editionId) return EDITIONS[i];
    }
    return EDITIONS[0];
  }

  function getEditionsForRoom(roomId) {
    return EDITIONS.filter(function (e) { return e.roomId === roomId; });
  }

  var api = {
    ROOMS: ROOMS,
    EDITIONS: EDITIONS,
    getRoomById: getRoomById,
    getEditionById: getEditionById,
    getEditionsForRoom: getEditionsForRoom
  };

  if (root && typeof root === 'object') root.FoldFlowCatalog = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
