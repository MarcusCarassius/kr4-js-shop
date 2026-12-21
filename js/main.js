// Практическая работа №15: базовые функции и безопасный вывод.
function formatPrice(price) {
  return `${price.toLocaleString('ru-RU')} руб.`;
}

function calculateDiscount(price, discountPercent) {
  return price * discountPercent / 100;
}

function calculateFinalPrice(price, discountPercent) {
  const discountValue = calculateDiscount(price, discountPercent);
  return price - discountValue;
}

function getProductStatus(product) {
  if (product.isAvailable) {
    return 'В наличии';
  }
  return 'Нет в наличии';
}

function createProductSummary(product) {
  const finalPrice = calculateFinalPrice(product.price, product.discountPercent);
  const status = getProductStatus(product);
  return `${product.title}: ${formatPrice(finalPrice)} Статус: ${status}.`;
}

// Проверка объекта и функций в DevTools → Console.
console.log('Файл main.js подключён');
console.log('Учебный объект товара:', product);
console.table(product);
console.log('Цена:', formatPrice(product.price));
console.log('Размер скидки:', formatPrice(calculateDiscount(product.price, product.discountPercent)));
console.log('Итоговая цена:', formatPrice(calculateFinalPrice(product.price, product.discountPercent)));
console.log('Статус:', getProductStatus(product));
const productSummary = createProductSummary(product);
console.log('Краткое описание:', productSummary);

// Инициализация страниц и общих элементов интерфейса магазина.
document.addEventListener('DOMContentLoaded', async () => {
  const currentFile = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.site-nav__link').forEach(link => {
    if (link.getAttribute('href') === currentFile) link.setAttribute('aria-current', 'page');
  });

  // Учебный блок присутствует только на главной странице.
  const messageElement = document.querySelector('.js-message');
  const productOutputElement = document.querySelector('.product-output');
  if (messageElement) {
    messageElement.textContent = 'JavaScript подключён корректно.';
  }
  if (productOutputElement) {
    productOutputElement.textContent = productSummary;
  }

  const products = await window.loadProducts();
  const featured = document.getElementById('featured-products');
  if (featured) {
    featured.replaceChildren();
    products.filter(item => item.featured).forEach(item => featured.append(window.renderProductCard(item)));
  }
  window.initCatalog(products);
  window.initProductDetail(products);
  window.ShopCart?.render(products);
  document.getElementById('clear-cart')?.addEventListener('click', () => {
    window.ShopCart.clear();
    window.ShopCart.render(products);
  });
  window.ShopCart?.updateCount();
});
