/**
 * Material Design 3 Navigation Bar（底部导航栏）
 * 特点：全宽停靠底部 + 选中项水平胶囊高亮底 + 图标/文字双态切换 + 跟随深浅色
 */
const NAV = require('../utils/nav');

const LIST = [
  {
    url: '/pages/home/home',
    text: '首页',
    icon: '/images/icons/tab-grid.png',
    selectedIcon: '/images/icons/tab-grid-on.png',
    darkIcon: '/images/icons/tab-grid-dark.png',
    selectedDarkIcon: '/images/icons/tab-grid-on-dark.png'
  },
  {
    url: '/pages/records/records',
    text: '记录',
    icon: '/images/icons/tab-clip.png',
    selectedIcon: '/images/icons/tab-clip-on.png',
    darkIcon: '/images/icons/tab-clip-dark.png',
    selectedDarkIcon: '/images/icons/tab-clip-on-dark.png'
  },
  {
    url: '/pages/me/me',
    text: '我的',
    icon: '/images/icons/tab-person.png',
    selectedIcon: '/images/icons/tab-person-on.png',
    darkIcon: '/images/icons/tab-person-dark.png',
    selectedDarkIcon: '/images/icons/tab-person-on-dark.png'
  }
];

Component({
  data: {
    selected: 0,
    dark: false,
    list: LIST
  },
  lifetimes: {
    attached() {
      this.setData({ dark: NAV.isDark() });
      NAV.watch((theme) => {
        this.setData({ dark: theme === 'dark' });
      });
    }
  },
  pageLifetimes: {
    show() {
      const d = NAV.isDark();
      if (this.data.dark !== d) this.setData({ dark: d });
    }
  },
  methods: {
    onTap(e) {
      const idx = Number(e.currentTarget.dataset.index);
      const url = e.currentTarget.dataset.url;
      if (idx === this.data.selected || !url) return;
      this.setData({ selected: idx });
      wx.switchTab({ url });
    }
  }
});
