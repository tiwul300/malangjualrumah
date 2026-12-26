// mjr-leads.js — MalangJualRumah CRM
// Render tabel Leads modern dengan KPI strip, filter, search, pagination, dan slide-over drawer

const leadsState = { page: 1, pageSize: 25, search: '', filter: 'all' };

function daysSince(dateStr) {
  if (!dateStr) return 999;
  const diff = Date.now() - new Date(dateStr).getTime();
  return Math.floor(diff / (1000 * 60 * 60 * 24));
}

function renderLeads(allLeads = window.__LEADS__ || []) {
  const kpiEl = document.getElementById('leads-kpi');
  const tbodyEl = document.getElementById('leads-tbody');
  const pagEl = document.getElementById('leads-pagination');
  if (!kpiEl || !tbodyEl || !pagEl) return;

  // 1. KPI Strip
  const staleCount = allLeads.filter(l => daysSince(l.lastFu) > 7).length;
  const hotCount = allLeads.filter(l => (l.stage || '').toLowerCase().includes('hot')).length;
  kpiEl.innerHTML = `
    <div class="mjr-kpi-card ${leadsState.filter === 'all' ? 'active' : ''}" onclick="setLeadsFilter('all')">
      <div class="label">Total Leads</div><div class="value">${allLeads.length}</div>
    </div>
    <div class="mjr-kpi-card ${leadsState.filter === 'stale' ? 'active' : ''}" onclick="setLeadsFilter('stale')">
      <div class="label">Stale (&gt;7 hari)</div><div class="value">${staleCount}</div>
    </div>
    <div class="mjr-kpi-card ${leadsState.filter === 'hot' ? 'active' : ''}" onclick="setLeadsFilter('hot')">
      <div class="label">Hot / Ready</div><div class="value">${hotCount}</div>
    </div>
  `;

  // 2. Filter & Search
  const q = leadsState.search.trim().toLowerCase();
  const filtered = allLeads.filter(l => {
    const stale = daysSince(l.lastFu) > 7;
    if (leadsState.filter === 'stale' && !stale) return false;
    if (leadsState.filter === 'hot' && !(l.stage || '').toLowerCase().includes('hot')) return false;
    if (!q) return true;
    return [l.nama, l.wa, l.area, l.minat].some(v => (v || '').toLowerCase().includes(q));
  });

  // 3. Pagination
  const totalPages = Math.max(1, Math.ceil(filtered.length / leadsState.pageSize));
  leadsState.page = Math.min(leadsState.page, totalPages);
  const start = (leadsState.page - 1) * leadsState.pageSize;
  const rows = filtered.slice(start, start + leadsState.pageSize);

  // 4. Render Rows
  tbodyEl.innerHTML = rows.map(l => {
    const d = daysSince(l.lastFu);
    const badge = d > 7
      ? `<span class="badge badge-stale">${d} hari</span>`
      : `<span class="badge badge-ok">${d} hari</span>`;
    const waNum = (l.wa || '').replace(/\D/g, '').replace(/^0/, '62');
    return `
      <tr>
        <td>
          <strong>${l.nama || '-'}</strong><br>
          <small style="color:#64748b">${l.wa || '-'}</small>
        </td>
        <td>${l.minat || '-'} &bull; <small>${l.area || '-'}</small></td>
        <td>${l.stage || 'Baru'}</td>
        <td>${l.lastFu || '-'} ${badge}</td>
        <td style="white-space:nowrap">
          <button type="button" onclick="openLeadDrawer('${l.id}')">Detail</button>
          ${waNum ? `<a href="https://wa.me/${waNum}" target="_blank" rel="noopener">WA</a>` : ''}
        </td>
      </tr>
    `;
  }).join('');

  pagEl.innerHTML = `
    <span>Menampilkan ${rows.length ? start + 1 : 0}&ndash;${start + rows.length} dari ${filtered.length} leads</span>
    <div>
      <button type="button" ${leadsState.page <= 1 ? 'disabled' : ''} onclick="leadsState.page--; renderLeads()">Prev</button>
      <span>Hal ${leadsState.page} / ${totalPages}</span>
      <button type="button" ${leadsState.page >= totalPages ? 'disabled' : ''} onclick="leadsState.page++; renderLeads()">Next</button>
    </div>
  `;
}

function setLeadsFilter(f) {
  leadsState.filter = f;
  leadsState.page = 1;
  renderLeads();
}

function openLeadDrawer(id) {
  const l = (window.__LEADS__ || []).find(x => x.id === id);
  if (!l) return;
  document.getElementById('mjr-drawer-content').innerHTML = `
    <h3 style="margin-top:12px">${l.nama || '-'}</h3>
    <p><strong>WA:</strong> ${l.wa || '-'}</p>
    <p><strong>Minat:</strong> ${l.minat || '-'} (${l.area || '-'})</p>
    <p><strong>Stage:</strong> ${l.stage || 'Baru'}</p>
    <p><strong>Last FU:</strong> ${l.lastFu || '-'}</p>
    <p><strong>Catatan:</strong> ${l.catatan || 'Belum ada catatan.'}</p>
  `;
  document.getElementById('mjr-drawer-backdrop').classList.add('open');
  document.getElementById('mjr-drawer').classList.add('open');
}

function closeDrawer() {
  document.getElementById('mjr-drawer-backdrop').classList.remove('open');
  document.getElementById('mjr-drawer').classList.remove('open');
}

// Binding kontrol toolbar Leads (opsional, otomatis aktif jika elemen ada)
document.addEventListener('DOMContentLoaded', () => {
  const searchEl = document.getElementById('leads-search');
  const filterEl = document.getElementById('leads-filter');
  const pageSizeEl = document.getElementById('leads-pagesize');

  if (searchEl) searchEl.addEventListener('input', e => {
    leadsState.search = e.target.value;
    leadsState.page = 1;
    renderLeads();
  });
  if (filterEl) filterEl.addEventListener('change', e => setLeadsFilter(e.target.value));
  if (pageSizeEl) pageSizeEl.addEventListener('change', e => {
    leadsState.pageSize = Number(e.target.value) || 25;
    leadsState.page = 1;
    renderLeads();
  });
});

window.renderLeads = renderLeads;
window.setLeadsFilter = setLeadsFilter;
window.openLeadDrawer = openLeadDrawer;
window.closeDrawer = closeDrawer;
