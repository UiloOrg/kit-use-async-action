<script setup lang="ts">
import { ref } from 'vue';

import { useAsyncAction } from '@uilo/kit-use-async-action';

let resolvePending: (() => void) | undefined;
const blockedCalls = ref(0);
const blockedCount = ref(0);
const blockedResult = ref('');
const runBlockedAction = async (): Promise<string> => {
  blockedCalls.value += 1;
  await new Promise<void>((resolve) => {
    resolvePending = resolve;
  });
  return 'ok';
};
const { loading: blockedLoading, run: runBlocked } = useAsyncAction(runBlockedAction);

const onBlockedRun = async () => {
  const value = await runBlocked();
  if (value === undefined) {
    blockedCount.value += 1;
  } else {
    blockedResult.value = `resolved:${value}`;
  }
};

const resolveBlocked = () => {
  resolvePending?.();
  resolvePending = undefined;
};

const pendingParallel: (() => void)[] = [];
const parallelCalls = ref(0);
const parallelResults = ref<string[]>([]);
const runParallelAction = async (label: string): Promise<string> => {
  parallelCalls.value += 1;
  await new Promise<void>((resolve) => {
    pendingParallel.push(resolve);
  });
  return label;
};
const { loading: parallelLoading, run: runParallel } = useAsyncAction(runParallelAction, {
  block: false,
});

const onParallelRun = async (label: string) => {
  const value = await runParallel(label);
  if (value !== undefined) parallelResults.value = [...parallelResults.value, value];
};

const resolveParallel = () => {
  const resolvers = pendingParallel.splice(0);
  for (const resolve of resolvers) resolve();
};

const errorMessage = ref('');
const runErrorAction = async (): Promise<string> => {
  throw new Error('boom');
};
const { loading: errorLoading, run: runError } = useAsyncAction(runErrorAction);

const onErrorRun = async () => {
  try {
    await runError();
  } catch (error) {
    errorMessage.value = error instanceof Error ? error.message : String(error);
  }
};

const handledError = ref('');
const handledResult = ref('idle');
const runHandledAction = async (): Promise<string> => {
  throw new Error('handled');
};
const { loading: handledLoading, run: runHandled } = useAsyncAction(runHandledAction, {
  onError: (error) => {
    handledError.value = error instanceof Error ? error.message : String(error);
  },
});

const onHandledRun = async () => {
  const value = await runHandled();
  handledResult.value = value === undefined ? 'undefined' : value;
};

const argsResult = ref('');
const runArgsAction = async (a: number, b: string): Promise<string> => `${a}-${b}`;
const { run: runArgs } = useAsyncAction(runArgsAction);
const onArgsRun = async () => {
  const value = await runArgs(7, 'x');
  argsResult.value = value ?? '';
};
</script>

<template>
  <main id="async-demo" class="demo">
    <section id="async-block" class="demo__section">
      <h2 class="demo__title">并发去重与 loading</h2>
      <button id="async-block-run" type="button" @click="onBlockedRun">开始任务</button>
      <button id="async-block-resolve" type="button" @click="resolveBlocked">完成任务</button>
      <p id="async-block-loading">{{ blockedLoading ? 'loading' : 'idle' }}</p>
      <p id="async-block-calls">{{ blockedCalls }}</p>
      <p id="async-block-blocked">{{ blockedCount }}</p>
      <p id="async-block-result">{{ blockedResult }}</p>
    </section>

    <section id="async-parallel" class="demo__section">
      <h2 class="demo__title">block=false 并发</h2>
      <button id="async-parallel-a" type="button" @click="onParallelRun('A')">并行 A</button>
      <button id="async-parallel-b" type="button" @click="onParallelRun('B')">并行 B</button>
      <button id="async-parallel-resolve" type="button" @click="resolveParallel">完成并行</button>
      <p id="async-parallel-loading">{{ parallelLoading ? 'loading' : 'idle' }}</p>
      <p id="async-parallel-calls">{{ parallelCalls }}</p>
      <p id="async-parallel-result">{{ parallelResults.join(',') }}</p>
    </section>

    <section id="async-error" class="demo__section">
      <h2 class="demo__title">异常抛出</h2>
      <button id="async-error-run" type="button" @click="onErrorRun">触发异常</button>
      <p id="async-error-loading">{{ errorLoading ? 'loading' : 'idle' }}</p>
      <p id="async-error-message">{{ errorMessage }}</p>
    </section>

    <section id="async-handled" class="demo__section">
      <h2 class="demo__title">onError 处理</h2>
      <button id="async-handled-run" type="button" @click="onHandledRun">触发已处理异常</button>
      <p id="async-handled-loading">{{ handledLoading ? 'loading' : 'idle' }}</p>
      <p id="async-handled-error">{{ handledError }}</p>
      <p id="async-handled-result">{{ handledResult }}</p>
    </section>

    <section id="async-args" class="demo__section">
      <h2 class="demo__title">参数透传</h2>
      <button id="async-args-run" type="button" @click="onArgsRun">执行带参动作</button>
      <p id="async-result">{{ argsResult }}</p>
    </section>
  </main>
</template>

<style scoped>
.demo {
  display: grid;
  gap: var(--uilo-space-4);
  justify-items: start;
}

.demo__section {
  display: grid;
  gap: var(--uilo-space-2);
  justify-items: start;
}

.demo__title {
  margin: 0;
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-13);
  font-weight: var(--uilo-font-weight-medium);
}
</style>
