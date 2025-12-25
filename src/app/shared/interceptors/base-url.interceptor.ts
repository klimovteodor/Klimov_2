import { HttpInterceptorFn } from '@angular/common/http';

const API_URL = 'http://localhost:3001';

export const baseUrlInterceptor: HttpInterceptorFn = (req, next) => {

  if (req.url.startsWith('http')) return next(req);

  const url = API_URL + (req.url.startsWith('/') ? req.url : `/${req.url}`);
  return next(req.clone({ url }));
};
