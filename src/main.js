import { generateProducts, paginateProducts } from './catalogueLogic.js';

const grid = document.getElementById('product-grid');
const statusEl = document.getElementById('page-status');
const perfPill = document.getElementById('perf-pill');

const start = performance.now();
const allProducts = generateProducts(5000);
const visible = paginateProducts(allProducts, 1, 24);

if (grid) {
  grid.innerHTML = visible
    .map(
      (p) => `
      <article class="product-card">
        <h3>${p.name}</h3>
        <p class="product-meta">${p.id} • ${p.category}</p>
        <p class="product-meta">${p.inStock ? 'In Stock' : 'Backorder'}</p>
        <p class="price">$${p.price.toFixed(2)}</p>
      </article>`
    )
    .join('');
}

const elapsed = (performance.now() - start).toFixed(2);
if (statusEl) statusEl.textContent = `Showing ${visible.length} of ${allProducts.length} records (rendered in ${elapsed} ms)`;
if (perfPill) perfPill.textContent = `5,000 SKUs • ${elapsed} ms`;
