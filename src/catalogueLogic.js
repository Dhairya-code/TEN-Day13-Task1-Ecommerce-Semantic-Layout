const CATEGORIES = ['Electronics', 'Apparel', 'Home', 'Fitness', 'Audio'];

/**
 * Generates N deterministic product records safely.
 * @param {unknown} count
 * @returns {Array<{ id: string, name: string, category: string, price: number, inStock: boolean }>}
 */
export function generateProducts(count = 5000) {
  try {
    const n = typeof count === 'number' && Number.isFinite(count) && count > 0 ? Math.min(Math.floor(count), 50000) : 0;
    const list = new Array(n);
    for (let i = 0; i < n; i++) {
      list[i] = {
        id: `SKU-${1000 + i}`,
        name: `Nova Item #${i + 1}`,
        category: CATEGORIES[i % CATEGORIES.length],
        price: Number((19.99 + (i % 80) * 1.5).toFixed(2)),
        inStock: i % 7 !== 0
      };
    }
    return list;
  } catch (err) {
    console.error('[GenerateProductsError]', err);
    return [];
  }
}

/**
 * Returns a safe page slice from a large product array.
 * @param {unknown} items
 * @param {number} [page=1]
 * @param {number} [pageSize=24]
 */
export function paginateProducts(items, page = 1, pageSize = 24) {
  if (!Array.isArray(items)) return [];
  const p = typeof page === 'number' && page > 0 ? Math.floor(page) : 1;
  const size = typeof pageSize === 'number' && pageSize > 0 ? Math.floor(pageSize) : 24;
  const start = (p - 1) * size;
  return items.slice(start, start + size);
}
