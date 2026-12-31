import { Controller, Get, INestApplication, Logger } from '@nestjs/common';
import { APP_FILTER } from '@nestjs/core';
import { Test } from '@nestjs/testing';
import request from 'supertest';
import type { App } from 'supertest/types';
import { QueryFailedError } from 'typeorm';
import { I18nModule } from '@/i18n/i18n.module';
import { UniqueViolationFilter } from './unique-violation.filter';

const dbError = (fields: object) =>
  new QueryFailedError('INSERT', [], Object.assign(new Error('db'), fields));

@Controller('db-error')
class TestController {
  @Get('sku')
  sku(): never {
    throw dbError({
      code: '23505',
      constraint: 'UQ_products_sku',
      detail: 'Key (sku)=(AT-01) already exists.',
    });
  }

  @Get('unknown')
  unknown(): never {
    throw dbError({ code: '23505', constraint: 'UQ_something_else' });
  }

  @Get('other')
  other(): never {
    throw dbError({ code: '23503' });
  }
}

describe('UniqueViolationFilter (HTTP)', () => {
  let app: INestApplication<App>;

  beforeAll(async () => {
    jest.spyOn(Logger.prototype, 'error').mockImplementation(() => undefined);
    const moduleRef = await Test.createTestingModule({
      imports: [I18nModule],
      controllers: [TestController],
      providers: [{ provide: APP_FILTER, useClass: UniqueViolationFilter }],
    }).compile();
    app = moduleRef.createNestApplication();
    await app.init();
  });

  afterAll(async () => {
    await app.close();
    jest.restoreAllMocks();
  });

  const get = (path: string, locale = 'en') =>
    request(app.getHttpServer())
      .get(`/db-error/${path}`)
      .set('Accept-Language', locale);

  it('answers 409 with the same message as the service check', async () => {
    const res = await get('sku');
    expect(res.status).toBe(409);
    expect(res.body).toEqual({
      statusCode: 409,
      message: "SKU 'AT-01' already exists",
      error: 'Conflict',
    });
  });

  it('translates the message', async () => {
    const res = await get('sku', 'vi');
    expect(res.body).toMatchObject({ message: "SKU 'AT-01' đã tồn tại" });
  });

  it('falls back to a general message for other constraints', async () => {
    const res = await get('unknown');
    expect(res.status).toBe(409);
    expect(res.body).toMatchObject({ message: 'Duplicate entry' });
  });

  it('leaves other database errors as 500', async () => {
    const res = await get('other');
    expect(res.status).toBe(500);
  });
});
