import { ArgumentsHost, Catch, ConflictException } from '@nestjs/common';
import { BaseExceptionFilter, HttpAdapterHost } from '@nestjs/core';
import { QueryFailedError } from 'typeorm';
import { I18nExceptionFilter } from '@/i18n/i18n-exception.filter';
import { isUniqueViolation } from '@/common/utils/slug.util';
import { ErrorMapper } from './error-mapper';

/**
 * Answers 409 when a save hits a unique constraint, i.e. when two requests
 * both passed a service's "already exists" check. Every other database error
 * keeps Nest's default handling (logged, 500).
 */
@Catch(QueryFailedError)
export class UniqueViolationFilter extends BaseExceptionFilter {
  private readonly httpFilter: I18nExceptionFilter;

  constructor(adapterHost: HttpAdapterHost) {
    super(adapterHost.httpAdapter);
    this.httpFilter = new I18nExceptionFilter(adapterHost);
  }

  catch(error: QueryFailedError, host: ArgumentsHost): void {
    const mapped = isUniqueViolation(error) ? ErrorMapper.map(error) : error;
    if (mapped instanceof ConflictException)
      this.httpFilter.catch(mapped, host);
    else super.catch(error, host);
  }
}
