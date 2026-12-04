<script setup lang="ts">
import { UButton } from '@uilo/kit-button';
import { ref } from 'vue';

import { useAsyncAction } from '@uilo/kit-use-async-action';

const submitted = ref(0);
const { loading, run } = useAsyncAction(async () => {
  await new Promise((resolve) => setTimeout(resolve, 800));
  submitted.value += 1;
  return submitted.value;
});

const submit = () => run();
</script>

<template>
  <div class="async-demo">
    <section class="demo-item">
      <h3 class="demo-item__title">并发去重</h3>
      <UButton :loading="loading" @click="submit">
        {{ loading ? '提交中…' : '提交' }}
      </UButton>
      <p class="async-demo__hint">完成后已提交 {{ submitted }} 次；执行中连续点击不会重复触发。</p>
    </section>
  </div>
</template>

<style scoped>
.async-demo {
  display: grid;
  gap: var(--uilo-space-4);
  justify-items: start;
}

.demo-item {
  display: grid;
  gap: var(--uilo-space-2);
  justify-items: start;
}

.demo-item__title {
  margin: 0;
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-13);
  font-weight: var(--uilo-font-weight-medium);
}

.async-demo__hint {
  margin: 0;
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-13);
}
</style>
