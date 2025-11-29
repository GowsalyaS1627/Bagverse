/* BagVerse cart.js
 - Simple client-side cart using localStorage.
 - Exposes addToCart, removeItem, updateQty and renders cart on cart page.
*/
;(function () {
  const CART_KEY = 'bagverse_cart_v1';

  function getCart() {
    try {
      return JSON.parse(localStorage.getItem(CART_KEY) || '[]');
    } catch (e) {
      return [];
    }
  }
  function saveCart(cart) {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
  }

  function formatPrice(num) {
    if (typeof num === 'string') num = parseFloat(num.replace(/[₹, ]/g, '')) || 0;
    return '₹' + Number(num).toLocaleString('en-IN', {minimumFractionDigits: 0, maximumFractionDigits: 2});
  }

  function addToCart(item) {
    const cart = getCart();
    const id = item.id || item.name;
    const existing = cart.find(i => i.id === id);
    if (existing) {
      existing.qty = (existing.qty || 1) + (item.qty || 1);
    } else {
      cart.push({ id, name: item.name, price: Number(item.price) || 0, image: item.image || '', qty: item.qty || 1 });
    }
    saveCart(cart);
  }

  function removeFromCart(id) {
    let cart = getCart();
    cart = cart.filter(i => i.id !== id);
    saveCart(cart);
    renderCartItems();
  }

  function updateQty(id, qty) {
    const cart = getCart();
    const item = cart.find(i => i.id === id);
    if (!item) return;
    item.qty = Math.max(1, Number(qty) || 1);
    saveCart(cart);
    renderCartItems();
  }

  function clearCart() {
    saveCart([]);
    renderCartItems();
  }

  function attachAddButtons() {
    document.querySelectorAll('.add-to-cart').forEach(el => {
      el.addEventListener('click', (e) => {
        e.preventDefault();
        const id = el.dataset.id || el.dataset.name;
        const name = el.dataset.name || el.dataset.id || 'Product';
        const price = Number(el.dataset.price) || 0;
        const image = el.dataset.image || '';
        addToCart({ id, name, price, image, qty: 1 });
        // redirect to cart if link href present
        const href = el.getAttribute('href') || 'cartpage.html';
        // small delay to show action or just redirect immediately
        window.location.href = href;
      });
    });
  }

  function renderCartItems() {
    const listEl = document.getElementById('cart-items');
    const subtotalEl = document.getElementById('subtotal-amount');
    const shippingEl = document.getElementById('shipping-amount');
    const totalEl = document.getElementById('total-amount');
    const emptyEl = document.getElementById('cart-empty');
    if (!listEl) return;
    const cart = getCart();
    listEl.innerHTML = '';
    if (!cart.length) {
      if (emptyEl) emptyEl.style.display = 'block';
      listEl.innerHTML = '<p class="text-sm text-neutral-600">Your cart is empty. <a class="text-primary" href="product page.html">Continue shopping</a></p>';
      if (subtotalEl) subtotalEl.textContent = formatPrice(0);
      if (shippingEl) shippingEl.textContent = formatPrice(0);
      if (totalEl) totalEl.textContent = formatPrice(0);
      return;
    }
    if (emptyEl) emptyEl.style.display = 'none';
    let subtotal = 0;
    cart.forEach((it) => {
      subtotal += it.price * (it.qty || 1);
      const itemRow = document.createElement('div');
      itemRow.className = 'flex flex-wrap items-start gap-6 py-6 justify-between border-b border-black/10 dark:border-white/10';
      itemRow.innerHTML = `
        <div class="flex items-start gap-4">
          <div class="bg-center bg-no-repeat bg-cover rounded-lg h-24 w-24 flex-shrink-0" style="background-image: url('${it.image || ''}');"></div>
          <div class="flex flex-col justify-center gap-1">
            <p class="text-[#181611] dark:text-white text-base font-medium leading-normal">${it.name}</p>
            <p class="text-[#897f61] dark:text-white/60 text-sm font-normal leading-normal">${formatPrice(it.price)}</p>
            <p class="text-[#897f61] dark:text-white/60 text-sm font-normal leading-normal">Qty: <input type='number' class='qty-input border rounded w-14 px-1 ml-2' value='${it.qty}' data-id='${it.id}' min='1' /></p>
          </div>
        </div>
        <div class="flex items-center justify-between">
          <button class="text-[#897f61] dark:text-white/60 hover:text-red-500 ml-6 remove-btn" data-id="${it.id}"><span class='material-symbols-outlined text-xl'>delete</span></button>
          <p class="text-[#181611] dark:text-white font-semibold">${formatPrice(it.price * it.qty)}</p>
        </div>
      `;
      listEl.appendChild(itemRow);
    });

    // attach listeners for qty and remove
    listEl.querySelectorAll('.remove-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        removeFromCart(btn.dataset.id);
      });
    });
    listEl.querySelectorAll('.qty-input').forEach(input => {
      input.addEventListener('change', (ev) => {
        const id = input.dataset.id;
        const val = Number(input.value);
        if (val <= 0) input.value = 1;
        updateQty(id, input.value);
      });
    });

    // compute totals
    const shipping = subtotal >= 500 ? 0 : 50; // for demo
    const total = subtotal + shipping;
    if (subtotalEl) subtotalEl.textContent = formatPrice(subtotal);
    if (shippingEl) shippingEl.textContent = shipping === 0 ? 'Free' : formatPrice(shipping);
    if (totalEl) totalEl.textContent = formatPrice(total);
  }

  // Expose some methods globally for debugging or using from HTML
  window.BagVerseCart = {
    getCart,
    addToCart,
    removeFromCart,
    updateQty,
    clearCart,
    renderCartItems,
  };

  // DOM ready
  document.addEventListener('DOMContentLoaded', () => {
    attachAddButtons();
    renderCartItems();
  });
})();
