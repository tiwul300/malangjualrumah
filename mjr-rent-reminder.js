var isRentDeal =
  String(d.paymentMethod || '').toLowerCase().indexOf('sewa') !== -1 ||
  String(d.title || '').toLowerCase().indexOf('sewa') !== -1 ||
  !!(d[endKey] || d.leaseEndDate || d.tanggalAkhirSewa);
if (!isRentDeal) return null;
