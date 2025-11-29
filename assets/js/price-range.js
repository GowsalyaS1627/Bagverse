(function(){
  const MIN = 100;
  const MAX = 1000;
  const rangeMin = document.getElementById('range-min');
  const rangeMax = document.getElementById('range-max');
  const displayMin = document.getElementById('price-min-display');
  const displayMax = document.getElementById('price-max-display');
  const handleMin = document.getElementById('handle-min');
  const handleMax = document.getElementById('handle-max');
  const fill = document.getElementById('range-fill');

  if (!rangeMin || !rangeMax || !displayMin || !displayMax || !fill) return;

  function percentFromValue(value) {
    return ((value - MIN) / (MAX - MIN)) * 100;
  }

  function syncRanges() {
    let minVal = Number(rangeMin.value);
    let maxVal = Number(rangeMax.value);
    if (minVal > maxVal) {
      // Keep them from crossing: move the other handle accordingly
      if (this === rangeMin) {
        rangeMax.value = minVal;
        maxVal = minVal;
      } else {
        rangeMin.value = maxVal;
        minVal = maxVal;
      }
    }
    displayMin.textContent = Math.round(minVal);
    displayMax.textContent = Math.round(maxVal);

    const left = percentFromValue(minVal);
    const right = percentFromValue(maxVal);
    fill.style.left = left + '%';
    fill.style.width = (right - left) + '%';
    if (handleMin) handleMin.style.left = left + '%';
    if (handleMax) handleMax.style.left = right + '%';
    // Filter products in the grid if available
    const grid = document.getElementById('product-grid');
    if (grid) {
      const cards = grid.querySelectorAll('[data-price]');
      cards.forEach(c => {
        const price = Number(c.dataset.price || 0);
        if (price >= minVal && price <= maxVal) c.style.display = '';
        else c.style.display = 'none';
      });
    }
  }

  // Initialize
  rangeMin.min = MIN;
  rangeMin.max = MAX;
  rangeMax.min = MIN;
  rangeMax.max = MAX;

  rangeMin.value = MIN;
  rangeMax.value = MAX;
  syncRanges();

  rangeMin.addEventListener('input', syncRanges.bind(rangeMin));
  rangeMax.addEventListener('input', syncRanges.bind(rangeMax));

  // Ensure we can drag both handles: bring active input on top
  rangeMin.addEventListener('mousedown', () => { rangeMin.style.zIndex = 3; rangeMax.style.zIndex = 2; });
  rangeMax.addEventListener('mousedown', () => { rangeMax.style.zIndex = 3; rangeMin.style.zIndex = 2; });
  // Reset on mouse up
  document.addEventListener('mouseup', () => { rangeMin.style.zIndex = 2; rangeMax.style.zIndex = 2; });
})();
