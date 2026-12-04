// 予約の処理をする Apps Script（ウェブアプリ）のURL
window.API_URL = 'https://script.google.com/macros/s/AKfycbxSXg1r3VYBD9tdhmzilMXxMJyE1eJCFug6-DZXMFzmjw0HqVtCrXBYGk8Bm5uQ2rjsmg/exec';

// URLから直接開いたときに使う LINEログイン（LIFF）のID
// ページ名（mini.html / mini-dev.html / mini-review.html）で、LINEミニアプリ（本番用・開発用・審査用）のIDに切り替える
window.LIFF_IDS = {
  '': '2013000840-wznPfcEG',
  'mini-dev': '2013003202-8etTgJFS',
  'mini-review': '2013003203-ciniJ7Fv',
  'mini': '2013003204-gauaIZmd',
};
(function () {
  var m = location.pathname.match(/(mini(?:-dev|-review)?)\.html$/);
  var app = new URLSearchParams(location.search).get('app') || (m ? m[1] : '');
  window.LIFF_ID = window.LIFF_IDS[app] || window.LIFF_IDS[''];
})();

// LINE公式アカウントの友だち追加URL
window.OA_ADD_URL = 'https://line.me/R/ti/p/@710jnfus';

// Apps Script を呼び出す共通処理
window.callApi = function (name, args) {
  return fetch(window.API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'text/plain;charset=utf-8' },
    body: JSON.stringify({ api: name, args: args }),
  }).then(function (r) {
    if (!r.ok) throw new Error('通信に失敗しました（' + r.status + '）。時間をおいて再度お試しください。');
    return r.json();
  }, function () {
    throw new Error('通信に失敗しました。電波の良いところで再度お試しください。');
  }).then(function (j) {
    if (!j.ok) throw new Error(j.error || 'エラーが発生しました。');
    return j.result;
  });
};
