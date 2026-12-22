// Форматирование и расчёты для объектов товаров каталога.
function formatPrice(price) {
  return `${Number(price).toLocaleString('ru-RU')} руб.`;
}

function calculateDiscount(price, discountPercent = 0) {
  return Number(price) * Number(discountPercent) / 100;
}

function calculateFinalPrice(price, discountPercent = 0) {
  return Number(price) - calculateDiscount(price, discountPercent);
}

function getProductStatus(product) {
  return Number(product.stock) > 0 ? 'В наличии' : 'Нет в наличии';
}

function createProductSummary(product) {
  const finalPrice = calculateFinalPrice(product.price, product.discountPercent || 0);
  return `${product.name}: ${formatPrice(finalPrice)} Статус: ${getProductStatus(product)}.`;
}

document.addEventListener('DOMContentLoaded', async () => {
  const currentFile = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.site-nav__link').forEach(link => {
    if (link.getAttribute('href') === currentFile) link.setAttribute('aria-current', 'page');
  });

  const messageElement = document.querySelector('.js-message');
  const productOutputElement = document.querySelector('.product-output');
  if (messageElement) messageElement.textContent = 'JavaScript подключён корректно.';

  const products = await window.loadProducts();
  // Каждый товар — объект со строковыми, числовыми и логическими свойствами.
  console.log('Каталог товаров (массив объектов):');
  console.table(products);
  const exampleProduct = products[0];
  if (exampleProduct) {
    console.log('Объект товара:', exampleProduct);
    console.log('Строка (название):', exampleProduct.name);
    console.log('Число (цена):', exampleProduct.price);
    console.log('Логическое значение (популярный товар):', exampleProduct.featured);
    console.log('Итоговая цена:', formatPrice(calculateFinalPrice(exampleProduct.price, exampleProduct.discountPercent || 0)));
    console.log('Статус:', getProductStatus(exampleProduct));
    const productSummary = createProductSummary(exampleProduct);
    console.log('Краткое описание:', productSummary);
    if (productOutputElement) productOutputElement.textContent = productSummary;
  } else if (productOutputElement) {
    productOutputElement.textContent = 'Товары пока не добавлены.';
  }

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
