import { defineCustomElement } from 'vue';
import SmartAssistantElement from './components/SmartAssistant.ce.vue';
export { registerPushCardRenderer } from './composables/usePushCards';
import type { WidgetMountOptions } from './types';

export * from './types';

export const SMART_ASSISTANT_TAG = 'smart-assistant-widget';

export function registerSmartAssistant(tagName = SMART_ASSISTANT_TAG) {
  if (!customElements.get(tagName)) {
    customElements.define(tagName, defineCustomElement(SmartAssistantElement));
  }
}

export function mountSmartAssistant(options: WidgetMountOptions = {}) {
  registerSmartAssistant();

  const target =
    typeof options.container === 'string'
      ? document.querySelector(options.container)
      : (options.container ?? document.body);

  if (!target) {
    throw new Error('Target container was not found.');
  }

  const element = document.createElement(SMART_ASSISTANT_TAG);

  if (options.title) {
    element.setAttribute('title', options.title);
  }
  if (options.greeting) {
    element.setAttribute('greeting', options.greeting);
  }
  if (options.placeholder) {
    element.setAttribute('placeholder', options.placeholder);
  }

  target.appendChild(element);
  return element;
}
