/**
 * FoldFlow v3.0 Google AdMob 클라이언트 (하단 적응형 배너 + 보상형 동영상 광고 영구 잠금 해제)
 * - Capacitor 6 + @capacitor-community/admob ^6.2.0 호환
 * - 기본값: Google 공식 테스트 ID (CI에서 scripts/patch-android-native.mjs --inject-web-config로 실 ID 주입)
 * - 웹/PWA 브라우저 환경에서는 오류 없이 안전하게 동작하며, 보상형 잠금 해제 시 웹 체험 해제 플로우 지원
 */
(function (root) {
  'use strict';

  var TEST_ANDROID_APP_ID = 'ca-app-pub-3940256099942544~3347511713';
  var TEST_BANNER_UNIT_ID = 'ca-app-pub-3940256099942544/6300978111';
  var TEST_REWARDED_UNIT_ID = 'ca-app-pub-3940256099942544/5224354917';
  var DEFAULT_BANNER_HEIGHT_PX = 64;

  // CI 패치 대상 설정 블록 (patch-android-native.mjs --inject-web-config)
  var AD_CONFIG = {
    admobAndroidAppId: 'ca-app-pub-3940256099942544~3347511713',
    admobBannerUnitId: 'ca-app-pub-3940256099942544/6300978111',
    admobRewardedUnitId: 'ca-app-pub-3940256099942544/5224354917',
    isTesting: true
  };

  function createAdMobClient(options) {
    options = options || {};
    var getCapacitor = typeof options.getCapacitor === 'function'
      ? options.getCapacitor
      : function () { return options.capacitor || (root && root.Capacitor) || null; };
    var overrideConfig = options.config || null;
    var initialized = false;
    var bannerShown = false;

    function getAdConfig() {
      var cfg = overrideConfig || AD_CONFIG;
      var appId = String(cfg.admobAndroidAppId || TEST_ANDROID_APP_ID).trim() || TEST_ANDROID_APP_ID;
      var bannerUnitId = String(cfg.admobBannerUnitId || TEST_BANNER_UNIT_ID).trim() || TEST_BANNER_UNIT_ID;
      var rewardedUnitId = String(cfg.admobRewardedUnitId || TEST_REWARDED_UNIT_ID).trim() || TEST_REWARDED_UNIT_ID;
      var usesTestId = appId === TEST_ANDROID_APP_ID || bannerUnitId === TEST_BANNER_UNIT_ID || rewardedUnitId === TEST_REWARDED_UNIT_ID;
      var isTesting = typeof cfg.isTesting === 'boolean' ? (cfg.isTesting || usesTestId) : usesTestId;
      return {
        appId: appId,
        bannerUnitId: bannerUnitId,
        rewardedUnitId: rewardedUnitId,
        isTesting: isTesting
      };
    }

    function getNativePlugin() {
      var cap = getCapacitor();
      if (!cap || !cap.Plugins || !cap.Plugins.AdMob) return null;
      var isNative = typeof cap.isNativePlatform === 'function'
        ? Boolean(cap.isNativePlatform())
        : Boolean(cap.isNative);
      var platform = typeof cap.getPlatform === 'function' ? String(cap.getPlatform() || '').toLowerCase() : 'android';
      if (!isNative || (platform && platform !== 'android' && platform !== 'ios')) return null;
      return { plugin: cap.Plugins.AdMob, platform: platform || 'android' };
    }

    function isNativeAvailable() {
      return Boolean(getNativePlugin());
    }

    function applySafePadding(heightPx) {
      if (typeof document === 'undefined' || !document.body) return;
      var h = Math.max(DEFAULT_BANNER_HEIGHT_PX, Math.ceil(Number(heightPx) || DEFAULT_BANNER_HEIGHT_PX));
      document.documentElement.style.setProperty('--admob-banner-height', h + 'px');
      document.body.classList.add('admob-banner-active');
    }

    function clearSafePadding() {
      if (typeof document === 'undefined' || !document.body) return;
      document.documentElement.style.setProperty('--admob-banner-height', '0px');
      document.body.classList.remove('admob-banner-active');
    }

    async function ensureInitialized(adMob, cfg) {
      if (!initialized && typeof adMob.initialize === 'function') {
        await adMob.initialize({
          initializeForTesting: Boolean(cfg.isTesting)
        });
        initialized = true;
      }
    }

    async function initAndShowBottomBanner() {
      var nativeEnv = getNativePlugin();
      if (!nativeEnv) {
        return { ok: false, skipped: true, reason: 'WEB_ENVIRONMENT' };
      }

      var adMob = nativeEnv.plugin;
      var cfg = getAdConfig();

      try {
        await ensureInitialized(adMob, cfg);

        if (typeof adMob.addListener === 'function') {
          try {
            await adMob.addListener('bannerAdSizeChanged', function (info) {
              if (info && Number(info.height) > 0) {
                applySafePadding(Number(info.height) + 8);
              }
            });
          } catch (_e) {}
        }

        if (bannerShown) {
          return { ok: true, alreadyShown: true, adId: cfg.bannerUnitId, isTesting: cfg.isTesting };
        }

        applySafePadding(DEFAULT_BANNER_HEIGHT_PX);

        if (typeof adMob.showBanner === 'function') {
          await adMob.showBanner({
            adId: cfg.bannerUnitId,
            adSize: 'ADAPTIVE_BANNER',
            position: 'BOTTOM_CENTER',
            margin: 0,
            isTesting: Boolean(cfg.isTesting)
          });
          bannerShown = true;
        }

        return { ok: true, shown: true, adId: cfg.bannerUnitId, isTesting: cfg.isTesting };
      } catch (err) {
        clearSafePadding();
        return {
          ok: false,
          skipped: false,
          reason: 'ADMOB_BANNER_ERROR',
          detail: err && err.message ? err.message : String(err || '')
        };
      }
    }

    async function showRewardedUnlockAd() {
      var nativeEnv = getNativePlugin();
      if (!nativeEnv) {
        return {
          ok: true,
          rewarded: true,
          webDemo: true,
          reason: 'WEB_DEMO_TRIAL_UNLOCK'
        };
      }

      var adMob = nativeEnv.plugin;
      var cfg = getAdConfig();

      try {
        await ensureInitialized(adMob, cfg);

        if (typeof adMob.prepareRewardVideoAd === 'function') {
          await adMob.prepareRewardVideoAd({
            adId: cfg.rewardedUnitId,
            isTesting: Boolean(cfg.isTesting)
          });
        }

        if (typeof adMob.showRewardVideoAd === 'function') {
          var rewardItem = await adMob.showRewardVideoAd();
          var granted = Boolean(rewardItem && (Number(rewardItem.amount) > 0 || rewardItem.type));
          return {
            ok: granted,
            rewarded: granted,
            adId: cfg.rewardedUnitId,
            isTesting: cfg.isTesting,
            reward: rewardItem || null
          };
        }

        return { ok: false, rewarded: false, reason: 'REWARDED_API_UNAVAILABLE' };
      } catch (err) {
        return {
          ok: false,
          rewarded: false,
          reason: 'ADMOB_REWARDED_ERROR',
          detail: err && err.message ? err.message : String(err || '')
        };
      }
    }

    async function hideBanner() {
      var nativeEnv = getNativePlugin();
      clearSafePadding();
      bannerShown = false;
      if (!nativeEnv || typeof nativeEnv.plugin.hideBanner !== 'function') {
        return { ok: true, skipped: true };
      }
      try {
        await nativeEnv.plugin.hideBanner();
        return { ok: true };
      } catch (_e) {
        return { ok: false };
      }
    }

    return {
      TEST_ANDROID_APP_ID: TEST_ANDROID_APP_ID,
      TEST_BANNER_UNIT_ID: TEST_BANNER_UNIT_ID,
      TEST_REWARDED_UNIT_ID: TEST_REWARDED_UNIT_ID,
      AD_CONFIG: AD_CONFIG,
      getAdConfig: getAdConfig,
      isNativeAvailable: isNativeAvailable,
      initAndShowBottomBanner: initAndShowBottomBanner,
      showRewardedUnlockAd: showRewardedUnlockAd,
      hideBanner: hideBanner
    };
  }

  var defaultClient = createAdMobClient();
  defaultClient.createAdMobClient = createAdMobClient;

  if (root && typeof root === 'object') root.FoldFlowAdMob = defaultClient;
  if (typeof module !== 'undefined' && module.exports) module.exports = defaultClient;
})(typeof window !== 'undefined' ? window : globalThis);
