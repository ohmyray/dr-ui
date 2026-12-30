const noop = () => {};

Object.defineProperty(global, 'MapboxPageShell', {
  value: noop,
  writable: true
});
Object.defineProperty(global.MapboxPageShell, 'afterUserCheck', {
  value: noop,
  writable: true
});
