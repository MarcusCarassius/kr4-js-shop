// Корзина хранится в localStorage как массив { id, quantity }.
(function () {
  const KEY = 'kr4-js-shop-cart';
  function read() { try { return JSON.parse(localStorage.getItem(KEY) || '[]'); } catch { return []; } }
  function write(items) { localStorage.setItem(KEY, JSON.stringify(items)); updateCount(); }
  function add(id, quantity = 1) { const items = read(); const found = items.find(x => x.id === id); if (found) found.quantity += quantity; else items.push({ id, quantity }); write(items); }
  function setQuantity(id, quantity) { const items = read().map(x => x.id === id ? { ...x, quantity: Math.max(1, quantity) } : x); write(items); }
  function remove(id) { write(read().filter(x => x.id !== id)); }
  function clear() { write([]); }
  function updateCount() { const count = read().reduce((sum, x) => sum + x.quantity, 0); document.querySelectorAll('.cart-count').forEach(el => el.textContent = count); }
  function render(products) {
    const root = document.getElementById('cart-items'); if (!root) return;
    const items = read();
    if (!items.length) { root.innerHTML = '<p class="empty-state">Корзина пока пуста. <a href="catalog.html">Перейти в каталог</a>.</p>'; document.getElementById('cart-total').textContent = '0 ₽'; return; }
    let total = 0;
    root.replaceChildren();
    items.forEach(item => { const product = products.find(p => p.id === item.id); if (!product) return; const sum = product.price * item.quantity; total += sum;
      const row = document.createElement('article'); row.className = 'cart-row';
      const img = document.createElement('img'); img.src = product.image; img.srcset = [240, 400, 512].map(width => `${product.image.replace(/\.png$/i, `-${width}.webp`)} ${width}w`).join(', '); img.sizes = '88px'; img.alt = product.alt; img.width = 90; img.height = 90; img.loading = 'lazy'; img.decoding = 'async';
      const info = document.createElement('div'); const title = document.createElement('h2'); title.textContent = product.name; const price = document.createElement('p'); price.textContent = `${product.price} ₽ × ${item.quantity} = ${sum} ₽`;
      const controls = document.createElement('div'); controls.className = 'cart-row__controls';
      const qty = document.createElement('input'); qty.type = 'number'; qty.min = '1'; qty.max = String(product.stock); qty.value = String(item.quantity); qty.setAttribute('aria-label', `Количество: ${product.name}`); qty.addEventListener('change', () => { setQuantity(item.id, Math.min(product.stock, Math.max(1, Number(qty.value) || 1))); render(products); });
      const del = document.createElement('button'); del.type = 'button'; del.className = 'button button--secondary'; del.textContent = 'Удалить'; del.addEventListener('click', () => { remove(item.id); render(products); });
      controls.append(qty, del); info.append(title, price, controls); row.append(img, info); root.append(row);
    });
    document.getElementById('cart-total').textContent = `${total} ₽`;
  }
  window.ShopCart = { read, add, remove, clear, setQuantity, updateCount, render };
  document.addEventListener('DOMContentLoaded', updateCount);
})();
