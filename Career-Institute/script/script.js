  /**
   * slide(btn) — called by arrow buttons.
   * Works out direction from the button's class,
   * calculates the correct translateX offset, applies it,
   * then updates disabled state on both arrows.
   */
  function slide(btn) {
    const wrapper  = btn.closest('.slider-wrapper');
    const track    = wrapper.querySelector('.slider-track');
    const cards    = track.querySelectorAll('.card');
    const visible  = parseInt(wrapper.dataset.visible);   // cards shown at once
    const total    = cards.length;
    const maxIndex = total - visible;                     // furthest we can go
    const gap      = 18;
 
    // Read current index stored on the wrapper (default 0)
    let current = parseInt(wrapper.dataset.current || 0);
 
    // Move left or right by 1 card
    if (btn.classList.contains('right')) {
      current = Math.min(current + 1, maxIndex);
    } else {
      current = Math.max(current - 1, 0);
    }
 
    wrapper.dataset.current = current;
 
    // Calculate pixel offset: card width + gap, times steps moved
    const cardWidth = cards[0].getBoundingClientRect().width;
    const offset    = current * (cardWidth + gap);
    track.style.transform = `translateX(-${offset}px)`;
 
    // Disable arrows at boundaries
    wrapper.querySelector('.arrow.left').classList.toggle('disabled',  current === 0);
    wrapper.querySelector('.arrow.right').classList.toggle('disabled', current === maxIndex);
  }

  // Testimonials & Collaborations sliders
function makeSlider(trackId, leftId, rightId, visible, gap) {
  const track   = document.getElementById(trackId);
  const leftBtn = document.getElementById(leftId);
  const rightBtn= document.getElementById(rightId);
  const cards   = track.querySelectorAll(':scope > *');
  const total   = cards.length;
  const maxIndex= total - visible;
  let current   = 0;

  function update() {
    const cardWidth = cards[0].getBoundingClientRect().width;
    const offset    = current * (cardWidth + gap);
    track.style.transform = `translateX(-${offset}px)`;
    leftBtn.classList.toggle('disabled', current === 0);
    rightBtn.classList.toggle('disabled', current >= maxIndex);
  }

  rightBtn.addEventListener('click', () => { current = Math.min(current + 1, maxIndex); update(); });
  leftBtn.addEventListener('click',  () => { current = Math.max(current - 1, 0);        update(); });
  update();
}

makeSlider('tTrack', 'tLeft', 'tRight', 4, 20);
makeSlider('cTrack', 'cLeft', 'cRight', 4, 20);
makeSlider('bTrack', 'bLeft', 'bRight', 4, 20);


 // ── FILTER TABS ──
  const tabs = document.querySelectorAll('.gallery-tab');
  const cards = document.querySelectorAll('.gallery-card');
 
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      // Update active tab
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
 
      const filter = tab.dataset.filter;
 
      cards.forEach((card, i) => {
        const match = card.dataset.category === filter;
        if (match) {
          card.classList.remove('hidden');
          // Re-trigger animation
          card.style.animation = 'none';
          card.offsetHeight; // reflow
          card.style.animation = '';
          card.style.animationDelay = (i % 8 * 0.05) + 's';
        } else {
          card.classList.add('hidden');
        }
      });
    });
  });
 
  // ── LIGHTBOX ──
  const overlay = document.getElementById('lightboxOverlay');
  const lbImg   = document.getElementById('lightboxImg');
  const lbClose = document.getElementById('lightboxClose');
 
  cards.forEach(card => {
    card.addEventListener('click', () => {
      const src = card.querySelector('img').src;
      lbImg.src = src;
      overlay.classList.add('open');
    });
  });
 
  lbClose.addEventListener('click', () => overlay.classList.remove('open'));
  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) overlay.classList.remove('open');
  });
 
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') overlay.classList.remove('open');
  });
 
  // ── LOAD MORE (simulated) ──
  const loadMoreBtn = document.getElementById('loadMoreBtn');
  let loaded = false;
 
  loadMoreBtn.addEventListener('click', () => {
    if (loaded) return;
    loaded = true;
 
    // Create 4 more dummy cards for the active category
    const activeFilter = document.querySelector('.gallery-tab.active').dataset.filter;
    const extraImgs = [
      'https://images.unsplash.com/photo-1497366412874-3415097a27e7?w=600&q=80',
      'https://images.unsplash.com/photo-1553877522-43269d4ea984?w=600&q=80',
      'https://images.unsplash.com/photo-1568992688065-536aad8a12f6?w=600&q=80',
      'https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=600&q=80',
    ];
 
    const grid = document.getElementById('galleryGrid');
    extraImgs.forEach((src, i) => {
      const div = document.createElement('div');
      div.className = 'gallery-card';
      div.dataset.category = activeFilter;
      div.style.animationDelay = (i * 0.08) + 's';
      div.innerHTML = `
        <img src="${src}" alt="Gallery Image" />
        <div class="gallery-label">${document.querySelector('.gallery-tab.active').textContent.trim()}</div>
      `;
      div.addEventListener('click', () => {
        lbImg.src = src;
        overlay.classList.add('open');
      });
      grid.appendChild(div);
    });
 
    loadMoreBtn.textContent = 'No More Images';
    loadMoreBtn.disabled = true;
    loadMoreBtn.style.opacity = '0.5';
    loadMoreBtn.style.cursor = 'default';
  });

  // ── FAQ ACCORDION ──
function toggleFaq(btn) {
  const item = btn.closest('.faq-item');
  const isOpen = item.classList.contains('open');
  const icon = btn.querySelector('.faq-icon');

  // Close all
  document.querySelectorAll('.faq-item').forEach(el => {
    el.classList.remove('open');
    el.querySelector('.faq-icon').innerHTML = '<i class="fa-solid fa-circle-plus">'; // ⊕
  });

  // If it wasn't open, open it
  if (!isOpen) {
    item.classList.add('open');
    icon.innerHTML = '<i class="fa-solid fa-circle-minus"></i>'; // ⊖
  }
}

window.addEventListener("resize", () => {
  document.querySelectorAll(".slider-track").forEach(track => {
    track.style.transform = "translateX(0)";
  });
});