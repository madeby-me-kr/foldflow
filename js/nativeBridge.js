/**
 * FoldFlow 네이티브 브리지 (Capacitor 6 FoldFlowPlugin <-> 웹 폴백)
 */
(function (root) {
  'use strict';

  function getFoldFlowPlugin() {
    var cap = root && root.Capacitor;
    if (!cap || !cap.Plugins || !cap.Plugins.FoldFlow) return null;
    var isNative = typeof cap.isNativePlatform === 'function' ? Boolean(cap.isNativePlatform()) : Boolean(cap.isNative);
    if (!isNative) return null;
    return cap.Plugins.FoldFlow;
  }

  function isNative() {
    return Boolean(getFoldFlowPlugin());
  }

  function downloadDataUrlInBrowser(dataUrl, fileName) {
    if (typeof document === 'undefined') return false;
    var a = document.createElement('a');
    a.href = dataUrl;
    a.download = fileName || 'foldflow.png';
    a.rel = 'noopener';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    return true;
  }

  async function applyLiveWallpaper(payload) {
    var plugin = getFoldFlowPlugin();
    if (plugin && typeof plugin.applyLiveWallpaper === 'function') {
      return await plugin.applyLiveWallpaper({
        themeId: String(payload.themeId || 'aurora-fold'),
        speed: String(payload.speed || 'normal'),
        accentIndex: Number(payload.accentIndex || 0),
        fpsCap: Number(payload.fpsCap || 60)
      });
    }
    return { ok: false, webDemo: true, reason: 'ANDROID_NATIVE_REQUIRED' };
  }

  async function saveImage(dataUrl, fileName, subfolder) {
    var plugin = getFoldFlowPlugin();
    if (plugin && typeof plugin.saveImageToGallery === 'function') {
      return await plugin.saveImageToGallery({
        base64: dataUrl,
        fileName: fileName,
        subfolder: subfolder || 'Wallpapers'
      });
    }
    var downloaded = downloadDataUrlInBrowser(dataUrl, fileName);
    return {
      ok: downloaded,
      webDownload: true,
      fileName: fileName,
      relativePath: 'Downloads/' + fileName
    };
  }

  async function openGoodLockOrThemePark() {
    var plugin = getFoldFlowPlugin();
    if (plugin && typeof plugin.openGoodLockOrThemePark === 'function') {
      return await plugin.openGoodLockOrThemePark();
    }
    return { opened: false, webDemo: true };
  }

  var api = {
    isNative: isNative,
    applyLiveWallpaper: applyLiveWallpaper,
    saveImage: saveImage,
    openGoodLockOrThemePark: openGoodLockOrThemePark
  };

  if (root && typeof root === 'object') root.FoldFlowBridge = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
