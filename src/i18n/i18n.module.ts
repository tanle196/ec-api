import { MiddlewareConsumer, Module, NestModule } from '@nestjs/common';
import { APP_FILTER, APP_INTERCEPTOR } from '@nestjs/core';
import { I18nExceptionFilter } from './i18n-exception.filter';
import { I18nMessageInterceptor } from './i18n-message.interceptor';
import { LocaleMiddleware } from './locale.middleware';

@Module({
  providers: [
    { provide: APP_FILTER, useClass: I18nExceptionFilter },
    { provide: APP_INTERCEPTOR, useClass: I18nMessageInterceptor },
  ],
})
export class I18nModule implements NestModule {
  configure(consumer: MiddlewareConsumer): void {
    consumer.apply(LocaleMiddleware).forRoutes('{*splat}');
  }
}
