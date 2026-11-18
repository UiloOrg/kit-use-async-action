import { describe, expect, it, vi } from 'vitest';

import { useAsyncAction } from '../src';

const deferred = <T>() => {
  let resolve!: (value: T) => void;
  let reject!: (error: unknown) => void;
  const promise = new Promise<T>((res, rej) => {
    resolve = res;
    reject = rej;
  });
  return { promise, resolve, reject };
};

describe('useAsyncAction', () => {
  it('执行期间 loading 为 true，结束后复位', async () => {
    const task = deferred<string>();
    const action = vi.fn(() => task.promise);
    const { loading, run } = useAsyncAction(action);

    const result = run();
    expect(loading.value).toBe(true);
    task.resolve('ok');
    await expect(result).resolves.toBe('ok');
    expect(loading.value).toBe(false);
  });

  it('block 开启时并发调用被忽略', async () => {
    const task = deferred<string>();
    const action = vi.fn(() => task.promise);
    const { run } = useAsyncAction(action);

    const first = run();
    await expect(run()).resolves.toBeUndefined();
    task.resolve('ok');
    await expect(first).resolves.toBe('ok');
    expect(action).toHaveBeenCalledTimes(1);
  });

  it('block=false 允许并发', async () => {
    const first = deferred<string>();
    const second = deferred<string>();
    const action = vi.fn().mockReturnValueOnce(first.promise).mockReturnValueOnce(second.promise);
    const { run } = useAsyncAction(action, { block: false });

    const a = run();
    const b = run();
    first.resolve('a');
    second.resolve('b');
    await expect(a).resolves.toBe('a');
    await expect(b).resolves.toBe('b');
  });

  it('异常向上抛出并复位 loading', async () => {
    const action = vi.fn().mockRejectedValue(new Error('boom'));
    const { loading, run } = useAsyncAction(action);

    await expect(run()).rejects.toThrow('boom');
    expect(loading.value).toBe(false);
  });

  it('提供 onError 时吞掉异常并回调', async () => {
    const error = new Error('boom');
    const action = vi.fn().mockRejectedValue(error);
    const onError = vi.fn();
    const { run } = useAsyncAction(action, { onError });

    await expect(run()).resolves.toBeUndefined();
    expect(onError).toHaveBeenCalledWith(error);
  });

  it('透传参数', async () => {
    const action = vi.fn((a: number, b: string) => Promise.resolve(`${a}-${b}`));
    const { run } = useAsyncAction(action);

    await expect(run(1, 'x')).resolves.toBe('1-x');
    expect(action).toHaveBeenCalledWith(1, 'x');
  });
});
