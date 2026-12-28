import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  HttpException,
} from '@nestjs/common';
import { HttpAdapterHost } from '@nestjs/core';
import { LocaleContext } from './locale.context';
import { translateMessage } from './translate';

/**
 * Translates the `message` of every HttpException into the request's locale
 * (from Accept-Language) while keeping Nest's default response shape.
 * Non-HTTP errors are left to Nest's built-in handler.
 */
@Catch(HttpException)
export class I18nExceptionFilter implements ExceptionFilter {
  constructor(private readonly adapterHost: HttpAdapterHost) {}

  catch(exception: HttpException, host: ArgumentsHost): void {
    const { httpAdapter } = this.adapterHost;
    const ctx = host.switchToHttp();
    const status = exception.getStatus();
    const locale = LocaleContext.get();
    const response = exception.getResponse();

    const translate = (m: unknown) =>
      typeof m === 'string' ? translateMessage(m, locale) : m;

    const body =
      typeof response === 'string'
        ? { statusCode: status, message: translate(response) }
        : {
            ...response,
            ...('message' in response && {
              message: Array.isArray(response.message)
                ? (response.message as unknown[]).map(translate)
                : translate(response.message),
            }),
          };

    httpAdapter.reply(ctx.getResponse(), body, status);
  }
}
