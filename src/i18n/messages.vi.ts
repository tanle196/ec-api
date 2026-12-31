/**
 * Vietnamese translations of API error messages, keyed by the English text
 * thrown in the code. `{name}` marks a dynamic part: it matches any text in
 * the English message and is substituted back into the translation.
 *
 * When you add or change an exception message, add/update its entry here —
 * `messages.vi.spec.ts` fails for any thrown message without a translation.
 */
export const VI_MESSAGES: ReadonlyArray<readonly [en: string, vi: string]> = [
  // ── Auth ──────────────────────────────────────────────────────────────
  ['Account is already active', 'Tài khoản đã được kích hoạt'],
  ['Account is not activated', 'Tài khoản chưa được kích hoạt'],
  ['Email is required for OAuth login', 'Cần có email để đăng nhập bằng OAuth'],
  ['Invalid credentials', 'Email hoặc mật khẩu không đúng'],
  ['Invalid or expired token', 'Mã xác thực không hợp lệ hoặc đã hết hạn'],
  ['Invalid token', 'Mã xác thực không hợp lệ'],
  ['Token has expired', 'Mã xác thực đã hết hạn'],
  [
    'Refresh token is invalid or already used',
    'Refresh token không hợp lệ hoặc đã được sử dụng',
  ],
  [
    'This account is registered using Google/Facebook. Please log in with that provider.',
    'Tài khoản này được đăng ký bằng Google/Facebook. Vui lòng đăng nhập bằng phương thức đó.',
  ],
  [
    'This account is not allowed to access the admin portal',
    'Tài khoản không có quyền truy cập trang quản trị',
  ],
  [
    'If the email exists, a password reset link has been sent',
    'Nếu email tồn tại, liên kết đặt lại mật khẩu đã được gửi',
  ],
  [
    'If this email is not yet registered, a verification link has been sent.',
    'Nếu email này chưa được đăng ký, liên kết xác minh đã được gửi.',
  ],
  ['Password has been reset successfully', 'Đặt lại mật khẩu thành công'],
  ['User not found', 'Không tìm thấy người dùng'],
  ['User profile not found', 'Không tìm thấy hồ sơ người dùng'],

  // ── Addresses / carts / wishlists / reviews ──────────────────────────
  ['Address not found', 'Không tìm thấy địa chỉ'],
  ['Cart is empty', 'Giỏ hàng trống'],
  ['Cart item not found', 'Không tìm thấy sản phẩm trong giỏ hàng'],
  [
    'Insufficient stock: available {stock}, requested {requested}',
    'Không đủ hàng: còn {stock}, yêu cầu {requested}',
  ],
  ['Variant is inactive', 'Phiên bản sản phẩm đã ngừng bán'],
  ['Variant not found', 'Không tìm thấy phiên bản sản phẩm'],
  [
    'Product is already in your wishlist',
    'Sản phẩm đã có trong danh sách yêu thích',
  ],
  ['Product not in wishlist', 'Sản phẩm không có trong danh sách yêu thích'],
  ['Review not found', 'Không tìm thấy đánh giá'],
  [
    'You can only delete your own reviews',
    'Bạn chỉ có thể xóa đánh giá của chính mình',
  ],
  [
    'You can only edit your own reviews',
    'Bạn chỉ có thể sửa đánh giá của chính mình',
  ],
  ['You have already reviewed this product', 'Bạn đã đánh giá sản phẩm này'],

  // ── Catalog ───────────────────────────────────────────────────────────
  [
    'A category cannot be its own parent',
    'Danh mục không thể là danh mục cha của chính nó',
  ],
  [
    'A category cannot be moved under one of its own subcategories',
    'Không thể chuyển danh mục vào danh mục con của chính nó',
  ],
  [
    'Cannot delete a category that has children',
    'Không thể xóa danh mục đang có danh mục con',
  ],
  ['Category not found', 'Không tìm thấy danh mục'],
  ["Parent category '{id}' not found", "Không tìm thấy danh mục cha '{id}'"],
  ["Slug '{slug}' already exists", "Slug '{slug}' đã tồn tại"],
  ['Banner not found', 'Không tìm thấy banner'],
  [
    "Cannot change product status from '{from}' to '{to}'",
    "Không thể chuyển trạng thái sản phẩm từ '{from}' sang '{to}'",
  ],
  [
    'Cannot remove the last image of a published product',
    'Không thể xóa ảnh cuối cùng của sản phẩm đã xuất bản',
  ],
  ['Image not found', 'Không tìm thấy ảnh'],
  [
    'Product must have a price greater than 0 to be published',
    'Sản phẩm phải có giá lớn hơn 0 để được xuất bản',
  ],
  [
    'Product must have at least one image to be published',
    'Sản phẩm phải có ít nhất một ảnh để được xuất bản',
  ],
  ['Product not found', 'Không tìm thấy sản phẩm'],
  [
    'Published products cannot be deleted; archive it first',
    'Không thể xóa sản phẩm đã xuất bản; hãy lưu trữ trước',
  ],
  ["SKU '{sku}' already exists", "SKU '{sku}' đã tồn tại"],
  ["Variant SKU '{sku}' already exists", "SKU phiên bản '{sku}' đã tồn tại"],
  ['Tag name already exists', 'Tên thẻ đã tồn tại'],
  ['Tag not found', 'Không tìm thấy thẻ'],
  ['Tag slug already exists', 'Slug thẻ đã tồn tại'],
  ['Tags not found: {tags}', 'Không tìm thấy thẻ: {tags}'],

  // ── Media ─────────────────────────────────────────────────────────────
  [
    'Failed to delete image from Cloudinary',
    'Xóa ảnh trên Cloudinary thất bại',
  ],
  ['Failed to save image to disk', 'Lưu ảnh xuống ổ đĩa thất bại'],
  [
    'File "{name}" exceeds the maximum allowed size of {size}MB',
    'Tệp "{name}" vượt quá kích thước tối đa cho phép {size}MB',
  ],
  [
    'File type "{type}" is not allowed. Allowed types: {allowed}',
    'Không cho phép loại tệp "{type}". Các loại được phép: {allowed}',
  ],
  ['Invalid publicId', 'publicId không hợp lệ'],

  // ── Discounts ─────────────────────────────────────────────────────────
  [
    'Discount code "{code}" does not apply to any item in this order',
    'Mã giảm giá "{code}" không áp dụng cho sản phẩm nào trong đơn hàng',
  ],
  ['Discount code already exists', 'Mã giảm giá đã tồn tại'],
  ['Discount code has expired', 'Mã giảm giá đã hết hạn'],
  [
    'Discount code has reached its usage limit',
    'Mã giảm giá đã hết lượt sử dụng',
  ],
  ['Discount code is inactive', 'Mã giảm giá đã ngừng hoạt động'],
  ['Discount code is not yet valid', 'Mã giảm giá chưa có hiệu lực'],
  ['Discount code not found', 'Không tìm thấy mã giảm giá'],
  ['Discount not found', 'Không tìm thấy mã giảm giá'],
  ['Discount value must be greater than 0', 'Giá trị giảm phải lớn hơn 0'],
  [
    'Either items or subtotal is required',
    'Cần cung cấp danh sách sản phẩm hoặc tạm tính',
  ],
  [
    'Minimum order value for this code is {value}',
    'Giá trị đơn hàng tối thiểu cho mã này là {value}',
  ],
  [
    'Percent discount value must be between 0 and 100',
    'Phần trăm giảm giá phải nằm trong khoảng 0 đến 100',
  ],
  [
    'This code only applies to some products; send the items to validate it',
    'Mã này chỉ áp dụng cho một số sản phẩm; hãy gửi danh sách sản phẩm để kiểm tra',
  ],
  [
    'You have already used this discount code the maximum number of times',
    'Bạn đã dùng mã giảm giá này tối đa số lần cho phép',
  ],
  ['Variant {id} not found', 'Không tìm thấy phiên bản {id}'],

  // ── Orders / shipments ────────────────────────────────────────────────
  [
    'Cannot cancel an order that has already been paid — request a refund instead',
    'Không thể hủy đơn hàng đã thanh toán — vui lòng yêu cầu hoàn tiền',
  ],
  [
    'Cannot cancel order with status "{status}"',
    'Không thể hủy đơn hàng ở trạng thái "{status}"',
  ],
  [
    'Cannot edit an order with status "{status}"',
    'Không thể sửa đơn hàng ở trạng thái "{status}"',
  ],
  [
    'Cannot move order from "{from}" to "{to}" by shipment',
    'Không thể chuyển đơn hàng từ "{from}" sang "{to}" qua vận đơn',
  ],
  [
    'Cannot move shipment from "{from}" to "{to}"',
    'Không thể chuyển vận đơn từ "{from}" sang "{to}"',
  ],
  [
    'Cannot transition order from "{from}" to "{to}"',
    'Không thể chuyển đơn hàng từ "{from}" sang "{to}"',
  ],
  [
    'Idempotency-Key must be 1-100 printable ASCII characters',
    'Idempotency-Key phải gồm 1-100 ký tự ASCII in được',
  ],
  [
    'No carrier location data is configured',
    'Chưa cấu hình dữ liệu địa điểm của đơn vị vận chuyển',
  ],
  [
    'Only processing orders can be handed to a carrier (order is "{status}")',
    'Chỉ đơn hàng đang xử lý mới có thể giao cho đơn vị vận chuyển (đơn hàng đang ở trạng thái "{status}")',
  ],
  [
    'Order already has a shipment on its way',
    'Đơn hàng đã có vận đơn đang giao',
  ],
  ['Order has no delivery address', 'Đơn hàng chưa có địa chỉ giao hàng'],
  ['Order has no shipment on its way', 'Đơn hàng không có vận đơn đang giao'],
  [
    'Order no longer meets the minimum value for discount code "{code}"',
    'Đơn hàng không còn đạt giá trị tối thiểu cho mã giảm giá "{code}"',
  ],
  ['Order not found', 'Không tìm thấy đơn hàng'],
  ['Shipment not found', 'Không tìm thấy vận đơn'],
  ['Unknown carrier', 'Đơn vị vận chuyển không xác định'],
  ['Variant {sku} is inactive', 'Phiên bản {sku} đã ngừng bán'],
  [
    'GHN webhook without OrderCode/Status',
    'Webhook GHN thiếu OrderCode/Status',
  ],
  [
    'GHN {path} failed ({code}): {message}',
    'GHN {path} thất bại ({code}): {message}',
  ],
  [
    'The delivery address has no GHN district/ward; update it before booking GHN',
    'Địa chỉ giao hàng chưa có quận/phường GHN; hãy cập nhật trước khi tạo đơn GHN',
  ],

  // ── Inventory ─────────────────────────────────────────────────────────
  [
    'Adjustment does not change the stock',
    'Điều chỉnh không làm thay đổi tồn kho',
  ],
  ['Insufficient stock for variant {sku}', 'Không đủ hàng cho phiên bản {sku}'],
  [
    'Not enough stock to ship variant {sku}',
    'Không đủ hàng để giao phiên bản {sku}',
  ],
  [
    'On hand cannot go below the {reserved} unit(s) reserved for open orders',
    'Tồn kho không thể thấp hơn {reserved} sản phẩm đang được giữ cho các đơn chưa hoàn tất',
  ],
  [
    'Provide exactly one of onHand or delta',
    'Chỉ cung cấp một trong hai giá trị onHand hoặc delta',
  ],
  [
    'Stock receipt {code} is {status}; only drafts can be changed',
    'Phiếu nhập kho {code} đang ở trạng thái {status}; chỉ phiếu nháp mới được thay đổi',
  ],
  ['Stock receipt not found', 'Không tìm thấy phiếu nhập kho'],
  [
    'Variant {sku} was deleted; remove it from the receipt first',
    'Phiên bản {sku} đã bị xóa; hãy bỏ nó khỏi phiếu nhập trước',
  ],
  [
    'Variant {id} is listed more than once',
    'Phiên bản {id} bị liệt kê nhiều lần',
  ],
  [
    'Variant {sku} is no longer available',
    'Phiên bản {sku} không còn kinh doanh',
  ],

  // ── Payments / refunds ────────────────────────────────────────────────
  [
    'An active payment already exists for this order',
    'Đơn hàng này đã có một giao dịch thanh toán đang hoạt động',
  ],
  [
    'Cannot {action} a refund request with status "{status}"',
    'Không thể {action} yêu cầu hoàn tiền ở trạng thái "{status}"',
  ],
  [
    'Cannot pay for an order with status "{status}"',
    'Không thể thanh toán đơn hàng ở trạng thái "{status}"',
  ],
  [
    'Cannot refund {requested} of "{product}" — only {refundable} left refundable',
    'Không thể hoàn {requested} sản phẩm "{product}" — chỉ còn {refundable} có thể hoàn',
  ],
  [
    'Cannot refund a payment with status "{status}"',
    'Không thể hoàn tiền giao dịch ở trạng thái "{status}"',
  ],
  [
    'Cannot request a refund for a payment with status "{status}"',
    'Không thể yêu cầu hoàn tiền cho giao dịch ở trạng thái "{status}"',
  ],
  [
    'Cannot update a payment with status "{status}"',
    'Không thể cập nhật giao dịch ở trạng thái "{status}"',
  ],
  [
    'Cash on delivery is only available for orders up to {max}',
    'Thanh toán khi nhận hàng chỉ áp dụng cho đơn hàng tối đa {max}',
  ],
  ['Invalid Stripe signature', 'Chữ ký Stripe không hợp lệ'],
  ['Missing Stripe signature', 'Thiếu chữ ký Stripe'],
  [
    'Order item {id} is listed more than once',
    'Sản phẩm {id} trong đơn bị liệt kê nhiều lần',
  ],
  [
    'Order item {id} does not belong to this order',
    'Sản phẩm {id} không thuộc đơn hàng này',
  ],
  [
    'Payment has no Stripe payment intent to refund',
    'Giao dịch không có payment intent Stripe để hoàn tiền',
  ],
  [
    'Payment has no VNPay transaction to refund',
    'Giao dịch không có mã VNPay để hoàn tiền',
  ],
  ['Payment issue is already resolved', 'Sự cố thanh toán đã được xử lý'],
  ['Payment issue not found', 'Không tìm thấy sự cố thanh toán'],
  [
    'Payment method "{method}" is not available',
    'Phương thức thanh toán "{method}" hiện không khả dụng',
  ],
  ['Payment not found', 'Không tìm thấy giao dịch thanh toán'],
  [
    'Refund amount exceeds the remaining refundable balance',
    'Số tiền hoàn vượt quá số tiền còn có thể hoàn',
  ],
  ['Refund not found', 'Không tìm thấy giao dịch hoàn tiền'],
  ['Refund request not found', 'Không tìm thấy yêu cầu hoàn tiền'],
  [
    'Status "{status}" is set automatically by the refund flow and cannot be assigned directly',
    'Trạng thái "{status}" được đặt tự động bởi quy trình hoàn tiền và không thể gán trực tiếp',
  ],
  [
    'The order was cancelled and its items are no longer in stock; it cannot be marked paid',
    'Đơn hàng đã bị hủy và sản phẩm không còn hàng; không thể đánh dấu đã thanh toán',
  ],
  ['VNPay API response signature mismatch', 'Chữ ký phản hồi VNPay không khớp'],
  ['VNPay API returned HTTP {status}', 'VNPay API trả về HTTP {status}'],
  [
    'VNPay refund failed ({code}): {message}',
    'Hoàn tiền VNPay thất bại ({code}): {message}',
  ],
  ['Outbox event not found', 'Không tìm thấy sự kiện outbox'],

  // ── Roles / permissions ───────────────────────────────────────────────
  ['Cannot delete a system permission', 'Không thể xóa quyền hệ thống'],
  ['Cannot modify a system permission', 'Không thể sửa quyền hệ thống'],
  ["Cannot delete the '{name}' role", "Không thể xóa vai trò '{name}'"],
  ["Cannot rename the '{name}' role", "Không thể đổi tên vai trò '{name}'"],
  ['Permission already exists', 'Quyền đã tồn tại'],
  ['Permission deleted', 'Đã xóa quyền'],
  ['Permission denied', 'Không có quyền thực hiện'],
  ['Permission not found', 'Không tìm thấy quyền'],
  ["Role '{name}' already exists", "Vai trò '{name}' đã tồn tại"],
  ['Role not found', 'Không tìm thấy vai trò'],

  // ── Generic / database ────────────────────────────────────────────────
  ['Database error', 'Lỗi cơ sở dữ liệu'],
  ['Duplicate entry', 'Dữ liệu đã tồn tại'],
  ['Invalid reference', 'Tham chiếu không hợp lệ'],
  ['Missing required field', 'Thiếu trường bắt buộc'],
  ['Unexpected error', 'Lỗi không xác định'],

  // ── NestJS built-in messages ──────────────────────────────────────────
  ['Unauthorized', 'Chưa xác thực'],
  ['Forbidden', 'Bị từ chối truy cập'],
  ['Forbidden resource', 'Bạn không có quyền truy cập tài nguyên này'],
  ['Not Found', 'Không tìm thấy'],
  ['Bad Request', 'Yêu cầu không hợp lệ'],
  ['Internal server error', 'Lỗi máy chủ'],
  ['Internal Server Error', 'Lỗi máy chủ'],
  ['Too Many Requests', 'Quá nhiều yêu cầu'],
  [
    'ThrottlerException: Too Many Requests',
    'Bạn gửi quá nhiều yêu cầu, vui lòng thử lại sau',
  ],
  ['Cannot {method} {path}', 'Không tìm thấy đường dẫn {method} {path}'],
  ['Validation failed (uuid is expected)', 'Dữ liệu không hợp lệ (cần UUID)'],
  [
    'Validation failed (numeric string is expected)',
    'Dữ liệu không hợp lệ (cần chuỗi số)',
  ],

  // ── class-validator default messages (field names are kept as-is) ────
  ['property {field} should not exist', 'không được phép gửi trường {field}'],
  ['{field} should not be empty', '{field} không được để trống'],
  ['{field} must be a string', '{field} phải là chuỗi ký tự'],
  ['{field} must be an email', '{field} phải là email hợp lệ'],
  ['{field} must be a UUID', '{field} phải là UUID'],
  ['{field} must be a boolean value', '{field} phải là giá trị đúng/sai'],
  ['{field} must be an integer number', '{field} phải là số nguyên'],
  ['{field} must be a positive number', '{field} phải là số dương'],
  ['{field} must be an array', '{field} phải là mảng'],
  ['{field} must be an object', '{field} phải là đối tượng'],
  ['{field} must be a URL address', '{field} phải là địa chỉ URL'],
  [
    '{field} must be a valid ISO 8601 date string',
    '{field} phải là ngày hợp lệ theo ISO 8601',
  ],
  ['{field} must be a Date instance', '{field} phải là ngày hợp lệ'],
  [
    '{field} must be a valid phone number',
    '{field} phải là số điện thoại hợp lệ',
  ],
  [
    '{field} must be a number conforming to the specified constraints',
    '{field} phải là số hợp lệ',
  ],
  [
    '{field} must be one of the following values: {values}',
    '{field} phải là một trong các giá trị: {values}',
  ],
  ['{field} must not be less than {n}', '{field} không được nhỏ hơn {n}'],
  ['{field} must not be greater than {n}', '{field} không được lớn hơn {n}'],
  [
    '{field} must be longer than or equal to {n} characters',
    '{field} phải có ít nhất {n} ký tự',
  ],
  [
    '{field} must be shorter than or equal to {n} characters',
    '{field} không được vượt quá {n} ký tự',
  ],
  [
    '{field} must be longer than or equal to {n} and shorter than or equal to {m} characters',
    '{field} phải có từ {n} đến {m} ký tự',
  ],
  [
    '{field} must contain at least {n} elements',
    '{field} phải có ít nhất {n} phần tử',
  ],
  [
    '{field} must contain no more than {n} elements',
    '{field} không được có quá {n} phần tử',
  ],
  [
    '{field} must match {pattern} regular expression',
    '{field} không đúng định dạng',
  ],
  ['{field} must be a mongodb id', '{field} phải là ID hợp lệ'],
  ['{field} must be a JWT string', '{field} phải là chuỗi JWT'],
  ['{field} is not strong enough', '{field} chưa đủ mạnh'],
  [
    'nested property {field} must be either object or array',
    'trường lồng {field} phải là đối tượng hoặc mảng',
  ],
];
