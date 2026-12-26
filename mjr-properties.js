// mjr-properties.js — MalangJualRumah CRM
// Query Firestore ber-cursor (limit + startAfter) untuk Inventaris Property skala besar

import {
  collection,
  query,
  where,
  orderBy,
  limit,
  startAfter,
  getDocs
} from "https://www.gstatic.com/firebasejs/10.x.x/firebase-firestore.js";

const propCursor = {
  pageSize: 25,
  lastDocs: [], // stack cursor untuk Prev/Next
  pageIndex: 0,
  statusFilter: 'all',
  currentItems: []
};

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
      <td><strong>${p.judul || '-'}</strong></td>
      <td>${p.area || '-'}</td>
      <td>${p.hargaText || '-'}</td>
      <td>${p.isBU ? '<span class="badge badge-bu">BU</span>' : '<span class="badge badge-ok">Aktif</span>'}</td>
      <td><button type="button" onclick="openPropertyDrawer('${p.id}')">Detail</button></td>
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
  document.getElementById('mjr-drawer-content').innerHTML = `
    <h3 style="margin-top:12px">${p.judul || '-'}</h3>
    <p><strong>Area:</strong> ${p.area || '-'}</p>
    <p><strong>Harga:</strong> ${p.hargaText || '-'}</p>
    <p><strong>Status:</strong> ${p.isBU ? 'Butuh Cepat (BU)' : 'Aktif'}</p>
    <p><strong>Pemilik:</strong> ${p.pemilik || '-'}</p>
  `;
  document.getElementById('mjr-drawer-backdrop').classList.add('open');
  document.getElementById('mjr-drawer').classList.add('open');
}

document.addEventListener('DOMContentLoaded', () => {
  const filterEl = document.getElementById('prop-filter');
  const pageSizeEl = document.getElementById('prop-pagesize');

  if (filterEl) filterEl.addEventListener('change', e => {
    propCursor.statusFilter = e.target.value;
    if (window.db) loadPropertiesPage(window.db, 'init');
  });
  if (pageSizeEl) pageSizeEl.addEventListener('change', e => {
    propCursor.pageSize = Number(e.target.value) || 25;
    if (window.db) loadPropertiesPage(window.db, 'init');
  });
});

window.loadPropertiesPage = loadPropertiesPage;
window.openPropertyDrawer = openPropertyDrawer;
