import { Module } from '@nestjs/common';
import { APP_FILTER, APP_GUARD } from '@nestjs/core';
import { ScheduleModule } from '@nestjs/schedule';
import { ThrottlerModule, ThrottlerGuard } from '@nestjs/throttler';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AuthModule } from './auth/auth.module';
import { AppConfigModule } from './config/config.module';
import { UsersModule } from './users/users.module';
import { DatabaseModule } from './database/database.module';
import { RolesModule } from './roles/roles.module';
import { PermissionsModule } from './permissions/permissions.module';
import { CategoriesModule } from './categories/categories.module';
import { ProductsModule } from './products/products.module';
import { AddressesModule } from './addresses/addresses.module';
import { OrdersModule } from './orders/orders.module';
import { PaymentsModule } from './payments/payments.module';
import { CartsModule } from './carts/carts.module';
import { ReviewsModule } from './reviews/reviews.module';
import { WishlistsModule } from './wishlists/wishlists.module';
import { DiscountsModule } from './discounts/discounts.module';
import { MediaModule } from './media/media.module';
import { BannersModule } from './banners/banners.module';
import { InventoryModule } from './inventory/inventory.module';
import { I18nModule } from './i18n/i18n.module';
import { UniqueViolationFilter } from './common/errors/unique-violation.filter';

@Module({
  imports: [
    ThrottlerModule.forRoot([{ ttl: 60000, limit: 60 }]),
    ScheduleModule.forRoot(),
    AppConfigModule,
    AuthModule,
    UsersModule,
    DatabaseModule,
    RolesModule,
    PermissionsModule,
    CategoriesModule,
    ProductsModule,
    AddressesModule,
    OrdersModule,
    PaymentsModule,
    CartsModule,
    ReviewsModule,
    WishlistsModule,
    DiscountsModule,
    MediaModule,
    BannersModule,
    InventoryModule,
    I18nModule,
  ],
  controllers: [AppController],
  providers: [
    AppService,
    {
      provide: APP_GUARD,
      useClass: ThrottlerGuard,
    },
    { provide: APP_FILTER, useClass: UniqueViolationFilter },
  ],
})
export class AppModule {}
