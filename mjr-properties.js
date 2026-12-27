// mjr-properties.js — MalangJualRumah CRM
// Query Firestore ber-cursor (limit + startAfter) + DOM Freshness + Save/Update

import {
  collection,
  doc,
  query,
  where,
  orderBy,
  limit,
  startAfter,
  getDocs,
  addDoc,
  updateDoc,
  serverTimestamp
} from "https://www.gstatic.com/firebasejs/10.x.x/firebase-firestore.js";

const propCursor = {
  pageSize: 25,
  lastDocs: [], // stack cursor untuk Prev/Next
  pageIndex: 0,
  statusFilter: 'all',
  currentItems: []
};

function escHtml(str) {
  return String(str === undefined || str === null ? '' : str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/'/g, '&#39;')
    .replace(/"/g, '&quot;');
}

export function getListingFreshness(p) {
  if (!p || typeof p !== 'object') {
    return { label: 'Update tdk tercatat', days: null, color: '#64748b', bg: '#f1f5f9' };
  }

  const raw =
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

  let ts = NaN;
  if (typeof raw === 'number') {
    ts = raw < 1e12 ? raw * 1000 : raw;
  } else if (raw && typeof raw === 'object' && typeof raw.seconds === 'number') {
    ts = raw.seconds * 1000;
  } else if (raw && typeof raw === 'object' && typeof raw.toDate === 'function') {
    ts = raw.toDate().getTime();
  } else if (typeof raw === 'string' && raw.trim()) {
    const parsed = Date.parse(raw.trim());
    if (!isNaN(parsed)) ts = parsed;
  }

  if (isNaN(ts)) {
    return { label: 'Update tdk tercatat', days: null, color: '#64748b', bg: '#f1f5f9' };
  }

  const diffDays = Math.max(0, Math.floor((Date.now() - ts) / 86400000));
  const dateStr = new Date(ts).toLocaleDateString('id-ID', {
    day: '2-digit',
    month: 'short',
    year: '2-digit'
  });

  if (diffDays <= 14) {
    return {
      label: `Fresh · ${diffDays} hr (${dateStr})`,
      days: diffDays,
      color: '#059669',
      bg: '#ecfdf5'
    };
  }
  if (diffDays <= 45) {
    return {
      label: `DOM ${diffDays} hr (${dateStr})`,
      days: diffDays,
      color: '#d97706',
      bg: '#fffbeb'
    };
  }
  return {
    label: `Perlu cek · ${diffDays} hr (${dateStr})`,
    days: diffDays,
    color: '#dc2626',
    bg: '#fef2f2'
  };
}

function renderFreshnessBadge(p) {
  const f = getListingFreshness(p);
  return `<span style="background:${f.bg};color:${f.color};padding:2px 7px;border-radius:999px;font-weight:700;font-size:11px;white-space:nowrap;">${escHtml(f.label)}</span>`;
}

export async function savePropertyDoc(db, propData, existingId = null) {
  const colRef = collection(db, 'properties');
  const nowIso = new Date().toISOString();

  if (existingId) {
    const docRef = doc(db, 'properties', existingId);
    const payload = {
      ...propData,
      updatedAt: serverTimestamp(),
      lastUpdated: nowIso
    };
    await updateDoc(docRef, payload);
    return existingId;
  }

  const payload = {
    ...propData,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
    lastUpdated: nowIso
  };
  const created = await addDoc(colRef, payload);
  return created.id;
}

export async function loadPropertiesPage(db, direction = 'init') {
  const colRef = collection(db, 'properties'); // sesuaikan nama koleksi Firestore kamu
  const constraints = [orderBy('updatedAt', 'desc'), limit(propCursor.pageSize)];

  if (propCursor.statusFilter === 'bu') {
    constraints.unshift(where('isBU', '==', true));
  } else if (propCursor.statusFilter === 'jual' || propCursor.statusFilter === 'sewa') {
    constraints.unshift(where('tipeTransaksi', '==', propCursor.statusFilter));
  }

  if (direction === 'next' && propCursor.lastDocs[propCursor.pageIndex]) {
    constraints.push(startAfter(propCursor.lastDocs[propCursor.pageIndex]));
  } else if (direction === 'prev') {
    propCursor.pageIndex = Math.max(0, propCursor.pageIndex - 1);
    if (propCursor.pageIndex > 0) {
      constraints.push(startAfter(propCursor.lastDocs[propCursor.pageIndex - 1]));
    }
  } else {
    propCursor.lastDocs = [];
    propCursor.pageIndex = 0;
  }

  const snap = await getDocs(query(colRef, ...constraints));
  const items = snap.docs.map(d => ({ id: d.id, ...d.data() }));
  propCursor.currentItems = items;

  if (snap.docs.length > 0 && direction !== 'prev') {
    propCursor.lastDocs[propCursor.pageIndex] = snap.docs[snap.docs.length - 1];
    if (direction === 'next') propCursor.pageIndex++;
  }

  renderPropertiesTable(items, snap.docs.length === propCursor.pageSize);
}

export function renderPropertiesTable(items, hasMore) {
  const tbodyEl = document.getElementById('prop-tbody');
  const pagEl = document.getElementById('prop-pagination');
  if (!tbodyEl || !pagEl) return;

  tbodyEl.innerHTML = items.map(p => `
    <tr>
      <td><strong>${escHtml(p.judul || '-')}</strong></td>
      <td>${escHtml(p.area || '-')}</td>
      <td>${escHtml(p.hargaText || '-')}</td>
      <td>${renderFreshnessBadge(p)}</td>
      <td>${p.isBU ? '<span class="badge badge-bu">BU</span>' : '<span class="badge badge-ok">Aktif</span>'}</td>
      <td><button type="button" data-prop-detail="${escHtml(p.id)}">Detail</button></td>
    </tr>
  `).join('');

  pagEl.innerHTML = `
    <span>Halaman ${propCursor.pageIndex + 1}</span>
    <div>
      <button type="button" ${propCursor.pageIndex === 0 ? 'disabled' : ''} onclick="loadPropertiesPage(window.db, 'prev')">Prev</button>
      <button type="button" ${!hasMore ? 'disabled' : ''} onclick="loadPropertiesPage(window.db, 'next')">Next</button>
    </div>
  `;
}

export function openPropertyDrawer(id) {
  const p = propCursor.currentItems.find(x => x.id === id);
  if (!p) return;
  const contentEl = document.getElementById('mjr-drawer-content');
  if (!contentEl) return;

  contentEl.innerHTML = `
    <h3 style="margin-top:12px">${escHtml(p.judul || '-')}</h3>
    <p><strong>Area:</strong> ${escHtml(p.area || '-')}</p>
    <p><strong>Harga:</strong> ${escHtml(p.hargaText || '-')}</p>
    <p><strong>Freshness / DOM:</strong> ${renderFreshnessBadge(p)}</p>
    <p><strong>Status:</strong> ${p.isBU ? 'Butuh Cepat (BU)' : 'Aktif'}</p>
    <p><strong>Pemilik:</strong> ${escHtml(p.pemilik || '-')}</p>
  `;
  document.getElementById('mjr-drawer-backdrop')?.classList.add('open');
  document.getElementById('mjr-drawer')?.classList.add('open');
}

document.addEventListener('DOMContentLoaded', () => {
  const filterEl = document.getElementById('prop-filter');
  const pageSizeEl = document.getElementById('prop-pagesize');
  const tbodyEl = document.getElementById('prop-tbody');

  if (filterEl) filterEl.addEventListener('change', e => {
    propCursor.statusFilter = e.target.value;
    if (window.db) loadPropertiesPage(window.db, 'init');
  });
  if (pageSizeEl) pageSizeEl.addEventListener('change', e => {
    propCursor.pageSize = Number(e.target.value) || 25;
    if (window.db) loadPropertiesPage(window.db, 'init');
  });
  if (tbodyEl) tbodyEl.addEventListener('click', e => {
    const btn = e.target.closest('[data-prop-detail]');
    if (btn) openPropertyDrawer(btn.getAttribute('data-prop-detail'));
  });
});

window.loadPropertiesPage = loadPropertiesPage;
window.openPropertyDrawer = openPropertyDrawer;
window.savePropertyDoc = savePropertyDoc;
