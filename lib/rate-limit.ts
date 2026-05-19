type Bucket = {
  count: number;
  expiresAt: number;
};

const buckets = new Map<string, Bucket>();

export function rateLimit(key: string, maxRequests: number, windowMs: number) {
  const now = Date.now();
  const bucket = buckets.get(key);

  if (!bucket || bucket.expiresAt <= now) {
    buckets.set(key, { count: 1, expiresAt: now + windowMs });

    return {
      success: true,
      remaining: maxRequests - 1,
      retryAfter: 0,
    };
  }

  if (bucket.count >= maxRequests) {
    return {
      success: false,
      remaining: 0,
      retryAfter: bucket.expiresAt - now,
    };
  }

  bucket.count += 1;

  return {
    success: true,
    remaining: maxRequests - bucket.count,
    retryAfter: 0,
  };
}
