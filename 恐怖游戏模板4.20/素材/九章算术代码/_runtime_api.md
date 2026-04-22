# Runtime API + JS SDK

本文档面向直接消费 `RuntimeAPIClient` 的前端与 AI 代码生成场景。

## 引入

```html
<script src="/js/runtime_api_client.js"></script>
<script>
  const api = window.runtimeApiClient;

  api.chat('你好').then((result) => {
    console.log(result.text);
  });
</script>
```

默认模式：脚本加载后会自动创建 `window.runtimeApiClient`，并立即开始一次 `bootstrap()`

```js
const api = window.runtimeApiClient;
const config = await api.getConfig();
const result = await api.chat('你好');
```

兼容模式：也支持静态调用

```js
RuntimeAPIClient.chat('你好').then((result) => {
  console.log(result.text);
});
```

规则：
- 默认直接用 `window.runtimeApiClient` 或 `RuntimeAPIClient.xxx()`
- 需要自定义 `base`、超时或 `onError` 时，再显式 `new RuntimeAPIClient(options)`
- 显式创建的新实例会替换默认实例

## 内建行为

- 自动带 `credentials: 'include'` — 所有请求默认携带 Runtime 会话 Cookie
- 自动建立会话 — SDK 脚本加载后默认实例会立即触发一次 `bootstrap()`
- 首个请求会等待初始化会话完成 — 降低刚进入页面时撞上 `401` / `419` 的概率
- 自动添加 `X-Request-ID` — 每个请求自动带追踪 ID
- 自动添加 `Idempotency-Key` — 所有非 `GET`/`HEAD` 请求自动生成幂等键
- 自动续签会话 — 收到 `401` 或 `419` 时先 `bootstrap()` 再重试一次
- 排行榜身份自动绑定当前 Runtime 会话 — 服务端根据会话 Cookie / token 校验并生成唯一玩家标识
- 自动解析 SSE — `chatStream()` / `visionStream()` 会把 `delta` 聚合成最终全文
- 失败时抛出 `Error` — 若配置了 `onError`，会先回调再抛出

## 公共类型

- `CapabilityFlags`: 能力开关，子字段均为 bool：
  files
  llm_chat
  llm_vision
  llm_image_generate
  leaderboard

- `QuotaConfig`:
  - `upload_max_mb`: num — 单文件上传大小上限 (MB)
  - `high_cost_non_llm_rpm`: num — 重型非 LLM 接口每分钟限制
  - `low_cost_non_llm_rpm`: num — 轻量非 LLM 接口每分钟限制

- `HistoryItem[]`:
  - `role`: `'user'|'assistant'`
  - `text`: str

- `ParseStatus`: `'pending'|'queued'|'processing'|'success'|'failed'`

- `FileVisibility`: `'private'|'public'`

- `TextResponse`:
  - `text`: str
  - `output_type`: `'text'|'json_object'`
  - `json`: object|array|num|bool|null — 仅当请求结构化输出时返回 ?可选

- `ResponseFormat`:
  - `{type:'text'}` — 默认纯文本
  - `{type:'json_object'}` — 要求返回稳定 JSON 对象；服务端会校验，不合法时直接报错

- `RuntimeError`:
  - `name`: str
  - `message`: str
  - `code`: str ?可选
  - `status`: num ?可选
  - `body`: object — 服务端原始错误体或流式错误体 ?可选
  - `partialText`: str — 流式中断时已累计的文本 ?可选
  - `details`: object — 客户端参数校验附加信息 ?可选

- `StreamHandlers`:
  - `onStart(payload)`: fn = — `payload` 为 `start` 事件原始 JSON，常见字段如 `{request_id:str}`
  - `onDelta(delta, text, payload)`: fn = — `delta:str` 为增量文本，`text:str` 为累计全文
  - `onComplete(result, payload)`: fn = — `result` 至少包含 `{text:str, output_type:str}`；结构化输出时还会带 `json`
  - `onError(error)`: fn = — `error` 结构同 `RuntimeError`
  - `onEvent(event, payload)`: fn = — 兜底原始事件回调

`vision()` / `visionStream()` 的 `images` 每项支持：
1. `str` — 远程 URL 或 data URL
2. `{url:str, detail?:str}` — 远程 URL + 细节等级
3. `File|Blob` — 本地文件，SDK 自动转 base64
4. `{file:File|Blob, detail?:str}`
5. `{base64:str, media_type?:str, detail?:str}` — 支持 data URL 自动拆分；传原始 base64 时 `media_type` 必填

## 方法概览

- `bootstrap()` → `POST /session/bootstrap` — 建立或续签匿名会话
- `getConfig()` → `GET /apps/current/config` — 获取当前 app 能力与配额
- `uploadFile(file, options?, onProgress?)` → `POST /files/upload` — 上传文件
- `triggerParse(fileId, asyncMode?, timeoutMs?)` → `POST /files/{file_id}/parse` — 触发文件解析
- `getParseResult(fileId, timeoutMs?)` → `GET /files/{file_id}/parse-result` — 获取解析结果
- `waitParseResult(fileId, opts?)` → 轮询 `GET /files/{file_id}/parse-result` — 等待解析结束
- `getFileUrl(fileId, options?)` → `GET /files/{file_id}/content` — 生成预览或下载 URL
- `downloadFile(fileId)` → `GET /files/{file_id}/content?mode=download` — 触发浏览器下载
- `chat(prompt, options?, timeoutMs?)` → `POST /llm/chat` — 文本对话
- `chatStream(prompt, options?, handlers?, timeoutMs?)` → `POST /llm/chat` — 文本对话流式输出
- `vision(prompt, images, options?, timeoutMs?)` → `POST /llm/vision` — 图文理解
- `visionStream(prompt, images, options?, handlers?, timeoutMs?)` → `POST /llm/vision` — 图文理解流式输出
- `imageGenerate(prompt, options?, timeoutMs?)` → `POST /llm/image-generate` — 生图
- `submitScore(boardKey, score, options?)` → `POST /leaderboards/{board_key}/submit` — 提交排行榜分数
- `getLeaderboard(boardKey, options?)` → `GET /leaderboards/{board_key}` — 查询排行榜

## RuntimeAPIClient(options?)

> 创建 SDK 实例

> 默认用实例调用；静态调用仅作为兼容入口

- `options.autoBootstrap`: bool = true — 创建实例后立即建立会话；设为 false 可保留完全手动模式
- 超时配置，均为 `num(ms)`：
  timeout = 120000 — 通用请求默认超时
  waitParseTimeoutMs = 300000 — `waitParseResult()` 总等待时长
  waitParseIntervalMs = 1500 — `waitParseResult()` 轮询间隔
  chatTimeoutMs = 180000 — `chat()` / `chatStream()`
  visionTimeoutMs = 300000 — `vision()` / `visionStream()`
  imageGenerateTimeoutMs = 600000 — `imageGenerate()`
- `options.onLog`: fn = — 成功请求回调，签名 `onLog(event:str, payload:object)`
- `options.onError`: fn = — 错误回调，签名 `onError(error:RuntimeError)`

### bootstrap()
> 建立或续签匿名会话；实例默认创建后会自动触发一次，只有需要主动刷新或立即读取会话信息时再手动调用
→
- `app_public_id`: str
- `anon_user_id`: str
- `access_expires_at`: str — ISO 8601
- `refresh_expires_at`: str — ISO 8601
- `capabilities`: 同 `CapabilityFlags`
- `quotas`: 同 `QuotaConfig`
- `tospec_template_id`: str
- `metadata`: object

### getConfig()
> 获取当前 app 的能力开关与配额
→
- `app_public_id`: str
- `capabilities`: 同 `CapabilityFlags`
- `quotas`: 同 `QuotaConfig`

### uploadFile(file, options?, onProgress?)
> 上传文件；默认私密。`private` 仅当前会话可读取，`public` 允许同一 app 内其他会话读取；`onProgress` 当前只会回调 `0` 与 `100`

- `file`: File|Blob *必填
- `options`: `{visibility?:FileVisibility, onProgress?:fn}` = `{}`
  - `visibility`: `FileVisibility` = `'private'`
  - `onProgress`: fn = — 签名 `onProgress(percent:num)`
- `onProgress`: fn = — 与 `options.onProgress` 二选一，签名 `onProgress(percent:num)`
→
- `file_id`: str
- `original_name`: str
- `size_bytes`: num
- `visibility`: `FileVisibility`
- `parse_status`: `ParseStatus`

### triggerParse(fileId, asyncMode?, timeoutMs?)
> 触发文件解析；大文件建议异步；仅上传该文件的当前会话可触发解析

- `fileId`: str *必填
- `asyncMode`: bool = false — `true` 时服务端返回 `queued`
- `timeoutMs`: num = 实例 `timeout` (ms)
→
- `file_id`: str
- `parse_status`: `ParseStatus`
- `task_id`: str = `''` — 异步解析任务 ID；同步解析时通常为空字符串

### getParseResult(fileId, timeoutMs?)
> 获取单次解析结果；私密文件仅上传会话可读，公开文件允许同一 app 内其他会话读取

- `fileId`: str *必填
- `timeoutMs`: num = 实例 `timeout` (ms)
→
- `file_id`: str
- `parse_status`: `ParseStatus`
- `parse_error`: str — 失败原因；未失败时通常为空字符串
- `result`: `{text:str}` — 解析成功后的纯文本结果 ?可选

### waitParseResult(fileId, opts?)
> 轮询直到 `success`、`failed` 或超时；超时会抛出 `Error('Parse wait timeout')`；读取权限与 `getParseResult()` 一致

- `fileId`: str *必填
- `opts`: `{timeoutMs?:num, intervalMs?:num, requestTimeoutMs?:num, onProgress?:fn}` = `{}`
  - `timeoutMs`: num = 实例 `waitParseTimeoutMs` (ms)
  - `intervalMs`: num = 实例 `waitParseIntervalMs` (ms)
  - `requestTimeoutMs`: num = 实例 `timeout` (ms)
  - `onProgress`: fn = — 签名 `onProgress(result:{file_id:str, parse_status:ParseStatus, parse_error:str, result?:{text:str}})`
→
- `file_id`: str
- `parse_status`: `ParseStatus`
- `parse_error`: str — 失败原因；未失败时通常为空字符串
- `result`: `{text:str}` — 解析成功后的纯文本结果 ?可选

### getFileUrl(fileId, options?)
> 仅拼接文件内容 URL，不发起网络请求；实际读取权限与文件可见性一致

- `fileId`: str *必填
- `options`: `{mode?:'preview'|'download'}` = `{}`
→ str — 文件预览或下载地址

### downloadFile(fileId)
> 先 `bootstrap()`，再触发浏览器下载；无 DOM 环境时直接返回下载 URL。实际读取权限与文件可见性一致

- `fileId`: str *必填
→ str — 下载地址

### chat(prompt, options?, timeoutMs?)
> 文本对话；默认返回文本。若指定 `response_format`，可稳定返回 JSON；若第二个参数直接传 `num`，会被视为 `timeoutMs`

- `prompt`: str *必填
- `options`: `{system_prompt?:str, history?:HistoryItem[], temperature?:num, max_tokens?:num, response_format?:ResponseFormat|str}` = `{}`
  - `system_prompt`: str = `''`
  - `history`: `HistoryItem[]` = `[]`
  - `temperature`: num = —
  - `max_tokens`: num = — 服务端会裁剪到当前环境上限，默认不超过 `8192`
  - `response_format`: 默认 `text`
    - 传 `'json_object'` 等价于 `{type:'json_object'}`
- `timeoutMs`: num = 实例 `chatTimeoutMs` (ms)
→ 同 `TextResponse`

文本输出示例：
```json
{"text":"你好","output_type":"text"}
```

结构化输出示例：
```json
{
  "text": "{\"title\":\"天气卡片\",\"score\":98}",
  "output_type": "json_object",
  "json": {
    "title": "天气卡片",
    "score": 98
  }
}
```

### chatStream(prompt, options?, handlers?, timeoutMs?)
> `chat()` 的流式版本；若省略 `handlers`，可把超时作为第 3 个参数传入。结构化输出时，`delta` 仍是文本片段，最终 `onComplete(result)` 会补齐 `result.json`

- `prompt`: str *必填
- `options`: 同 `chat()`
- `handlers`: 同 `StreamHandlers`
- `timeoutMs`: num = 实例 `chatTimeoutMs` (ms)
→ 同 `TextResponse`

### vision(prompt, images, options?, timeoutMs?)
> 图文理解；默认返回文本。若指定 `response_format`，可稳定返回 JSON；若第三个参数直接传 `num`，会被视为 `timeoutMs`

- `prompt`: str *必填
- `images`: array *必填
- `options`: `{system_prompt?:str, history?:HistoryItem[], max_tokens?:num, response_format?:ResponseFormat|str}` = `{}`
  - `system_prompt`: str = `''`
  - `history`: `HistoryItem[]` = `[]`
  - `max_tokens`: num = — 服务端会裁剪到当前环境上限，默认不超过 `8192`
  - `response_format`: 语义同 `chat()`
- `timeoutMs`: num = 实例 `visionTimeoutMs` (ms)
→ 同 `TextResponse`

### visionStream(prompt, images, options?, handlers?, timeoutMs?)
> `vision()` 的流式版本；`handlers` 结构同 `chatStream()`。结构化输出时，最终 `onComplete(result)` 会补齐 `result.json`

- `prompt`: str *必填
- `images`: array *必填
- `options`: 同 `vision()`
- `handlers`: 同 `StreamHandlers`
- `timeoutMs`: num = 实例 `visionTimeoutMs` (ms)
→ 同 `TextResponse`

### imageGenerate(prompt, options?, timeoutMs?)
> 图片生成；若第二个参数直接传 `num`，会被视为 `timeoutMs`

- `prompt`: str *必填
- `options`: `{size?:str, quality?:str, count?:1|2}` = `{}`
  - `size`: str = `'1024x1024'`
  - `quality`: str = `''` — 原样透传给后端生图接口
  - `count`: `1|2` = 1
- `timeoutMs`: num = 实例 `imageGenerateTimeoutMs` (ms)
→
- `images`: array
  - `url`: str — 远程 URL 或 data URL
  - `revised_prompt`: str — 模型修订后的提示词 ?可选

### submitScore(boardKey, score, options?)
> 提交排行榜分数；玩家唯一身份由当前 Runtime 会话自动绑定

- `boardKey`: str *必填
- `score`: num *必填
- `options`: `{playerName?:str, meta?:object}` = `{}`
  - `playerName`: str = —
  - `meta`: object = `{}` — 业务自定义扩展数据
→
- `board_key`: str
- `entry_id`: str
- `score`: num
- `player_name`: str — 当前展示名
- `created_at`: str — ISO 8601

### getLeaderboard(boardKey, options?)
> 查询排行榜；未知查询参数不会发给后端

- `boardKey`: str *必填
- `options`: `{page?:num, page_size?:num, window?:'all'|'day'|'week'|'month'}` = `{}`
  - `page`: num = 1
  - `page_size`: num = 20
  - `window`: `'all'|'day'|'week'|'month'` = `'all'`
→
- `board_key`: str
- `page`: num
- `page_size`: num
- `total`: num
- `results`: array
  - `rank`: num
  - `score`: num
  - `player_hash`: str — 脱敏后的稳定玩家标识
  - `player_name`: str — 当前展示名
  - `meta`: object — 业务自定义扩展数据
  - `created_at`: str — ISO 8601

## 示例

### 文件上传并等待解析

```js
const upload = await api.uploadFile(file);
await api.triggerParse(upload.file_id, true);
const result = await api.waitParseResult(upload.file_id, {
  onProgress(payload) {
    console.log(payload.parse_status);
  },
});

console.log(result.result ? result.result.text : '');
```

### 文本对话

```js
const reply = await api.chat('请总结下面的内容', {
  system_prompt: '你是一个总结助手',
  history: [
    { role: 'assistant', text: '上一轮回答' },
  ],
  temperature: 0.2,
  max_tokens: 800,
});

console.log(reply.text);
```

### 图文流式理解

```js
const result = await api.visionStream(
  '请描述这张图片',
  [{ url: 'https://example.com/cat.jpg', detail: 'high' }],
  {},
  {
    onDelta(delta, text) {
      console.log(delta, text);
    },
  }
);

console.log(result.text);
```
