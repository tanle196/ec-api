import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { ProductImageResponseDto } from '@/products/dto/product-response.dto';

export class CartItemVariantDto {
  @ApiProperty() id!: string;
  @ApiProperty() name!: string;
  @ApiProperty() sku!: string;
  @ApiProperty() price!: number;
  @ApiProperty() stock!: number;
  @ApiPropertyOptional({
    type: 'object',
    additionalProperties: true,
    nullable: true,
  })
  attributes!: Record<string, unknown> | null;
}

export class CartItemResponseDto {
  @ApiProperty() id!: string;
  @ApiProperty() cart_id!: string;
  @ApiProperty() variant_id!: string;
  @ApiProperty() productName!: string;
  @ApiProperty({ type: CartItemVariantDto }) variant!: CartItemVariantDto;
  @ApiProperty({
    type: ProductImageResponseDto,
    nullable: true,
    description:
      'Image of the variant, else of the product, or null when there is none',
  })
  image!: ProductImageResponseDto | null;
  @ApiProperty() quantity!: number;
  @ApiProperty() createdAt!: Date;
  @ApiProperty() updatedAt!: Date;
}

export class CartResponseDto {
  @ApiProperty() id!: string;
  @ApiProperty() user_id!: string;
  @ApiProperty({ type: [CartItemResponseDto] }) items!: CartItemResponseDto[];
  @ApiProperty() createdAt!: Date;
  @ApiProperty() updatedAt!: Date;
}
