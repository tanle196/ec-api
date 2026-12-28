import {
  Body,
  Controller,
  Get,
  INestApplication,
  NotFoundException,
  Post,
  ValidationPipe,
} from '@nestjs/common';
import { Test } from '@nestjs/testing';
import { IsEmail } from 'class-validator';
import request from 'supertest';
import type { App } from 'supertest/types';
import { I18nModule } from './i18n.module';

class EmailDto {
  @IsEmail()
  email!: string;
}

@Controller('i18n-test')
class TestController {
  @Get('missing')
  missing(): never {
    throw new NotFoundException('Order not found');
  }

  @Get('ok')
  ok() {
    return { message: 'Password has been reset successfully' };
  }

  @Post('validate')
  validate(@Body() body: EmailDto) {
    return body;
  }
}

describe('I18nModule (HTTP)', () => {
  let app: INestApplication<App>;

  beforeAll(async () => {
    const moduleRef = await Test.createTestingModule({
      imports: [I18nModule],
      controllers: [TestController],
    }).compile();
    app = moduleRef.createNestApplication();
    app.useGlobalPipes(new ValidationPipe({ whitelist: true }));
    await app.init();
  });

  afterAll(() => app.close());

  it('translates exception messages to Vietnamese by default', async () => {
    const res = await request(app.getHttpServer()).get('/i18n-test/missing');
    expect(res.status).toBe(404);
    expect(res.headers['content-language']).toBe('vi');
    expect(res.body).toEqual({
      statusCode: 404,
      message: 'Không tìm thấy đơn hàng',
      error: 'Not Found',
    });
  });

  it('keeps English when the client asks for it', async () => {
    const res = await request(app.getHttpServer())
      .get('/i18n-test/missing')
      .set('Accept-Language', 'en-US,en;q=0.9');
    expect((res.body as { message: string }).message).toBe('Order not found');
  });

  it('translates validation messages', async () => {
    const res = await request(app.getHttpServer())
      .post('/i18n-test/validate')
      .set('Accept-Language', 'vi')
      .send({ email: 'nope' });
    expect(res.status).toBe(400);
    expect((res.body as { message: string[] }).message).toEqual([
      'email phải là email hợp lệ',
    ]);
  });

  it('translates success messages', async () => {
    const res = await request(app.getHttpServer()).get('/i18n-test/ok');
    expect(res.body).toEqual({ message: 'Đặt lại mật khẩu thành công' });
  });
});
