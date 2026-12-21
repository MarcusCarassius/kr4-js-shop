// Рендер карточек и обработка поиска, фильтра и сортировки.
(function () {
  function card(product) {
    const article = document.createElement('article'); article.className = 'product-card';
    const title = document.createElement('h2'); title.className = 'product-card__title';
    const link = document.createElement('a'); link.href = `product.html?id=${encodeURIComponent(product.id)}`; link.textContent = product.name; title.append(link);
    const img = document.createElement('img'); img.className = 'product-card__image'; img.src = product.image; img.srcset = [240, 400, 512].filter(width => width <= 512).map(width => `${product.image.replace(/\.png$/i, `-${width}.webp`)} ${width}w`).join(', '); img.sizes = '(max-width: 480px) 90vw, (max-width: 760px) 45vw, 30vw'; img.alt = product.alt; img.width = 512; img.height = 512; img.loading = 'lazy'; img.decoding = 'async';
    const desc = document.createElement('p'); desc.textContent = product.description;
    const price = document.createElement('p'); price.className = 'product-card__pricetag'; price.textContent = `${product.price} ₽`;
    const actions = document.createElement('div'); actions.className = 'product-actions';
    const add = document.createElement('button'); add.type = 'button'; add.className = 'button'; add.textContent = 'В корзину'; add.addEventListener('click', () => { window.ShopCart.add(product.id); add.textContent = 'Добавлено'; window.setTimeout(() => add.textContent = 'В корзину', 1000); });
    const quick = document.createElement('button'); quick.type = 'button'; quick.className = 'button button--secondary'; quick.textContent = 'Быстрый заказ'; quick.dataset.productId = product.id; quick.addEventListener('click', () => window.ShopModal?.open(product));
    actions.append(add, quick); article.append(title, img, desc, price, actions); return article;
  }
  function renderList(root, products) { root.replaceChildren(); if (!products.length) { const p = document.createElement('p'); p.textContent = 'По вашему запросу ничего не найдено.'; root.append(p); return; } products.forEach(p => root.append(card(p))); }
  window.renderProductCard = card;
  window.initCatalog = function (products) {
    const root = document.getElementById('catalog-products'); if (!root) return;
    const search = document.getElementById('catalog-search'), category = document.getElementById('category-filter'), sort = document.getElementById('sort-products'), status = document.getElementById('catalog-result');
    function update() { let list = products.filter(p => p.name.toLocaleLowerCase('ru').includes(search.value.trim().toLocaleLowerCase('ru'))); if (category.value !== 'all') list = list.filter(p => p.category === category.value); if (sort.value === 'price-asc') list.sort((a,b) => a.price-b.price); if (sort.value === 'price-desc') list.sort((a,b) => b.price-a.price); if (sort.value === 'name') list.sort((a,b) => a.name.localeCompare(b.name,'ru')); renderList(root,list); status.textContent = `Найдено товаров: ${list.length}`; }
    [search,category,sort].forEach(el => el.addEventListener('input', update)); update();
  };
  window.initProductDetail = function (products) { const root = document.getElementById('product-detail'); if (!root) return; const id = new URLSearchParams(location.search).get('id') || products[0]?.id; const p = products.find(x => x.id === id); root.replaceChildren(); if (!p) { root.textContent = 'Товар не найден.'; return; } const title = document.createElement('h1'); title.textContent = p.name; const img = document.createElement('img'); img.src = p.image; img.srcset = [240, 400, 512].map(width => `${p.image.replace(/\.png$/i, `-${width}.webp`)} ${width}w`).join(', '); img.sizes = '(max-width: 600px) 92vw, 448px'; img.alt = p.alt; img.width = 512; img.height = 512; img.decoding = 'async'; img.className = 'detail-image'; const desc = document.createElement('p'); desc.textContent = p.description; const price = document.createElement('p'); price.className = 'product-card__pricetag'; price.textContent = `${p.price} ₽`; const add = document.createElement('button'); add.className = 'button'; add.textContent = 'Добавить в корзину'; add.addEventListener('click', () => { ShopCart.add(p.id); add.textContent = 'Добавлено в корзину'; }); root.append(title,img,desc,price,add); };
})();
