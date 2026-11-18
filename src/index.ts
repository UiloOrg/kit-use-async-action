import { ref, type Ref } from 'vue';

/** 异步动作选项。 */
export interface AsyncActionOptions {
  /**
   * 是否阻止并发重复调用。
   * @default true
   */
  block?: boolean;
  /** 错误处理；提供后异常不再向上抛出。 */
  onError?: (error: unknown) => void;
}

/** 异步动作返回。 */
export interface UseAsyncActionReturn<Args extends unknown[], Result> {
  /** 是否执行中。 */
  loading: Ref<boolean>;
  /** 执行动作；`block` 开启且正在执行时直接返回 `undefined`。 */
  run: (...args: Args) => Promise<Result | undefined>;
}

/**
 * 包装一次异步点击/提交动作，提供并发去重与 loading 状态。
 * @param action 异步动作。
 * @param options 并发与错误处理选项。
 */
export const useAsyncAction = <Args extends unknown[] = [], Result = unknown>(
  action: (...args: Args) => Promise<Result>,
  options: AsyncActionOptions = {},
): UseAsyncActionReturn<Args, Result> => {
  const loading = ref(false);
  const block = options.block ?? true;

  const run = async (...args: Args): Promise<Result | undefined> => {
    if (block && loading.value) return undefined;
    loading.value = true;
    try {
      return await action(...args);
    } catch (error) {
      if (!options.onError) throw error;
      options.onError(error);
      return undefined;
    } finally {
      loading.value = false;
    }
  };

  return { loading, run };
};
