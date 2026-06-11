type TimerHandle = number;

interface ListenerRecord {
  target: EventTarget;
  type: string;
  listener: EventListenerOrEventListenerObject;
  options?: AddEventListenerOptions | boolean;
}

export interface RuntimeSandbox {
  addEventListener(
    target: EventTarget,
    type: string,
    listener: EventListenerOrEventListenerObject,
    options?: AddEventListenerOptions | boolean,
  ): void;
  setTimeout(handler: (...args: unknown[]) => void, timeout?: number, ...args: unknown[]): TimerHandle;
  setInterval(handler: (...args: unknown[]) => void, timeout?: number, ...args: unknown[]): TimerHandle;
  requestAnimationFrame(callback: FrameRequestCallback): number;
  createAbortController(): AbortController;
  releaseAbortController(controller: AbortController): void;
  cleanup(): void;
}

export function createRuntimeSandbox(): RuntimeSandbox {
  const listeners: ListenerRecord[] = [];
  const timeouts = new Set<TimerHandle>();
  const intervals = new Set<TimerHandle>();
  const animationFrames = new Set<number>();
  const abortControllers = new Set<AbortController>();

  return {
    addEventListener(target, type, listener, options) {
      target.addEventListener(type, listener, options);
      listeners.push({ target, type, listener, options });
    },

    setTimeout(handler, timeout, ...args) {
      const id = window.setTimeout(() => {
        timeouts.delete(id);
        handler(...args);
      }, timeout);
      timeouts.add(id);
      return id;
    },

    setInterval(handler, timeout, ...args) {
      const id = window.setInterval(handler, timeout, ...args);
      intervals.add(id);
      return id;
    },

    requestAnimationFrame(callback) {
      const id = window.requestAnimationFrame((time) => {
        animationFrames.delete(id);
        callback(time);
      });
      animationFrames.add(id);
      return id;
    },

    createAbortController() {
      const controller = new AbortController();
      abortControllers.add(controller);
      controller.signal.addEventListener(
        'abort',
        () => {
          abortControllers.delete(controller);
        },
        { once: true },
      );
      return controller;
    },

    releaseAbortController(controller) {
      abortControllers.delete(controller);
    },

    cleanup() {
      for (const { target, type, listener, options } of listeners.splice(0)) {
        target.removeEventListener(type, listener, options);
      }

      for (const id of timeouts) {
        window.clearTimeout(id);
      }
      timeouts.clear();

      for (const id of intervals) {
        window.clearInterval(id);
      }
      intervals.clear();

      for (const id of animationFrames) {
        window.cancelAnimationFrame(id);
      }
      animationFrames.clear();

      for (const controller of abortControllers) {
        controller.abort();
      }
      abortControllers.clear();
    },
  };
}
