import type { Locale } from '@/i18n/locale';

export type MailTemplate =
  | 'verify-email'
  | 'forgot-password'
  | 'order-confirmation'
  | 'order-status-update'
  | 'refund-request-received'
  | 'refund-request-approved'
  | 'refund-request-rejected';

type SubjectParams = { orderNumber?: string; status?: string };

export const MAIL_SUBJECTS: Record<
  Locale,
  Record<MailTemplate, (p: SubjectParams) => string>
> = {
  en: {
    'verify-email': () => 'Verify your email address',
    'forgot-password': () => 'Reset your password',
    'order-confirmation': (p) => `Order Confirmation - ${p.orderNumber}`,
    'order-status-update': (p) =>
      `Order ${p.orderNumber} status updated to ${p.status}`,
    'refund-request-received': () => 'We received your refund request',
    'refund-request-approved': () => 'Your refund request has been approved',
    'refund-request-rejected': () => 'Your refund request has been rejected',
  },
  vi: {
    'verify-email': () => 'Xác minh địa chỉ email của bạn',
    'forgot-password': () => 'Đặt lại mật khẩu',
    'order-confirmation': (p) => `Xác nhận đơn hàng - ${p.orderNumber}`,
    'order-status-update': (p) =>
      `Đơn hàng ${p.orderNumber} đã chuyển sang trạng thái ${p.status}`,
    'refund-request-received': () =>
      'Chúng tôi đã nhận được yêu cầu hoàn tiền của bạn',
    'refund-request-approved': () => 'Yêu cầu hoàn tiền của bạn đã được duyệt',
    'refund-request-rejected': () => 'Yêu cầu hoàn tiền của bạn đã bị từ chối',
  },
};

/** Order status labels shown in customer emails; unknown values pass through. */
const VI_ORDER_STATUS: Record<string, string> = {
  pending: 'chờ xác nhận',
  confirmed: 'đã xác nhận',
  processing: 'đang xử lý',
  shipped: 'đang giao',
  delivered: 'đã giao',
  delivery_failed: 'giao không thành công',
  returned_to_sender: 'đã hoàn về kho',
  completed: 'hoàn tất',
  cancelled: 'đã hủy',
  refunded: 'đã hoàn tiền',
  partially_refunded: 'hoàn tiền một phần',
};

export function orderStatusLabel(status: string, locale: Locale): string {
  return locale === 'vi' ? (VI_ORDER_STATUS[status] ?? status) : status;
}
