/**
 * 导航与胶囊的尺寸计算，加上深浅色判断。
 * 胶囊（右上角 ···/关闭）是微信画在最上层的，页面顶部内容必须避开它。
 */
let menuCache = null;

function metrics() {
  let statusBar = 20;
  let winW = 375;
  let navH = 44;
  let capsuleSafe = 96;
  let capsuleBottom = 64;

  try {
    const info = wx.getWindowInfo ? wx.getWindowInfo() : wx.getSystemInfoSync();
    statusBar = info.statusBarHeight || 20;
    winW = info.windowWidth || 375;
  } catch (e) {}

  if (!menuCache) {
    try {
      const m = wx.getMenuButtonBoundingClientRect ? wx.getMenuButtonBoundingClientRect() : null;
      if (m && m.height > 0 && m.left > 0) menuCache = m;
    } catch (e) {}
  }

  if (menuCache) {
    navH = Math.min(56, Math.max(40, (menuCache.top - statusBar) * 2 + menuCache.height));
    capsuleSafe = Math.max(24, winW - menuCache.left + 8);
    capsuleBottom = menuCache.bottom;
  } else {
    capsuleBottom = statusBar + 44;
  }

  return {
    statusBarHeight: statusBar,
    navH: navH,
    capsuleSafe: capsuleSafe,
    capsuleBottom: capsuleBottom,
    winW: winW
  };
}

let theme = 'light';
try {
  theme = (wx.getSystemInfoSync && wx.getSystemInfoSync().theme) || 'light';
} catch (e) {}

function isDark() {
  return theme === 'dark';
}

/** 深色下把 -ink / -ink2 的黑灰图标换成浅色版本 */
function icon(src) {
  if (!src || !isDark()) return src;
  return src.replace(/-(ink|ink2|ink3)\.png$/, '-light.png');
}

function watch(cb) {
  if (!wx.onThemeChange) return;
  wx.onThemeChange((res) => {
    theme = res.theme || 'light';
    cb(theme);
  });
}

module.exports = { metrics, isDark, icon, watch, getTheme: () => theme };
