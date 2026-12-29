/**
 * Rejects with the given error when the promise takes too long.
 */
export const withTimeout = <TResult>(
  promise: Promise<TResult>,
  timeoutMs: number,
  error: Error,
): Promise<TResult> =>
  new Promise((resolve, reject) => {
    const timer = setTimeout(() => reject(error), timeoutMs);

    promise.then(resolve, reject).finally(() => clearTimeout(timer));
  });
