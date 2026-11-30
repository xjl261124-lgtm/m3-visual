const m3Canvas = require('../utils/m3-canvas');

// 示例：在任意页面中调用 m3Canvas.exportPoster 一键导出 1080×1440 Material 3 卡片
function saveSampleCard(pageCtx) {
  return m3Canvas.exportPoster(
    pageCtx,
    '#posterCanvas',
    (ctx, P, u) => {
      const X = 48, W = u.WIDTH - 96;
      u.fillRR(ctx, X, 48, W, 420, 48, P.priBg);
      u.drawText(ctx, '今日核心指标', X + 48, 108, { s: 25, w: 600, c: P.onPriSub });
      u.drawPill(ctx, '已达标', X + W - 48, 74, 52, P.terBg, P.onTer, 22);
      u.drawBigVal(ctx, '86.8', '分', X + 42, 272, 164, P.onPri, P.onPriSub, 34);
      u.drawText(ctx, '示例说明 · Material Design 3 Tonal Card', X + 48, 340, { s: 23, w: 500, c: P.onPriSub });

      u.fillRR(ctx, X, 496, W, 720, 44, P.card);
      u.drawText(ctx, '明细列表', X + 48, 562, { s: 28, w: 700, c: P.ink });
    },
    {
      logoPath: '/images/icons/app-logo.png',
      brandName: 'Your App Name',
      subText: '2026.12.01'
    }
  );
}

module.exports = { saveSampleCard };
