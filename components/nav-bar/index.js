const NAV = require('../../utils/nav');

Component({
  properties: {
    title: { type: String, value: '' },
    back: { type: Boolean, value: false },
    leftIcon: { type: String, value: '' },
    act: { type: String, value: '' }
  },
  data: {
    compact: false,
    statusBarHeight: 20,
    navH: 44,
    capsuleSafe: 96,
    actRight: 104,
    titleLeft: 187,
    titleMax: 160,
    backSrc: '/images/icons/back-ink.png',
    leftSrc: ''
  },
  lifetimes: {
    attached() {
      // 右上角的胶囊（··· / 关闭）是微信画在最上层、拿不掉的。
      // 自定义导航必须按它的真实位置让位：右侧动作按钮比胶囊多留 8px 呼吸空间，标题居中且不与左右按钮重叠。
      const m = NAV.metrics();
      const winW = m.winW;

      // rpx → px 的换算：750rpx 等于屏幕宽
      const ch = 30 * winW / 750;        // 标题字号 30rpx
      const chAct = 24 * winW / 750;     // 动作字号 24rpx
      const compact = winW < 340;        // 小屏（iPhone SE）收窄按钮，给标题留地方

      const width = (s, c) => {
        let w = 0;
        for (let i = 0; i < s.length; i++) {
          w += /[\u4e00-\u9fa5]/.test(s.charAt(i)) ? c : c * 0.56;
        }
        return w;
      };

      const actRight = m.capsuleSafe + 8;
      const actW = this.data.act ? width(this.data.act, chAct) + (compact ? 14 : 26) : 0;
      const titleW = this.data.title ? width(this.data.title, ch) : 0;

      const leftLimit = (this.data.back || this.data.leftIcon) ? 58 : 20;
      const rightLimit = this.data.act ? (winW - actRight - actW - 12) : (winW - m.capsuleSafe - 12);
      const centerTitleLeft = winW / 2;
      const needShift = (centerTitleLeft + titleW / 2 > rightLimit) || (centerTitleLeft - titleW / 2 < leftLimit);
      const titleLeft = needShift ? Math.round((leftLimit + rightLimit) / 2) : Math.round(centerTitleLeft);
      const titleMax = Math.max(72, Math.floor(rightLimit - leftLimit));

      this.setData({
        compact: compact,
        statusBarHeight: m.statusBarHeight,
        navH: m.navH,
        capsuleSafe: m.capsuleSafe,
        actRight: actRight,
        titleLeft: titleLeft,
        titleMax: titleMax,
        backSrc: NAV.icon('/images/icons/back-ink.png'),
        leftSrc: NAV.icon(this.data.leftIcon)
      });

      NAV.watch(() => {
        this.setData({
          backSrc: NAV.icon('/images/icons/back-ink.png'),
          leftSrc: NAV.icon(this.data.leftIcon)
        });
      });
    }
  },
  methods: {
    onBack() {
      const pages = getCurrentPages();
      if (pages.length > 1) {
        wx.navigateBack();
      } else {
        wx.switchTab({ url: '/pages/home/home' });
      }
    },
    onLeft() {
      this.triggerEvent('left');
    },
    onAct() {
      this.triggerEvent('act');
    }
  }
});
