/*
 * Secure plugin customize
 * Copyright (c) 2025 Cybozu
 *
 * Licensed under the MIT License
 * https://opensource.org/license/mit/
 */

((PLUGIN_ID) => {
  'use strict';

  kintone.events.on('app.record.index.show', (event) => {
    const URL = 'こちらにリクエスト先のURLを指定';
    // パスの指定
    const PATH = 'api/data';
    // 保存したい情報をヘッダーに設定
    const desktopHeader = {
      DESKTOP_HEADER: 'hoge',
    };

    // サーバ側にリクエスト送信
    kintone.plugin.app.proxy(
      PLUGIN_ID,
      `${URL}${PATH}`,
      'POST',
      desktopHeader,
      {},
      (body, status, headers) => {
        console.log(status, body, headers);
      },
      (error) => {
        console.log(error);
      }
    );
    return event;
  });
})(kintone.$PLUGIN_ID);