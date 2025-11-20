// public/js/product_detail.js

function getProductIdFromUrl() {
  const params = new URLSearchParams(window.location.search);
  return params.get('id');
}

function renderProduct(product) {
  const container = document.getElementById('product-detail');

  const categoryLabel =
    product.category.charAt(0).toUpperCase() + product.category.slice(1);

  const applications = product.applications
    ? product.applications.join(', ')
    : 'N/A';

  container.innerHTML = `
    <span class="badge">${categoryLabel}</span>
    <h2>${product.name}</h2>
    <p>${product.description}</p>

    <div class="product-meta">
      <p><strong>Standard:</strong> ${product.standard}</p>
      <p><strong>Pitch:</strong> ${product.pitch_mm} mm</p>
      <p><strong>Working Load Limit:</strong> ${product.working_load_limit_t} t (approx.)</p>
      <p><strong>Material:</strong> ${product.material}</p>
      <p><strong>Finish:</strong> ${product.finish}</p>
      <p><strong>Typical Applications:</strong> ${applications}</p>
    </div>

    <p>
      For full dimension table or more technical information, please contact us.
    </p>

    <a href="/products.html" class="button">Back to Products</a>
  `;
}

async function loadProduct() {
  const id = getProductIdFromUrl();
  const container = document.getElementById('product-detail');

  if (!id) {
    container.innerHTML = '<p>Invalid product id.</p>';
    return;
  }

  try {
    const res = await fetch(`/api/products/${id}`);
    if (!res.ok) {
      container.innerHTML = '<p>Product not found.</p>';
      return;
    }
    const product = await res.json();
    renderProduct(product);
  } catch (err) {
    console.error(err);
    container.innerHTML = '<p>Failed to load product detail.</p>';
  }
}

document.addEventListener('DOMContentLoaded', loadProduct);
