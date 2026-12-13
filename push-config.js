// Web Push configuration for US — Unified Source (us.hyfen8ed.com)
// 100% free via Cloudflare Workers (100,000 requests/day free, no credit card).

export const VAPID_PUBLIC_KEY =
  "BKX1nQp-S59yUhQQe_0jNXCtI98PWaTGGbKRPlPBroy_OWJESPOjYD9opxU4ZWwLtvXVE0V9iIesKcD_KraYw4Q";

// After deploying cloudflare-worker/worker.js on Cloudflare (2 min, $0),
// paste your Worker URL below (e.g. "https://us-push.yourname.workers.dev"):
export const PUSH_WORKER_URL = "https://us-push.hyfen8ed.workers.dev";

export function isPushWorkerConfigured() {
  return Boolean(VAPID_PUBLIC_KEY && PUSH_WORKER_URL);
}
