import { resolveLocale } from './locale';
import { translateMessage } from './translate';

describe('resolveLocale', () => {
  it('defaults to vi without a header', () => {
    expect(resolveLocale(undefined)).toBe('vi');
  });

  it('honours q-weights and region subtags', () => {
    expect(resolveLocale('fr-FR,en-US;q=0.9,vi;q=0.8')).toBe('en');
    expect(resolveLocale('en;q=0.5,vi-VN;q=0.9')).toBe('vi');
  });

  it('falls back to vi for unsupported languages', () => {
    expect(resolveLocale('fr,de;q=0.8')).toBe('vi');
  });
});

describe('translateMessage', () => {
  it('returns English messages unchanged for en', () => {
    expect(translateMessage('Order not found', 'en')).toBe('Order not found');
  });

  it('translates exact messages', () => {
    expect(translateMessage('Order not found', 'vi')).toBe(
      'Không tìm thấy đơn hàng',
    );
  });

  it('substitutes dynamic parts', () => {
    expect(
      translateMessage('Cannot cancel order with status "shipped"', 'vi'),
    ).toBe('Không thể hủy đơn hàng ở trạng thái "shipped"');
    expect(
      translateMessage('Insufficient stock: available 2, requested 5', 'vi'),
    ).toBe('Không đủ hàng: còn 2, yêu cầu 5');
  });

  it('translates class-validator messages, including `each` ones', () => {
    expect(translateMessage('email must be an email', 'vi')).toBe(
      'email phải là email hợp lệ',
    );
    expect(translateMessage('each value in tags must be a string', 'vi')).toBe(
      'mỗi giá trị trong tags phải là chuỗi ký tự',
    );
  });

  it('leaves unknown messages untouched', () => {
    expect(translateMessage('Something brand new', 'vi')).toBe(
      'Something brand new',
    );
  });
});
