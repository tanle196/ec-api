import { CartMapper } from './cart.mapper';

describe('CartMapper', () => {
  const image = (id: string, variant_id: string | null, isPrimary = false) => ({
    id,
    variant_id,
    product_id: 'product-1',
    url: `https://cdn/${id}.png`,
    publicId: `products/${id}`,
    alt: null,
    isPrimary,
    sortOrder: 0,
  });
  const itemWith = (images?: unknown[]) =>
    CartMapper.toItem({
      id: 'item-1',
      cart_id: 'cart-1',
      variant_id: 'v-1',
      variant: { id: 'v-1', name: 'Black', product: { name: 'Mug', images } },
      quantity: 2,
    } as never);

  it('prefers the image of the variant over the primary product image', () => {
    const result = itemWith([image('main', null, true), image('own', 'v-1')]);

    expect(result.image).toEqual({
      id: 'own',
      variant_id: 'v-1',
      url: 'https://cdn/own.png',
      alt: null,
      isPrimary: false,
      sortOrder: 0,
    });
  });

  it('falls back to the primary product image', () => {
    const result = itemWith([image('extra', null), image('main', null, true)]);

    expect(result.image?.id).toBe('main');
  });

  it('never uses the image of another variant', () => {
    expect(itemWith([image('other', 'v-2', true)]).image).toBeNull();
  });

  it('names the product, not only the variant', () => {
    const result = itemWith();

    expect(result.productName).toBe('Mug');
    expect(result.variant.name).toBe('Black');
  });

  it('is null without images and does not expose the product', () => {
    expect(itemWith([]).image).toBeNull();
    expect(itemWith(undefined).image).toBeNull();
    expect(itemWith([]).variant).not.toHaveProperty('product');
  });
});
