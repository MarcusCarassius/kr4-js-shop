// Быстрый заказ в нативном dialog.
(function () {
  document.addEventListener('DOMContentLoaded', () => {
    const dialog = document.getElementById('order-dialog'); if (!dialog) return;
    const form = document.getElementById('quick-order-form'); const id = document.getElementById('dialog-product-id');
    document.querySelectorAll('[data-close-dialog]').forEach(btn => btn.addEventListener('click', () => dialog.close()));
    dialog.addEventListener('click', e => { if (e.target === dialog) dialog.close(); });
    window.ShopModal = { open(product) { id.value = product.id; form.reset(); id.value = product.id; document.getElementById('quick-order-status').textContent = ''; dialog.showModal(); form.querySelector('input:not([type=hidden])').focus(); } };
  });
})();
