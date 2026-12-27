(function () {
  var KEY = 'mjr_crm_data_v4';
  var LOCAL_ONLY_KEY = 'mjr_crm_local_only_v1';

  function getTodayStr() {
    var d = new Date();
    var yyyy = d.getFullYear();
    var mm = String(d.getMonth() + 1).padStart(2, '0');
    var dd = String(d.getDate()).padStart(2, '0');
    return yyyy + '-' + mm + '-' + dd;
  }

  var TODAY_STR = getTodayStr();

  var DEFAULT_SCHEMAS = {
    owner: [
      { key: 'name', label: 'Nama Pemilik', type: 'text', required: true, system: true },
      { key: 'phone', label: 'No. WhatsApp', type: 'text', required: true, system: true },
      { key: 'leadSource', label: 'Asal Lead', type: 'select', options: ['FSBO', 'Teman', 'Threads', 'Instagram', 'Facebook', 'None'], required: true, system: true },
      { key: 'status', label: 'Status', type: 'select', options: ['Jual', 'Sewa'], required: true, system: true },
      { key: 'role', label: 'Peran', type: 'select', options: ['Pemilik Langsung', 'Kuasa Jual', 'Developer'], required: true, system: true },
      { key: 'commission', label: 'Komisi (%)', type: 'number', required: false, system: true },
      { key: 'contract', label: 'Kontrak', type: 'select', options: ['Exclusive Listing', 'Open Listing'], required: true, system: true },
      { key: 'notes', label: 'Catatan', type: 'textarea', required: false, system: true }
    ],
    buyer: [
      { key: 'name', label: 'Nama Leads', type: 'text', required: true, system: true },
      { key: 'phone', label: 'No. WA', type: 'text', required: true, system: true },
      { key: 'leadSource', label: 'Asal Lead', type: 'select', options: ['Instagram', 'Facebook', 'Rumah123', 'Pin Home', 'TikTok', 'Threads', 'FSBO'], required: true, system: true },
      { key: 'propertyType', label: 'Cari Property', type: 'select', options: ['Rumah', 'Rumah Kost', 'Ruko', 'Tanah', 'Apartemen', 'Gudang', 'Hotel'], required: true, system: true },
      { key: 'seekMode', label: 'Cari', type: 'select', options: ['Beli', 'Sewa'], required: true, system: true },
      { key: 'preferredCity', label: 'Area / Kota Incaran', type: 'text', required: false, system: true },
      { key: 'entryDate', label: 'Tanggal Masuk', type: 'date', required: false, system: true },
      { key: 'lastFollowUpDate', label: 'Terakhir FU', type: 'date', required: false, system: true },
      { key: 'nextTask', label: 'Task / Rencana FU Berikutnya', type: 'text', required: false, system: true },
      { key: 'followUpDate', label: 'Tanggal Task / FU Berikutnya', type: 'date', required: false, system: true },
      { key: 'status', label: 'Status', type: 'select', options: ['Baru', 'Dihubungi', 'Survei', 'Negosiasi', 'Deal', 'No Respon', 'Batal'], required: true, system: true },
      { key: 'matchStatus', label: 'Status Kecocokan Unit', type: 'select', options: ['Menunggu Listing Cocok', 'Sudah Ada Unit Cocok', 'Siap Survei', 'Perlu Revisi Budget/Area'], required: false, system: true },
      { key: 'budget', label: 'Budget (Rp)', type: 'price', required: false, system: true },
      { key: 'minLandArea', label: 'Luas Tanah Min (m²)', type: 'number', required: false, system: true },
      { key: 'minBedrooms', label: 'Kamar Tidur Min', type: 'number', required: false, system: true },
      { key: 'facing', label: 'Arah Hadap Dicari', type: 'select', options: ['Bebas / Semua Arah', 'Utara', 'Timur', 'Selatan', 'Barat', 'Timur Laut', 'Tenggara', 'Barat Daya', 'Barat Laut'], required: false, system: true },
      { key: 'floors', label: 'Jumlah Lantai Dicari', type: 'select', options: ['Bebas', '1 Lantai', '2 Lantai', '3 Lantai', '3+ Lantai'], required: false, system: true },
      { key: 'need', label: 'Kriteria Tambahan / Catatan', type: 'textarea', required: false, system: true }
    ],
    property: [
      { key: 'title', label: 'Judul Properti', type: 'text', required: true, system: true },
      { key: 'type', label: 'Tipe Properti', type: 'select', options: ['Rumah', 'Rumah Kost', 'Ruko', 'Tanah', 'Apartemen', 'Gudang', 'Hotel'], required: true, system: true },
      { key: 'propertyStatus', label: 'Status Property', type: 'select', options: ['Jual', 'Sewa', 'Jual & Sewa'], required: true, system: true },
      { key: 'urgency', label: 'Urgensi', type: 'select', options: ['Butuh Cepat (BU)', 'Harga Pasar', 'Overprice'], required: true, system: true },
      { key: 'availability', label: 'Ketersediaan Unit', type: 'select', options: ['Tersedia', 'Terjual / Tersewa'], required: true, system: true },
      { key: 'sourceType', label: 'Sumber Listing', type: 'select', options: ['Listing Sendiri', 'Co-Broke Agent Lain'], required: true, system: true },
      { key: 'coAgentName', label: 'Nama & WA Agent Rekanan', type: 'text', required: false, system: true },
      { key: 'city', label: 'Kota / Kabupaten', type: 'text', required: true, system: true },
      { key: 'district', label: 'Kecamatan', type: 'text', required: false, system: true },
      { key: 'address', label: 'Alamat Lengkap', type: 'textarea', required: true, system: true },
      { key: 'price', label: 'Harga Jual (Rp)', type: 'price', required: false, system: true },
      { key: 'rentPrice', label: 'Harga Sewa / Tahun (Rp)', type: 'price', required: false, system: true },
      { key: 'landArea', label: 'Luas Tanah (m²)', type: 'number', required: false, system: true },
      { key: 'buildingArea', label: 'Luas Bangunan (m²)', type: 'number', required: false, system: true },
      { key: 'bedrooms', label: 'Kamar Tidur', type: 'number', required: false, system: true },
      { key: 'bathrooms', label: 'Kamar Mandi', type: 'number', required: false, system: true },
      { key: 'specs', label: 'Spesifikasi Lengkap', type: 'textarea', required: false, system: true },
      { key: 'ownerId', label: 'Pemilik Properti', type: 'owner_select', required: false, system: true }
    ],
    deal: [
      { key: 'title', label: 'Nama Transaksi', type: 'text', required: true, system: true },
      { key: 'buyerId', label: 'Leads', type: 'buyer_select', required: true, system: true },
      { key: 'propertyId', label: 'Properti', type: 'property_select', required: true, system: true },
      { key: 'value', label: 'Nilai Deal (Rp)', type: 'price', required: true, system: true },
      { key: 'commissionPct', label: 'Komisi (%)', type: 'number', required: true, system: true },
      { key: 'stage', label: 'Tahap Pipeline', type: 'select', options: ['Prospek Baru', 'Survei Lokasi', 'Negosiasi / NUP', 'Proses KPR / Akad', 'Closing'], required: true, system: true }
    ]
  };

  var initData = {
    schemas: JSON.parse(JSON.stringify(DEFAULT_SCHEMAS)),
    owners: [
      { id: 'o1', name: 'H. Hendra Wijaya', phone: '6281234567801', leadSource: 'FSBO', status: 'Jual', role: 'Pemilik Langsung', commission: 3, contract: 'Exclusive Listing', notes: 'SHM on hand.' }
    ],
    coAgents: [],
    buyers: [
      { id: 'b1', name: 'Budi Santoso', phone: '6281298765401', leadSource: 'Rumah123', propertyType: 'Rumah', seekMode: 'Beli', preferredCity: 'Kota Malang', entryDate: TODAY_STR, lastFollowUpDate: TODAY_STR, nextTask: 'Konfirmasi jam survei', followUpDate: TODAY_STR, need: '3 KT area Kota Malang', budget: 1500000000, status: 'Survei', matchStatus: 'Siap Survei', touchpoints: [] }
    ],
    properties: [
      { id: 'p1', title: 'Rumah Minimalis Ijen', city: 'Kota Malang', district: 'Klojen', address: 'Jl. Ijen Blok A-12', type: 'Rumah', propertyStatus: 'Jual', urgency: 'Butuh Cepat (BU)', availability: 'Tersedia', sourceType: 'Listing Sendiri', price: 1450000000, landArea: 120, buildingArea: 95, bedrooms: 3, bathrooms: 2, specs: 'LT 120 / LB 95, 3 KT, 2 KM', ownerId: 'o1' }
    ],
    deals: [],
    activities: []
  };

  function byId(id) { return document.getElementById(id); }
  function setHtml(id, html) { var el = byId(id); if (el) el.innerHTML = html; }
  function getVal(id) { var el = byId(id); return el ? el.value : ''; }

  var db = JSON.parse(JSON.stringify(initData));
  try {
    var saved = window.localStorage.getItem(KEY) || window.localStorage.getItem('mjr_crm_data_v3');
    if (saved) {
      var parsed = JSON.parse(saved);
      if (parsed && typeof parsed === 'object') {
        db = Object.assign(JSON.parse(JSON.stringify(initData)), parsed);
        if (!db.schemas || typeof db.schemas !== 'object') db.schemas = JSON.parse(JSON.stringify(DEFAULT_SCHEMAS));
      }
    }
  } catch (err) {}

  function cleanDb() {
    function toList(v) {
      var arr = Array.isArray(v) ? v : (v && typeof v === 'object' ? Object.keys(v).map(function (k) { return v[k]; }) : []);
      return arr.filter(function (x) { return x && typeof x === 'object'; });
    }
    ['owners', 'coAgents', 'buyers', 'properties', 'deals', 'activities'].forEach(function (k) { db[k] = toList(db[k]); });
  }

  function esc(str) {
    return String(str === undefined || str === null ? '' : str)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/'/g, '&#39;').replace(/"/g, '&quot;');
  }

  function rp(n) {
    if (n === '' || n === null || n === undefined) return '-';
    return 'Rp ' + Number(n || 0).toLocaleString('id-ID');
  }

  function formatThousands(val) {
    var digits = String(val || '').replace(/[^0-9]/g, '');
    if (!digits) return '';
    return digits.replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  }

  function parsePrice(val) {
    var digits = String(val || '').replace(/[^0-9]/g, '');
    return digits ? Number(digits) : 0;
  }

  function normalizeWaPhone(phone) {
    var num = String(phone || '').replace(/[^0-9]/g, '');
    if (!num) return '';
    if (num.indexOf('0062') === 0) num = '62' + num.slice(4);
    else if (num.charAt(0) === '0') num = '62' + num.slice(1);
    else if (num.charAt(0) === '8') num = '62' + num;
    return num;
  }

  function waUrl(phone, text) {
    var num = normalizeWaPhone(phone);
    if (!num) return '#';
    return 'https://wa.me/' + num + '?text=' + encodeURIComponent(String(text || ''));
  }

  function addActivity(msg) {
    db.activities.unshift({ id: 'a' + Date.now(), text: msg, time: 'Baru saja' });
    if (db.activities.length > 50) db.activities = db.activities.slice(0, 50);
  }

  var qText = '';
  var cloudEnabled = false;
  var cloudUser = null;
  var cloudUnsub = null;
  var isApplyingRemote = false;
  var localOnlyMode = false;
  try {
    if (window.sessionStorage && window.sessionStorage.getItem(LOCAL_ONLY_KEY) === '1') localOnlyMode = true;
  } catch (e) {}
  var firestoreDb = null;

  function setCloudStatus(title, desc, isWarn) {
    var tEl = byId('appStatusTitle');
    var dEl = byId('appStatusDesc');
    var box = byId('appStatus');
    if (tEl) tEl.textContent = title;
    if (dEl) dEl.textContent = desc;
    if (box) {
      box.style.background = isWarn ? '#fffbeb' : '#ecfdf5';
      box.style.borderColor = isWarn ? '#fde68a' : '#a7f3d0';
      box.style.color = isWarn ? '#92400e' : '#065f46';
    }
  }

  function pushToCloud() {
    if (!cloudEnabled || !cloudUser || isApplyingRemote || !firestoreDb) return;
    firestoreDb.collection('mjr_workspaces').doc(cloudUser.uid).set({
      data: JSON.parse(JSON.stringify(db)),
      updatedAt: new Date().toISOString(),
      ownerEmail: cloudUser.email || ''
    }, { merge: true }).then(function () {
      setCloudStatus('Cloud Tersinkron', 'Akun: ' + (cloudUser.email || 'Aktif'), false);
    }).catch(function (err) {
      setCloudStatus('Gagal Simpan Cloud', (err && err.message) ? err.message : 'Cek koneksi/rules', true);
    });
  }

  function saveDb() {
    try { window.localStorage.setItem(KEY, JSON.stringify(db)); } catch (err) {}
    render();
    if (cloudEnabled && cloudUser && !isApplyingRemote) pushToCloud();
  }

  var undoTimer = null;
  function showToast(msg, onUndo, btnLabel) {
    var box = byId('mjrToast');
    if (!box && document.body) {
      box = document.createElement('div');
      box.id = 'mjrToast';
      box.style.cssText = 'position:fixed;bottom:18px;left:50%;transform:translateX(-50%);background:#0f172a;color:#fff;padding:10px 14px;border-radius:10px;font-size:13px;display:flex;align-items:center;gap:12px;z-index:9999;box-shadow:0 10px 25px rgba(0,0,0,0.22);max-width:92vw;';
      document.body.appendChild(box);
    }
    if (!box) return;
    box.innerHTML = '<span>' + esc(msg) + '</span>' +
      (onUndo ? "<button type='button' id='mjrToastUndo' style='background:#10b981;color:#fff;border:none;padding:6px 10px;border-radius:6px;font-weight:700;cursor:pointer;white-space:nowrap;'>" + esc(btnLabel || 'Urungkan') + '</button>' : '');
    box.classList.remove('hidden');
    if (undoTimer) clearTimeout(undoTimer);
    if (onUndo && byId('mjrToastUndo')) {
      byId('mjrToastUndo').onclick = function () {
        onUndo();
        box.classList.add('hidden');
        if (undoTimer) clearTimeout(undoTimer);
      };
    }
    undoTimer = setTimeout(function () { box.classList.add('hidden'); }, 8000);
  }

  function getFollowUpBadge(buyer) {
    var closed = ['Deal', 'Batal', 'No Respon'].indexOf(buyer.status) !== -1;
    if (closed || !buyer.followUpDate) return { code: 'none', html: '' };
    if (buyer.followUpDate < TODAY_STR) return { code: 'overdue', html: "<span class='tag tag-red'>Lewat Jadwal</span>" };
    if (buyer.followUpDate === TODAY_STR) return { code: 'today', html: "<span class='tag tag-amber'>Task Hari Ini</span>" };
    return { code: 'upcoming', html: "<span class='tag tag-blue'>Terjadwal</span>" };
  }

  function isStaleLead(buyer) {
    if (!buyer) return false;
    var closed = ['Deal', 'Batal', 'No Respon'].indexOf(buyer.status) !== -1;
    if (closed) return false;
    var refDate = buyer.lastFollowUpDate || buyer.entryDate;
    if (!refDate) return false;
    var t = new Date(refDate + 'T00:00:00').getTime();
    if (isNaN(t)) return false;
    return Math.floor((Date.now() - t) / 86400000) > 7;
  }

  function setTab(name) {
    document.querySelectorAll('.tab-panel').forEach(function (p) { p.classList.add('hidden'); });
    var target = byId('tab-' + name);
    if (target) target.classList.remove('hidden');
    document.querySelectorAll('.nav-btn').forEach(function (btn) {
      btn.classList.toggle('active', btn.getAttribute('data-tab') === name);
    });
    if (name === 'matchmaker') renderMatchmakerTab();
  }

  function formatPropPriceSummary(p) {
    var st = p.propertyStatus || 'Jual';
    var saleP = Number(p.price || 0);
    var rentP = Number(p.rentPrice || 0);
    if (st === 'Jual & Sewa') {
      var parts = [];
      if (saleP > 0) parts.push('Jual: ' + rp(saleP));
      if (rentP > 0) parts.push('Sewa: ' + rp(rentP) + '/thn');
      return parts.length ? parts.join(' • ') : rp(0);
    }
    if (st === 'Sewa') return rp(rentP > 0 ? rentP : saleP) + (rentP > 0 ? '/thn' : '');
    return rp(saleP > 0 ? saleP : rentP);
  }

  function renderMatchmakerTab() {
    var sumBox = byId('mmSummaryCard');
    var resBox = byId('mmResultsBox');
    if (!sumBox || !resBox) return;
    sumBox.innerHTML = '<b>Matchmaker Aktif</b> — ' + db.buyers.length + ' Leads &bull; ' + db.properties.length + ' Unit.';
    resBox.innerHTML = db.buyers.map(function (b) {
      var matches = db.properties.filter(function (p) {
        if ((p.availability || 'Tersedia') !== 'Tersedia') return false;
        if (b.propertyType && p.type && b.propertyType !== p.type) return false;
        if (b.budget > 0 && Number(p.price || 0) > Number(b.budget) * 1.15) return false;
        return true;
      });
      return "<div class='card' style='margin-bottom:10px;'><b>" + esc(b.name) + "</b> (" + esc(b.propertyType || 'Rumah') + " • Budget " + rp(b.budget) + ")<div style='font-size:12px;color:#475569;margin-top:4px;'>" +
        (matches.length ? matches.map(function (m) { return '• ' + esc(m.title) + ' (' + formatPropPriceSummary(m) + ')'; }).join('<br>') : 'Belum ada unit cocok.') +
        "</div></div>";
    }).join('');
  }

  function render() {
    cleanDb();
    var q = qText.toLowerCase();

    // KPI & Leads Summary
    var dueLeads = db.buyers.filter(function (b) {
      var st = getFollowUpBadge(b).code;
      return st === 'overdue' || st === 'today';
    });
    var staleLeads = db.buyers.filter(isStaleLead);

    var fuNavBadge = byId('fuNavBadge');
    if (fuNavBadge) {
      fuNavBadge.textContent = dueLeads.length;
      fuNavBadge.classList.toggle('hidden', dueLeads.length === 0);
    }

    setHtml('kpiBox',
      "<div class='card'><div style='font-size:12px;color:#64748b;'>Total Leads</div><div style='font-size:18px;font-weight:700;margin-top:4px;'>" + db.buyers.length + '</div></div>' +
      "<div class='card'><div style='font-size:12px;color:#64748b;'>Stale (&gt;7 hari)</div><div style='font-size:18px;font-weight:700;color:#b45309;margin-top:4px;'>" + staleLeads.length + '</div></div>' +
      "<div class='card'><div style='font-size:12px;color:#64748b;'>Inventaris Unit</div><div style='font-size:18px;font-weight:700;color:#059669;margin-top:4px;'>" + db.properties.length + '</div></div>' +
      "<div class='card'><div style='font-size:12px;color:#64748b;'>Pemilik Property</div><div style='font-size:18px;font-weight:700;margin-top:4px;'>" + db.owners.length + '</div></div>'
    );

    // Dashboard FU Box
    if (byId('fuDashBox')) {
      setHtml('fuDashBox', dueLeads.length ? dueLeads.map(function (b) {
        var badge = getFollowUpBadge(b);
        return "<div style='padding:8px;border:1px solid #e2e8f0;border-radius:8px;margin-bottom:6px;display:flex;justify-content:space-between;align-items:center;gap:8px;'>" +
          '<div><b>' + esc(b.name) + '</b> ' + badge.html + "<div style='font-size:11px;color:#64748b;'>Jadwal: " + esc(b.followUpDate) + '</div></div>' +
          "<div class='act-group'>" +
            "<button type='button' class='btn-sm btn-edit' data-done-fu='" + esc(b.id) + "'>Selesai FU</button>" +
            "<button type='button' class='btn-sm' data-touchpoint-buyer='" + esc(b.id) + "'>Log Kontak</button>" +
            "<a class='btn-wa' target='_blank' rel='noopener' href='" + waUrl(b.phone, 'Halo ' + b.name + ', saya dari MalangJualRumah.') + "'>WA</a>" +
          '</div></div>';
      }).join('') : "<div style='color:#94a3b8;font-size:13px;'>Semua jadwal follow up aman hari ini.</div>");
    }

    // Dashboard Activity
    if (byId('actBox')) {
      setHtml('actBox', db.activities.slice(0, 6).map(function (a) {
        return "<div style='padding:8px;border:1px solid #e2e8f0;border-radius:8px;margin-bottom:6px;font-size:13px;'>" + esc(a.text) + " <span style='color:#94a3b8;font-size:11px;'>(" + esc(a.time) + ')</span></div>';
      }).join(''));
    }

    // Leads Table
    if (byId('buyerBody')) {
      var fLeadFu = getVal('fLeadFu');
      var fLeadStatus = getVal('fLeadStatus');
      var fLeadMatch = getVal('fLeadMatch');
      var fLeadType = getVal('fLeadType');
      var fLeadArea = getVal('fLeadArea').trim().toLowerCase();

      var filteredBuyers = db.buyers.filter(function (b) {
        if (q && JSON.stringify(b).toLowerCase().indexOf(q) === -1) return false;
        if (fLeadStatus && b.status !== fLeadStatus) return false;
        if (fLeadMatch && (b.matchStatus || '') !== fLeadMatch) return false;
        if (fLeadType && (b.propertyType || '') !== fLeadType) return false;
        if (fLeadArea && [b.preferredCity || '', b.need || ''].join(' ').toLowerCase().indexOf(fLeadArea) === -1) return false;
        if (fLeadFu) {
          var code = getFollowUpBadge(b).code;
          if (fLeadFu === 'due' && code !== 'overdue' && code !== 'today') return false;
          if (fLeadFu === 'overdue' && code !== 'overdue') return false;
          if (fLeadFu === 'today' && code !== 'today') return false;
          if (fLeadFu === 'upcoming' && code !== 'upcoming') return false;
        }
        return true;
      });

      setHtml('buyerBody', filteredBuyers.map(function (b) {
        var fuBadge = getFollowUpBadge(b);
        var closed = ['Deal', 'Batal', 'No Respon'].indexOf(b.status) !== -1;
        var fuBtn = !closed ? "<button type='button' class='btn-sm btn-edit' data-done-fu='" + esc(b.id) + "'>Selesai FU</button>" : '';
        return '<tr>' +
          '<td><b>' + esc(b.name) + "</b><div style='font-size:12px;color:#64748b;'>" + esc(b.phone) + '</div></td>' +
          '<td><b>' + esc((b.seekMode || 'Beli') + ' ' + (b.propertyType || 'Rumah')) + '</b><div>' + esc(b.preferredCity || '-') + '</div><div>' + rp(b.budget) + '</div></td>' +
          "<td style='font-size:12px;'>" + esc(b.followUpDate || '-') + ' ' + fuBadge.html + '</td>' +
          '<td><b>' + esc(b.status || 'Baru') + '</b></td>' +
          "<td><div class='act-group'>" +
            fuBtn +
            "<button type='button' class='btn-sm' data-touchpoint-buyer='" + esc(b.id) + "'>Log Kontak</button>" +
            "<a class='btn-wa' target='_blank' rel='noopener' href='" + waUrl(b.phone, 'Halo ' + b.name + ', saya dari MalangJualRumah.') + "'>WA</a>" +
            "<button type='button' class='btn-sm btn-edit' data-edit-buyer='" + esc(b.id) + "'>Edit</button>" +
            "<button type='button' class='btn-sm btn-del' data-del-buyer='" + esc(b.id) + "'>Hapus</button>" +
          '</div></td></tr>';
      }).join(''));
    }

    // Properties Grid
    if (byId('propBox')) {
      var filteredProps = db.properties.filter(function (p) {
        if (q && JSON.stringify(p).toLowerCase().indexOf(q) === -1) return false;
        return true;
      });
      setHtml('propBox', filteredProps.length ? filteredProps.map(function (p) {
        var own = db.owners.find(function (o) { return o.id === p.ownerId; });
        return "<div class='card prop-card'>" +
          "<div style='font-size:11px;font-weight:700;color:#047857;'>" + esc(p.type || 'Property') + ' &bull; ' + esc(p.propertyStatus || 'Jual') + '</div>' +
          "<div style='font-weight:800;font-size:16px;margin-top:4px;'>" + esc(p.title) + '</div>' +
          "<div style='font-size:12px;color:#475569;margin-top:4px;'>" + esc([p.district, p.city].filter(Boolean).join(', ')) + '</div>' +
          "<div style='font-weight:800;color:#047857;font-size:15px;margin-top:8px;'>" + formatPropPriceSummary(p) + '</div>' +
          "<div style='font-size:11px;color:#64748b;margin-top:3px;'>" + esc(own ? own.name : (p.coAgentName || '-')) + '</div>' +
          "<div class='act-group' style='margin-top:10px;'>" +
            "<button type='button' class='btn-sm btn-edit' data-edit-prop='" + esc(p.id) + "'>Edit</button>" +
            "<button type='button' class='btn-sm btn-del' data-del-prop='" + esc(p.id) + "'>Hapus</button>" +
          '</div></div>';
      }).join('') : "<div class='card' style='color:#64748b;'>Belum ada data properti.</div>");
    }

    // Owners Table
    if (byId('ownerBody')) {
      setHtml('ownerBody', db.owners.filter(function (o) {
        return JSON.stringify(o).toLowerCase().indexOf(q) !== -1;
      }).map(function (o) {
        return '<tr><td><b>' + esc(o.name) + "</b><div style='font-size:12px;color:#64748b;'>" + esc(o.phone) + '</div></td>' +
          '<td>' + esc(o.status || 'Jual') + ' &bull; ' + esc(o.role || '-') + '</td>' +
          '<td>' + esc(o.commission || 0) + '%</td>' +
          "<td><div class='act-group'>" +
            "<a class='btn-wa' target='_blank' rel='noopener' href='" + waUrl(o.phone, 'Halo ' + o.name) + "'>WA</a>" +
            "<button type='button' class='btn-sm btn-edit' data-edit-owner='" + esc(o.id) + "'>Edit</button>" +
            "<button type='button' class='btn-sm btn-del' data-del-owner='" + esc(o.id) + "'>Hapus</button>" +
          '</div></td></tr>';
      }).join(''));
    }
  }

  function openBuyerModal(buyerId) {
    var existing = buyerId ? db.buyers.find(function (x) { return x.id === buyerId; }) : null;
    var b = existing || {
      id: 'b_' + Date.now(), name: '', phone: '', leadSource: 'Instagram', propertyType: 'Rumah',
      seekMode: 'Beli', preferredCity: 'Kota Malang', entryDate: TODAY_STR, lastFollowUpDate: TODAY_STR,
      nextTask: '', followUpDate: TODAY_STR, status: 'Baru', matchStatus: 'Menunggu Listing Cocok',
      budget: 0, need: '', touchpoints: []
    };
    var bg = byId('modalBg'), t = byId('modalTitle'), wrap = byId('modalBodyWrap');
    if (!bg || !t || !wrap) return;
    t.textContent = existing ? 'Edit Leads - ' + b.name : 'Tambah Leads Baru';

    function opt(arr, val) {
      return arr.map(function (o) {
        return "<option value='" + esc(o) + "'" + (o === val ? ' selected' : '') + '>' + esc(o) + '</option>';
      }).join('');
    }

    wrap.innerHTML =
      "<form id='buyerEditForm'>" +
        "<div class='field'><label>Nama Leads</label><input name='name' required value='" + esc(b.name) + "' /></div>" +
        "<div class='field'><label>No. WA</label><input name='phone' required value='" + esc(b.phone) + "' /></div>" +
        "<div class='field'><label>Asal Lead</label><select name='leadSource'>" + opt(['Instagram', 'Facebook', 'Rumah123', 'Pin Home', 'TikTok', 'Threads', 'FSBO'], b.leadSource) + '</select></div>' +
        "<div class='field'><label>Cari</label><select name='seekMode'>" + opt(['Beli', 'Sewa'], b.seekMode || 'Beli') + '</select></div>' +
        "<div class='field'><label>Tipe Properti</label><select name='propertyType'>" + opt(['Rumah', 'Rumah Kost', 'Ruko', 'Tanah', 'Apartemen', 'Gudang', 'Hotel'], b.propertyType || 'Rumah') + '</select></div>' +
        "<div class='field'><label>Area / Kota Incaran</label><input name='preferredCity' value='" + esc(b.preferredCity || '') + "' /></div>" +
        "<div class='field'><label>Budget (Rp)</label><input name='budget' class='price-input' value='" + esc(formatThousands(b.budget || 0)) + "' /></div>" +
        "<div class='field'><label>Status</label><select name='status'>" + opt(['Baru', 'Dihubungi', 'Survei', 'Negosiasi', 'Deal', 'No Respon', 'Batal'], b.status || 'Baru') + '</select></div>' +
        "<div class='field'><label>Status Kecocokan Unit</label><select name='matchStatus'>" + opt(['Menunggu Listing Cocok', 'Sudah Ada Unit Cocok', 'Siap Survei', 'Perlu Revisi Budget/Area'], b.matchStatus || 'Menunggu Listing Cocok') + '</select></div>' +
        "<div class='field'><label>Tanggal FU Berikutnya</label><input name='followUpDate' type='date' value='" + esc(b.followUpDate || '') + "' /></div>" +
        "<div class='field'><label>Task / Rencana FU</label><input name='nextTask' value='" + esc(b.nextTask || '') + "' /></div>" +
        "<div class='field'><label>Catatan / Kriteria</label><textarea name='need' rows='2'>" + esc(b.need || '') + '</textarea></div>' +
        "<button type='submit' class='btn-primary' style='width:100%;'>Simpan Leads</button>" +
      '</form>';

    var form = byId('buyerEditForm');
    if (form) {
      var priceInp = form.querySelector('.price-input');
      if (priceInp) priceInp.addEventListener('input', function () { this.value = formatThousands(this.value); });
      form.onsubmit = function (e) {
        e.preventDefault();
        var fd = new FormData(form);
        var updated = Object.assign({}, b, {
          name: String(fd.get('name') || '').trim(),
          phone: String(fd.get('phone') || '').trim(),
          leadSource: String(fd.get('leadSource') || 'Instagram'),
          seekMode: String(fd.get('seekMode') || 'Beli'),
          propertyType: String(fd.get('propertyType') || 'Rumah'),
          preferredCity: String(fd.get('preferredCity') || '').trim(),
          budget: parsePrice(fd.get('budget')),
          status: String(fd.get('status') || 'Baru'),
          matchStatus: String(fd.get('matchStatus') || 'Menunggu Listing Cocok'),
          followUpDate: String(fd.get('followUpDate') || ''),
          nextTask: String(fd.get('nextTask') || '').trim(),
          need: String(fd.get('need') || '').trim()
        });
        if (existing) {
          var idx = db.buyers.findIndex(function (x) { return x.id === buyerId; });
          if (idx !== -1) db.buyers[idx] = updated;
        } else {
          db.buyers.unshift(updated);
          addActivity('Leads baru ditambahkan: ' + updated.name);
        }
        bg.classList.add('hidden');
        saveDb();
        showToast('Leads "' + updated.name + '" tersimpan.');
      };
    }
    bg.classList.remove('hidden');
  }

  function openPropertyModal(propId) {
    var existing = propId ? db.properties.find(function (x) { return x.id === propId; }) : null;
    var p = existing || {
      id: 'p_' + Date.now(), title: '', type: 'Rumah', propertyStatus: 'Jual',
      urgency: 'Harga Pasar', availability: 'Tersedia', sourceType: 'Listing Sendiri',
      city: 'Kota Malang', district: '', address: '', price: 0, rentPrice: 0,
      landArea: 0, buildingArea: 0, bedrooms: 0, bathrooms: 0, specs: '', ownerId: ''
    };
    var bg = byId('modalBg'), t = byId('modalTitle'), wrap = byId('modalBodyWrap');
    if (!bg || !t || !wrap) return;
    t.textContent = existing ? 'Edit Properti - ' + p.title : 'Tambah Properti Baru';

    function opt(arr, val) {
      return arr.map(function (o) {
        return "<option value='" + esc(o) + "'" + (o === val ? ' selected' : '') + '>' + esc(o) + '</option>';
      }).join('');
    }
    var ownerOpts = "<option value=''>-- Pilih Pemilik --</option>" + db.owners.map(function (o) {
      return "<option value='" + esc(o.id) + "'" + (o.id === p.ownerId ? ' selected' : '') + '>' + esc(o.name) + '</option>';
    }).join('');

    wrap.innerHTML =
      "<form id='propEditForm'>" +
        "<div class='field'><label>Judul Properti</label><input name='title' required value='" + esc(p.title) + "' /></div>" +
        "<div class='field'><label>Tipe Properti</label><select name='type'>" + opt(['Rumah', 'Rumah Kost', 'Ruko', 'Tanah', 'Apartemen', 'Gudang', 'Hotel'], p.type || 'Rumah') + '</select></div>' +
        "<div class='field'><label>Status</label><select name='propertyStatus'>" + opt(['Jual', 'Sewa', 'Jual & Sewa'], p.propertyStatus || 'Jual') + '</select></div>' +
        "<div class='field'><label>Urgensi</label><select name='urgency'>" + opt(['Butuh Cepat (BU)', 'Harga Pasar', 'Overprice'], p.urgency || 'Harga Pasar') + '</select></div>' +
        "<div class='field'><label>Kota / Kabupaten</label><input name='city' value='" + esc(p.city || '') + "' /></div>" +
        "<div class='field'><label>Kecamatan</label><input name='district' value='" + esc(p.district || '') + "' /></div>" +
        "<div class='field'><label>Harga Jual (Rp)</label><input name='price' class='price-input' value='" + esc(formatThousands(p.price || 0)) + "' /></div>" +
        "<div class='field'><label>Harga Sewa / Tahun (Rp)</label><input name='rentPrice' class='price-input' value='" + esc(formatThousands(p.rentPrice || 0)) + "' /></div>" +
        "<div class='field'><label>Pemilik</label><select name='ownerId'>" + ownerOpts + '</select></div>' +
        "<div class='field'><label>Spesifikasi</label><textarea name='specs' rows='2'>" + esc(p.specs || '') + '</textarea></div>' +
        "<button type='submit' class='btn-primary' style='width:100%;'>Simpan Properti</button>" +
      '</form>';

    var form = byId('propEditForm');
    if (form) {
      form.querySelectorAll('.price-input').forEach(function (inp) {
        inp.addEventListener('input', function () { this.value = formatThousands(this.value); });
      });
      form.onsubmit = function (e) {
        e.preventDefault();
        var fd = new FormData(form);
        var updated = Object.assign({}, p, {
          title: String(fd.get('title') || '').trim(),
          type: String(fd.get('type') || 'Rumah'),
          propertyStatus: String(fd.get('propertyStatus') || 'Jual'),
          urgency: String(fd.get('urgency') || 'Harga Pasar'),
          city: String(fd.get('city') || '').trim(),
          district: String(fd.get('district') || '').trim(),
          price: parsePrice(fd.get('price')),
          rentPrice: parsePrice(fd.get('rentPrice')),
          ownerId: String(fd.get('ownerId') || ''),
          specs: String(fd.get('specs') || '').trim()
        });
        if (existing) {
          var idx = db.properties.findIndex(function (x) { return x.id === propId; });
          if (idx !== -1) db.properties[idx] = updated;
        } else {
          db.properties.unshift(updated);
          addActivity('Unit baru ditambahkan: ' + updated.title);
        }
        bg.classList.add('hidden');
        saveDb();
        showToast('Properti "' + updated.title + '" tersimpan.');
      };
    }
    bg.classList.remove('hidden');
  }

  function openOwnerModal(ownerId) {
    var existing = ownerId ? db.owners.find(function (x) { return x.id === ownerId; }) : null;
    var o = existing || {
      id: 'o_' + Date.now(), name: '', phone: '', leadSource: 'FSBO', status: 'Jual',
      role: 'Pemilik Langsung', commission: 2.5, contract: 'Open Listing', notes: ''
    };
    var bg = byId('modalBg'), t = byId('modalTitle'), wrap = byId('modalBodyWrap');
    if (!bg || !t || !wrap) return;
    t.textContent = existing ? 'Edit Pemilik - ' + o.name : 'Tambah Pemilik Baru';

    wrap.innerHTML =
      "<form id='ownerEditForm'>" +
        "<div class='field'><label>Nama Pemilik</label><input name='name' required value='" + esc(o.name) + "' /></div>" +
        "<div class='field'><label>No. WhatsApp</label><input name='phone' required value='" + esc(o.phone) + "' /></div>" +
        "<div class='field'><label>Komisi (%)</label><input name='commission' type='number' step='0.1' value='" + esc(o.commission || 2.5) + "' /></div>" +
        "<div class='field'><label>Catatan</label><textarea name='notes' rows='2'>" + esc(o.notes || '') + '</textarea></div>' +
        "<button type='submit' class='btn-primary' style='width:100%;'>Simpan Pemilik</button>" +
      '</form>';

    var form = byId('ownerEditForm');
    if (form) {
      form.onsubmit = function (e) {
        e.preventDefault();
        var fd = new FormData(form);
        var updated = Object.assign({}, o, {
          name: String(fd.get('name') || '').trim(),
          phone: String(fd.get('phone') || '').trim(),
          commission: Number(fd.get('commission') || 0),
          notes: String(fd.get('notes') || '').trim()
        });
        if (existing) {
          var idx = db.owners.findIndex(function (x) { return x.id === ownerId; });
          if (idx !== -1) db.owners[idx] = updated;
        } else {
          db.owners.unshift(updated);
          addActivity('Pemilik baru ditambahkan: ' + updated.name);
        }
        bg.classList.add('hidden');
        saveDb();
        showToast('Pemilik "' + updated.name + '" tersimpan.');
      };
    }
    bg.classList.remove('hidden');
  }

  function openTouchpointModal(buyerId) {
    var b = db.buyers.find(function (x) { return x.id === buyerId; });
    if (!b) return;
    if (!Array.isArray(b.touchpoints)) b.touchpoints = [];
    var bg = byId('modalBg'), t = byId('modalTitle'), wrap = byId('modalBodyWrap');
    if (!bg || !t || !wrap) return;
    t.textContent = 'Riwayat Interaksi (Touchpoint) - ' + b.name;

    wrap.innerHTML =
      "<form id='tpForm' style='margin-bottom:12px;padding-bottom:12px;border-bottom:1px solid #e2e8f0;'>" +
        "<div class='field'><label>Tanggal</label><input name='date' type='date' required value='" + esc(TODAY_STR) + "' /></div>" +
        "<div class='field'><label>Ringkasan Interaksi</label><textarea name='notes' rows='2' required></textarea></div>" +
        "<button type='submit' class='btn-primary' style='width:100%;'>+ Simpan Catatan Interaksi</button></form>" +
      "<div style='max-height:240px;overflow-y:auto;'>" +
        (b.touchpoints.length ? b.touchpoints.map(function (tp) {
          return "<div style='padding:8px;border:1px solid #e2e8f0;border-radius:8px;margin-bottom:6px;font-size:12px;'><b>" + esc(tp.date || '-') + '</b>: ' + esc(tp.notes || '') + '</div>';
        }).join('') : "<div style='color:#64748b;font-size:12px;'>Belum ada catatan.</div>") +
      '</div>';

    var tpForm = byId('tpForm');
    if (tpForm) {
      tpForm.onsubmit = function (e) {
        e.preventDefault();
        var dt = tpForm.querySelector("[name='date']").value || TODAY_STR;
        var nt = tpForm.querySelector("[name='notes']").value.trim();
        if (!nt) return;
        b.touchpoints.unshift({ id: 'tp_' + Date.now(), date: dt, channel: 'WhatsApp', outcome: 'Tercatat', notes: nt });
        b.lastFollowUpDate = dt;
        if (b.status === 'Baru') b.status = 'Dihubungi';
        addActivity('Log interaksi untuk ' + b.name + '.');
        bg.classList.add('hidden');
        saveDb();
      };
    }
    bg.classList.remove('hidden');
  }

  // Global Click Delegation (Semua tombol ditangani di sini)
  document.addEventListener('click', function (e) {
    var target = e.target;
    if (!target || !target.closest) return;

    var tabBtn = target.closest('[data-tab]');
    if (tabBtn) { setTab(tabBtn.getAttribute('data-tab')); return; }

    var addBuyerBtn = target.closest('[data-add-buyer], #addBuyerBtn, #btnAddBuyer, #openAddBuyerModal');
    if (addBuyerBtn) { openBuyerModal(null); return; }

    var editBuyerBtn = target.closest('[data-edit-buyer]');
    if (editBuyerBtn) { openBuyerModal(editBuyerBtn.getAttribute('data-edit-buyer')); return; }

    var delBuyerBtn = target.closest('[data-del-buyer]');
    if (delBuyerBtn) {
      var id = delBuyerBtn.getAttribute('data-del-buyer');
      var idx = db.buyers.findIndex(function (x) { return x.id === id; });
      if (idx === -1) return;
      var removed = db.buyers.splice(idx, 1)[0];
      saveDb();
      showToast('Leads "' + removed.name + '" dihapus.', function () {
        db.buyers.splice(idx, 0, removed);
        saveDb();
      }, 'Urungkan');
      return;
    }

    var addPropBtn = target.closest('[data-add-prop], #addPropBtn, #btnAddProp, #openAddPropModal');
    if (addPropBtn) { openPropertyModal(null); return; }

    var editPropBtn = target.closest('[data-edit-prop]');
    if (editPropBtn) { openPropertyModal(editPropBtn.getAttribute('data-edit-prop')); return; }

    var delPropBtn = target.closest('[data-del-prop]');
    if (delPropBtn) {
      var pid = delPropBtn.getAttribute('data-del-prop');
      var pidx = db.properties.findIndex(function (x) { return x.id === pid; });
      if (pidx === -1) return;
      var remProp = db.properties.splice(pidx, 1)[0];
      saveDb();
      showToast('Properti "' + remProp.title + '" dihapus.', function () {
        db.properties.splice(pidx, 0, remProp);
        saveDb();
      }, 'Urungkan');
      return;
    }

    var addOwnerBtn = target.closest('[data-add-owner], #addOwnerBtn, #btnAddOwner, #openAddOwnerModal');
    if (addOwnerBtn) { openOwnerModal(null); return; }

    var editOwnerBtn = target.closest('[data-edit-owner]');
    if (editOwnerBtn) { openOwnerModal(editOwnerBtn.getAttribute('data-edit-owner')); return; }

    var delOwnerBtn = target.closest('[data-del-owner]');
    if (delOwnerBtn) {
      var oid = delOwnerBtn.getAttribute('data-del-owner');
      var oidx = db.owners.findIndex(function (x) { return x.id === oid; });
      if (oidx === -1) return;
      var remOwn = db.owners.splice(oidx, 1)[0];
      saveDb();
      showToast('Pemilik "' + remOwn.name + '" dihapus.', function () {
        db.owners.splice(oidx, 0, remOwn);
        saveDb();
      }, 'Urungkan');
      return;
    }

    var doneFuBtn = target.closest('[data-done-fu]');
    if (doneFuBtn) {
      var bId = doneFuBtn.getAttribute('data-done-fu');
      var lead = db.buyers.find(function (x) { return x.id === bId; });
      if (!lead) return;
      var prevLast = lead.lastFollowUpDate;
      var prevNext = lead.followUpDate;
      var prevStatus = lead.status;
      lead.lastFollowUpDate = TODAY_STR;
      if (lead.status === 'Baru') lead.status = 'Dihubungi';
      lead.followUpDate = new Date(Date.now() + 3 * 86400000).toISOString().slice(0, 10);
      addActivity('Selesai FU: ' + lead.name);
      saveDb();
      showToast('FU ' + lead.name + ' selesai (jadwal berikut +3 hari).', function () {
        lead.lastFollowUpDate = prevLast;
        lead.followUpDate = prevNext;
        lead.status = prevStatus;
        saveDb();
      }, 'Urungkan');
      return;
    }

    var tpBtn = target.closest('[data-touchpoint-buyer]');
    if (tpBtn) { openTouchpointModal(tpBtn.getAttribute('data-touchpoint-buyer')); return; }

    if (target.id === 'resetLeadFilterBtn') {
      ['fLeadFu', 'fLeadStatus', 'fLeadMatch', 'fLeadType', 'fLeadArea'].forEach(function (fid) {
        var el = byId(fid);
        if (el) el.value = '';
      });
      render();
      return;
    }

    if (target.id === 'closeModalBtn' || target.id === 'modalBg') {
      var bg = byId('modalBg');
      if (bg && (target.id === 'closeModalBtn' || target === bg)) bg.classList.add('hidden');
      return;
    }
  });

  // Backup JSON
  var backupBtn = byId('backupBtn');
  if (backupBtn) {
    backupBtn.addEventListener('click', function () {
      var blob = new Blob([JSON.stringify(db, null, 2)], { type: 'application/json' });
      var a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = 'mjr-crm-backup-' + TODAY_STR + '.json';
      a.click();
    });
  }

  // Filters & Search
  ['fLeadFu', 'fLeadStatus', 'fLeadMatch', 'fLeadType', 'fLeadArea'].forEach(function (id) {
    var el = byId(id);
    if (el) el.addEventListener(el.tagName === 'INPUT' ? 'input' : 'change', render);
  });

  var searchEl = byId('searchInput');
  if (searchEl) searchEl.addEventListener('input', function () { qText = this.value; render(); });

  // Firebase Cloud Sync
  var FIREBASE_CONFIG = {
    apiKey: 'AIzaSyB00611YXe3Wb8ukuS06FnjJgCjQ4ir2so',
    authDomain: 'malangjualrumah-bd9bd.firebaseapp.com',
    projectId: 'malangjualrumah-bd9bd',
    storageBucket: 'malangjualrumah-bd9bd.firebasestorage.app',
    messagingSenderId: '530256282304',
    appId: '1:530256282304:web:8c234fc6e4c1391c172325',
    measurementId: 'G-NPT7EE27VP'
  };

  function startCloudListener() {
    if (cloudUnsub) { cloudUnsub(); cloudUnsub = null; }
    if (!firestoreDb || !cloudUser) return;
    cloudEnabled = true;
    setCloudStatus('Cloud Aktif', 'Menghubungkan ' + (cloudUser.email || '') + '...', false);
    cloudUnsub = firestoreDb.collection('mjr_workspaces').doc(cloudUser.uid).onSnapshot(function (snap) {
      if (!snap.exists) { pushToCloud(); return; }
      var remote = snap.data();
      if (remote && remote.data && typeof remote.data === 'object') {
        isApplyingRemote = true;
        try {
          db = Object.assign(JSON.parse(JSON.stringify(initData)), remote.data);
          try { window.localStorage.setItem(KEY, JSON.stringify(db)); } catch (e) {}
          render();
        } finally {
          isApplyingRemote = false;
        }
        setCloudStatus('Cloud Tersinkron', 'Akun: ' + (cloudUser.email || 'Aktif'), false);
      }
    }, function () {
      setCloudStatus('Mode Cache Lokal', 'Akses Firestore dibatasi', true);
    });
  }

  try {
    if (window.firebase && FIREBASE_CONFIG.apiKey) {
      if (!firebase.apps.length) firebase.initializeApp(FIREBASE_CONFIG);
      firestoreDb = firebase.firestore();
      firebase.auth().onAuthStateChanged(function (user) {
        var overlay = byId('authOverlay');
        if (user) {
          cloudUser = user;
          localOnlyMode = false;
          try { window.sessionStorage.removeItem(LOCAL_ONLY_KEY); } catch (e) {}
          if (overlay) overlay.classList.add('hidden');
          startCloudListener();
        } else {
          cloudUser = null;
          cloudEnabled = false;
          if (cloudUnsub) { cloudUnsub(); cloudUnsub = null; }
          if (!localOnlyMode && overlay) overlay.classList.remove('hidden');
        }
      });
    } else {
      localOnlyMode = true;
      var ov = byId('authOverlay');
      if (ov) ov.classList.add('hidden');
    }
  } catch (e) {
    localOnlyMode = true;
    var ov2 = byId('authOverlay');
    if (ov2) ov2.classList.add('hidden');
  }

  var offlineBtn = byId('offlineLocalBtn');
  if (offlineBtn) {
    offlineBtn.addEventListener('click', function () {
      localOnlyMode = true;
      try { window.sessionStorage.setItem(LOCAL_ONLY_KEY, '1'); } catch (e) {}
      var overlay = byId('authOverlay');
      if (overlay) overlay.classList.add('hidden');
    });
  }

  var logoutBtn = byId('logoutBtn');
  if (logoutBtn) {
    logoutBtn.addEventListener('click', function () {
      localOnlyMode = false;
      try { window.sessionStorage.removeItem(LOCAL_ONLY_KEY); } catch (e) {}
      if (cloudUser && window.firebase && firebase.auth) firebase.auth().signOut();
      var overlay = byId('authOverlay');
      if (overlay) overlay.classList.remove('hidden');
    });
  }

  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('./sw.js').catch(function () {});
  }

  render();
})();
