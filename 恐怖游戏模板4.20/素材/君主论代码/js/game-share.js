/* 分享海报 —— 基于 runtime_share.js */
(function (global) {
  'use strict';

  function buildShare() {
    if (!global.RuntimeShare) return null;
    return new global.RuntimeShare({
      modal: {
        panelMaxWidth: '1080px',
        previewMaxWidth: '760px',
        previewMaxHeight: '72vh',
        portraitPreviewMaxWidth: '380px',
        portraitPreviewMaxHeight: '78vh'
      },
      card: {
        background: 'linear-gradient(180deg, #0a0608 0%, #1a0a0a 60%, #0a0608 100%)',
        accentColor: '#a88f6a',
        borderColor: 'rgba(168,143,106,0.35)',
        textColor: '#d9ccb6',
        mutedTextColor: 'rgba(200,191,178,0.7)',
        surfaceColor: 'rgba(15,10,14,0.8)',
        portraitWidth: 840,
        portraitPadding: 36,
        portraitRadius: 28,
        showLink: false
      },
      qr: {
        enabled: true,
        size: 196,
        background: '#f0e0c2',
        colorDark: '#0a0608',
        colorLight: '#f0e0c2'
      },
      renderers: {
        card: buildShareCard
      }
    });
  }

  async function buildShareCard(context, _screenshot, helpers) {
    var theme = context.meta.theme;
    var root = helpers.createPosterRoot(context, {
      width: 780,
      padding: 36,
      radius: 28,
      styles: {
        background: theme.background,
        color: theme.textColor,
        border: '1px solid ' + theme.borderColor,
        display: 'grid',
        gap: '22px'
      }
    });

    /* 顶部标题区 */
    var header = helpers.createElement('div');
    helpers.setStyles(header, {
      display: 'grid',
      gap: '10px',
      padding: '22px 24px',
      borderRadius: '22px',
      background: theme.surfaceColor,
      border: '1px solid ' + theme.borderColor,
      textAlign: 'center'
    });
    var overmark = helpers.createElement('div', '', '— MACHINA STATVS —');
    helpers.setStyles(overmark, {
      fontFamily: 'Cormorant Garamond, serif',
      fontSize: '14px',
      letterSpacing: '0.5em',
      color: theme.accentColor,
      textTransform: 'uppercase'
    });
    var title = helpers.createElement('div', '', '🕯 ' + context.shareTitle);
    helpers.setStyles(title, {
      fontFamily: 'Cormorant Garamond, serif',
      fontSize: '42px',
      fontWeight: '500',
      color: theme.textColor,
      letterSpacing: '0.08em',
      margin: '4px 0'
    });
    var sub = helpers.createElement('div', '', context.shareSubtitle);
    helpers.setStyles(sub, {
      fontFamily: 'Cormorant Garamond, serif',
      fontSize: '17px',
      color: theme.mutedTextColor,
      fontStyle: 'italic',
      letterSpacing: '0.04em',
      lineHeight: '1.8'
    });
    header.appendChild(overmark);
    header.appendChild(title);
    header.appendChild(sub);
    root.appendChild(header);

    /* 徽章 */
    var badge = helpers.createElement('div', '', '🔥 ' + context.shareBadge);
    helpers.setStyles(badge, {
      justifySelf: 'center',
      fontFamily: 'Cormorant Garamond, serif',
      fontSize: '14px',
      letterSpacing: '0.3em',
      padding: '8px 20px',
      border: '1px solid ' + theme.accentColor,
      color: theme.accentColor,
      textTransform: 'uppercase',
      background: 'rgba(163,38,38,0.1)'
    });
    root.appendChild(badge);

    /* 描述 */
    var desc = helpers.createElement('div', '', context.shareDescription);
    helpers.setStyles(desc, {
      fontFamily: 'Cormorant Garamond, serif',
      fontSize: '16px',
      color: theme.textColor,
      lineHeight: '2',
      padding: '20px 24px',
      borderRadius: '22px',
      background: theme.surfaceColor,
      border: '1px solid ' + theme.borderColor,
      textAlign: 'center',
      fontStyle: 'italic'
    });
    root.appendChild(desc);

    /* 数据栏 */
    if (context.summaryItems && context.summaryItems.length) {
      var stats = helpers.createElement('div');
      helpers.setStyles(stats, {
        display: 'grid',
        gridTemplateColumns: 'repeat(' + context.summaryItems.length + ', 1fr)',
        gap: '12px',
        padding: '18px 16px',
        borderRadius: '20px',
        background: theme.surfaceColor,
        border: '1px solid ' + theme.borderColor
      });
      context.summaryItems.forEach(function (item) {
        var cell = helpers.createElement('div');
        helpers.setStyles(cell, {
          display: 'grid', gap: '4px', textAlign: 'center'
        });
        var val = helpers.createElement('div', '', item.value);
        helpers.setStyles(val, {
          fontFamily: 'Cormorant Garamond, serif',
          fontSize: '28px',
          color: item.emphasis ? theme.accentColor : theme.textColor,
          letterSpacing: '0.04em'
        });
        var lab = helpers.createElement('div', '', item.label);
        helpers.setStyles(lab, {
          fontFamily: 'Cormorant Garamond, serif',
          fontSize: '12px',
          color: theme.mutedTextColor,
          letterSpacing: '0.25em',
          textTransform: 'uppercase'
        });
        cell.appendChild(val);
        cell.appendChild(lab);
        stats.appendChild(cell);
      });
      root.appendChild(stats);
    }

    /* 二维码 */
    var qrDataUrl = await helpers.createQRCodeImage(context);
    var qrPanel = helpers.createElement('div');
    helpers.setStyles(qrPanel, {
      padding: '22px',
      borderRadius: '22px',
      background: theme.surfaceColor,
      border: '1px solid ' + theme.borderColor,
      display: 'grid',
      gap: '12px',
      justifyItems: 'center',
      textAlign: 'center'
    });
    var qrTitle = helpers.createElement('div', '', '📜 ' + context.meta.qrTitle);
    helpers.setStyles(qrTitle, {
      fontFamily: 'Cormorant Garamond, serif',
      fontSize: '15px',
      letterSpacing: '0.12em',
      color: theme.textColor
    });
    qrPanel.appendChild(qrTitle);
    if (qrDataUrl) {
      var img = helpers.createElement('img');
      img.src = qrDataUrl;
      helpers.setStyles(img, {
        width: '196px', height: '196px', display: 'block',
        border: '4px solid ' + theme.accentColor
      });
      qrPanel.appendChild(img);
    }
    var qrCap = helpers.createElement('div', '', '🔻 ' + context.meta.qrCaption);
    helpers.setStyles(qrCap, {
      fontFamily: 'Cormorant Garamond, serif',
      fontSize: '12px',
      color: theme.mutedTextColor,
      letterSpacing: '0.1em',
      fontStyle: 'italic'
    });
    qrPanel.appendChild(qrCap);
    root.appendChild(qrPanel);

    return root;
  }

  function getCurrentStats() {
    var save = global.GameState.get();
    var chs = global.GameData.CHAPTERS;
    var done = save.completedChapters.length;
    return {
      completed: done,
      total: chs.length,
      finished: save.finished,
      currentTitle: chs[Math.min(save.currentChapter - 1, chs.length - 1)].title
    };
  }

  function openShare() {
    var share = buildShare();
    if (!share) {
      console.warn('RuntimeShare 未加载');
      return;
    }
    var stat = getCurrentStats();
    var badge = stat.finished ? '🩸 仪式完成' : '✒ 正在侵蚀中';
    var subtitle = stat.finished
      ? '你不再是你。下一位学者，也许就是你身后那位。'
      : '你已读至第 ' + stat.currentTitle + ' 章。还能回头吗？';
    var description = stat.finished
      ? '我读完了那部会回头阅读读者的抄本——并成为了它的一部分。想看看是什么在盯着你吗？'
      : '一部关于"阅读本身即是侵蚀"的恐怖叙事。已有 ' + stat.completed + ' 章知识钻入我的心智。';
    return share.open({
      pageTitle: '国家机器 — 一部阅读本身即是侵蚀的抄本',
      pageUrl: window.location.href,
      layout: 'portrait',
      qrText: window.location.origin + window.location.pathname,
      shareTitle: '国家机器',
      shareSubtitle: subtitle,
      shareDescription: description,
      shareBadge: badge,
      copyText: '🕯《国家机器》——一部会把你写进去的抄本。我已读至 ' + stat.completed + '/' + stat.total + '。扫码来读：' + window.location.href,
      summaryItems: [
        { label: '已读章节', value: stat.completed + '/' + stat.total, emphasis: true },
        { label: '侵蚀阶段', value: stat.finished ? '终' : String(stat.completed), emphasis: stat.finished },
        { label: '容器状态', value: stat.finished ? '就位' : '未满' }
      ],
      fileName: 'machina-statvs-share',
      imageType: 'image/jpeg',
      meta: {
        qrTitle: '扫码打开这部抄本',
        qrCaption: '一次阅读是进入它；第二次，是成为它。',
        theme: {
          background: 'linear-gradient(180deg, #0a0608 0%, #1a0a0a 60%, #0a0608 100%)',
          textColor: '#d9ccb6',
          mutedTextColor: 'rgba(200,191,178,0.7)',
          accentColor: '#a88f6a',
          surfaceColor: 'rgba(15,10,14,0.8)',
          borderColor: 'rgba(168,143,106,0.35)'
        }
      }
    }).catch(function (e) {
      console.error('[share] open failed', e);
      if (global.GameUI) global.GameUI.toast('分享生成失败：' + (e && e.message || '未知错误'), 'err');
    });
  }

  function ensureButton() {
    if (document.getElementById('btn-share')) return;
    var btn = document.createElement('button');
    btn.id = 'btn-share';
    btn.type = 'button';
    btn.setAttribute('data-share-trigger', 'true');
    btn.setAttribute('data-runtime-share-ignore', 'true');
    btn.innerHTML = '📜 分享';
    btn.addEventListener('click', function () {
      try { if (global.AppInsight) global.AppInsight.trackEvent('share_open', {}); } catch (_e) {}
      openShare();
    });
    document.body.appendChild(btn);
  }

  global.GameShare = {
    ensureButton: ensureButton,
    openShare: openShare
  };
}(window));
