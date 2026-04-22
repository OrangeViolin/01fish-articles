/* 国家机器 —— 主入口 */
(function (global) {
  'use strict';

  function track(name, payload) {
    try { if (global.AppInsight) global.AppInsight.trackEvent(name, payload || {}); } catch (_e) {}
  }

  function buildJobs() {
    var jobs = [];
    jobs.push({
      key: global.GameUI.BG_KEY,
      prompt: global.GameData.BACKGROUND_PROMPT,
      ticker: '召唤庄园的夜色……',
      opts: { size: '1024x1024' }
    });
    global.GameData.CHAPTERS.forEach(function (ch) {
      jobs.push({
        key: global.GameUI.cgKeyFor(ch.id),
        prompt: ch.cgPrompt,
        ticker: '第 ' + ch.id + ' 章《' + ch.title + '》的画面正在浮现……',
        opts: { size: '1024x1024' }
      });
    });
    /* 结局 CG 使用第 7 章主 CG，不再重复生成一张。*/
    return jobs;
  }

  function needsGeneration() {
    var keys = buildJobs().map(function (j) { return j.key; });
    return !global.GameImages.hasAll(keys);
  }

  async function summonAll() {
    var jobs = buildJobs();
    global.GameUI.renderSummoning({ initial: '墨水正在重新汇聚……' });
    var total = jobs.length;
    try {
      track('summon_start', { total: total });
      await global.GameImages.ensureBatch(jobs, {
        onTick: function (info) {
          global.GameUI.updateSummoning({
            pct: progressPct(0, total),
            text: info.tickerText || pickTicker()
          });
        },
        onProgress: function (info) {
          global.GameUI.updateSummoning({
            pct: progressPct(info.index, total),
            text: info.tickerText || pickTicker()
          });
          track('summon_image_done', { key: info.key, fromCache: !!info.fromCache });
        },
        onError: function (err, job) {
          console.error('图片生成失败', job.key, err);
          track('summon_image_failed', { key: job.key, reason: (err && err.message) || 'unknown' });
        }
      });
      track('summon_success', {});
      global.GameUI.renderTitle();
    } catch (err) {
      console.error(err);
      track('summon_failure', { reason: (err && err.message) || 'unknown' });
      global.GameUI.summoningShowError(
        '召唤失败：' + (err && err.message ? err.message : '未知的扰动') +
        '。抄本需要一个可以生图的通道。请稍后再试，或先进入，画面将在你下一次尝试时浮现。',
        function () { summonAll(); }
      );
    }
  }

  function progressPct(done, total) {
    if (total <= 0) return 100;
    return Math.round((done / total) * 100);
  }

  function pickTicker() {
    var list = global.GameData.HINT_TICKERS;
    return list[Math.floor(Math.random() * list.length)];
  }

  function boot() {
    if (!global.GameImages.imageSdkAvailable()) {
      console.warn('[app] 生图 API 不可用，进入无背景模式。');
      global.GameUI.renderTitle();
      global.GameShare.ensureButton();
      return;
    }
    if (needsGeneration()) {
      summonAll().then(function () {
        global.GameShare.ensureButton();
      });
    } else {
      global.GameUI.renderTitle();
      global.GameShare.ensureButton();
    }
  }

  function onReady() {
    try { boot(); }
    catch (e) {
      console.error(e);
      var root = document.getElementById('stage-root');
      if (root) {
        root.innerHTML =
          '<div style="padding:48px;font-family:serif;color:#d5a9a9;">' +
            '启动时发生扰动：' + (e && e.message || '未知错误') +
          '</div>';
      }
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', onReady);
  } else {
    onReady();
  }
}(window));
