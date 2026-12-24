/**************************
 *  * @Author: XiaoMao
 * @LastMod: 2023-08-02
 *
 * 

\彩\云\天\气\个\人\t\o\k\e\n\捕\获\
仅供学习参考，请于下载后24小时内删除

********************************
# 小版本更新请查看更新日志 ｜ 或加入xiaomao组织⬇️
# 微信公众号 【小帽集团】
# XiaoMao通知频道：https://t.me/ListenToMao
# XiaoMao · GitHub仓库：https://github.com/xiaomaoJT/QxScript


使用方法：
1、清除彩云天气缓存，重新登录

2、QX > 右下角风车 > 重写 > 规则资源 > 引用以下脚本 > 打开资源解析器 > ⚠️打开插入资源
https://raw.githubusercontent.com/xiaomaoJT/QxScript/main/rewrite/script/js/cyw_token_get.js

3、搭配token可实现会员多端共享 （教程地址：https://t.me/ListenToMao）


须知：
1、不可与其他脚本共存，捕获个人数据，本脚本导入必须打开插入资源开关
2、仅用于捕获Token，将与其他会员脚本冲突，导致会员重写失效，用后即关
3、为避免软件缓存，建议重新登录后再执行捕获
4、捕获说明，打开彩云App即可自动捕获（仅适配Pro版本，普通版未测试）

********************************

[mitm]
hostname = biz.caiyunapp.com,biz.cyapi.cn

[rewrite_local]
https?:\/\/biz\.(caiyunapp|cyapi)\.(com|cn)\/(membership_rights|v2\/user) url script-response-body https://raw.githubusercontent.com/xiaomaoJT/QxScript/main/rewrite/script/js/cyw_token_get.js


 ***************/
/* XiaoMao 跨端兼容层：仅在缺失 Quantumult X 原生接口时启用，QX 下完全跳过 */
(function () {
  var _xmIsQX = typeof $task !== 'undefined';
  if (typeof $notify === 'undefined' && typeof $notification !== 'undefined') {
    $notify = function (t, s, b, o) {
      var u = (o && (o['open-url'] || o.url)) || '';
      var m = (o && (o['media-url'] || o.mediaUrl)) || '';
      if (typeof $loon !== 'undefined') {
        var a = {}; if (u) a.openUrl = u; if (m) a.mediaUrl = m;
        $notification.post(t || '', s || '', b || '', a);
      } else {
        var i = {}; if (u) i.url = u; if (m) i.mediaUrl = m;
        $notification.post(t || '', s || '', b || '', i);
      }
    };
  }
  if (typeof $prefs === 'undefined' && typeof $persistentStore !== 'undefined') {
    $prefs = {
      valueForKey: function (k) { return $persistentStore.read(k); },
      setValueForKey: function (v, k) { return $persistentStore.write(v == null ? null : String(v), k); },
      removeValueForKey: function (k) { return $persistentStore.write(null, k); }
    };
  }
  if (!_xmIsQX && typeof $task === 'undefined' && typeof $httpClient !== 'undefined') {
    $task = { fetch: function (o) {
      var opt = typeof o === 'string' ? { url: o } : o;
      var m = (opt.method || 'GET').toLowerCase();
      return new Promise(function (res, rej) {
        $httpClient[m](opt, function (err, resp, data) {
          if (err) return rej(err);
          res({ body: data, status: resp && resp.status, headers: resp && resp.headers });
        });
      });
    } };
  }
  if (!_xmIsQX && typeof $done === 'function') {
    try { var _xmDone = $done; $done = function (v) { return _xmDone(typeof v === 'string' ? { body: v } : v); }; } catch (e) {}
  }
})();


var obj = JSON.parse($response.body);
let requestUrl = $request.url;
if (
  /^https?:\/\/biz\.(caiyunapp|cyapi)\.(com|cn)\/(membership_rights|v2\/user)?/.test(
    requestUrl
  )
) {
  if (obj.result.hasOwnProperty("token")) {
    $notify(
      "XiaoMao提示",
      "彩云天气个人Token获取成功",
      "个人Token为:" + "\n" + obj.result.token
    );
  } else {
    $notify(
      "XiaoMao提示",
      "彩云天气个人Token获取失败",
      "请清除彩云天气缓存，退出登录后重新登录再试！"
    );
  }
}

$done({});
