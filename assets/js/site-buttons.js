(function(){
  function ready(fn) { if (document.readyState !== 'loading') fn(); else document.addEventListener('DOMContentLoaded', fn); }

  ready(function(){
    // Buttons by ID
    let applyBtn = document.getElementById('apply-filters');
    let resetBtn = document.getElementById('reset-filters');

    // Use price-range elements
    const rangeMin = document.getElementById('range-min');
    const rangeMax = document.getElementById('range-max');

    function filterGrid(minValue, maxValue) {
      const grid = document.getElementById('product-grid');
      if (!grid) return;
      const cards = grid.querySelectorAll('[data-price]');
      cards.forEach(c => {
        const price = Number(c.dataset.price || 0);
        if (price >= minValue && price <= maxValue) c.style.display = '';
        else c.style.display = 'none';
      });
    }

    if (applyBtn) {
      applyBtn.addEventListener('click', (e) => {
        e.preventDefault();
        if (rangeMin && rangeMax) {
          filterGrid(Number(rangeMin.value), Number(rangeMax.value));
        }
      });
    }

    if (resetBtn) {
      resetBtn.addEventListener('click', (e) => {
        e.preventDefault();
        if (rangeMin && rangeMax) {
          rangeMin.value = rangeMin.min || 100;
          rangeMax.value = rangeMax.max || 1000;
          rangeMin.dispatchEvent(new Event('input'));
          rangeMax.dispatchEvent(new Event('input'));
        }
        // also reset card visibility
        const grid = document.getElementById('product-grid');
        if (grid) grid.querySelectorAll('[data-price]').forEach(c => c.style.display = '');
      });
    }

    // Proceed to checkout buttons: redirect to checkout page
    document.querySelectorAll('button').forEach(btn => {
      const text = (btn.textContent || '').trim();
      if (text === 'Proceed to Checkout' || text.includes('Proceed')) {
          btn.addEventListener('click', (e) => { e.preventDefault(); window.location.href = 'checkoutpage.html'; });
        }
    });

    // Continue Shopping anchors -> product page
    document.querySelectorAll('a').forEach(a => {
      if ((a.textContent || '').trim() === 'Continue Shopping') a.setAttribute('href', 'product page.html');
    });

    // Make add-to-cart buttons visible and styled if found
    document.querySelectorAll('.add-to-cart').forEach(b => {
      // Apply a visible style in case they are hidden due to hover rules
      b.classList.remove('opacity-0');
      b.classList.remove('group-hover:opacity-100');
      b.classList.add('opacity-100');
      // Add primary color for prominence
      b.classList.remove('bg-surface-light');
      b.classList.remove('dark:bg-surface-dark');
      b.classList.add('bg-primary');
      b.classList.add('text-white');
    });

  });
})();
