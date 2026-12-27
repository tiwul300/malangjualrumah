// ============================================================
// MJR MATCHMAKER ENHANCEMENTS (STANDALONE VERSION)
// Finansial KPR + MLS Data Quality + DOM Freshness + Refresh Feedback
// ============================================================
(function () {
  var KPR_CONFIG = {
    dpPct: 0.20,       // DP 20%
    annualRate: 0.075, // Bunga indikatif 7.5% / tahun
    tenorYears: 15     // Tenor 15 tahun
  };

  function esc(str) {
    return String(str === undefined || str === null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/'/g, '&#39;')
      .replace(/"/g, '&quot;');
  }

  function showToast(msg) {
    var box = document.getElementById('mjrToast');
    if (!box) {
      box = document.createElement('div');
      box.id = 'mjrToast';
      box.style.cssText = 'position:fixed;bottom:18px;left:50%;transform:translateX(-50%);background:#0f172a;color:#fff;padding:10px 14px;border-radius:10px;font-size:13px;display:flex;align-items:center;gap:12px;z-index:9999;box-shadow:0 10px 25px rgba(0,0,0,0.22);max-width:92vw;';
      document.body.appendChild(box);
    }
    box.innerHTML = '<span>' + esc(msg) + '</span>';
    box.classList.remove('hidden');
    clearTimeout(window.__mjrExtToastTimer);
    window.__mjrExtToastTimer = setTimeout(function () {
      box.classList.add('hidden');
    }, 4500);
  }

  function getDb() {
    if (window.mjrDb && typeof window.mjrDb === 'object') return window.mjrDb;
    try {
      var raw = window.localStorage.getItem('mjr_crm_data_v4') || window.localStorage.getItem('mjr_crm_data_v3');
      if (raw) return JSON.parse(raw);
    } catch (e) {}
    return { buyers: [], properties: [], owners: [], deals: [] };
  }

  function extractSpecs(txt) {
    var s = String(txt || '');
    var res = { landArea: 0, buildingArea: 0, bedrooms: 0, bathrooms: 0, facing: '', floors: '' };
    var mLt = s.match(/(?:lt|luas\s*tanah)\s*[:=]?\s*(\d+(?:[.,]\d+)?)/i);
    if (mLt) res.landArea = Number(mLt[1].replace(',', '.'));
    var mLb = s.match(/(?:lb|luas\s*bangunan)\s*[:=]?\s*(\d+(?:[.,]\d+)?)/i);
    if (mLb) res.buildingArea = Number(mLb[1].replace(',', '.'));
    var mKt = s.match(/(?:kt|kamar\s*tidur|k\.\s*tidur)\s*[:=]?\s*(\d+)/i);
    if (mKt) res.bedrooms = Number(mKt[1]);
    var mKm = s.match(/(?:km|kamar\s*mandi|k\.\s*mandi)\s*[:=]?\s*(\d+)/i);
    if (mKm) res.bathrooms = Number(mKm[1]);
    var mFl = s.match(/(?:(\d+)\s*lantai|lantai\s*(\d+))/i);
    if (mFl) {
      var fNum = Number(mFl[1] || mFl[2]);
      res.floors = fNum >= 3 ? '3 Lantai' : (fNum === 2 ? '2 Lantai' : '1 Lantai');
    }
    var fm = [
      { re: /hadap\s*utara|\bhdp\s*utara\b/i, v: 'Utara' },
      { re: /hadap\s*timur|\bhdp\s*timur\b/i, v: 'Timur' },
      { re: /hadap\s*selatan|\bhdp\s*selatan\b/i, v: 'Selatan' },
      { re: /hadap\s*barat|\bhdp\s*barat\b/i, v: 'Barat' }
    ];
    for (var i = 0; i < fm.length; i++) {
      if (fm[i].re.test(s)) { res.facing = fm[i].v; break; }
    }
    return res;
  }

  function getNormalizedPropSpecs(p) {
    var parsed = extractSpecs(p.specs);
    return {
      landArea: Number(p.landArea || 0) || parsed.landArea,
      buildingArea: Number(p.buildingArea || 0) || parsed.buildingArea,
      bedrooms: Number(p.bedrooms || 0) || parsed.bedrooms,
      bathrooms: Number(p.bathrooms || 0) || parsed.bathrooms,
      facing: (p.facing && p.facing !== 'Tidak Ditentukan') ? p.facing : parsed.facing,
      floors: p.floors || parsed.floors
    };
  }

  function calcMonthlyKpr(price) {
    var p = Number(price || 0);
    if (p <= 0) return 0;
    var loan = p * (1 - KPR_CONFIG.dpPct);
    var r = KPR_CONFIG.annualRate / 12;
    var n = KPR_CONFIG.tenorYears * 12;
    if (r <= 0) return loan / n;
    var factor = Math.pow(1 + r, n);
    return Math.round((loan * r * factor) / (factor - 1));
  }

  function formatShortRp(n) {
    var v = Math.abs(Number(n || 0));
    var sign = Number(n || 0) < 0 ? '-' : '';
    if (v >= 1000000000) return sign + 'Rp ' + (v / 1000000000).toFixed(2).replace(/\.00$/, '').replace('.', ',') + ' M';
    if (v >= 1000000) return sign + 'Rp ' + Math.round(v / 1000000) + ' jt';
    return sign + 'Rp ' + v.toLocaleString('id-ID');
  }

  function getMlsDataQuality(p, isLandOnly) {
    var ps = getNormalizedPropSpecs(p);
    var checks = [
      { key: 'title', label: 'Judul', ok: !!String(p.title || '').trim() },
      { key: 'loc', label: 'Area', ok: !!(p.city || p.district) },
      { key: 'address', label: 'Alamat', ok: !!String(p.address || '').trim() && p.address !== '-' },
      { key: 'cert', label: 'Sertifikat', ok: !!String(p.certificate || '').trim() },
      { key: 'lt', label: 'LT', ok: ps.landArea > 0 },
      { key: 'price', label: 'Harga', ok: Number(p.price || 0) > 0 || Number(p.rentPrice || 0) > 0 }
    ];
    if (!isLandOnly) {
      checks.push({ key: 'lb', label: 'LB', ok: ps.buildingArea > 0 });
      checks.push({ key: 'kt', label: 'KT', ok: ps.bedrooms > 0 });
      checks.push({ key: 'km', label: 'KM', ok: ps.bathrooms > 0 });
    }
    var okCount = checks.filter(function (c) { return c.ok; }).length;
    var pct = Math.round((okCount / checks.length) * 100);
    var missing = checks.filter(function (c) { return !c.ok; }).map(function (c) { return c.label; });
    return { pct: pct, okCount: okCount, total: checks.length, missing: missing };
  }

  function getListingFreshness(p) {
    if (!p || typeof p !== 'object') {
      return { label: 'Update tdk tercatat', days: null, color: '#64748b', bg: '#f1f5f9' };
    }

    var raw =
      p.updatedAt ||
      p.lastUpdated ||
      p.updated_at ||
      p.tglUpdate ||
      p.listedAt ||
      p.tanggalInput ||
      p.createdAt ||
      p.created_at ||
      p.date ||
      p.timestamp;

    var ts = NaN;
    if (typeof raw === 'number') {
      ts = raw < 1e12 ? raw * 1000 : raw;
    } else if (raw && typeof raw === 'object' && typeof raw.seconds === 'number') {
      ts = raw.seconds * 1000;
    } else if (typeof raw === 'string' && raw.trim()) {
      var parsed = Date.parse(raw.trim());
      if (!isNaN(parsed)) ts = parsed;
    }

    if (isNaN(ts)) {
      return { label: 'Update tdk tercatat', days: null, color: '#64748b', bg: '#f1f5f9' };
    }

    var diffDays = Math.max(0, Math.floor((Date.now() - ts) / 86400000));
    var dateStr = new Date(ts).toLocaleDateString('id-ID', {
      day: '2-digit',
      month: 'short',
      year: '2-digit'
    });

    if (diffDays <= 14) {
      return {
        label: 'Fresh · ' + diffDays + ' hr (' + dateStr + ')',
        days: diffDays,
        color: '#059669',
        bg: '#ecfdf5'
      };
    }
    if (diffDays <= 45) {
      return {
        label: 'DOM ' + diffDays + ' hr (' + dateStr + ')',
        days: diffDays,
        color: '#d97706',
        bg: '#fffbeb'
      };
    }
    return {
      label: 'Perlu cek · ' + diffDays + ' hr (' + dateStr + ')',
      days: diffDays,
      color: '#dc2626',
      bg: '#fef2f2'
    };
  }

  function decorateMatchmakerCards() {
    var resBox = document.getElementById('mmResultsBox');
    var modeSel = document.getElementById('mmMode');
    var targetSel = document.getElementById('mmTargetSelect');
    if (!resBox || !modeSel || !targetSel) return;

    var db = getDb();
    var buyers = Array.isArray(db.buyers) ? db.buyers : [];
    var props = Array.isArray(db.properties) ? db.properties : [];

    var cards = resBox.querySelectorAll('.match-item');
    if (!cards.length) return;

    cards.forEach(function (card) {
      if (card.querySelector('.mjr-ext-box')) return;

      var dealBtn = card.querySelector('[data-quick-deal-prop]');
      var propId = dealBtn ? dealBtn.getAttribute('data-quick-deal-prop') : '';
      var buyerId = dealBtn ? dealBtn.getAttribute('data-quick-deal-buyer') : '';

      var p = props.find(function (x) { return x.id === propId; });
      var b = buyers.find(function (x) { return x.id === buyerId; });
      if (!p) return;

      var isLandOnly = String(p.type || '').toLowerCase() === 'tanah';
      var q = getMlsDataQuality(p, isLandOnly);
      var qColor = q.pct >= 85 ? '#059669' : (q.pct >= 65 ? '#d97706' : '#dc2626');

      var fresh = getListingFreshness(p);
      var freshHtml =
        "<span style='background:" + fresh.bg + ";color:" + fresh.color +
        ";padding:2px 6px;border-radius:999px;font-weight:700;font-size:10px;white-space:nowrap;'>" +
        esc(fresh.label) + '</span>';

      var finHtml = '';
      var targetPrice = (b && b.seekMode === 'Sewa')
        ? Number(p.rentPrice || p.price || 0)
        : Number(p.price || p.rentPrice || 0);

      if (targetPrice > 0 && (!b || b.seekMode !== 'Sewa')) {
        var estKpr = calcMonthlyKpr(targetPrice);
        finHtml += '<div>Est. KPR (DP 20%, 15 thn): <b>' + formatShortRp(estKpr) + '/bln</b></div>';
      }
      if (b && Number(b.budget || 0) > 0 && targetPrice > 0) {
        var diff = targetPrice - Number(b.budget);
        var diffLabel = diff <= 0
          ? "<span style='color:#059669;font-weight:700;'>Hemat " + formatShortRp(Math.abs(diff)).replace(/^[+-]\s*/, '') + '</span>'
          : "<span style='color:#d97706;font-weight:700;'>" + formatShortRp(diff) + ' di atas budget</span>';
        finHtml += '<div>Selisih vs Budget: ' + diffLabel + '</div>';
      }

      var ext = document.createElement('div');
      ext.className = 'mjr-ext-box';
      ext.style.cssText = 'margin-top:7px;padding:7px 9px;background:#f8fafc;border:1px solid #e2e8f0;border-radius:8px;font-size:11px;color:#334155;';
      ext.innerHTML =
        "<div style='display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap;'>" +
          "<div style='display:flex;align-items:center;gap:6px;flex-wrap:wrap;'>" +
            "<span>Kelengkapan Data: <b style='color:" + qColor + ";'>" + q.pct + '% (' + q.okCount + '/' + q.total + ')</b></span>' +
            freshHtml +
          '</div>' +
          (q.missing.length ? "<span style='color:#b45309;'>Kurang: " + esc(q.missing.join(', ')) + '</span>' : "<span style='color:#059669;font-weight:700;'>Data Lengkap</span>") +
        '</div>' +
        (finHtml ? "<div style='margin-top:4px;padding-top:4px;border-top:1px dashed #cbd5e1;'>" + finHtml + '</div>' : '');

      var actGroup = card.querySelector('.act-group');
      if (actGroup) card.insertBefore(ext, actGroup);
      else card.appendChild(ext);
    });
  }

  window.decorateMatchmakerCards = decorateMatchmakerCards;

  var mmBoxObserverTarget = document.getElementById('mmResultsBox');
  if (mmBoxObserverTarget && typeof MutationObserver !== 'undefined') {
    var mjrDecorateTimer = null;
    new MutationObserver(function () {
      clearTimeout(mjrDecorateTimer);
      mjrDecorateTimer = setTimeout(decorateMatchmakerCards, 60);
    }).observe(mmBoxObserverTarget, { childList: true, subtree: true });
  }

  setTimeout(decorateMatchmakerCards, 200);

  var mmRefreshBtn = document.getElementById('refreshMatchBtn');
  if (mmRefreshBtn && !mmRefreshBtn.dataset.mjrFeedbackBound) {
    mmRefreshBtn.dataset.mjrFeedbackBound = '1';
    mmRefreshBtn.addEventListener('click', function () {
      var count = document.querySelectorAll('#mmResultsBox .match-item').length;
      var now = new Date();
      var ts = String(now.getHours()).padStart(2, '0') + ':' + String(now.getMinutes()).padStart(2, '0') + ':' + String(now.getSeconds()).padStart(2, '0');
      showToast('Pencocokan diperbarui — ' + count + ' kandidat tampil (' + ts + ').');
    });
  }
})();
