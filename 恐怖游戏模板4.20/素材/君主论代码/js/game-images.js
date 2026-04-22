/* 生图与缓存 —— 通过 Runtime SDK 真实调用 imageGenerate，并缓存到 localStorage */
(function (global) {
  'use strict';

  var STORAGE_KEY = 'stato_images_v1';

  function loadCache() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return {};
      var parsed = JSON.parse(raw);
      if (parsed && typeof parsed === 'object') return parsed;
    } catch (_e) {}
    return {};
  }

  function saveCache(cache) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(cache));
    } catch (e) {
      console.warn('[GameImages] 写入缓存失败，可能是 localStorage 已满', e);
    }
  }

  var state = {
    cache: loadCache(),
    pending: {}
  };

  function hasAll(keys) {
    for (var i = 0; i < keys.length; i++) {
      if (!state.cache[keys[i]]) return false;
    }
    return true;
  }

  function getImage(key) {
    return state.cache[key] || null;
  }

  function setImage(key, dataUrl) {
    state.cache[key] = dataUrl;
    saveCache(state.cache);
  }

  function deleteAll() {
    state.cache = {};
    try { localStorage.removeItem(STORAGE_KEY); } catch (_e) {}
  }

  function imageSdkAvailable() {
    var api = global.runtimeApiClient || global.RuntimeAPIClient;
    return !!(api && typeof api.imageGenerate === 'function');
  }

  /** 调用 SDK 的 imageGenerate，把返回的 url（远程 URL 或 data URL）统一转为 data URL 缓存。 */
  async function generateOne(key, prompt, opts) {
    if (state.pending[key]) return state.pending[key];
    var api = global.runtimeApiClient || global.RuntimeAPIClient;
    if (!api || typeof api.imageGenerate !== 'function') {
      throw new Error('当前环境未提供生图 API。请确认 runtime_api_client.js 已加载。');
    }
    opts = opts || {};
    var p = (async function () {
      try {
        var res = await api.imageGenerate(prompt, {
          size: opts.size || '1024x1024',
          count: 1
        });
        if (!res || !res.images || !res.images[0] || !res.images[0].url) {
          throw new Error('生图接口未返回任何图像');
        }
        var url = res.images[0].url;
        var dataUrl = url;
        if (!/^data:/.test(url)) {
          dataUrl = await remoteToDataUrl(url);
        }
        setImage(key, dataUrl);
        return dataUrl;
      } finally {
        delete state.pending[key];
      }
    })();
    state.pending[key] = p;
    return p;
  }

  function remoteToDataUrl(url) {
    return fetch(url, { mode: 'cors' })
      .then(function (r) {
        if (!r.ok) throw new Error('读取远程图片失败: HTTP ' + r.status);
        return r.blob();
      })
      .then(function (blob) {
        return new Promise(function (resolve, reject) {
          var fr = new FileReader();
          fr.onload = function () { resolve(fr.result); };
          fr.onerror = function () { reject(new Error('图像转码失败')); };
          fr.readAsDataURL(blob);
        });
      })
      .catch(function (err) {
        /* 跨域/无法抓取时直接回退用原 URL —— 浏览器仍会从该 URL 展示，只是缓存的是远程地址 */
        console.warn('[GameImages] 无法把远程图片转为 dataURL，回退为直接记录 URL：', err);
        return url;
      });
  }

  /**
   * 按顺序生成一批图片。每次生成完成会调用 onProgress({index, total, key, dataUrl, tickerText})
   */
  async function ensureBatch(jobs, callbacks) {
    callbacks = callbacks || {};
    var total = jobs.length;
    var done = 0;
    var firstError = null;
    for (var i = 0; i < jobs.length; i++) {
      var job = jobs[i];
      if (state.cache[job.key]) {
        done++;
        if (callbacks.onProgress) {
          callbacks.onProgress({
            index: done, total: total, key: job.key,
            dataUrl: state.cache[job.key], tickerText: job.ticker,
            fromCache: true
          });
        }
        continue;
      }
      try {
        if (callbacks.onTick) callbacks.onTick({ key: job.key, tickerText: job.ticker });
        var dataUrl = await generateOne(job.key, job.prompt, job.opts || {});
        done++;
        if (callbacks.onProgress) {
          callbacks.onProgress({
            index: done, total: total, key: job.key,
            dataUrl: dataUrl, tickerText: job.ticker,
            fromCache: false
          });
        }
      } catch (err) {
        console.error('[GameImages] 生成失败', job.key, err);
        if (!firstError) firstError = err;
        if (callbacks.onError) callbacks.onError(err, job);
        /* 单张失败不中止整批，继续后面 */
      }
    }
    if (firstError) throw firstError;
  }

  global.GameImages = {
    loadCache: loadCache,
    getImage: getImage,
    hasAll: hasAll,
    ensureBatch: ensureBatch,
    generateOne: generateOne,
    deleteAll: deleteAll,
    imageSdkAvailable: imageSdkAvailable,
    STORAGE_KEY: STORAGE_KEY
  };
}(window));
