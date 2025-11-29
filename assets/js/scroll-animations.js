// Lightweight Scroll Animations using IntersectionObserver
(function(){
  function init() {
    if (!('IntersectionObserver' in window)) {
      // If IO not available, add in-view to all animate elements
      document.querySelectorAll('.animate, .animate-fade, .animate-scale, .animate-left, .animate-right').forEach(el=>{
        el.classList.add('in-view');
      });
      return;
    }

    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        // Apply a configurable delay if data-anim-delay present
        const delay = parseInt(el.dataset.animDelay || el.dataset.delay || 0, 10);
        if (delay) el.style.transitionDelay = `${delay}ms`;
        el.classList.add('in-view');
        obs.unobserve(el);
      })
    }, {threshold: 0.12});

    const list = document.querySelectorAll('.animate, .animate-fade, .animate-scale, .animate-left, .animate-right');
    list.forEach(el => observer.observe(el));
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
