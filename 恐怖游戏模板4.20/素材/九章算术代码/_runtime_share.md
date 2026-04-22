# RuntimeShare JS SDK

`RuntimeShare` 用于复用现有页面区块、生成二维码，并以全屏浮层展示最终分享图。

## 引入

`RuntimeShare` 依赖 `qrcodejs` 和 `html2canvas-pro`。
接入时统一二选一：直接引入 `runtime_share.js`，或者按固定顺序手动引入依赖后再引入 `runtime_share.js`。

最简接入：

```html
<script src="/js/runtime_share.js"></script>
```

如需手动预加载依赖，请保持以下顺序：

```html
<script src="QRCODEJS_CDN"></script>
<script src="HTML2CANVAS_PRO_CDN"></script>
<script src="/js/runtime_share.js"></script>
```

## 接入口径

这份文档只写一种接法：把分享图当成一张完整的自定义海报来接。

接入时统一遵守下面 4 条：

1. 页面里先给可复用区块打稳定选择器，推荐 `data-share-fragment`。
2. 二维码保留给 SDK 生成，海报里的其他内容由业务页面现有区块直接拼装。
3. `open(context)` 的核心字段统一按必填准备，全部显式传值。
4. 分享入口使用页面内可见按钮，并按文档样例接线。

## 必填上下文

文档口径统一按必填处理。就算某个字段当前场景暂时不用，也要在接入层显式传值，不要省略。

- `pageTitle`: 当前页面标题，必填
- `pageUrl`: 当前页面 URL，必填
- `layout`: 海报版式，必填，推荐显式传 `portrait` 或 `landscape`
- `shareTitle`: 海报主标题，必填
- `shareSubtitle`: 海报副标题，必填
- `shareDescription`: 海报说明文案，必填
- `shareBadge`: 海报徽章文案，必填
- `copyText`: 复制按钮写入剪贴板的完整文案，必填
- `summaryItems`: 摘要数据，必填；不用时也显式传 `[]`
- `qrPath` 或 `qrText`: 二选一必填
- `fileName`: 导出文件名，必填
- `imageType`: 导出格式，必填，推荐显式传 `image/jpeg` / `image/png`
- `meta.theme`: 海报主题对象，必填
- `meta.qrTitle`: 二维码标题，必填
- `meta.qrCaption`: 二维码说明，必填

推荐把 `meta.theme` 固定成一组完整色板：

```js
var theme = {
  background: 'linear-gradient(180deg, #081121 0%, #101826 100%)',
  textColor: '#f8fafc',
  mutedTextColor: 'rgba(226, 232, 240, 0.78)',
  accentColor: '#f3c86a',
  surfaceColor: 'rgba(12, 19, 32, 0.72)',
  borderColor: 'rgba(243, 200, 106, 0.20)'
};
```

分享图色彩要前后一致：背景、surface、正文、弱文案、强调色要成套出现。暗色底配浅色正文，亮色底配深色正文；不要把高亮页面卡片、浅底标签或深底徽章不加整理地混进相反色系的海报。

## 标准初始化

推荐只保留下面这几组配置：弹窗尺寸、卡片主题、二维码配置、`renderers.card`。
竖版海报接入时，`layout`、`modal.portraitPreviewMaxWidth`、`modal.portraitPreviewMaxHeight` 必须一起填写。

```js
var share = new RuntimeShare({
  modal: {
    panelMaxWidth: '1120px',
    previewMaxWidth: '760px',
    previewMaxHeight: '72vh',
    portraitPreviewMaxWidth: '380px',
    portraitPreviewMaxHeight: '78vh'
  },
  card: {
    background: 'linear-gradient(180deg, #081121 0%, #101826 100%)',
    accentColor: '#f3c86a',
    borderColor: 'rgba(243, 200, 106, 0.20)',
    textColor: '#f8fafc',
    mutedTextColor: 'rgba(226, 232, 240, 0.78)',
    surfaceColor: 'rgba(12, 19, 32, 0.72)',
    portraitWidth: 840,
    portraitPadding: 36,
    portraitRadius: 34,
    showLink: false
  },
  qr: {
    enabled: true,
    size: 196,
    background: '#f0d9a0',
    colorDark: '#091322',
    colorLight: '#f0d9a0'
  },
  renderers: {
    card: buildShareCard
  }
});
```

推荐模式：显式创建实例，后续复用同一个 `share`

```js
var share = new RuntimeShare(options);
await share.open(context);
await share.copyLink();
share.download();
```

兼容模式：也支持静态调用

```js
RuntimeShare.updateOptions(options);
await RuntimeShare.open(context);
await RuntimeShare.copyLink();
RuntimeShare.download();
```

规则：
- 需要自定义 `modal`、`card`、`qr`、`renderers` 时，使用实例调用，或先 `RuntimeShare.updateOptions(options)`
- 静态调用会复用最近一次 `new RuntimeShare(...)` 创建的实例
- 若此前没有实例，静态调用会按默认配置懒创建实例

## RenderHelpers

自定义海报接入时，重点只用这些 helper：

- `createElement(tagName, className?, text?)`
- `appendChildren(element, children)`
- `setStyles(element, styles)`
- `applyStyle(element, styleKey, defaults?)`
- `createPosterRoot(context, options?)`
- `createQRCodeImage(context)` → `Promise<dataUrl|null>`
- `cloneNodeForShare(target, options?, contextOverride?)`

推荐约定：

- 只要用到 `createQRCodeImage(context)`，自定义 `buildShareCard` 就必须写成 `async function`，并显式 `await helpers.createQRCodeImage(context)`；不要把 Promise 直接赋给 `img.src`
- `cloneNodeForShare()` 用于标题区、标签区、统计区这类稳定 DOM
- 成就墙、排行榜、图表区这类复杂内容，也要先整理成可复用 DOM 片段，再通过 `cloneNodeForShare()` 拼进海报
- 长列表、长图鉴、滚动区不要放进海报，除非先整理成更短的分享片段
- `portrait` 海报要明显高于宽，不要把内容堆成居中的近似方卡
- 标题区图标只保留一处；如果标题文案已经自带 emoji，就不要再单独放一个标题图标块
- 指标行、成就行使用等宽居中列，不要用按内容宽度飘动的 flex 子项
- 如果海报整体是暗色主题，被 `cloneNodeForShare()` 复用进来的区块也要保持暗色 surface 和浅色文字；如果整体是亮色主题，就保持亮色 surface 和深色文字。不要把原页面的白底黑字卡片直接塞进海报，也不要出现亮底亮字或暗底暗字
- 所有海报根节点统一通过 `createPosterRoot(context, options?)` 创建
- 二维码始终通过 `createQRCodeImage(context)` 获取，不手写第三方二维码逻辑

## 标准接法

### 1. 页面区块先标记

```html
<button
  id="btn-share"
  type="button"
  data-share-trigger="true"
  data-runtime-share-ignore="true"
>
  分享
</button>

<main id="app" data-share-root>
  <section data-share-fragment="hero">...</section>
  <section data-share-fragment="stats">...</section>
  <section data-share-fragment="achievements">...</section>
  <section data-share-fragment="leaderboard">...</section>
</main>
```

### 2. 用现有区块拼海报

```js
function createImageNode(helpers, src, styles) {
  var image = helpers.createElement('img');
  image.src = src;
  helpers.setStyles(image, Object.assign({
    display: 'block',
    width: '100%',
    height: 'auto'
  }, styles || {}));
  return image;
}

function wrapBlock(helpers, node, theme) {
  var wrap = helpers.createElement('div');
  helpers.setStyles(wrap, {
    overflow: 'hidden',
    borderRadius: '28px',
    border: '1px solid ' + theme.borderColor,
    background: theme.surfaceColor,
    boxShadow: '0 18px 42px rgba(2, 6, 23, 0.18)'
  });
  wrap.appendChild(node);
  return wrap;
}

async function buildShareCard(context, _unusedScreenshotUrl, helpers) {
  var theme = context.meta.theme;
  var root = helpers.createPosterRoot(context, {
    width: context.layout === 'landscape' ? 1280 : 780,
    padding: context.layout === 'landscape' ? 36 : 32,
    radius: 38,
    styles: {
      background: theme.background,
      color: theme.textColor,
      border: '1px solid ' + theme.borderColor,
      display: 'grid',
      gap: '18px'
    }
  });

  var hero = helpers.cloneNodeForShare('[data-share-fragment="hero"]', {
    keepSize: false,
    styles: { width: '100%', maxWidth: '100%', margin: '0' }
  });
  if (hero) {
    root.appendChild(hero);
  }

  var stats = helpers.cloneNodeForShare('[data-share-fragment="stats"]', {
    keepSize: false,
    styles: { width: '100%', maxWidth: '100%', margin: '0' }
  });
  if (stats) {
    root.appendChild(stats);
  }

  var achievements = helpers.cloneNodeForShare('[data-share-fragment="achievements"]', {
    keepSize: false,
    styles: { width: '100%', maxWidth: '100%', margin: '0' }
  });
  if (achievements) {
    root.appendChild(wrapBlock(helpers, achievements, theme));
  }

  var leaderboard = helpers.cloneNodeForShare('[data-share-fragment="leaderboard"]', {
    keepSize: false,
    styles: { width: '100%', maxWidth: '100%', margin: '0' }
  });
  if (leaderboard) {
    root.appendChild(wrapBlock(helpers, leaderboard, theme));
  }

  var qrImageUrl = await helpers.createQRCodeImage(context);
  var qrPanel = helpers.createElement('div');
  helpers.setStyles(qrPanel, {
    padding: '24px',
    borderRadius: '30px',
    background: theme.surfaceColor,
    border: '1px solid ' + theme.borderColor,
    display: 'grid',
    gap: '16px',
    justifyItems: 'center'
  });
  qrPanel.appendChild(helpers.createElement('div', '', context.meta.qrTitle));
  qrPanel.appendChild(createImageNode(helpers, qrImageUrl, {
    width: '208px',
    height: '208px'
  }));
  qrPanel.appendChild(helpers.createElement('div', '', context.meta.qrCaption));
  root.appendChild(qrPanel);

  return root;
}
```

### 3. 打开分享图

```js
var shareButton = document.getElementById('btn-share');
if (shareButton) {
  shareButton.addEventListener('click', function () {
    share.open({
      pageTitle: '星穹挑战',
      pageUrl: window.location.href,
      layout: 'portrait',
      qrPath: '/play?from=share',
      shareTitle: '星穹征服者',
      shareSubtitle: 'NovaBlade 已把完成率推进到 94%',
      shareDescription: '今天不只是完成任务，而是把整个进度条点亮。下一次冲击前 5，欢迎来挑战。',
      shareBadge: '排名 #7',
      copyText: '星穹征服者，完成率 94%，当前排名 #7，扫码来挑战。',
      summaryItems: [
        { label: '完成率', value: '94%', emphasis: true },
        { label: '排行榜', value: '#7', emphasis: true },
        { label: '连续达标', value: '28 天' }
      ],
      fileName: 'nova-share-poster',
      imageType: 'image/jpeg',
      meta: {
        qrTitle: '扫描二维码开始挑战',
        qrCaption: '总评分 18,240 · 连续达标 28 天',
        theme: {
          background: 'linear-gradient(180deg, #081121 0%, #101826 100%)',
          textColor: '#f8fafc',
          mutedTextColor: 'rgba(226, 232, 240, 0.78)',
          accentColor: '#f3c86a',
          surfaceColor: 'rgba(12, 19, 32, 0.72)',
          borderColor: 'rgba(243, 200, 106, 0.20)'
        }
      }
    }).catch(function (error) {
      console.error(error);
    });
  });
}
```

## 常用配置项

只保留接入层最常用的字段：

- `modal.panelMaxWidth`: 必填，控制分享弹窗宽度
- `modal.previewMaxWidth`: 必填，控制结果图预览宽度
- `modal.previewMaxHeight`: 必填，控制结果图预览高度
- `modal.portraitPreviewMaxWidth`: 必填，控制竖版成品图的预览宽度
- `modal.portraitPreviewMaxHeight`: 必填，控制竖版成品图的预览高度
- `card.background`: 必填，海报主背景
- `card.textColor`: 必填，正文主色
- `card.mutedTextColor`: 必填，次级文案颜色
- `card.accentColor`: 必填，强调色
- `card.surfaceColor`: 必填，卡片分层色
- `card.borderColor`: 必填，边框色
- `card.portraitWidth`: 必填，竖版海报宽度
- `card.portraitPadding`: 必填，竖版海报内边距
- `card.portraitRadius`: 必填，竖版海报圆角
- `qr.enabled`: 必填，是否显示二维码
- `qr.size`: 必填，二维码尺寸
- `qr.background`: 必填，二维码底色
- `qr.colorDark`: 必填，二维码深色
- `qr.colorLight`: 必填，二维码浅色
- `renderers.card`: 必填，自定义海报主渲染入口

## 实例方法

默认用实例调用；静态调用仅作为兼容入口

- `open(context)`: 生成分享图并打开浮层，返回 `Promise<dataUrl>`
- `close()`: 关闭浮层
- `download()`: 下载最近一次生成的图片
- `copyLink()`: 复制 `context.copyText`
- `regenerate()`: 使用最近一次 `open()` 的上下文重新生成
- `updateOptions(nextOptions)`: 合并更新实例配置

## 接入检查清单

在 AI 一次性生成代码时，按下面清单交付：

1. 页面里已经有稳定的 `data-share-fragment` 选择器。
2. `new RuntimeShare({...})` 中已经显式填写 `modal`、`card`、`qr`、`renderers.card`。
3. `open(context)` 中已经显式填写标题、副标题、说明、徽章、复制文案、二维码目标、摘要、主题、文件名。
4. 分享入口按钮已经显式渲染在页面里，并按文档样例接线。
5. 海报正文来源于现有页面区块，不重新发明一套无关样式。
6. 二维码始终由 SDK 生成。
