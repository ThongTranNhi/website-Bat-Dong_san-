export function formatPriceVND(price: number): string {
  if (price >= 1_000_000_000) {
    return (price / 1_000_000_000).toFixed(1) + ' tỷ';
  }
  if (price >= 1_000_000) {
    return (price / 1_000_000).toFixed(0) + ' triệu';
  }
  return new Intl.NumberFormat('vi-VN').format(price) + ' đ';
}
