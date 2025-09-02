/*
 * Secure plugin configuration
 * Copyright (c) 2025 Cybozu
 *
 * Licensed under the MIT License
 * https://opensource.org/license/mit/
 */

((PLUGIN_ID) => {
  'use strict';

  // 保存ボタンがクリックされたとき
  document.getElementById('check-plugin-submit').addEventListener('click', () => {
    const url = 'こちらにリクエスト先のURLを指定';
    //パスの指定
    const path = 'api/data';
    // HTMLのinputFieldのテキスト情報の取得
    const text = document.getElementById('inputText').value;
    //保存したい情報をヘッダーに設定
    const pluginHeader = {
      'CUSTOM-REQUEST-HEADER': text,
    };

    // プロキシ設定を保存
    kintone.plugin.app.setProxyConfig(`${url}${path}`, 'POST', pluginHeader, {});
  });

  // キャンセルボタンがクリックされたとき
  document.getElementById('check-plugin-cancel').addEventListener('click', () => {
    history.back();
  });
})(kintone.$PLUGIN_ID);
