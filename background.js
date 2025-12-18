// アクティブタブに全タブリストを表示
async function showTabList() {
  const tabs = await chrome.tabs.query({ currentWindow: true });
  const activeTab = tabs.find(tab => tab.active);

  if (!activeTab) return;

  // 全タブの情報を収集
  const tabList = tabs.map((tab, index) => ({
    index: index + 1,
    title: tab.title || 'New Tab',
    favIconUrl: tab.favIconUrl || '',
    isActive: tab.active
  }));

  // アクティブタブにリストを送信
  try {
    await chrome.tabs.sendMessage(activeTab.id, {
      type: 'showTabList',
      tabs: tabList
    });
  } catch (e) {
    // content scriptが読み込まれていない場合は無視
  }
}

// タブリストを非表示
async function hideTabList() {
  const tabs = await chrome.tabs.query({ currentWindow: true, active: true });
  if (tabs[0]) {
    try {
      await chrome.tabs.sendMessage(tabs[0].id, { type: 'hideTabList' });
    } catch (e) {
      // 無視
    }
  }
}

// メッセージリスナー
chrome.runtime.onMessage.addListener((message) => {
  if (message.type === 'metaKeyLongPress') {
    showTabList();
  } else if (message.type === 'metaKeyRelease') {
    hideTabList();
  }
});
