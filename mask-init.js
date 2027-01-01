// 「一秒隱藏」遮罩：上次離開時遮罩是開著的，就在網站程式載入前先把網頁藏起來，重新整理時才不會露出內容。
// 由 src/index.html 載入（不加 async／defer）。etMaskVisible、mask-on 要跟 src/app/shared/config/mask.config.ts 一樣。
try {
  if (localStorage.getItem('etMaskVisible') === '1') {
    document.documentElement.classList.add('mask-on');
  }
} catch (e) {
  // 讀取失敗就不遮，不影響網站其他功能
}
