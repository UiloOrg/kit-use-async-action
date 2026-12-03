<script setup lang="ts">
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
      <h3 class="demo-item__title">Deduplicate in-flight calls</h3>
      <button type="button" class="async-demo__button" :disabled="loading" @click="submit">
        {{ loading ? 'Submitting…' : 'Submit' }}
      </button>
      <p class="async-demo__hint">
        Submitted {{ submitted }} time(s); repeated clicks while running are ignored.
      </p>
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

.async-demo__button {
  padding: var(--uilo-space-2) var(--uilo-space-4);
  border: 1px solid transparent;
  border-radius: var(--uilo-radius-md);
  background: var(--uilo-color-brand-600);
  color: var(--uilo-color-text-inverse);
  font-size: var(--uilo-font-size-13);
  cursor: pointer;
}

.async-demo__button:disabled {
  cursor: progress;
  opacity: 0.6;
}

.async-demo__hint {
  margin: 0;
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-13);
}
</style>
