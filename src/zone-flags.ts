/**
 * Zone.js patch flags — set BEFORE zone.js is imported (polyfills.ts loads this first).
 * Disabling patches for APIs this app doesn't use reduces startup time and TBT.
 */

// ── Passive/unpatched scroll & pointer events ──────────────────────────────
(window as any).__zone_symbol__PASSIVE_EVENTS = [
  'scroll', 'wheel', 'touchstart', 'touchmove', 'touchend', 'pointermove',
];
(window as any).__zone_symbol__UNPATCHED_EVENTS = [
  'scroll', 'wheel', 'mousemove', 'mouseover', 'mouseout',
  'mouseenter', 'mouseleave', 'touchmove', 'touchstart', 'touchend',
  'pointerover', 'pointermove', 'pointerout', 'resize',
];

// ── Disable heavy patches unused by this app ───────────────────────────────
(window as any).__Zone_disable_requestAnimationFrame = true;  // rAF used outside zone
(window as any).__Zone_disable_on_property          = true;   // onfoo = handler style
(window as any).__Zone_disable_customElements       = true;   // no custom elements used
(window as any).__Zone_disable_XHR                  = true;   // using fetch (HttpClient)
(window as any).__Zone_disable_canvas               = true;   // no canvas
(window as any).__Zone_disable_geolocation          = true;   // no geolocation
(window as any).__Zone_disable_notification         = true;   // no Notification API
(window as any).__Zone_disable_mediaQuery           = true;   // no matchMedia zone tracking
(window as any).__Zone_disable_IntersectionObserver = true;   // observers run outside zone

// ── Keep timers patched (needed for Angular change detection) ──────────────
(window as any).__Zone_disable_timers = false;
