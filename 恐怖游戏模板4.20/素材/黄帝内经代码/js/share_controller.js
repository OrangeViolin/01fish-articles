/* Share controller for 《经络异闻》using runtime_share */
(function (global) {
  'use strict';

  var getContext = null;
  var shareInstance = null;

  var THEME = {
    background: 'linear-gradient(180deg, #0a0505 0%, #1a0808 60%, #080303 100%)',
    textColor: '#e6ddd4',
    mutedTextColor: 'rgba(200, 192, 184, 0.72)',
    accentColor: '#a91414',
    surfaceColor: 'rgba(12, 6, 6, 0.72)',
    borderColor: 'rgba(169, 20, 20, 0.38)'
  };

  function ensureInstance() {
    if (shareInstance) return shareInstance;
    if (!global.RuntimeShare) return null;
    shareInstance = new global.RuntimeShare({
      modal: {
        panelMaxWidth: '1080px',
        previewMaxWidth: '720px',
        previewMaxHeight: '70vh',
        portraitPreviewMaxWidth: '380px',
        portraitPreviewMaxHeight: '78vh'
      },
      card: {
        background: THEME.background,
        accentColor: THEME.accentColor,
        borderColor: THEME.borderColor,
        textColor: THEME.textColor,
        mutedTextColor: THEME.mutedTextColor,
        surfaceColor: THEME.surfaceColor,
        portraitWidth: 860,
        portraitPadding: 40,
        portraitRadius: 26,
        showLink: false
      },
      qr: {
        enabled: true,
        size: 200,
        background: '#1a0808',
        colorDark: '#e6ddd4',
        colorLight: '#1a0808'
      },
      renderers: { card: buildPoster }
    });
    return shareInstance;
  }

  async function buildPoster(context, _screenshotUrl, helpers) {
    var theme = context.meta.theme;
    var root = helpers.createPosterRoot(context, {
      width: 860,
      padding: 40,
      radius: 26,
      styles: {
        background: theme.background,
        color: theme.textColor,
        border: '1px solid ' + theme.borderColor,
        display: 'grid',
        gap: '20px'
      }
    });

    // Header
    var header = helpers.createElement('div');
    helpers.setStyles(header, {
      textAlign: 'center',
      padding: '16px 0 8px',
      borderBottom: '1px solid ' + theme.borderColor
    });
    var badge = helpers.createElement('div', '', '🩸 ' + (context.shareBadge || '恐怖叙事'));
    helpers.setStyles(badge, {
      display: 'inline-block',
      padding: '6px 16px',
      border: '1px solid ' + theme.accentColor,
      color: theme.accentColor,
      fontSize: '12px',
      letterSpacing: '0.3em',
      marginBottom: '18px'
    });
    header.appendChild(badge);
    var titleEl = helpers.createElement('div', '', context.shareTitle);
    helpers.setStyles(titleEl, {
      fontSize: '42px',
      letterSpacing: '0.4em',
      fontFamily: '"Noto Serif SC", serif',
      color: theme.textColor,
      textShadow: '2px 0 0 rgba(169,20,20,0.7), 0 0 14px rgba(169,20,20,0.3)',
      marginBottom: '10px'
    });
    header.appendChild(titleEl);
    var subEl = helpers.createElement('div', '', context.shareSubtitle);
    helpers.setStyles(subEl, {
      fontSize: '14px',
      color: theme.mutedTextColor,
      letterSpacing: '0.4em'
    });
    header.appendChild(subEl);
    root.appendChild(header);

    // Description card
    var desc = helpers.createElement('div');
    helpers.setStyles(desc, {
      background: theme.surfaceColor,
      border: '1px solid ' + theme.borderColor,
      padding: '22px 24px',
      borderRadius: '14px',
      lineHeight: 1.9,
      fontSize: '15px',
      color: theme.textColor
    });
    desc.textContent = context.shareDescription;
    root.appendChild(desc);

    // Summary items
    if (context.summaryItems && context.summaryItems.length) {
      var grid = helpers.createElement('div');
      helpers.setStyles(grid, {
        display: 'grid',
        gridTemplateColumns: 'repeat(' + context.summaryItems.length + ', 1fr)',
        gap: '10px'
      });
      context.summaryItems.forEach(function(it){
        var cell = helpers.createElement('div');
        helpers.setStyles(cell, {
          background: theme.surfaceColor,
          border: '1px solid ' + theme.borderColor,
          padding: '14px 10px',
          textAlign: 'center',
          borderRadius: '10px'
        });
        var lbl = helpers.createElement('div', '', it.label);
        helpers.setStyles(lbl, { fontSize: '11px', color: theme.mutedTextColor, letterSpacing:'0.2em', marginBottom:'6px' });
        var val = helpers.createElement('div', '', it.value);
        helpers.setStyles(val, { fontSize: '22px', color: it.emphasis ? theme.accentColor : theme.textColor, letterSpacing: '0.1em', fontFamily: '"Noto Serif SC", serif' });
        cell.appendChild(lbl); cell.appendChild(val);
        grid.appendChild(cell);
      });
      root.appendChild(grid);
    }

    // Divider
    var div = helpers.createElement('div');
    helpers.setStyles(div, { height: '1px', background: 'linear-gradient(90deg, transparent, ' + theme.borderColor + ', transparent)' });
    root.appendChild(div);

    // QR
    var qrUrl = await helpers.createQRCodeImage(context);
    var qrPanel = helpers.createElement('div');
    helpers.setStyles(qrPanel, {
      padding: '22px',
      background: theme.surfaceColor,
      border: '1px solid ' + theme.borderColor,
      borderRadius: '16px',
      display: 'grid',
      gap: '14px',
      justifyItems: 'center'
    });
    var qrTitle = helpers.createElement('div', '', '📜 ' + context.meta.qrTitle);
    helpers.setStyles(qrTitle, { color: theme.accentColor, letterSpacing: '0.3em', fontSize: '14px' });
    qrPanel.appendChild(qrTitle);
    if (qrUrl) {
      var img = helpers.createElement('img');
      img.src = qrUrl;
      helpers.setStyles(img, { width: '200px', height: '200px', display: 'block', border: '1px solid ' + theme.borderColor });
      qrPanel.appendChild(img);
    }
    var qrCap = helpers.createElement('div', '', context.meta.qrCaption);
    helpers.setStyles(qrCap, { color: theme.mutedTextColor, fontSize: '12px', letterSpacing: '0.2em', textAlign: 'center' });
    qrPanel.appendChild(qrCap);
    root.appendChild(qrPanel);

    return root;
  }

  function currentProgress() {
    if (!getContext) return { done: 0, total: 6, finished: false };
    var c = getContext();
    if (!c) return { done: 0, total: 6, finished: false };
    var state = c.stateGet() || c.state || { completed: [], finished: false };
    return {
      done: (state.completed || []).length,
      total: 6,
      finished: !!state.finished
    };
  }

  function open() {
    var inst = ensureInstance();
    if (!inst) {
      console.error('RuntimeShare unavailable');
      return;
    }
    var p = currentProgress();
    var subtitle = p.finished ? '你也成为了那本书的一部分' :
                   p.done > 0 ? '你还在那本书里 — ' + p.done + ' / ' + p.total + ' 章' :
                                '你还没翻开第一页';

    var description = p.finished
      ? '你已读完《黄帝内经》的最后一页。从今夜起，春风、夏火、秋金、冬水—都在用你的身体说话。这个故事还在等下一个读者。'
      : '这是一部以《黄帝内经》为素材的第一人称恐怖叙事。六章，六种不同的解密，一个不可逆的结局。你敢翻开吗？';

    var copyText = '【经络异闻】' + subtitle + ' | 扫码一起走进那本书。';

    var badge = p.finished ? '已入书' : (p.done > 0 ? '第 ' + p.done + ' 章' : '未入书');

    var summary = [
      { label: '章  节', value: p.done + ' / ' + p.total, emphasis: true },
      { label: '结  局', value: p.finished ? '已  临' : '未  临', emphasis: p.finished },
      { label: '类  型', value: '身 · 宇' }
    ];

    track('share_open', { done: p.done, finished: p.finished });

    inst.open({
      pageTitle: '经络异闻',
      pageUrl: window.location.href,
      layout: 'portrait',
      qrText: window.location.href,
      shareTitle: '经  络  异  闻',
      shareSubtitle: subtitle,
      shareDescription: description,
      shareBadge: badge,
      copyText: copyText,
      summaryItems: summary,
      fileName: 'jingluoyiwen-share',
      imageType: 'image/jpeg',
      meta: {
        qrTitle: '扫 码 翻 开 那 本 书',
        qrCaption: '夜 晚 · 关 灯 · 独 自 · 阅 读',
        theme: THEME
      }
    }).then(function(){
      track('share_render_success', {});
    }).catch(function(err){
      console.error('[share open]', err);
      track('share_render_failure', { reason: String(err && err.message || err) });
      alert('分 享 生 成 失 败：' + (err && err.message || err));
    });
  }

  function track(name, data) {
    try { if (global.AppInsight && global.AppInsight.trackEvent) global.AppInsight.trackEvent(name, data || {}); } catch(_) {}
  }

  global.ShareController = {
    init: function(getCtx){ getContext = getCtx; },
    open: open
  };
})(window);
