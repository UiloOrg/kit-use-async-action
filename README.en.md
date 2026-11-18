# @uilo/kit-use-async-action

Wraps an async click / submit action with concurrency deduplication and a `loading` state. It does not embed global toast or loading singletons.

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
