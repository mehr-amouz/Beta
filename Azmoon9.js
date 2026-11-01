// ==========================================
// مهرآموز - آزمون‌های پایه نهم
// فایل جاوا اسکریپت
// ==========================================

// ---------- لایت‌باکس ----------
function openLightbox() {
  document.getElementById('imageLightbox').classList.add('active');
}

function closeLightbox() {
  document.getElementById('imageLightbox').classList.remove('active');
}

document.addEventListener('keydown', function (e) {
  if (e.key === 'Escape') closeLightbox();
});

// ---------- تب‌های دروس ----------
const tabBtns = document.querySelectorAll('.tab-btn');
const tabContents = document.querySelectorAll('.tab-content');

tabBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    tabBtns.forEach(b => b.classList.remove('active'));
    tabContents.forEach(c => c.classList.remove('active'));
    btn.classList.add('active');
    document.getElementById('tab-' + btn.dataset.tab).classList.add('active');
  });
});

// ---------- فیلترها ----------
document.querySelectorAll('.tab-content').forEach(tab => {
  const filters = { type: 'all', term: 'all', year: 'all' };
  const chips = tab.querySelectorAll('.filter-chip');
  const rows = tab.querySelectorAll('tbody tr');
  const empty = tab.querySelector('.empty-state');

  function applyFilters() {
    let visible = 0;
    rows.forEach(row => {
      const matchType = filters.type === 'all' || row.dataset.type === filters.type;
      const matchTerm = filters.term === 'all' || row.dataset.term === filters.term;
      const matchYear = filters.year === 'all' || row.dataset.year === filters.year;

      if (matchType && matchTerm && matchYear) {
        row.classList.remove('hidden-row');
        visible++;
      } else {
        row.classList.add('hidden-row');
      }
    });
    if (empty) empty.classList.toggle('show', visible === 0 && rows.length > 0);
  }

  chips.forEach(chip => {
    chip.addEventListener('click', () => {
      if (chip.disabled) return;
      const f = chip.dataset.filter;
      const v = chip.dataset.value;
      filters[f] = v;

      chips.forEach(c => {
        if (c.dataset.filter === f) c.classList.remove('active');
      });
      chip.classList.add('active');

      applyFilters();
    });
  });
});