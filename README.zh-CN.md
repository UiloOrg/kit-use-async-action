# @uilo/kit-use-async-action

[English](https://github.com/UiloOrg/kit-use-async-action/blob/main/README.md) | 简体中文

包装一次异步点击 / 提交动作，提供并发去重与 `loading` 状态；不内置全局 toast 或 loading 单例。

- 文档：[uilo.dev/zh-CN/components/kit-use-async-action](https://uilo.dev/zh-CN/components/kit-use-async-action)

## 安装

```bash
pnpm add @uilo/kit-use-async-action
```

## 使用

```ts
import { useAsyncAction } from '@uilo/kit-use-async-action';

const { loading, run } = useAsyncAction(saveProfile, {
  onError: (error) => toast(error),
});

await run();
```

- `block` 默认 `true`：执行中重复调用直接返回 `undefined`。
- 不传 `onError` 时异常向上抛出，由调用方处理。
- 需要块级加载时由调用方接 `ULoadingBlock`，本包不持有全局 UI。
