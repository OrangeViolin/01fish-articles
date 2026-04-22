# 01fish-articles

01fish 品牌的文章库。每篇文章独立子文件夹，同一篇的 md / 头图 / 配图 / preview 全部放在一起。

## 使用方式

这个仓库作为 git submodule 被嵌入到多个父仓库，用于统一同步文章内容：

- `01fish-assistant/文章/`
- `ai-marketing/pdf2app-operation-doc.base/05-市场推文/文章/`

改动流程：在父仓库里进入 `文章/`，直接编辑 / 新增 → 在本 submodule 里 `git commit && git push` → 回到父仓库 `git add 文章 && git commit` 提交新的指针。

## 文章目录

见 [INDEX.md](./INDEX.md)。
