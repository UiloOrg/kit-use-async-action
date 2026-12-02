# Async action @uilo/kit-use-async-action

English | [简体中文](https://github.com/UiloOrg/kit-use-async-action/blob/main/README.zh-CN.md)

> Auto-generated. Edit `content/zh-CN.md` in this package, then run `pnpm docs:gen`.

Wraps an async click / submit action with concurrency deduplication and a `loading` state. It does not embed global toast or loading singletons.

- Category：Composables
- Since：0.1.1
- Repository：[UiloOrg/kit-use-async-action](https://github.com/UiloOrg/kit-use-async-action)
- Documentation：[uilo.dev/components/kit-use-async-action](https://uilo.dev/components/kit-use-async-action)

## Install

```bash
pnpm add @uilo/kit-use-async-action
```

## Usage

```ts
import { useAsyncAction } from '@uilo/kit-use-async-action';

const { loading, run } = useAsyncAction(saveProfile, {
  onError: (error) => toast(error),
});

await run();
```

- `block` defaults to `true`: repeated calls while running resolve to `undefined`.
- Without `onError`, errors are rethrown to the caller.
- For block-level loading, connect `ULoadingBlock` in the caller; this package holds no global UI.

## API

### Functions

#### `useAsyncAction`

```ts
useAsyncAction<Args extends unknown[] = [], Result = unknown>(action: (...args: Args) => Promise<Result>, options?: AsyncActionOptions): UseAsyncActionReturn<Args, Result>
```

| Parameter  | Type                                 | Default | Description |
| ---------- | ------------------------------------ | ------- | ----------- |
| `action`   | `(...args: Args) => Promise<Result>` | —       | —           |
| `options?` | `AsyncActionOptions`                 | `{}`    | —           |

**Returns**：`UseAsyncActionReturn<Args, Result>`

### Type definitions

#### `AsyncActionOptions`

| Field      | Type                       | Default | Description |
| ---------- | -------------------------- | ------- | ----------- |
| `block?`   | `boolean`                  | `true`  | —           |
| `onError?` | `(error: unknown) => void` | `—`     | —           |

#### `UseAsyncActionReturn`

| Field     | Type                                              | Default | Description |
| --------- | ------------------------------------------------- | ------- | ----------- |
| `loading` | `Ref<boolean>`                                    | `—`     | —           |
| `run`     | `(...args: Args) => Promise<Result \| undefined>` | `—`     | —           |
