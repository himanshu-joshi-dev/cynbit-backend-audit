import crypto from 'crypto';

export function publicCache(maxAgeSeconds = 60, swrSeconds = 300) {
  return (req, res, next) => {
    const originalJson = res.json.bind(res);
    res.json = (body) => {
      const payload = JSON.stringify(body);
      const etag = `"${crypto.createHash('sha256').update(payload).digest('hex').slice(0, 16)}"`;

      res.setHeader(
        'Cache-Control',
        `public, max-age=${maxAgeSeconds}, stale-while-revalidate=${swrSeconds}`
      );
      res.setHeader('ETag', etag);

      if (req.headers['if-none-match'] === etag) {
        return res.status(304).end();
      }
      return originalJson(body);
    };
    next();
  };
}