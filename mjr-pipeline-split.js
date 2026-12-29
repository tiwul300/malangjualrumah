// ============================================================
// MJR PIPELINE SPLIT (JUAL vs SEWA) - STANDALONE
// Memisah tampilan Pipeline Transaksi Jual & Sewa di Kanban
// ============================================================
(function () {
  var currentPipe = 'jual'; // 'jual' | 'sewa'

  function isRentDeal(deal) {
    if (!deal) return false;
    var pm = String(deal.paymentMethod || '').toLowerCase();
    var title = String(deal.title || '').toLowerCase();
    return pm.indexOf('sewa') !== -1 || title.indexOf('sewa') !== -1 || !!deal.leaseEndDate || !!deal.tanggalAkhirSewa;
  }

  function injectSwitchBar() {
    var kanban = document.getElementById('kanbanBox');
    if (!kanban || document.getElementById('mjrPipeSwitchBar')) return;

    var bar = document.createElement('div');
    bar.id = 'mjrPipeSwitchBar';
    bar.style.cssText = 'display:flex;gap:8px;align-items:center;margin:0 0 12px 0;flex-wrap:wrap;';
    bar.innerHTML =
      "<button type='button' id='btnPipeJual' style='padding:7px 14px;border-radius:8px;border:1px solid #059669;background:#059669;color:#fff;font-weight:700;font-size:13px;cursor:pointer;'>Pipeline Jual</button>" +
      "<button type='button' id='btnPipeSewa' style='padding:7px 14px;border-radius:8px;border:1px solid #cbd5e1;background:#fff;color:#334155;font-weight:700;font-size:13px;cursor:pointer;'>Pipeline Sewa</button>" +
      "<span id='mjrPipeHint' style='font-size:12px;color:#64748b;margin-left:4px;'>Menampilkan transaksi Jual saja</span>";

    kanban.parentNode.insertBefore(bar, kanban);

    document.getElementById('btnPipeJual').addEventListener('click', function () {
      currentPipe = 'jual';
      updateSwitchUI();
      filterKanbanCards();
    });
    document.getElementById('btnPipeSewa').addEventListener('click', function () {
      currentPipe = 'sewa';
      updateSwitchUI();
      filterKanbanCards();
    });
  }

  function updateSwitchUI() {
    var bJual = document.getElementById('btnPipeJual');
    var bSewa = document.getElementById('btnPipeSewa');
    var hint = document.getElementById('mjrPipeHint');
    if (!bJual || !bSewa) return;

    var isJual = currentPipe === 'jual';
    bJual.style.background = isJual ? '#059669' : '#fff';
    bJual.style.color = isJual ? '#fff' : '#334155';
    bJual.style.borderColor = isJual ? '#059669' : '#cbd5e1';

    bSewa.style.background = !isJual ? '#0284c7' : '#fff';
    bSewa.style.color = !isJual ? '#fff' : '#334155';
    bSewa.style.borderColor = !isJual ? '#0284c7' : '#cbd5e1';

    if (hint) {
      hint.textContent = isJual
        ? 'Menampilkan transaksi Jual saja (tanpa pengingat sewa)'
        : 'Menampilkan transaksi Sewa saja (terhubung ke alarm H-90 hari)';
    }
  }

  function filterKanbanCards() {
    var raw = null;
    try {
      raw = JSON.parse(window.localStorage.getItem('mjr_crm_data_v4') || '{}');
    } catch (e) {}
    var deals = Array.isArray(raw && raw.deals) ? raw.deals : [];
    var dealMap = {};
    deals.forEach(function (d) { dealMap[d.id] = d; });

    var cards = document.querySelectorAll('#kanbanBox .dcard[data-did]');
    cards.forEach(function (card) {
      var id = card.getAttribute('data-did');
      var deal = dealMap[id];
      var rent = isRentDeal(deal);
      var show = (currentPipe === 'sewa') ? rent : !rent;
      card.style.display = show ? '' : 'none';
    });
  }

  // Auto sembunyikan field Tanggal Mulai/Akhir Sewa di modal saat Metode Pembayaran bukan Sewa
  function watchModalLeaseFields() {
    var form = document.getElementById('modalForm');
    if (!form || form.dataset.mjrLeaseBound) return;
    var paySel = form.querySelector("[name='paymentMethod']");
    if (!paySel) return;

    form.dataset.mjrLeaseBound = '1';
    var dateInputs = Array.prototype.slice.call(form.querySelectorAll('input[type="date"]'));

    function syncDates() {
      var isRent = String(paySel.value || '').toLowerCase().indexOf('sewa') !== -1;
      dateInputs.forEach(function (inp) {
        var wrap = inp.closest('.field');
        if (wrap) wrap.classList.toggle('hidden', !isRent);
        if (!isRent) inp.value = '';
      });
    }

    paySel.addEventListener('change', syncDates);
    syncDates();
  }

  setInterval(function () {
    injectSwitchBar();
    filterKanbanCards();
    watchModalLeaseFields();
  }, 500);
  function fixTableTitleClip() {
    var box = document.getElementById('propBox');
    if (!box) return;
    box.querySelectorAll('table th, table td, table td *').forEach(function (el) {
      var st = window.getComputedStyle(el);
      if (st.textOverflow === 'ellipsis' || st.overflow === 'hidden' || st.whiteSpace === 'nowrap') {
        el.style.setProperty('overflow', 'visible', 'important');
        el.style.setProperty('text-overflow', 'clip', 'important');
        el.style.setProperty('white-space', 'normal', 'important');
        el.style.setProperty('max-width', 'none', 'important');
      }
    });
  }
  var prevTick = setInterval(fixTableTitleClip, 800);
})();
