/* 九章蚀算 · 图片生成与缓存
 * 每张图片通过 runtime API imageGenerate 生成; 缓存到 localStorage 的 key 下
 */
(function (global) {
  'use strict';

  var CG_BASE_STYLE =
    'dark realistic illustration, ink wash and charcoal on ancient decaying paper, ' +
    'hyper-detailed, muted sepia black and dark crimson palette, visible paper texture, ' +
    'water stains, eerie faint inner glow, surreal unsettling atmosphere, ' +
    'cosmic horror, chinese ancient mathematics manuscript, mathematical diagrams melting ' +
    'into organic forms, influenced by Zdzislaw Beksinski and H.R. Giger, 8k, masterpiece';

  var PROMPTS = {
    background:
      'Wide atmospheric background, pitch-dark underground reading room, ancient chinese bamboo ' +
      'scrolls and decaying paper on a long table, single dim oil lamp, deep shadows, ' +
      'faint blood-red ink stains seeping across parchment, layered darkness, mysterious depth, ' +
      'cinematic lighting, dust motes, heavy vignetting, horror ambience, no people. ' +
      CG_BASE_STYLE,
    ch1:
      'Close view of an ancient chinese mathematics manuscript (Jiuzhang Suanshu) on a wooden desk, ' +
      'hand-drawn rectangular field diagrams with faded brush strokes, a single oil lamp casting ' +
      'warm yellow light, a human shadow reaching out across the page longer than any light should ' +
      'allow, paper feels subtly moist and alive. ' + CG_BASE_STYLE,
    ch2:
      'A single grain of millet hovering above a calligraphy page, ink labels of three counties ' +
      '(甲 乙 丙) drifting beneath it like mist, a fourth unseen column ⊗ bleeding through the paper ' +
      'from behind, thin red vein-like lines connecting to nowhere, eerie negative space. ' +
      CG_BASE_STYLE,
    ch3:
      'Mathematical equations crawling like insects across a scroll, each digit with tiny dark ' +
      'jointed legs and a chitinous sheen, some numbers transforming mid-motion, ink veins spreading, ' +
      'a trembling human hand holding a brush, desperation. ' + CG_BASE_STYLE,
    ch4:
      'Close-up of a fraction 391/527 on ancient paper, the horizontal division line twisting like ' +
      'a living worm, numerator and denominator bleeding into each other with organic filaments, ' +
      'impossible to reduce, forbidden knowledge leaking out. ' + CG_BASE_STYLE,
    ch5:
      'The silhouette of a standing figure rendered entirely in negative space, visible only as a ' +
      'void cut out of an ancient field-map (圭田 邪田 箕田) that bends impossibly in non-euclidean ' +
      'geometry, the surrounding diagrams curve toward him like iron filings toward a magnet. ' +
      CG_BASE_STYLE,
    ch6:
      'First-person perspective: looking down at my own hand on a blank page, fingertips dissolving ' +
      'into black ink and becoming written chinese characters forming my own identity as a variable, ' +
      'the ink climbing up the wrist, terrified but unable to lift the hand. ' + CG_BASE_STYLE,
    ending:
      'An empty reading room seen from outside a low doorway, a single oil lamp burning on a long ' +
      'desk, a blank chair where no one sits, an open manuscript page with a faint ⊗ symbol at the ' +
      'corner as if reserving a seat, cold blue-black dawn light, ultimate cosmic horror silence. ' +
      CG_BASE_STYLE
  };

  var LS_KEY = 'jiuzhang.images.v1';
  var memoryCache = {};
  var ongoing = {};

  function loadLS() {
    try {
      var s = localStorage.getItem(LS_KEY);
      return s ? JSON.parse(s) : {};
    } catch (e) {
      return {};
    }
  }
  function saveLS(obj) {
    try {
      localStorage.setItem(LS_KEY, JSON.stringify(obj));
      return true;
    } catch (e) {
      console.warn('[images] localStorage quota exceeded, skip cache save', e);
      return false;
    }
  }

  function mergeCache(key, val) {
    memoryCache[key] = val;
    var ls = loadLS();
    ls[key] = val;
    saveLS(ls);
  }

  var persisted = loadLS();
  Object.keys(persisted).forEach(function (k) { memoryCache[k] = persisted[k]; });

  async function urlToDataUrl(url) {
    if (!url) return null;
    if (url.indexOf('data:') === 0) return url;
    try {
      var resp = await fetch(url, { credentials: 'include' });
      if (!resp.ok) throw new Error('fetch failed ' + resp.status);
      var blob = await resp.blob();
      return await new Promise(function (resolve, reject) {
        var r = new FileReader();
        r.onload = function () { resolve(r.result); };
        r.onerror = function () { reject(new Error('FileReader error')); };
        r.readAsDataURL(blob);
      });
    } catch (e) {
      console.warn('[images] urlToDataUrl failed, returning original url', e);
      return url;
    }
  }

  async function generate(key) {
    if (memoryCache[key]) return memoryCache[key];
    if (ongoing[key]) return ongoing[key];

    var prompt = PROMPTS[key];
    if (!prompt) throw new Error('Unknown image key: ' + key);

    var api = global.runtimeApiClient;
    if (!api || typeof api.imageGenerate !== 'function') {
      throw new Error('runtime imageGenerate not available');
    }

    var size = (key === 'background') ? '1024x1024' : '1024x1024';

    var p = (async function () {
      try {
        if (global.AppInsight && global.AppInsight.trackEvent) {
          global.AppInsight.trackEvent('image_generate_start', { key: key });
        }
        var result = await api.imageGenerate(prompt, { size: size });
        if (!result || !result.images || !result.images.length) {
          throw new Error('no images returned');
        }
        var remoteUrl = result.images[0].url;
        var dataUrl = await urlToDataUrl(remoteUrl);
        mergeCache(key, dataUrl);
        if (global.AppInsight && global.AppInsight.trackEvent) {
          global.AppInsight.trackEvent('image_generate_success', { key: key });
        }
        return dataUrl;
      } catch (err) {
        console.error('[images] generate failed for ' + key, err);
        if (global.AppInsight && global.AppInsight.trackEvent) {
          global.AppInsight.trackEvent('image_generate_failure', { key: key, reason: String(err && err.message || err) });
        }
        throw err;
      } finally {
        delete ongoing[key];
      }
    })();

    ongoing[key] = p;
    return p;
  }

  function get(key) { return memoryCache[key] || null; }
  function has(key) { return !!memoryCache[key]; }

  async function preload(key) {
    try { return await generate(key); }
    catch (e) { return null; }
  }

  global.ImageStore = {
    generate: generate,
    preload: preload,
    get: get,
    has: has,
    PROMPTS: PROMPTS
  };
})(window);
