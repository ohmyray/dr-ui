import env, { envForHost } from '../env';

describe('AnalyticsShell, env()', () => {
  test('staging', () => {
    expect(env()).toEqual('staging');
    expect(window.location.host).toEqual('localhost');
  });

  test('production', () => {
    expect(envForHost('docs.mapbox.com')).toEqual('production');
    expect(envForHost('api.mapbox.com')).toEqual('production');
  });
});
