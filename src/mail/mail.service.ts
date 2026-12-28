import { Injectable } from '@nestjs/common';
import { MailerService } from '@nestjs-modules/mailer';
import { TypedConfigService } from '@/config/TypedConfigService';
import { formatMoney } from '@/common/utils/money.util';
import { isLocale, type Locale } from '@/i18n/locale';
import { LocaleContext } from '@/i18n/locale.context';
import {
  MAIL_SUBJECTS,
  orderStatusLabel,
  type MailTemplate,
} from './mail.i18n';

export interface OrderConfirmationItem {
  productName: string;
  variantName: string | null;
  quantity: number;
  unitPrice: number;
  total: number;
}

export interface OrderConfirmationDetails {
  orderNumber: string;
  items: OrderConfirmationItem[];
  subtotal: number;
  shippingFee: number;
  discount: number;
  total: number;
}

export interface OrderStatusUpdateDetails {
  orderNumber: string;
  fromStatus: string | null;
  toStatus: string;
}

export interface RefundRequestDetails {
  reason: string;
  amount: number;
  adminNote?: string;
}

@Injectable()
export class MailService {
  constructor(
    private readonly mailerService: MailerService,
    private readonly config: TypedConfigService,
  ) {}

  private formatAmount(value: number): string {
    return formatMoney(value, this.config.getStripeConfig().currency);
  }

  /**
   * Explicit locale (e.g. the recipient's saved preference) wins; otherwise
   * the current request's locale, otherwise the default.
   */
  private localeOf(locale?: string | null): Locale {
    return isLocale(locale) ? locale : LocaleContext.get();
  }

  private send(
    locale: Locale,
    to: string,
    template: MailTemplate,
    context: Record<string, unknown>,
    subjectParams: { orderNumber?: string; status?: string } = {},
  ): Promise<void> {
    return this.mailerService.sendMail({
      to,
      subject: MAIL_SUBJECTS[locale][template](subjectParams),
      template: `./${locale}/${template}`,
      context,
    }) as Promise<void>;
  }

  async sendVerificationEmail(
    email: string,
    verifyUrl: string,
    locale?: string | null,
  ): Promise<void> {
    const lang = this.localeOf(locale);
    await this.send(lang, email, 'verify-email', {
      email,
      url: verifyUrl,
      year: new Date().getFullYear().toString(),
    });
  }

  async sendForgotPassword(
    email: string,
    resetUrl: string,
    locale?: string | null,
  ): Promise<void> {
    const lang = this.localeOf(locale);
    await this.send(lang, email, 'forgot-password', {
      email,
      url: resetUrl,
      year: new Date().getFullYear().toString(),
    });
  }

  async sendOrderConfirmation(
    email: string,
    order: OrderConfirmationDetails,
    locale?: string | null,
  ): Promise<void> {
    const lang = this.localeOf(locale);
    await this.send(
      lang,
      email,
      'order-confirmation',
      {
        email,
        orderNumber: order.orderNumber,
        items: order.items.map((item) => ({
          ...item,
          unitPrice: this.formatAmount(item.unitPrice),
          total: this.formatAmount(item.total),
        })),
        subtotal: this.formatAmount(order.subtotal),
        shippingFee: this.formatAmount(order.shippingFee),
        discount: this.formatAmount(order.discount),
        total: this.formatAmount(order.total),
        year: new Date().getFullYear().toString(),
      },
      { orderNumber: order.orderNumber },
    );
  }

  async sendOrderStatusUpdate(
    email: string,
    order: OrderStatusUpdateDetails,
    locale?: string | null,
  ): Promise<void> {
    const lang = this.localeOf(locale);
    await this.send(
      lang,
      email,
      'order-status-update',
      {
        email,
        orderNumber: order.orderNumber,
        fromStatus: order.fromStatus
          ? orderStatusLabel(order.fromStatus, lang)
          : null,
        toStatus: orderStatusLabel(order.toStatus, lang),
        year: new Date().getFullYear().toString(),
      },
      {
        orderNumber: order.orderNumber,
        status: orderStatusLabel(order.toStatus, lang),
      },
    );
  }

  async sendRefundRequestReceived(
    email: string,
    details: RefundRequestDetails,
    locale?: string | null,
  ): Promise<void> {
    const lang = this.localeOf(locale);
    await this.send(lang, email, 'refund-request-received', {
      email,
      reason: details.reason,
      amount: this.formatAmount(details.amount),
      year: new Date().getFullYear().toString(),
    });
  }

  async sendRefundRequestApproved(
    email: string,
    details: RefundRequestDetails,
    locale?: string | null,
  ): Promise<void> {
    const lang = this.localeOf(locale);
    await this.send(lang, email, 'refund-request-approved', {
      email,
      reason: details.reason,
      amount: this.formatAmount(details.amount),
      adminNote: details.adminNote,
      year: new Date().getFullYear().toString(),
    });
  }

  async sendRefundRequestRejected(
    email: string,
    details: RefundRequestDetails,
    locale?: string | null,
  ): Promise<void> {
    const lang = this.localeOf(locale);
    await this.send(lang, email, 'refund-request-rejected', {
      email,
      reason: details.reason,
      amount: this.formatAmount(details.amount),
      adminNote: details.adminNote,
      year: new Date().getFullYear().toString(),
    });
  }
}
