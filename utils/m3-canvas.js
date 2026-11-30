/**
 * M3 Visual — 微信小程序 Material Design 3 通用画布导出基座 (Canvas 2D · 1080 × 1440)
 * 封装圆角矩形、文字、胶囊徽章、大数字+单位、图片加载、隐私校验与相册保存。
 */
const WIDTH = 1080;
const HEIGHT = 1440;

const PALETTE = {
  bg: '#F0F4F9',
  card: '#FFFFFF',
  soft: '#E9EEF6',
  track: '#DCE3EE',
  ringTrack: 'rgba(11, 87, 208, 0.14)',
  priBg: '#D3E3FD',
  onPri: '#041E49',
  onPriSub: 'rgba(4, 30, 73, 0.70)',
  secBg: '#C2E7FF',
  onSec: '#001D35',
  terBg: '#C4EED0',
  onTer: '#072711',
  warnBg: '#FEEFC3',
  onWarn: '#412D00',
  errBg: '#F9DEDC',
  onErr: '#410E0B',
  blue: '#0B57D0',
  teal: '#146C2E',
  orange: '#D97706',
  ink: '#1F1F1F',
  ink2: '#444746',
  ink3: '#747775',
  line: '#E0E3E7'
};

function rr(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function fillRR(ctx, x, y, w, h, r, color) {
  ctx.fillStyle = color;
  rr(ctx, x, y, w, h, r);
  ctx.fill();
}

function drawText(ctx, text, x, y, o) {
  o = o || {};
  ctx.save();
  ctx.font = (o.w || 600) + ' ' + (o.s || 24) + 'px -apple-system, BlinkMacSystemFont, "PingFang SC", "Helvetica Neue", sans-serif';
  ctx.fillStyle = o.c || PALETTE.ink;
  ctx.textAlign = o.a || 'left';
  ctx.textBaseline = o.b || 'alphabetic';
  ctx.fillText(String(text), x, y);
  ctx.restore();
}

function drawPill(ctx, text, rx, y, h, bg, fg, s) {
  ctx.save();
  ctx.font = '700 ' + (s || 22) + 'px -apple-system, BlinkMacSystemFont, "PingFang SC", sans-serif';
  const w = Math.max(88, ctx.measureText(text).width + 44);
  ctx.fillStyle = bg;
  rr(ctx, rx - w, y, w, h, h / 2);
  ctx.fill();
  ctx.restore();
  drawText(ctx, text, rx - w / 2, y + h * 0.68, { s: s || 22, w: 700, c: fg, a: 'center' });
  return w;
}

function drawBigVal(ctx, valStr, unitStr, x, y, size, valColor, unitColor, unitSize) {
  ctx.save();
  ctx.font = '800 ' + size + 'px -apple-system, BlinkMacSystemFont, "PingFang SC", sans-serif';
  ctx.fillStyle = valColor || PALETTE.ink;
  ctx.fillText(valStr, x, y);
  const w = ctx.measureText(valStr).width;
  ctx.restore();
  if (unitStr) {
    drawText(ctx, unitStr, x + w + 10, y - 6, { s: unitSize || 34, w: 600, c: unitColor || PALETTE.ink2 });
  }
}

function loadImage(canvas, src) {
  return new Promise((resolve) => {
    if (!canvas || !canvas.createImage || !src) {
      resolve(null);
      return;
    }
    const img = canvas.createImage();
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

async function drawBrandFooter(canvas, ctx, opts) {
  const o = opts || {};
  const [logoImg, qrImg] = await Promise.all([
    loadImage(canvas, o.logoPath || ''),
    loadImage(canvas, o.qrPath || '')
  ]);

  const hx = 48, hw = WIDTH - 96, footTop = 1264;
  ctx.fillStyle = PALETTE.line;
  ctx.fillRect(hx, footTop, hw, 1.5);

  const logoSize = 68, logoY = footTop + 42;
  if (logoImg) {
    ctx.save();
    rr(ctx, hx, logoY, logoSize, logoSize, 18);
    ctx.clip();
    ctx.drawImage(logoImg, hx, logoY, logoSize, logoSize);
    ctx.restore();
  } else {
    fillRR(ctx, hx, logoY, logoSize, logoSize, 18, PALETTE.priBg);
  }

  drawText(ctx, o.brandName || 'My Mini Program', hx + 88, logoY + 34, { s: 29, w: 800, c: PALETTE.ink });
  drawText(ctx, o.subText || '', hx + 88, logoY + 64, { s: 21, w: 500, c: PALETTE.ink3 });

  if (qrImg) {
    const qrSize = 118, qrX = WIDTH - hx - qrSize, qrY = footTop + 18;
    ctx.save();
    rr(ctx, qrX, qrY, qrSize, qrSize, 14);
    ctx.clip();
    ctx.drawImage(qrImg, qrX, qrY, qrSize, qrSize);
    ctx.restore();
  }
}

function checkPrivacy() {
  return new Promise((resolve) => {
    if (wx.requirePrivacyAuthorize) {
      wx.requirePrivacyAuthorize({
        success: () => resolve(true),
        fail: () => {
          wx.showToast({ title: '需同意隐私保护指引', icon: 'none' });
          resolve(false);
        }
      });
    } else {
      resolve(true);
    }
  });
}

function queryCanvas(pageCtx, selector) {
  return new Promise((resolve) => {
    wx.createSelectorQuery().in(pageCtx).select(selector)
      .fields({ node: true, size: true })
      .exec((res) => resolve(res && res[0] && res[0].node ? res[0].node : null));
  });
}

function saveCanvasToAlbum(canvas, width, height) {
  const w = width || WIDTH, h = height || HEIGHT;
  return new Promise((resolve, reject) => {
    wx.canvasToTempFilePath({
      canvas,
      x: 0, y: 0, width: w, height: h,
      destWidth: w, destHeight: h,
      fileType: 'png',
      success: (res) => {
        wx.saveImageToPhotosAlbum({
          filePath: res.tempFilePath,
          success: () => {
            wx.showToast({ title: '已保存到相册', icon: 'success' });
            resolve(res.tempFilePath);
          },
          fail: (err) => {
            const msg = String((err && err.errMsg) || '');
            if (msg.indexOf('auth') > -1 || msg.indexOf('deny') > -1 || msg.indexOf('authorize') > -1) {
              wx.showModal({
                title: '需要相册权限',
                content: '请在设置中开启「保存到相册」权限后重试。',
                confirmText: '去设置',
                success: (r) => { if (r.confirm) wx.openSetting(); }
              });
            } else {
              wx.showToast({ title: '保存失败，请重试', icon: 'none' });
            }
            reject(err);
          }
        });
      },
      fail: (err) => {
        wx.showToast({ title: '图片生成失败', icon: 'none' });
        reject(err);
      }
    });
  });
}

async function exportPoster(pageCtx, canvasSelector, renderFn, footerOpts) {
  const ok = await checkPrivacy();
  if (!ok) return;

  wx.showLoading({ title: '生成卡片中', mask: true });
  try {
    const canvas = await queryCanvas(pageCtx, canvasSelector || '#posterCanvas');
    if (!canvas) {
      wx.hideLoading();
      wx.showToast({ title: '画布初始化失败', icon: 'none' });
      return;
    }
    const ctx = canvas.getContext('2d');
    canvas.width = WIDTH;
    canvas.height = HEIGHT;
    ctx.fillStyle = PALETTE.bg;
    ctx.fillRect(0, 0, WIDTH, HEIGHT);

    await renderFn(ctx, PALETTE, { WIDTH, HEIGHT, rr, fillRR, drawText, drawPill, drawBigVal });
    if (footerOpts) {
      await drawBrandFooter(canvas, ctx, footerOpts);
    }
    await new Promise((r) => setTimeout(r, 60));
    wx.hideLoading();
    await saveCanvasToAlbum(canvas, WIDTH, HEIGHT);
  } catch (e) {
    wx.hideLoading();
    console.warn('[m3-canvas] 导出异常:', e);
  }
}

module.exports = {
  WIDTH,
  HEIGHT,
  PALETTE,
  rr,
  fillRR,
  drawText,
  drawPill,
  drawBigVal,
  loadImage,
  drawBrandFooter,
  checkPrivacy,
  queryCanvas,
  saveCanvasToAlbum,
  exportPoster
};
