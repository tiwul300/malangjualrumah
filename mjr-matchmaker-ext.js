// ============================================================
      // MJR MATCHMAKER ENHANCEMENTS (FINANSIAL + MLS + FEEDBACK)
      // ============================================================
      var KPR_CONFIG = {
        dpPct: 0.20,       // DP 20%
        annualRate: 0.075, // Bunga indikatif 7.5% / tahun
        tenorYears: 15     // Tenor 15 tahun
      };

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
        var sign = Number(n || 0) < 0 ? '-' : (Number(n || 0) > 0 ? '+' : '');
        if (v >= 1000000000) return sign + 'Rp ' + (v / 1000000000).toFixed(2).replace(/\.00$/, '').replace('.', ',') + ' M';
        if (v >= 1000000) return sign + 'Rp ' + Math.round(v / 1000000) + ' jt';
        return sign + 'Rp ' + v.toLocaleString('id-ID');
      }

      function getMlsDataQuality(p, isLandOnly) {
        var ps = getNormalizedPropSpecs(p);
        var checks = [
          { key: 'title', label: 'Judul', ok: !!String(p.title || '').trim() },
          { key: 'loc', label: 'Area', ok: !!(p.city || p.district) },
          { key: 'address', label: 'Alamat', ok: !!String(p.address || '').trim() },
          { key: 'certificate', label: 'Sertifikat', ok: !!p.certificate },
          { key: 'price', label: 'Harga', ok: Number(p.price || 0) > 0 || Number(p.rentPrice || 0) > 0 },
          { key: 'landArea', label: 'LT', ok: Number(ps.landArea || 0) > 0 },
          { key: 'specs', label: 'Spek', ok: !!String(p.specs || '').trim() },
          { key: 'source', label: 'Pemilik/Co-Broke', ok: !!(p.ownerId || p.coAgentId || p.coAgentName) }
        ];
        if (!isLandOnly) {
          checks.push({ key: 'buildingArea', label: 'LB', ok: Number(ps.buildingArea || 0) > 0 });
          checks.push({ key: 'bedrooms', label: 'KT', ok: Number(ps.bedrooms || 0) > 0 });
          checks.push({ key: 'facing', label: 'Hadap', ok: !!ps.facing });
        }
        var okCount = checks.filter(function (c) { return c.ok; }).length;
        var pct = Math.round((okCount / checks.length) * 100);
        var missing = checks.filter(function (c) { return !c.ok; }).map(function (c) { return c.label; });

        var freshnessText = 'Update belum tercatat';
        var freshnessTone = 'tag-gray';
        var rawDate = p.updatedAt || p.createdAt || '';
        if (rawDate) {
          var dt = new Date(rawDate);
          if (!isNaN(dt.getTime())) {
            var days = Math.floor((Date.now() - dt.getTime()) / 86400000);
            if (days <= 0) { freshnessText = 'Update hari ini'; freshnessTone = 'tag-green'; }
            else if (days <= 14) { freshnessText = 'Update ' + days + ' hari lalu'; freshnessTone = 'tag-green'; }
            else if (days <= 30) { freshnessText = 'Update ' + days + ' hari lalu'; freshnessTone = 'tag-blue'; }
            else { freshnessText = 'Perlu verifikasi (' + days + ' hari)'; freshnessTone = 'tag-amber'; }
          }
        }
        return { pct: pct, missing: missing, freshnessText: freshnessText, freshnessTone: freshnessTone };
      }

      function decorateMatchmakerCards() {
        var modeSel = document.getElementById('mmMode');
        var targetSel = document.getElementById('mmTargetSelect');
        var resBox = document.getElementById('mmResultsBox');
        if (!modeSel || !targetSel || !resBox || modeSel.value !== 'buyer_to_prop') return;
        if (typeof db === 'undefined' || !Array.isArray(db.buyers) || !Array.isArray(db.properties)) return;

        var b = db.buyers.find(function (x) { return x.id === targetSel.value; }) || db.buyers[0];
        if (!b) return;
        var targetMode = b.seekMode === 'Sewa' ? 'Sewa' : 'Jual';
        var budget = Number(b.budget || 0);

        var cards = resBox.querySelectorAll('.match-item');
        if (!cards.length) return;

        var cardData = [];
        var minPpm = Infinity;
        cards.forEach(function (card) {
          var dealBtn = card.querySelector('[data-quick-deal-prop]');
          if (!dealBtn) return;
          var pId = dealBtn.getAttribute('data-quick-deal-prop');
          var p = db.properties.find(function (x) { return x.id === pId; });
          if (!p) return;
          var ps = typeof getNormalizedPropSpecs === 'function' ? getNormalizedPropSpecs(p) : (p.specsObj || {});
          var modePrice = typeof getPropPriceForMode === 'function' ? getPropPriceForMode(p, targetMode) : Number(p.price || 0);
          var isLandOnly = typeof normalizeTypeLabel === 'function'
            ? (normalizeTypeLabel(p.type, [p.type, p.title, p.specs].join(' ')) === 'Tanah')
            : (String(p.type || '').toLowerCase() === 'tanah');
          var areaBase = isLandOnly ? Number(ps.landArea || 0) : (Number(ps.buildingArea || 0) > 0 ? Number(ps.buildingArea || 0) : Number(ps.landArea || 0));
          var ppm = (modePrice > 0 && areaBase > 0) ? Math.round(modePrice / areaBase) : 0;
          if (ppm > 0 && ppm < minPpm) minPpm = ppm;
          cardData.push({
            card: card,
            prop: p,
            ps: ps,
            modePrice: modePrice,
            isLandOnly: isLandOnly,
            ppm: ppm,
            areaLabel: isLandOnly ? 'LT' : (Number(ps.buildingArea || 0) > 0 ? 'LB' : 'LT')
          });
        });

        cardData.forEach(function (item) {
          var p = item.prop;
          var q = getMlsDataQuality(p, item.isLandOnly);
          var isCo = (p.sourceType || 'Listing Sendiri') === 'Co-Broke Agent Lain';
          var isBestValue = item.ppm > 0 && item.ppm === minPpm && cardData.length > 1;
          var diff = (budget > 0 && item.modePrice > 0) ? (item.modePrice - budget) : null;
          var monthlyKpr = (targetMode === 'Jual' && item.modePrice > 0) ? calcMonthlyKpr(item.modePrice) : 0;

          var oldExt = item.card.querySelector('.mjr-mls-ext');
          if (oldExt) oldExt.remove();

          var ext = document.createElement('div');
          ext.className = 'mjr-mls-ext';
          ext.style.cssText = 'margin-top:8px;padding:7px 9px;background:#f8fafc;border:1px solid #e2e8f0;border-radius:8px;font-size:11px;color:#334155;';

          var finParts = [];
          if (diff !== null) {
            var diffColor = diff <= 0 ? '#059669' : '#b45309';
            var diffLbl = diff <= 0 ? 'di bawah budget' : 'di atas budget';
            finParts.push("<span style='color:" + diffColor + ";font-weight:700;'>" + formatShortRp(diff) + ' ' + diffLbl + '</span>');
          }
          if (item.ppm > 0) {
            finParts.push('<b>' + rp(item.ppm) + '/m² ' + item.areaLabel + '</b>');
          }
          if (monthlyKpr > 0) {
            finParts.push('Est. KPR ' + rp(monthlyKpr) + '/bln');
          }

          var badgeParts = [
            "<span class='tag " + (q.pct >= 85 ? 'tag-green' : (q.pct >= 65 ? 'tag-blue' : 'tag-amber')) + "' style='margin:0;'>Data " + q.pct + '%</span>',
            "<span class='tag " + q.freshnessTone + "' style='margin:0;'>" + esc(q.freshnessText) + '</span>',
            "<span class='tag' style='margin:0;background:#fff;border:1px solid #cbd5e1;'>" + (isCo ? 'Internal: Co-Broke' : 'Internal: Listing Sendiri') + '</span>'
          ];
          if (isBestValue) {
            badgeParts.unshift("<span class='tag tag-green' style='margin:0;font-weight:700;'>&#9733; Best Value /m²</span>");
          }

          ext.innerHTML =
            (finParts.length ? "<div style='margin-bottom:5px;line-height:1.45;'>" + finParts.join(' &bull; ') + '</div>' : '') +
            "<div style='display:flex;flex-wrap:wrap;gap:4px;'>" + badgeParts.join('') + '</div>' +
            (q.missing.length ? "<div style='margin-top:4px;color:#b45309;'>Quick-flag kosong: <b>" + esc(q.missing.join(', ')) + '</b></div>' : '');

          var actGroup = item.card.querySelector('.act-group');
          if (actGroup) item.card.insertBefore(ext, actGroup);
          else item.card.appendChild(ext);
        });
      }

      if (typeof renderMatchmakerTab === 'function') {
        var _origRenderMatchmakerTab = renderMatchmakerTab;
        renderMatchmakerTab = function (rebuildOptions) {
          _origRenderMatchmakerTab(rebuildOptions);
          decorateMatchmakerCards();
        };
      }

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
