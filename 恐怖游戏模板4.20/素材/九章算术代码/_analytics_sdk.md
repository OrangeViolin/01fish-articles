# App Insight 前端埋点 SDK

## 先完成最小接入

在页面中直接引用：

```html
<script src="https://insightapp.memect.cn/api/sdk/public/js/app-insight.js"></script>
<script src="https://pdf2skills-beta.pdf2app.cn/pdf2app-embed.js" type="module"></script>
```

把初始化放进 `<head>`，先接这一套：

```html
<script>
  AppInsight.init({
    autoTrackPageView: true
  })

  AppInsight.enableErrorTracking()
</script>
```

保持初始化简单。只在确实需要时再额外传字段。不要传 `apiEndpoint`。

## 让 SDK 自动记录这些事件

开启 `autoTrackPageView`，让 SDK 自动记录：

- 首个页面访问
- `popstate`
- `history.pushState`
- `history.replaceState`

调用 `AppInsight.init(...)` 后，让 SDK 自动记录：

- `page_load_time`
- `dom_ready_time`
- `first_paint_time`
- 离开页面时的 `page_duration`

调用 `AppInsight.enableErrorTracking()`，让 SDK 自动记录：

- `window.error`
- `unhandledrejection`

如果页面用 hash 路由切换，在路由切换处调用 `AppInsight.trackPageView()`。

## 只补手动业务事件

对 SDK 不会自动覆盖的业务节点，调用 `AppInsight.trackEvent()`：

- 核心按钮点击
- 表单提交
- 请求成功 / 失败
- 上传、解析、生成流程的开始 / 成功 / 失败
- 分享弹层打开、海报生成、下载、复制
- 反馈提交

按钮点击：

```javascript
AppInsight.trackEvent('button_click', {
  buttonName: 'Submit',
  page: '/form'
})
```

请求结果：

```javascript
AppInsight.trackEvent('request_success', {
  action: 'generate',
  page: '/workspace'
})

AppInsight.trackEvent('request_failure', {
  action: 'generate',
  reason: 'network',
  page: '/workspace'
})
```

流程状态：

```javascript
AppInsight.trackEvent('upload_start', {
  fileType: 'image'
})

AppInsight.trackEvent('upload_success', {
  fileType: 'image'
})

AppInsight.trackEvent('upload_failure', {
  fileType: 'image',
  reason: 'network'
})
```

## 需要时再用这些初始化字段

按需补充这些字段：

```javascript
AppInsight.init({
  autoTrackPageView: true,
  batchSize: 10,
  batchInterval: 5000,
  debug: false
})
```

- `batchSize`：调整批量上报条数
- `batchInterval`：调整批量上报间隔
- `debug`：打印调试日志
- `appCode` / `publicToken`：只有部署要求显式传入时再加

## 需要时再用这些可选方法

只有需求明确需要时，再使用这些方法：

- `trackPageView()`：手动补 page view，例如 hash 路由切换
- `trackPerformance()`：补充自定义性能指标
- `setUserId()`：业务需要用户标识时再设置
- `setUserProperties()`：业务需要补充用户属性时再设置
- `flush()`：需要立即上报时再调用
- `submitFeedback()`：页面确实有反馈提交功能时再接

手动记录页面访问：

```javascript
AppInsight.trackPageView({
  page: '/home',
  title: 'Home Page'
})
```

手动记录性能：

```javascript
AppInsight.trackPerformance({
  metric: 'api_request',
  value: 320,
  page: '/dashboard'
})
```

设置用户信息：

```javascript
AppInsight.setUserId('user_123')

AppInsight.setUserProperties({
  plan: 'premium',
  team: 'growth'
})
```

立即上报：

```javascript
AppInsight.flush()
```

提交反馈：

```javascript
AppInsight.submitFeedback('搜索结果不准确', 'user@example.com', {
  module: 'search'
})
```
