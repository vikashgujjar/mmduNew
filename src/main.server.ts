// SSR Shim for window/document
if (typeof window === 'undefined') {
  const globalAny = global as any;
  const noop = () => {};
  const emptyElement = {
    style: {},
    setAttribute: noop,
    removeAttribute: noop,
    appendChild: (child: any) => child,
    removeChild: noop,
    addEventListener: noop,
    removeEventListener: noop,
    classList: { add: noop, remove: noop, toggle: noop, contains: () => false },
  };

  globalAny.window = globalAny;
  globalAny.document = {
    createElement: () => ({ ...emptyElement }),
    getElementById: () => ({ ...emptyElement }),
    querySelector: () => ({ ...emptyElement }),
    querySelectorAll: () => [],
    documentElement: { ...emptyElement },
    body: { 
      ...emptyElement,
      appendChild: (child: any) => child,
    },
    ready: noop,
    addEventListener: noop,
    removeEventListener: noop,
  };
  globalAny.getComputedStyle = () => ({
    getPropertyValue: () => ''
  });
  // Node 21+ defines a global `navigator` as a getter-only accessor,
  // so direct assignment throws. Redefine the property instead.
  Object.defineProperty(globalAny, 'navigator', {
    value: { userAgent: 'Node.js' },
    writable: true,
    configurable: true,
  });
  globalAny.Node = class {};

  // Global jQuery Shim for SSR
  const jqueryMock = Object.assign(() => ({
    ready: noop,
    on: () => ({ on: noop }),
    off: noop,
    click: noop,
    mouseenter: noop,
    mouseleave: noop,
    hide: noop,
    show: noop,
    addClass: noop,
    removeClass: noop,
    attr: () => '',
    prop: () => '',
    val: () => '',
    css: () => ({}),
    data: () => ({}),
    animate: () => ({}),
    find: () => ({ ...emptyElement }),
    slick: noop,
    owlCarousel: noop,
  }), {
    fn: {
      slick: noop,
      owlCarousel: noop,
    }
  });

  globalAny.$ = jqueryMock;
  globalAny.jQuery = jqueryMock;
}

export { AppServerModule as default } from './app/app.module.server';
