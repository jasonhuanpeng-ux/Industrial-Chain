// public/js/products.js

function getInitialCategoryFromUrl() {
  const params = new URLSearchParams(window.location.search);
  return params.get('category') || '';
}

function setActiveButton(category) {
  const buttons = document.querySelectorAll('.filter-bar button');
  buttons.forEach((btn) => {
    const btnCategory = btn.getAttribute('data-category');
    if (btnCategory === category) {
      btn.classList.add('active');
    } else {
      btn.classList.remove('active');
    }
  });
}

function createProductCard(product) {
  const card = document.createElement('div');
  card.className = 'product-card';

  const categoryLabel =
    product.category.charAt(0).toUpperCase() + product.category.slice(1);

  card.innerHTML = `
    <span class="badge">${categoryLabel}</span>
    <h3>${product.name}</h3>
    <p>${product.description}</p>
    <p><strong>Standard:</strong> ${product.standard}</p>
    <p><strong>Working Load:</strong> ${product.working_load_limit_t} t (approx.)</p>
    <a href="/product.html?id=${product.id}">View Details</a>
  `;

  return card;
}

async function loadProducts(category = '') {
  try {
    let url = '/api/products';
    if (category) {
      url += `?category=${encodeURIComponent(category)}`;
    }

    const res = await fetch(url);
    const data = await res.json();

    const listElement = document.getElementById('product-list');
    listElement.innerHTML = '';

    if (!data || data.length === 0) {
      listElement.innerHTML = '<p>No products found for this category.</p>';
      return;
    }

    data.forEach((product) => {
      const card = createProductCard(product);
      listElement.appendChild(card);
    });
  } catch (err) {
    console.error(err);
    document.getElementById('product-list').innerHTML =
      '<p>Failed to load products. Please try again later.</p>';
  }
}

document.addEventListener('DOMContentLoaded', () => {
  const initialCategory = getInitialCategoryFromUrl();
  setActiveButton(initialCategory);
  loadProducts(initialCategory);

  const buttons = document.querySelectorAll('.filter-bar button');
  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const category = btn.getAttribute('data-category') || '';
      // 更新 URL 中的参数（不刷新页面）
      const params = new URLSearchParams(window.location.search);
      if (category) {
        params.set('category', category);
      } else {
        params.delete('category');
      }
      const newUrl =
        window.location.pathname +
        (params.toString() ? '?' + params.toString() : '');
      window.history.replaceState({}, '', newUrl);

      setActiveButton(category);
      loadProducts(category);
    });
  });
});
