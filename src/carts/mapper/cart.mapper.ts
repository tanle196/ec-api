import {
  CartItemResponseDto,
  CartItemVariantDto,
  CartResponseDto,
} from '../dto/cart-response.dto';
import { CartItem } from '../entities/cart-item.entity';
import { Cart } from '../entities/cart.entity';
import { ProductImageResponseDto } from '@/products/dto/product-response.dto';
import { ProductVariant } from '@/products/entities/product-variant.entity';
import { ProductMapper } from '@/products/mapper/product.mapper';

export class CartMapper {
  static toVariant = (variant: ProductVariant): CartItemVariantDto => ({
    id: variant.id,
    name: variant.name,
    sku: variant.sku,
    price: variant.price,
    stock: variant.stock,
    attributes: variant.attributes,
  });

  // Images of other variants are never used: they could show the wrong color.
  static toItemImage = (
    variant: ProductVariant,
  ): ProductImageResponseDto | null => {
    const images = variant.product?.images ?? [];
    return (
      ProductMapper.toPrimaryImage(
        images.filter((i) => i.variant_id === variant.id),
      ) ?? ProductMapper.toPrimaryImage(images.filter((i) => !i.variant_id))
    );
  };

  static toItem = (item: CartItem): CartItemResponseDto => ({
    id: item.id,
    cart_id: item.cart_id,
    variant_id: item.variant_id,
    productName: item.variant.product?.name ?? item.variant.name,
    variant: CartMapper.toVariant(item.variant),
    image: CartMapper.toItemImage(item.variant),
    quantity: item.quantity,
    createdAt: item.createdAt,
    updatedAt: item.updatedAt,
  });

  static toResponse = (entity: Cart): CartResponseDto => ({
    id: entity.id,
    user_id: entity.user_id,
    items: (entity.items ?? []).map(CartMapper.toItem),
    createdAt: entity.createdAt,
    updatedAt: entity.updatedAt,
  });
}
