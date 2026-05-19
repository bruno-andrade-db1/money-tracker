const runtimeGlobal = typeof globalThis !== 'undefined' ? globalThis : window;

if (typeof runtimeGlobal.global === 'undefined') {
  runtimeGlobal.global = runtimeGlobal;
}
