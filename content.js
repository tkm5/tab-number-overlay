(() => {
  const LONG_PRESS_DELAY = 300;

  let metaKeyTimer = null;
  let overlay = null;

  // タブリストのオーバーレイを作成
  function createTabListOverlay(tabs) {
    if (overlay) return;

    overlay = document.createElement('div');
    overlay.className = 'tab-list-overlay';

    tabs.forEach((tab) => {
      const item = document.createElement('div');
      item.className = 'tab-list-item' + (tab.isActive ? ' active' : '');

      const number = document.createElement('span');
      number.className = 'tab-number';
      number.textContent = tab.index;

      const favicon = document.createElement('img');
      favicon.className = 'tab-favicon';
      favicon.src = tab.favIconUrl || 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg"/>';
      favicon.onerror = () => { favicon.style.display = 'none'; };

      const title = document.createElement('span');
      title.className = 'tab-title';
      title.textContent = tab.title;

      item.appendChild(number);
      item.appendChild(favicon);
      item.appendChild(title);
      overlay.appendChild(item);
    });

    document.body.appendChild(overlay);
  }

  // オーバーレイを削除
  function removeOverlay() {
    if (overlay) {
      overlay.remove();
      overlay = null;
    }
  }

  // バックグラウンドからのメッセージを受信
  chrome.runtime.onMessage.addListener((message) => {
    if (message.type === 'showTabList') {
      createTabListOverlay(message.tabs);
    } else if (message.type === 'hideTabList') {
      removeOverlay();
    }
  });

  // キーダウンイベント
  document.addEventListener('keydown', (e) => {
    // Metaキーのみが押された場合（他の修飾キーなし）
    if (e.key === 'Meta' && !metaKeyTimer && !e.shiftKey && !e.ctrlKey && !e.altKey) {
      metaKeyTimer = setTimeout(() => {
        chrome.runtime.sendMessage({ type: 'metaKeyLongPress' });
      }, LONG_PRESS_DELAY);
    } else if (metaKeyTimer && e.key !== 'Meta') {
      // Cmd + 他のキーの組み合わせが検出されたらタイマーをキャンセル
      clearTimeout(metaKeyTimer);
      metaKeyTimer = null;
    }
  });

  // キーアップイベント
  document.addEventListener('keyup', (e) => {
    if (e.key === 'Meta') {
      if (metaKeyTimer) {
        clearTimeout(metaKeyTimer);
        metaKeyTimer = null;
      }
      chrome.runtime.sendMessage({ type: 'metaKeyRelease' });
    }
  });

  // フォーカスを失った時
  window.addEventListener('blur', () => {
    if (metaKeyTimer) {
      clearTimeout(metaKeyTimer);
      metaKeyTimer = null;
    }
  });
})();
