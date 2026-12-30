// Returns "production" or "staging" for a location host
export function envForHost(host) {
  return /(^|\S+\.)mapbox\.com/.test(host) ? 'production' : 'staging';
}

// Returns "production" or "staging"
export default function env() {
  return typeof window !== 'undefined'
    ? envForHost(window.location.host)
    : undefined;
}
