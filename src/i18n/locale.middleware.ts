import { Injectable, NestMiddleware } from '@nestjs/common';
import type { NextFunction, Request, Response } from 'express';
import { LocaleContext } from './locale.context';
import { resolveLocale } from './locale';

@Injectable()
export class LocaleMiddleware implements NestMiddleware {
  use(req: Request, res: Response, next: NextFunction): void {
    const locale = resolveLocale(req.headers['accept-language']);
    res.setHeader('Content-Language', locale);
    LocaleContext.run(locale, next);
  }
}
