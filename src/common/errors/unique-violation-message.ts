/**
 * Messages for the unique constraints that services check before saving, kept
 * identical to the ones those services throw. When two requests race past the
 * check, the client still gets the message it would have got from the check.
 */
const MESSAGES: Record<string, (value: string) => string> = {
  UQ_products_slug: (v) => `Slug '${v}' already exists`,
  UQ_products_sku: (v) => `SKU '${v}' already exists`,
  UQ_product_variants_sku: (v) => `Variant SKU '${v}' already exists`,
  UQ_tags_name: () => 'Tag name already exists',
  UQ_tags_slug: () => 'Tag slug already exists',
  UQ_categories_slug: (v) => `Slug '${v}' already exists`,
  UQ_discounts_code: () => 'Discount code already exists',
  UQ_roles_name: (v) => `Role '${v}' already exists`,
  IDX_permissions_module_action: () => 'Permission already exists',
  UQ_reviews_user_product: () => 'You have already reviewed this product',
  UQ_wishlists_user_product: () => 'Product is already in your wishlist',
};

/**
 * @param constraint name of the violated constraint
 * @param detail Postgres' detail, e.g. `Key (slug)=(ao-thun) already exists.`
 */
export function uniqueViolationMessage(
  constraint?: string,
  detail?: string,
): string {
  const message = constraint ? MESSAGES[constraint] : undefined;
  const value = /\)=\((.*)\)/s.exec(detail ?? '')?.[1];
  if (!message || value === undefined) return 'Duplicate entry';
  return message(value);
}
