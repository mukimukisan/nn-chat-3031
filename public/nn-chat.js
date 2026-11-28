'use strict';
// 一番下を表示
window.addEventListener('load', () => {
  window.scrollTo(0, document.body.scrollHeight);
});

// エンターキー と Ctrlキー(Macの場合はCommandキー)を押していたら送信
const formElement = document.forms['message-form'];
const textareaElement = formElement.elements['content'];
textareaElement.addEventListener('keydown', (event) => {
  // 送信キーを押したら
  if (isPressedSubmitKey(event)) {
    // キーボード入力をキャンセルして送信
    event.preventDefault();
    formElement.submit();
  }
});

// 送信キーを押しているか判定
function isPressedSubmitKey(event) {
  if (event.key !== 'Enter') {
    return false;
  }
  if (event.ctrlKey) {
    return true;
  }
  // MacのCommandキーはmetaKeyという名前
  if (event.metaKey) {
    return true;
  }
}

// ツールチップの有効化
const tooltipTriggerElements = document.querySelectorAll('[data-bs-toggle="tooltip"]');
tooltipTriggerElements.forEach((tooltipTriggerElement) => {
  new bootstrap.Tooltip(tooltipTriggerElement);
});

// 定型文ショートカットボタンの処理
const templates = {
  menu: '【主菜】\n【副菜】\n【汁物】',
  shopping: '【買うもの】\n・\n・\n・',
  quick: '【メニュー】\n【所要時間】約15分\n【ポイント】'
};

const templateButtons = document.querySelectorAll('[data-template]');
templateButtons.forEach((button) => {
  button.addEventListener('click', () => {
    const key = button.getAttribute('data-template');
    const text = templates[key];
    if (!text) return;

    if (textareaElement.value.trim() === '') {
      textareaElement.value = text;
    } else {
      textareaElement.value += '\n' + text;
    }
    textareaElement.focus();
  });
});
