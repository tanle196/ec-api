/**
 * Seeded roles that may enter the admin portal. AuthPolicy matches them by
 * name, so renaming or deleting one locks its users out of the admin.
 */
export const ADMIN_ROLES = ['super-admin', 'admin'];
