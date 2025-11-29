/* Offer Popup for BagVerse
   - Adds a one-time modal to pages to show an offer/CTA
   - Respects localStorage 'offer_popup_dismissed' so it won't appear again
   - Shows after a small delay; user can opt to not show again
*/
(function(){
  const KEY = 'bagverse_offer_popup_dismissed';
  const DELAY = 2500; // ms

  function createModal() {
    const overlay = document.createElement('div');
    overlay.setAttribute('id', 'offer-popup-overlay');
    overlay.setAttribute('aria-hidden', 'true');
    overlay.className = 'fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm opacity-0 pointer-events-none transition-opacity';

    const modal = document.createElement('div');
    modal.className = 'max-w-md w-full rounded-xl bg-white dark:bg-surface-dark text-neutral-900 dark:text-neutral-100 shadow-lg p-6';
    modal.innerHTML = `
      <div class="flex justify-between items-start gap-4">
        <div class="flex flex-col gap-2">
          <h3 class="text-xl font-bold text-neutral-900 dark:text-neutral-100">Special Offer — Welcome!</h3>
          <p class="text-sm text-neutral-600 dark:text-neutral-200">Enjoy <span class="font-bold text-primary">20% OFF</span> new arrivals + free shipping on orders above ₹500. Use code <span class="font-mono bg-neutral-100 dark:bg-neutral-800 px-2 py-1 rounded">NEW20</span></p>
        </div>
        <button id="offer-popup-close" aria-label="Close" class="text-neutral-600 hover:text-neutral-800 dark:hover:text-neutral-100">✕</button>
      </div>
      <div class="mt-4 flex flex-col sm:flex-row gap-3 items-center">
        <a id="offer-popup-cta" href="product page.html" class="w-full inline-flex items-center justify-center rounded-lg bg-primary text-white px-4 py-2 font-semibold hover:brightness-110">Shop Now</a>
        <button id="offer-popup-skip" class="w-full inline-flex items-center justify-center rounded-lg border border-neutral-200 dark:border-neutral-700 px-4 py-2">Maybe later</button>
      </div>
      <label class="block mt-3 text-sm text-neutral-600 dark:text-neutral-300"><input type='checkbox' id='offer-dont-show' class='mr-2' /> Don't show again</label>
    `;

    overlay.appendChild(modal);
    document.body.appendChild(overlay);

    // Events
    const closeBtn = document.getElementById('offer-popup-close');
    const skipBtn = document.getElementById('offer-popup-skip');
    const cta = document.getElementById('offer-popup-cta');
    const dontShow = document.getElementById('offer-dont-show');

    function hide() {
      overlay.classList.add('opacity-0', 'pointer-events-none');
      overlay.classList.remove('opacity-100');
      overlay.setAttribute('aria-hidden', 'true');
      setTimeout(() => { if (overlay.parentNode) overlay.parentNode.removeChild(overlay); }, 400);
    }
    function show() {
      overlay.classList.remove('pointer-events-none');
      overlay.classList.remove('opacity-0');
      overlay.classList.add('opacity-100');
      overlay.setAttribute('aria-hidden', 'false');
    }

    closeBtn.addEventListener('click', () => {
      if (dontShow.checked) localStorage.setItem(KEY, 'true');
      hide();
    });
    skipBtn.addEventListener('click', () => {
      if (dontShow.checked) localStorage.setItem(KEY, 'true');
      hide();
    });
    cta.addEventListener('click', () => {
      if (dontShow.checked) localStorage.setItem(KEY, 'true');
      // navigates naturally via href
    });
    overlay.addEventListener('click', (e)=>{ if (e.target === overlay) { if (dontShow.checked) localStorage.setItem(KEY,'true'); hide(); }} );

    return { overlay, show, hide };
  }

  function init() {
    try {
      if (localStorage.getItem(KEY) === 'true') return; // don't show
      const modal = createModal();
      setTimeout(() => modal.show(), DELAY);
    } catch (e) {
      // localStorage may be blocked; show modal anyway
      createModal().show();
    }
  }

  // Expose helper for re-opening / resetting the popup and add a floating button
  function setupDebugUI() {
    // global helper to remove the suppression key and show the offer
    window.resetBagverseOffer = function() {
      try { localStorage.removeItem(KEY); } catch (e) { /* ignore */ }
      const modal = createModal();
      modal.show();
    };

    // Create a small floating Offers button to re-open popup
    const fab = document.createElement('button');
    fab.id = 'bagverse-offer-fab';
    fab.title = 'Show Offers';
    fab.className = 'fixed bottom-6 right-6 z-60 bg-primary text-white rounded-full px-4 py-2 shadow-lg hover:brightness-110';
    fab.style.fontFamily = 'inherit';
    fab.innerText = 'Offers';
    fab.addEventListener('click', () => { window.resetBagverseOffer(); });
    document.body.appendChild(fab);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function() { init(); setupDebugUI(); });
  } else { init(); setupDebugUI(); }
})();
