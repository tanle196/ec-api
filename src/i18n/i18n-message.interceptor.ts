import {
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
} from '@nestjs/common';
import { map, type Observable } from 'rxjs';
import { LocaleContext } from './locale.context';
import { translateMessage } from './translate';

/**
 * Translates `{ message: '...' }` success bodies (e.g. "a verification link
 * has been sent") into the request's locale. Other responses pass through.
 */
@Injectable()
export class I18nMessageInterceptor implements NestInterceptor {
  intercept(
    _context: ExecutionContext,
    next: CallHandler,
  ): Observable<unknown> {
    return next.handle().pipe(
      map((body: unknown) => {
        if (
          body &&
          typeof body === 'object' &&
          !Array.isArray(body) &&
          'message' in body &&
          typeof body.message === 'string'
        ) {
          return {
            ...body,
            message: translateMessage(body.message, LocaleContext.get()),
          };
        }
        return body;
      }),
    );
  }
}
