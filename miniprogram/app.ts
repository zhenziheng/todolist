export interface IAppOption {
  globalData: {
    apiBase: string;
  };
}

App<IAppOption>({
  globalData: {
    apiBase: 'http://localhost:8000/api',
  },

  onLaunch() {
    // 生产环境通过以下方式切换：
    // this.globalData.apiBase = 'https://your-domain.com/api';
  },
});
