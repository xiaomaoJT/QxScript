/* XiaoMao脚本库 · 由 rewrite/boxJS/XiaoMaoNewBing.js 转换，用于 Loon / Surge / Stash 模拟 Edge 内核 User-Agent */
(function () {
  if (typeof $request === 'undefined' || !$request || !$request.headers) {
    if (typeof $done === 'function') $done({});
    return;
  }
  var h = $request.headers;
  var k = Object.keys(h).filter(function (x) { return x.toLowerCase() === 'user-agent'; })[0];
  if (k) {
    h[k] = String(h[k]).replace(/[\w.]+\/[\d.]+\s*$/, 'AppleWebKit/537.36 Chrome/110.0 Safari/537.36 Edg/110.0');
  }
  if (typeof $done === 'function') $done({});
})();
