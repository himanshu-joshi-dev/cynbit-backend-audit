import crypto from 'crypto';

export function attachRequestId(req, res, next) {
  req.id = req.headers['x-request-id'] || crypto.randomUUID();
  res.setHeader('X-Request-Id', req.id);
  next();
}

export function errorHandler(err, req, res, _next) {
  const status = err.statusCode && err.statusCode >= 400 ? err.statusCode : 500;
  const isProd = process.env.NODE_ENV === 'production';

  console.error(`[${req.id}]`, err.message, isProd ? '' : err.stack);

  res.status(status).json({
    error: {
      code: err.code || (status === 500 ? 'INTERNAL_ERROR' : 'REQUEST_ERROR'),
      message: isProd && status === 500 ? 'An unexpected error occurred.' : err.message,
      requestId: req.id,
    },
  });
}