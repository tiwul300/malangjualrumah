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

  var PROVINCES = [
    'Aceh', 'Sumatera Utara', 'Sumatera Barat', 'Riau', 'Kepulauan Riau', 'Jambi',
    'Sumatera Selatan', 'Kepulauan Bangka Belitung', 'Bengkulu', 'Lampung',
    'DKI Jakarta', 'Jawa Barat', 'Banten', 'Jawa Tengah', 'DI Yogyakarta', 'Jawa Timur',
    'Bali', 'Nusa Tenggara Barat', 'Nusa Tenggara Timur',
    'Kalimantan Barat', 'Kalimantan Tengah', 'Kalimantan Selatan', 'Kalimantan Timur', 'Kalimantan Utara',
    'Sulawesi Utara', 'Gorontalo', 'Sulawesi Tengah', 'Sulawesi Barat', 'Sulawesi Selatan', 'Sulawesi Tenggara',
    'Maluku', 'Maluku Utara',
    'Papua', 'Papua Barat', 'Papua Selatan', 'Papua Tengah', 'Papua Pegunungan', 'Papua Barat Daya'
  ];

  var CITIES_BY_PROVINCE = {
    'Jawa Timur': [
      'Kota Malang', 'Kabupaten Malang', 'Kota Batu', 'Kota Surabaya', 'Kabupaten Sidoarjo',
      'Kabupaten Gresik', 'Kota Pasuruan', 'Kabupaten Pasuruan', 'Kota Probolinggo', 'Kabupaten Probolinggo',
      'Kabupaten Lumajang', 'Kabupaten Jember', 'Kabupaten Banyuwangi', 'Kabupaten Bondowoso', 'Kabupaten Situbondo',
      'Kota Blitar', 'Kabupaten Blitar', 'Kota Kediri', 'Kabupaten Kediri', 'Kabupaten Tulungagung',
      'Kabupaten Trenggalek', 'Kabupaten Nganjuk', 'Kabupaten Jombang', 'Kota Mojokerto', 'Kabupaten Mojokerto',
      'Kota Madiun', 'Kabupaten Madiun', 'Kabupaten Magetan', 'Kabupaten Ngawi', 'Kabupaten Ponorogo',
      'Kabupaten Pacitan', 'Kabupaten Bojonegoro', 'Kabupaten Tuban', 'Kabupaten Lamongan',
      'Kabupaten Bangkalan', 'Kabupaten Sampang', 'Kabupaten Pamekasan', 'Kabupaten Sumenep'
    ],
    'DKI Jakarta': ['Jakarta Pusat', 'Jakarta Utara', 'Jakarta Barat', 'Jakarta Selatan', 'Jakarta Timur', 'Kepulauan Seribu'],
    'Jawa Barat': ['Kota Bandung', 'Kabupaten Bandung', 'Kabupaten Bandung Barat', 'Kota Cimahi', 'Kota Bogor', 'Kabupaten Bogor', 'Kota Depok', 'Kota Bekasi', 'Kabupaten Bekasi', 'Kabupaten Karawang', 'Kota Sukabumi', 'Kabupaten Sukabumi', 'Kota Cirebon', 'Kabupaten Cirebon', 'Kota Tasikmalaya', 'Kabupaten Tasikmalaya', 'Kabupaten Garut', 'Kabupaten Cianjur', 'Kabupaten Purwakarta', 'Kabupaten Subang', 'Kabupaten Indramayu', 'Kabupaten Majalengka', 'Kabupaten Kuningan', 'Kabupaten Sumedang', 'Kabupaten Ciamis', 'Kota Banjar', 'Kabupaten Pangandaran'],
    'Banten': ['Kota Tangerang', 'Kabupaten Tangerang', 'Kota Tangerang Selatan', 'Kota Serang', 'Kabupaten Serang', 'Kota Cilegon', 'Kabupaten Lebak', 'Kabupaten Pandeglang'],
    'Jawa Tengah': ['Kota Semarang', 'Kabupaten Semarang', 'Kota Surakarta', 'Kota Salatiga', 'Kota Magelang', 'Kabupaten Magelang', 'Kota Pekalongan', 'Kabupaten Pekalongan', 'Kota Tegal', 'Kabupaten Tegal', 'Kabupaten Banyumas', 'Kabupaten Cilacap', 'Kabupaten Kebumen', 'Kabupaten Purworejo', 'Kabupaten Wonosobo', 'Kabupaten Temanggung', 'Kabupaten Kendal', 'Kabupaten Batang', 'Kabupaten Pemalang', 'Kabupaten Brebes', 'Kabupaten Purbalingga', 'Kabupaten Banjarnegara', 'Kabupaten Boyolali', 'Kabupaten Klaten', 'Kabupaten Sukoharjo', 'Kabupaten Wonogiri', 'Kabupaten Karanganyar', 'Kabupaten Sragen', 'Kabupaten Grobogan', 'Kabupaten Blora', 'Kabupaten Rembang', 'Kabupaten Pati', 'Kabupaten Kudus', 'Kabupaten Jepara', 'Kabupaten Demak'],
    'DI Yogyakarta': ['Kota Yogyakarta', 'Kabupaten Sleman', 'Kabupaten Bantul', 'Kabupaten Kulon Progo', 'Kabupaten Gunungkidul'],
    'Bali': ['Kota Denpasar', 'Kabupaten Badung', 'Kabupaten Gianyar', 'Kabupaten Tabanan', 'Kabupaten Buleleng', 'Kabupaten Karangasem', 'Kabupaten Klungkung', 'Kabupaten Bangli', 'Kabupaten Jembrana']
  };

  var DISTRICTS_BY_CITY = {
    'Kota Malang': ['Blimbing', 'Kedungkandang', 'Klojen', 'Lowokwaru', 'Sukun'],
    'Kabupaten Malang': [
      'Ampelgading', 'Bantur', 'Bululawang', 'Dampit', 'Dau', 'Donomulyo',
      'Gedangan', 'Gondanglegi', 'Jabung', 'Kalipare', 'Karangploso', 'Kasembon',
      'Kepanjen', 'Kromengan', 'Lawang', 'Ngajum', 'Ngantang', 'Pagak',
      'Pagelaran', 'Pakis', 'Pakisaji', 'Poncokusumo', 'Pujon', 'Singosari',
      'Sumbermanjing Wetan', 'Sumberpucung', 'Tajinan', 'Tirtoyudo', 'Tumpang',
      'Turen', 'Wagir', 'Wajak', 'Wonosari'
    ],
    'Kota Batu': ['Batu', 'Bumiaji', 'Junrejo'],
    'Kota Surabaya': [
      'Asemrowo', 'Benowo', 'Bubutan', 'Bulak', 'Dukuh Pakis', 'Gayungan',
      'Genteng', 'Gubeng', 'Gunung Anyar', 'Jambangan', 'Karangpilang', 'Kenjeran',
      'Krembangan', 'Lakarsantri', 'Mulyorejo', 'Pabean Cantikan', 'Pakal', 'Rungkut',
      'Sambikerep', 'Sawahan', 'Semampir', 'Simokerto', 'Sukolilo', 'Sukomanunggal',
      'Tambaksari', 'Tandes', 'Tegalsari', 'Tenggilis Mejoyo', 'Wiyung', 'Wonocolo', 'Wonokromo'
    ],
    'Kabupaten Sidoarjo': [
      'Balongbendo', 'Buduran', 'Candi', 'Gedangan', 'Jabon', 'Krembung',
      'Krian', 'Porong', 'Prambon', 'Sedati', 'Sidoarjo', 'Sukodono',
      'Taman', 'Tanggulangin', 'Tarik', 'Tulangan', 'Waru', 'Wonoayu'
    ]
  };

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
      { key: 'marketType', label: 'Jenis Pasar (Primary / Secondary)', type: 'select', options: ['Secondary', 'Primary (Developer)'], required: true, system: true },
      { key: 'availability', label: 'Ketersediaan Unit', type: 'select', options: ['Tersedia', 'Terjual / Tersewa'], required: true, system: true },
      { key: 'sourceType', label: 'Sumber Listing', type: 'select', options: ['Listing Sendiri', 'Co-Broke Agent Lain'], required: true, system: true },
      { key: 'coAgentName', label: 'Nama & WA Agent Rekanan', type: 'text', required: false, system: true },
      { key: 'location', label: 'Wilayah (Provinsi / Kota / Kecamatan)', type: 'location', required: true, system: true },
      { key: 'address', label: 'Alamat Lengkap', type: 'textarea', required: true, system: true },
      { key: 'certificate', label: 'Sertifikat', type: 'select', options: ['SHM', 'AJB', 'Petok D', 'PPJB', 'Strata Title', 'Gabungan'], required: true, system: true },
      { key: 'certificateStatus', label: 'Status Sertifikat', type: 'select', options: ['On Hand', 'Di Bank', 'Di BPR', 'KPR'], required: true, system: true },
      { key: 'price', label: 'Harga Jual (Rp)', type: 'price', required: false, system: true },
      { key: 'rentPrice', label: 'Harga Sewa / Tahun (Rp)', type: 'price', required: false, system: true },
      { key: 'landArea', label: 'Luas Tanah (m²)', type: 'number', required: false, system: true },
      { key: 'buildingArea', label: 'Luas Bangunan (m²)', type: 'number', required: false, system: true },
      { key: 'bedrooms', label: 'Kamar Tidur', type: 'number', required: false, system: true },
      { key: 'bathrooms', label: 'Kamar Mandi', type: 'number', required: false, system: true },
      { key: 'facing', label: 'Hadap Rumah / Properti', type: 'select', options: ['Tidak Ditentukan', 'Utara', 'Timur', 'Selatan', 'Barat', 'Timur Laut', 'Tenggara', 'Barat Daya', 'Barat Laut'], required: false, system: true },
      { key: 'floors', label: 'Jumlah Lantai', type: 'select', options: ['1 Lantai', '2 Lantai', '3 Lantai', '3+ Lantai'], required: false, system: true },
      { key: 'furnishing', label: 'Kondisi Perabotan', type: 'select', options: ['Unfurnished', 'Semi-Furnished', 'Furnished'], required: false, system: true },
      { key: 'specs', label: 'Spesifikasi Lengkap', type: 'textarea', required: true, system: true },
      { key: 'ownerId', label: 'Pemilik Properti (Jika Listing Sendiri)', type: 'owner_select', required: false, system: true },
      { key: 'coAgentId', label: 'Agent Rekanan (Jika Co-Broke Agent Lain)', type: 'coagent_select', required: false, system: true }
    ],
    deal: [
      { key: 'title', label: 'Nama Transaksi', type: 'text', required: true, system: true },
      { key: 'buyerId', label: 'Leads', type: 'buyer_select', required: true, system: true },
      { key: 'propertyId', label: 'Properti', type: 'property_select', required: true, system: true },
      { key: 'value', label: 'Nilai Deal / Kesepakatan (Rp)', type: 'price', required: true, system: true },
      { key: 'commissionPct', label: 'Komisi Total (%)', type: 'number', required: true, system: true },
      { key: 'coBrokerType', label: 'Skema Komisi', type: 'select', options: ['Solo (Agency 50% / Agent 50%)', 'Co-Broking (Agency 50% / Sisa 50:50)', 'Custom Split'], required: true, system: true },
      { key: 'agencySharePct', label: 'Potongan Kantor / Agency (%)', type: 'number', required: true, system: true },
      { key: 'mySharePct', label: 'Porsi Saya dari Sisa Komisi (%)', type: 'number', required: true, system: true },
      { key: 'paymentMethod', label: 'Metode Pembayaran', type: 'select', options: ['Cash Keras', 'KPR Bank', 'Cash Bertahap / Inhouse', 'Sewa Tahunan'], required: false, system: true },
      { key: 'stage', label: 'Tahap Pipeline', type: 'select', options: ['Prospek Baru', 'Survei Lokasi', 'Negosiasi / NUP', 'Proses KPR / Akad', 'Closing'], required: true, system: true },
      { key: 'dealNotes', label: 'Detail / Catatan Transaksi', type: 'textarea', required: false, system: true }
    ]
  };

  var initData = {
    schemas: JSON.parse(JSON.stringify(DEFAULT_SCHEMAS)),
    owners: [
      { id: 'o1', name: 'H. Hendra Wijaya', phone: '6281234567801', leadSource: 'FSBO', status: 'Jual', role: 'Pemilik Langsung', commission: 3, contract: 'Exclusive Listing', notes: 'SHM on hand.' },
      { id: 'o2', name: 'Ibu Ratna Kusuma', phone: '6281234567802', leadSource: 'Teman', status: 'Jual', role: 'Kuasa Jual', commission: 2.5, contract: 'Open Listing', notes: 'Konfirmasi H-1.' }
    ],
    coAgents: [
      { id: 'ca1', name: 'Rizal Pratama', phone: '6281234560099', agencyName: 'Partner Malang', notes: 'Co-broke area Lowokwaru & Suhat.' }
    ],
    buyers: [
      { id: 'b1', name: 'Budi Santoso', phone: '6281298765401', leadSource: 'Rumah123', propertyType: 'Rumah', seekMode: 'Beli', preferredCity: 'Kota Malang', entryDate: '2026-11-24', lastFollowUpDate: '2026-11-28', nextTask: 'Konfirmasi jam survei lokasi Ijen', followUpDate: TODAY_STR, need: '3 KT area Kota Malang dekat Ijen atau Klojen', budget: 1500000000, minLandArea: 100, minBedrooms: 3, facing: 'Timur', floors: '1 Lantai', status: 'Survei', matchStatus: 'Siap Survei' },
      { id: 'b2', name: 'Clara Natalia', phone: '6281298765402', leadSource: 'Instagram', propertyType: 'Ruko', seekMode: 'Beli', preferredCity: 'Kota Malang', entryDate: '2026-11-25', lastFollowUpDate: '2026-11-25', nextTask: 'Kirim rincian simulasi & penawaran harga', followUpDate: '2026-11-26', need: 'Ruko 2 lantai parkir luas area Suhat', budget: 2400000000, minLandArea: 80, minBedrooms: 0, facing: 'Bebas / Semua Arah', floors: '2 Lantai', status: 'Negosiasi', matchStatus: 'Sudah Ada Unit Cocok' }
    ],
    properties: [
      { id: 'p1', title: 'Rumah Minimalis Ijen', province: 'Jawa Timur', city: 'Kota Malang', district: 'Klojen', address: 'Jl. Ijen Blok A-12', type: 'Rumah', propertyStatus: 'Jual', urgency: 'Butuh Cepat (BU)', availability: 'Tersedia', sourceType: 'Listing Sendiri', coAgentName: '', certificate: 'SHM', certificateStatus: 'On Hand', price: 1450000000, landArea: 120, buildingArea: 95, bedrooms: 3, bathrooms: 2, facing: 'Timur', floors: '1 Lantai', specs: 'LT 120 / LB 95, 3 KT, 2 KM, Hadap Timur, 1 Lantai', ownerId: 'o1' },
      { id: 'p2', title: 'Ruko 2 Lantai Suhat', province: 'Jawa Timur', city: 'Kota Malang', district: 'Lowokwaru', address: 'Jl. Soekarno Hatta 88', type: 'Ruko', propertyStatus: 'Jual', urgency: 'Harga Pasar', availability: 'Tersedia', sourceType: 'Co-Broke Agent Lain', coAgentId: 'ca1', coAgentName: 'Rizal Pratama (Partner Malang) - 6281234560099', certificate: 'SHM', certificateStatus: 'Di Bank', price: 2300000000, landArea: 90, buildingArea: 160, bedrooms: 2, facing: 'Selatan', floors: '2 Lantai', specs: 'LT 90 / LB 160, 2 Lantai, Hadap Selatan', ownerId: '' }
    ],
    deals: [
      { id: 'd1', title: 'Pembelian Rumah Ijen - Pak Budi', buyerId: 'b1', propertyId: 'p1', value: 1420000000, commissionPct: 3, coBrokerType: 'Solo (Agency 50% / Agent 50%)', agencySharePct: 50, mySharePct: 100, paymentMethod: 'KPR Bank', stage: 'Survei Lokasi', dealNotes: 'Survei kedua bersama istri.' },
      { id: 'd2', title: 'Akuisisi Ruko Suhat - Bu Clara', buyerId: 'b2', propertyId: 'p2', value: 2250000000, commissionPct: 2.5, coBrokerType: 'Co-Broking (Agency 50% / Sisa 50:50)', agencySharePct: 50, mySharePct: 50, paymentMethod: 'Cash Keras', stage: 'Negosiasi / NUP', dealNotes: 'Tawar di 2,25M bersih.' }
    ],
    activities: [
      { id: 'a1', text: 'Jadwal survei lokasi bersama Pak Budi.', time: 'Hari ini' }
    ]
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
        if (!Array.isArray(db.coAgents)) db.coAgents = JSON.parse(JSON.stringify(initData.coAgents));
      }
    }
  } catch (err) {}

  function cleanDb() {
    function toList(v) {
      var arr = Array.isArray(v) ? v : (v && typeof v === 'object' ? Object.keys(v).map(function (k) { return v[k]; }) : []);
      return arr.filter(function (x) { return x && typeof x === 'object'; });
    }
    ['owners', 'coAgents', 'buyers', 'properties', 'deals', 'activities'].forEach(function (k) { db[k] = toList(db[k]); });
    if (!db.schemas || typeof db.schemas !== 'object') db.schemas = JSON.parse(JSON.stringify(DEFAULT_SCHEMAS));
    Object.keys(db.schemas).forEach(function (m) { db.schemas[m] = toList(db.schemas[m]); });
  }

  function migrateUrgencyToProperty() {
    cleanDb();
    if (!db || !db.schemas) return;
    if (Array.isArray(db.schemas.owner)) {
      db.schemas.owner = db.schemas.owner.filter(function (f) { return f.key !== 'urgency'; });
    }
    if (Array.isArray(db.schemas.property)) {
      var hasPropUrg = db.schemas.property.some(function (f) { return f.key === 'urgency'; });
      if (!hasPropUrg) {
        var stIdx = db.schemas.property.findIndex(function (f) { return f.key === 'propertyStatus'; });
        var urgField = { key: 'urgency', label: 'Urgensi', type: 'select', options: ['Butuh Cepat (BU)', 'Harga Pasar', 'Overprice'], required: true, system: true };
        if (stIdx !== -1) db.schemas.property.splice(stIdx + 1, 0, urgField);
        else db.schemas.property.unshift(urgField);
      }
    }
    if (Array.isArray(db.properties)) {
      db.properties.forEach(function (p) {
        if (!p.urgency) {
          var own = Array.isArray(db.owners) ? db.owners.find(function (o) { return o.id === p.ownerId; }) : null;
          p.urgency = (own && own.urgency) ? own.urgency : 'Harga Pasar';
        }
      });
    }
  }
  migrateUrgencyToProperty();

  function migrateSchemaFields() {
    if (!db || !db.schemas) return;
    var menus = ['owner', 'buyer', 'property', 'deal'];
    menus.forEach(function (m) {
      var defList = DEFAULT_SCHEMAS[m] || [];
      if (!Array.isArray(db.schemas[m])) {
        db.schemas[m] = JSON.parse(JSON.stringify(defList));
        return;
      }
      db.schemas[m].forEach(function (item) {
        if (!item) return;
        if (item.key === 'bedrooms' && item.label === 'Jumlah Kamar Tidur') item.label = 'Kamar Tidur';
        if (item.key === 'minBedrooms' && item.label === 'Jumlah Kamar Tidur Min') item.label = 'Kamar Tidur Min';
        if (item.key === 'bathrooms' && item.label === 'Jumlah Kamar Mandi') item.label = 'Kamar Mandi';
        if (item.key === 'price' && item.label === 'Harga (Rp)') item.label = 'Harga Jual (Rp)';
        if (item.key === 'propertyStatus' && Array.isArray(item.options) && item.options.indexOf('Jual & Sewa') === -1) {
          item.options.push('Jual & Sewa');
        }
      });
      var existingKeys = {};
      db.schemas[m].forEach(function (item) {
        if (item && item.key) existingKeys[item.key] = true;
      });
      defList.forEach(function (defItem, idx) {
        if (!existingKeys[defItem.key]) {
          var clone = JSON.parse(JSON.stringify(defItem));
          var insertAt = Math.min(idx, db.schemas[m].length);
          db.schemas[m].splice(insertAt, 0, clone);
        }
      });
    });
  }
  migrateSchemaFields();

  function isKostText(txt) {
    return /\b(kost|kos|pondokan|indekos|rumah\s*kost|rumah\s*kos)\b/i.test(String(txt || ''));
  }

  function getLeadTypeBlob(b) {
    if (!b) return '';
    return [b.propertyType, b.need, b.nextTask].filter(Boolean).join(' ');
  }

  function normalizeTypeLabel(rawType, fallbackText) {
    var t = String(rawType || '').trim();
    var tl = t.toLowerCase();
    var fb = String(fallbackText || '').toLowerCase();
    var combined = tl + ' ' + fb;

    if (isKostText(tl) || (tl === 'rumah' && isKostText(fb))) return 'Rumah Kost';

    if (tl) {
      if (tl === 'tanah' || tl === 'kavling' || tl === 'lahan' || tl.indexOf('tanah') !== -1 || tl.indexOf('kavling') !== -1) return 'Tanah';
      if (tl === 'rumah' || tl.indexOf('rumah') !== -1) return 'Rumah';
      if (tl === 'ruko' || tl.indexOf('ruko') !== -1) return 'Ruko';
      if (tl === 'apartemen' || tl.indexOf('apartemen') !== -1) return 'Apartemen';
      if (tl === 'gudang' || tl.indexOf('gudang') !== -1) return 'Gudang';
      if (tl === 'hotel' || tl.indexOf('hotel') !== -1) return 'Hotel';
      return t;
    }

    if (isKostText(combined)) return 'Rumah Kost';
    if (/(cari|butuh|beli|invest)\s*(tanah|kavling|lahan)|\b(tanah|kavling)\b/.test(fb)) return 'Tanah';
    if (/(cari|butuh|beli)\s*ruko|\bruko\b/.test(fb)) return 'Ruko';
    if (/(cari|butuh|beli)\s*rumah|\brumah\b/.test(fb)) return 'Rumah';
    return '';
  }

  function getLeadTypeLabel(b) {
    if (!b) return 'Rumah';
    var blob = getLeadTypeBlob(b);
    if (b.propertyType === 'Rumah Kost' || isKostText(blob)) return 'Rumah Kost';
    return normalizeTypeLabel(b.propertyType, [b.need, b.nextTask].filter(Boolean).join(' ')) || b.propertyType || 'Rumah';
  }

  function migrateLegacyLeadTypes() {
    cleanDb();
    if (!Array.isArray(db.buyers)) return 0;
    var changed = 0;
    db.buyers.forEach(function (b) {
      if (!b) return;
      var detected = getLeadTypeLabel(b);
      if (detected && b.propertyType !== detected) {
        b.propertyType = detected;
        changed++;
      }
    });
    return changed;
  }

  var qText = '';
  var dragId = null;
  var currentSettingMenu = 'owner';

  function esc(str) {
    return String(str === undefined || str === null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/'/g, '&#39;')
      .replace(/"/g, '&quot;');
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
    return 'https://wa.me/' + num + '?text=' + encodeURIComponent(String(text).replace(/([\uD800-\uDBFF][\uDC00-\uDFFF])|[\uD800-\uDFFF]/g, function (m, pair) { return pair || ''; }));
  }

  function getSchema(menu) {
    if (!db.schemas[menu]) db.schemas[menu] = JSON.parse(JSON.stringify(DEFAULT_SCHEMAS[menu] || []));
    return db.schemas[menu];
  }

  function hasField(menu, key) {
    return getSchema(menu).some(function (f) { return f.key === key; });
  }

  function getCustomFields(menu) {
    return getSchema(menu).filter(function (f) { return !f.system; });
  }

  function addActivity(msg) {
    db.activities.unshift({ id: 'a' + Date.now(), text: msg, time: 'Baru saja' });
  }

  var undoLockUntil = 0;

  var cloudEnabled = false;
  var cloudUser = null;
  var cloudUnsub = null;
  var isApplyingRemote = false;
  var localOnlyMode = false;
  try {
    if (window.sessionStorage && window.sessionStorage.getItem(LOCAL_ONLY_KEY) === '1') {
      localOnlyMode = true;
    }
  } catch (e) {}
  var firestoreDb = null;

  function pushToCloud() {
    if (!cloudEnabled || !cloudUser || isApplyingRemote || !firestoreDb) return;
    var docRef = firestoreDb.collection('mjr_workspaces').doc(cloudUser.uid);
    setCloudStatus('Menyimpan ke Cloud...', 'Sinkronisasi data ke Firestore.', false);
    var cleanPayload = JSON.parse(JSON.stringify(db));
    docRef.set({
      data: cleanPayload,
      updatedAt: new Date().toISOString(),
      ownerEmail: cloudUser.email || ''
    }, { merge: true }).then(function () {
      setCloudStatus('Cloud Tersinkron', 'Akun: ' + (cloudUser.email || 'Aktif'), false);
    }).catch(function (err) {
      setCloudStatus('Gagal Simpan Cloud', err && err.message ? err.message : 'Cek koneksi/rules', true);
    });
  }

  function saveDb() {
    try { window.localStorage.setItem(KEY, JSON.stringify(db)); } catch (err) {}
    render();
    if (cloudEnabled && cloudUser && !isApplyingRemote) {
      pushToCloud();
    }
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
    if (onUndo) {
      var undoBtn = byId('mjrToastUndo');
      if (undoBtn) {
        undoBtn.onclick = function () {
          onUndo();
          box.classList.add('hidden');
          if (undoTimer) clearTimeout(undoTimer);
        };
      }
    }
    undoTimer = setTimeout(function () {
      box.classList.add('hidden');
    }, btnLabel ? 12000 : 6000);
  }

  function recordAuditLog(action, targetType, targetId, summary) {
    var entry = {
      id: 'audit_' + Date.now() + '_' + Math.floor(Math.random() * 1000),
      action: action,
      targetType: targetType,
      targetId: targetId || '',
      summary: summary || '',
      actorEmail: (cloudUser && cloudUser.email) ? cloudUser.email : 'local-only',
      actorUid: (cloudUser && cloudUser.uid) ? cloudUser.uid : '',
      createdAt: new Date().toISOString()
    };

    if (!Array.isArray(db.auditLogs)) db.auditLogs = [];
    db.auditLogs.unshift(entry);
    if (db.auditLogs.length > 200) db.auditLogs = db.auditLogs.slice(0, 200);

    if (cloudEnabled && cloudUser && firestoreDb) {
      firestoreDb
        .collection('mjr_workspaces')
        .doc(cloudUser.uid)
        .collection('audit_logs')
        .doc(entry.id)
        .set(entry)
        .catch(function () {});
    }
  }

  function calcDealCommission(deal) {
    var prop = db.properties.find(function (p) { return p.id === deal.propertyId; });
    var own = prop ? db.owners.find(function (o) { return o.id === prop.ownerId; }) : null;
    var pct = (deal.commissionPct !== undefined && deal.commissionPct !== '')
      ? Number(deal.commissionPct)
      : (own ? Number(own.commission || 2.5) : 2.5);
    var agencyPct = (deal.agencySharePct !== undefined && deal.agencySharePct !== '')
      ? Number(deal.agencySharePct)
      : 50;
    var isCoBrokeStr = String(deal.coBrokerType || '').indexOf('Co-Broking') !== -1 || String(deal.coBrokerType || '').indexOf('50:50') !== -1;
    var share = (deal.mySharePct !== undefined && deal.mySharePct !== '')
      ? Number(deal.mySharePct)
      : (isCoBrokeStr ? 50 : 100);
    var gross = (Number(deal.value || 0) * pct) / 100;
    var agencyAmt = (gross * agencyPct) / 100;
    var remaining = Math.max(0, gross - agencyAmt);
    var net = (remaining * share) / 100;
    return { pct: pct, agencyPct: agencyPct, agencyAmt: agencyAmt, remaining: remaining, share: share, gross: gross, net: net };
  }

  function getFollowUpBadge(buyer) {
    var closed = ['Deal', 'Batal', 'No Respon'].indexOf(buyer.status) !== -1;
    if (closed || !buyer.followUpDate) return { code: 'none', html: '' };
    if (buyer.followUpDate < TODAY_STR) {
      return { code: 'overdue', html: "<span class='tag tag-red'>Lewat Jadwal</span>" };
    }
    if (buyer.followUpDate === TODAY_STR) {
      return { code: 'today', html: "<span class='tag tag-amber'>Task Hari Ini</span>" };
    }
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
    var panels = document.querySelectorAll('.tab-panel');
    for (var i = 0; i < panels.length; i++) panels[i].classList.add('hidden');
    var target = byId('tab-' + name);
    if (target) target.classList.remove('hidden');

    var btns = document.querySelectorAll('.nav-btn');
    for (var j = 0; j < btns.length; j++) {
      btns[j].classList.toggle('active', btns[j].getAttribute('data-tab') === name);
    }
    if (name === 'matchmaker') {
      renderMatchmakerTab(true);
    }
  }

  function getStages() {
    var stField = getSchema('deal').find(function (f) { return f.key === 'stage'; });
    return (stField && stField.options && stField.options.length)
      ? stField.options
      : ['Prospek Baru', 'Survei Lokasi', 'Negosiasi / NUP', 'Proses KPR / Akad', 'Closing'];
  }

  function propSupportsMode(p, mode) {
    var st = p.propertyStatus || 'Jual';
    if (st === 'Jual & Sewa') return true;
    return st === mode;
  }

  function getPropPriceForMode(p, mode) {
    if (mode === 'Sewa') {
      var r = Number(p.rentPrice || 0);
      if (r > 0) return r;
      if ((p.propertyStatus || 'Jual') === 'Sewa') return Number(p.price || 0);
      return 0;
    }
    var s = Number(p.price || 0);
    if (s > 0) return s;
    if ((p.propertyStatus || 'Jual') === 'Sewa') return Number(p.rentPrice || 0);
    return 0;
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
    if (st === 'Sewa') {
      return rp(rentP > 0 ? rentP : saleP) + (rentP > 0 ? '/thn' : '');
    }
    return rp(saleP > 0 ? saleP : rentP);
  }

  function updateCityAndDistrictFilterDropdowns() {
    var citySel = byId('fPropCity');
    var distSel = byId('fPropDistrict');
    if (!citySel) return;
    var prevCity = citySel.value;
    var cityMap = {};
    db.properties.forEach(function (p) { if (p.city) cityMap[p.city] = true; });
    var cities = Object.keys(cityMap).sort();
    citySel.innerHTML = "<option value=''>Semua Kota/Kab</option>" + cities.map(function (c) {
      return "<option value='" + esc(c) + "'" + (c === prevCity ? ' selected' : '') + '>' + esc(c) + '</option>';
    }).join('');

    if (distSel) {
      var prevDist = distSel.value;
      var distMap = {};
      db.properties.forEach(function (p) {
        if (!p.district) return;
        if (citySel.value && p.city !== citySel.value) return;
        distMap[p.district] = true;
      });
      var districts = Object.keys(distMap).sort();
      distSel.innerHTML = "<option value=''>Semua Kecamatan</option>" + districts.map(function (d) {
        return "<option value='" + esc(d) + "'" + (d === prevDist ? ' selected' : '') + '>' + esc(d) + '</option>';
      }).join('');
    }
  }

  var propSummaryOpen = false;
  function renderPropSummaryPanel() {
    var panel = byId('propSummaryPanel');
    if (!panel) return;
    if (!propSummaryOpen) {
      panel.classList.add('hidden');
      return;
    }
    panel.classList.remove('hidden');
    var types = ['Rumah', 'Rumah Kost', 'Ruko', 'Tanah', 'Apartemen', 'Gudang', 'Hotel'];
    var activeType = getVal('fPropType');

    var chips = types.map(function (tp) {
      var items = db.properties.filter(function (p) {
        return (normalizeTypeLabel(p.type, [p.type, p.title, p.specs, p.address].filter(Boolean).join(' ')) || p.type) === tp;
      });
      var avail = items.filter(function (p) { return (p.availability || 'Tersedia') === 'Tersedia'; }).length;
      var forSale = items.filter(function (p) {
        return (p.availability || 'Tersedia') === 'Tersedia' && propSupportsMode(p, 'Jual');
      }).length;
      var sold = items.length - avail;
      var isActive = activeType === tp ? ' active' : '';
      return "<button type='button' class='prop-stat-chip" + isActive + "' data-quick-type='" + esc(tp) + "'>" +
        '<span>' + esc(tp) + '</span><b>' + items.length + '</b>' +
        "<span style='color:#64748b;font-size:11px;'>(Jual: " + forSale + ' &bull; Laku: ' + sold + ')</span></button>';
    }).join('');

    panel.innerHTML =
      "<div style='width:100%;display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:4px;'>" +
        "<strong style='font-size:12px;color:#0f172a;'>Ringkasan Stok per Tipe (klik untuk filter)</strong>" +
        "<button type='button' id='clearQuickTypeBtn' class='btn-sm'>Semua Tipe</button></div>" + chips;

    panel.querySelectorAll('[data-quick-type]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var sel = byId('fPropType');
        if (sel) { sel.value = this.getAttribute('data-quick-type'); render(); }
      });
    });
    var clrBtn = byId('clearQuickTypeBtn');
    if (clrBtn) {
      clrBtn.addEventListener('click', function () {
        var sel = byId('fPropType');
        if (sel) { sel.value = ''; render(); }
      });
    }
  }

  var togglePropSummaryBtn = byId('togglePropSummaryBtn');
  if (togglePropSummaryBtn) {
    togglePropSummaryBtn.addEventListener('click', function () {
      propSummaryOpen = !propSummaryOpen;
      this.setAttribute('aria-expanded', String(propSummaryOpen));
      renderPropSummaryPanel();
    });
  }

  var renderErrors = [];
  function safeSection(name, fn) {
    try { fn(); } catch (err) {
      console.error(name, err);
      renderErrors.push(name + ': ' + (err && err.message ? err.message : err));
    }
  }

  function showRenderErrors() {
    var box = byId('renderErrorBox');
    var main = document.querySelector('.content');
    if (!box && main) {
      box = document.createElement('div');
      box.id = 'renderErrorBox';
      box.className = 'dup-warn';
      main.insertBefore(box, main.firstChild);
    }
    if (!box) return;
    box.classList.toggle('hidden', !renderErrors.length);
    box.textContent = renderErrors.length ? 'Ada data bermasalah. ' + renderErrors.join(' | ') : '';
  }

  var DEFAULT_DEAL_CHECKLIST = [
    'Cek kelengkapan sertifikat & PBB',
    'BI Checking / Pra-appraisal KPR',
    'Pembayaran Tanda Jadi / NUP',
    'PPJB / AJB & proses Notaris/PPAT',
    'Akad / Pelunasan & serah terima kunci',
    'Invoice & pelunasan komisi'
  ];

  function normalizeDealChecklist(deal) {
    if (!deal) return [];
    var map = {};
    if (Array.isArray(deal.checklist)) {
      deal.checklist.forEach(function (it) {
        if (it && it.label) map[it.label] = !!it.done;
      });
    }
    return DEFAULT_DEAL_CHECKLIST.map(function (lbl) {
      return { label: lbl, done: !!map[lbl] };
    });
  }

  function renderDealChecklistHtml(deal) {
    var items = normalizeDealChecklist(deal);
    var doneCount = items.filter(function (x) { return x.done; }).length;
    var pct = Math.round((doneCount / items.length) * 100);
    return "<div class='deal-checklist' style='margin-top:8px;padding:7px 8px;background:#f8fafc;border:1px solid #e2e8f0;border-radius:8px;'>" +
      "<div style='display:flex;justify-content:space-between;align-items:center;font-size:11px;font-weight:700;color:#334155;margin-bottom:5px;'>" +
        '<span style="margin-right:8px;">Checklist Akad/Closing</span>' +
        "<span style='color:" + (pct === 100 ? '#059669' : '#475569') + ";'>" + doneCount + '/' + items.length + ' (' + pct + '%)</span></div>' +
      "<div style='height:4px;background:#e2e8f0;border-radius:999px;overflow:hidden;margin-bottom:6px;'>" +
        "<div style='height:100%;width:" + pct + "%;background:" + (pct === 100 ? '#059669' : '#0284c7') + ";'></div></div>" +
      items.map(function (it, idx) {
        return "<label style='display:flex;align-items:center;gap:6px;font-size:11px;color:" + (it.done ? '#065f46' : '#334155') + ";cursor:pointer;margin-bottom:3px;'>" +
          "<input type='checkbox' data-deal-chk='" + esc(deal.id) + "' data-chk-idx='" + idx + "'" + (it.done ? ' checked' : '') + " style='margin:0;cursor:pointer;' />" +
          "<span style='" + (it.done ? 'text-decoration:line-through;opacity:0.85;' : '') + "'>" + esc(it.label) + '</span></label>';
      }).join('') + '</div>';
  }

  function renderSourceAttributionHtml() {
    var sources = ['Instagram', 'Facebook', 'Rumah123', 'Pin Home', 'TikTok', 'Threads', 'FSBO'];
    var buyerById = {};
    (db.buyers || []).forEach(function (b) { buyerById[b.id] = b; });
    var map = {};
    function ensureSrc(k) {
      var key = k || 'Lainnya';
      if (!map[key]) map[key] = { source: key, leads: 0, activeDeals: 0, closingDeals: 0, netComm: 0 };
      return map[key];
    }
    sources.forEach(ensureSrc);
    (db.buyers || []).forEach(function (b) { ensureSrc(b.leadSource).leads++; });
    (db.deals || []).forEach(function (d) {
      var lead = buyerById[d.buyerId];
      var row = ensureSrc(lead ? lead.leadSource : 'Lainnya');
      var net = calcDealCommission(d).net;
      if (d.stage === 'Closing') { row.closingDeals++; row.netComm += net; }
      else { row.activeDeals++; }
    });
    var rows = Object.keys(map).map(function (k) { return map[k]; }).filter(function (r) {
      return r.leads > 0 || r.activeDeals > 0 || r.closingDeals > 0;
    }).sort(function (a, b) {
      if (b.closingDeals !== a.closingDeals) return b.closingDeals - a.closingDeals;
      if (b.netComm !== a.netComm) return b.netComm - a.netComm;
      return b.leads - a.leads;
    });
    if (!rows.length) return '';
    return "<div class='card' style='margin-top:14px;'>" +
      "<div style='display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;'>" +
        "<strong style='font-size:14px;'>Source-to-Closing (Performa Kanal Lead)</strong>" +
        "<span style='font-size:11px;color:#64748b;'>Berbasis relasi Leads &rarr; Transaksi</span></div>" +
      "<div style='overflow-x:auto;'><table style='width:100%;border-collapse:collapse;font-size:12px;'>" +
        "<thead><tr style='text-align:left;border-bottom:1px solid #e2e8f0;color:#64748b;'>" +
          "<th style='padding:6px 8px;'>Kanal</th><th style='padding:6px 8px;'>Leads</th><th style='padding:6px 8px;'>Deal Aktif</th><th style='padding:6px 8px;'>Closing</th><th style='padding:6px 8px;'>Komisi Bersih Closing</th>" +
        "</tr></thead><tbody>" +
        rows.map(function (r) {
          return "<tr style='border-bottom:1px solid #f1f5f9;'>" +
            "<td style='padding:6px 8px;'><b>" + esc(r.source) + "</b></td>" +
            "<td style='padding:6px 8px;'>" + r.leads + "</td>" +
            "<td style='padding:6px 8px;'>" + r.activeDeals + "</td>" +
            "<td style='padding:6px 8px;color:#059669;font-weight:700;'>" + r.closingDeals + "</td>" +
            "<td style='padding:6px 8px;font-weight:700;'>" + rp(r.netComm) + "</td></tr>";
        }).join('') + '</tbody></table></div></div>';
  }

  function render() {
    renderErrors = [];
    cleanDb();
    var q = qText.toLowerCase();
    var stages = [];
    safeSection('Tahap', function () { stages = getStages(); });

    safeSection('Ringkasan', function () {
      var activeDeals = db.deals.filter(function (d) { return d.stage !== 'Closing'; });
      var closedDeals = db.deals.filter(function (d) { return d.stage === 'Closing'; });
      var pipeSum = activeDeals.reduce(function (s, d) { return s + Number(d.value || 0); }, 0);
      var projCommSum = activeDeals.reduce(function (s, d) { return s + calcDealCommission(d).net; }, 0);
      var realizedCommSum = closedDeals.reduce(function (s, d) { return s + calcDealCommission(d).net; }, 0);

      setHtml('kpiBox',
        "<div class='card'><div style='font-size:12px;color:#64748b;'>Pipeline Aktif (" + activeDeals.length + " Deal)</div><div style='font-size:18px;font-weight:700;margin-top:4px;'>" + rp(pipeSum) + '</div></div>' +
        "<div class='card'><div style='font-size:12px;color:#64748b;'>Proyeksi Komisi Bersih</div><div style='font-size:18px;font-weight:700;color:#059669;margin-top:4px;'>" + rp(projCommSum) + '</div></div>' +
        "<div class='card'><div style='font-size:12px;color:#64748b;'>Komisi Closing (" + closedDeals.length + " Deal)</div><div style='font-size:18px;font-weight:700;color:#1d4ed8;margin-top:4px;'>" + rp(realizedCommSum) + '</div></div>' +
        "<div class='card'><div style='font-size:12px;color:#64748b;'>Inventaris &amp; Leads</div><div style='font-size:18px;font-weight:700;margin-top:4px;'>" + db.properties.length + ' Unit / ' + db.buyers.length + ' Leads</div></div>'
      );
      var kpiEl = byId('kpiBox');
      var attrBox = byId('sourceAttrBox');
      if (!attrBox && kpiEl && kpiEl.parentNode) {
        attrBox = document.createElement('div');
        attrBox.id = 'sourceAttrBox';
        kpiEl.parentNode.insertBefore(attrBox, kpiEl.nextSibling);
      }
      if (attrBox) attrBox.innerHTML = renderSourceAttributionHtml();
    });

    safeSection('Follow Up', function () {
      var dueLeads = db.buyers.filter(function (b) {
        var st = getFollowUpBadge(b).code;
        return st === 'overdue' || st === 'today';
      }).sort(function (a, b) {
        return String(a.followUpDate).localeCompare(String(b.followUpDate));
      });

      var fuNavBadge = byId('fuNavBadge');
      if (fuNavBadge) {
        if (dueLeads.length > 0) {
          fuNavBadge.textContent = dueLeads.length;
          fuNavBadge.classList.remove('hidden');
        } else {
          fuNavBadge.classList.add('hidden');
        }
      }

      setHtml('fuDashBox', dueLeads.length ? dueLeads.map(function (b) {
        var badge = getFollowUpBadge(b);
        var msg = 'Halo ' + b.name + ', saya dari MalangJualRumah ingin follow up rencana ' + (b.seekMode || 'beli') + ' ' + (b.propertyType || 'properti') + '.';
        return "<div style='padding:8px;border:1px solid #e2e8f0;border-radius:8px;margin-bottom:6px;display:flex;justify-content:space-between;align-items:center;gap:8px;'>" +
          '<div><b>' + esc(b.name) + '</b> ' + badge.html +
          (b.nextTask ? "<div style='font-size:12px;color:#0f172a;font-weight:600;margin-top:2px;'>Task: " + esc(b.nextTask) + '</div>' : '') +
          "<div style='font-size:11px;color:#64748b;'>Jadwal: " + esc(b.followUpDate) + ' &bull; ' + esc(b.propertyType || '') + '</div></div>' +
          "<div class='act-group'>" +
            "<button type='button' class='btn-sm' data-touchpoint-buyer='" + b.id + "'>Log Kontak</button>" +
            "<button type='button' class='btn-sm btn-edit' data-done-fu='" + b.id + "'>Selesai FU</button>" +
            "<a class='btn-wa' target='_blank' rel='noopener' href='" + waUrl(b.phone, msg) + "'>WA</a>" +
          '</div></div>';
      }).join('') : "<div style='color:#94a3b8;font-size:13px;'>Semua jadwal follow up aman hari ini.</div>");

      var staleLeads = db.buyers.filter(isStaleLead);
      var staleBox = byId('staleDashBox');
      var fuBox = byId('fuDashBox');
      if (!staleBox && fuBox && fuBox.parentNode) {
        var wrap = document.createElement('div');
        wrap.style.marginTop = '12px';
        wrap.innerHTML = "<div style='display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;'><strong style='font-size:13px;color:#b45309;'>Stale Leads (&gt; 7 hari tanpa FU)</strong><span id='staleDashCount' class='tag tag-amber' style='margin-top:0;'>0</span></div><div id='staleDashBox'></div>";
        fuBox.parentNode.appendChild(wrap);
        staleBox = byId('staleDashBox');
      }
      var staleCntEl = byId('staleDashCount');
      if (staleCntEl) staleCntEl.textContent = staleLeads.length;
      if (staleBox) {
        staleBox.innerHTML = staleLeads.length ? staleLeads.slice(0, 8).map(function (b) {
          var refD = b.lastFollowUpDate || b.entryDate || '-';
          var daysAgo = Math.floor((Date.now() - new Date(refD + 'T00:00:00').getTime()) / 86400000);
          return "<div style='padding:7px 8px;border:1px solid #fed7aa;background:#fff7ed;border-radius:8px;margin-bottom:6px;display:flex;justify-content:space-between;align-items:center;gap:8px;'>" +
            '<div><b>' + esc(b.name) + "</b> <span class='tag tag-amber'>" + daysAgo + ' hari</span>' +
            "<div style='font-size:11px;color:#7c2d12;'>FU terakhir: " + esc(refD) + ' &bull; ' + esc(b.preferredCity || b.propertyType || '-') + '</div></div>' +
            "<div class='act-group'><button type='button' class='btn-sm btn-edit' data-done-fu='" + b.id + "'>FU Sekarang</button></div></div>";
        }).join('') : "<div style='color:#94a3b8;font-size:12px;'>Tidak ada leads mengendap &gt; 7 hari.</div>";
      }
    });

    safeSection('Listing BU', function () {
      var bus = db.properties.filter(function (p) {
        return String(p.urgency || '').indexOf('Cepat') !== -1 && (p.availability || 'Tersedia') === 'Tersedia';
      });
      setHtml('buBox', bus.length ? bus.map(function (p) {
        var own = db.owners.find(function (o) { return o.id === p.ownerId; });
        var locText = [p.district, p.city].filter(Boolean).join(', ');
        return "<div style='padding:8px;border:1px solid #fde68a;background:#fffbeb;border-radius:8px;margin-bottom:6px;display:flex;justify-content:space-between;align-items:center;gap:8px;'>" +
          '<div><b>' + esc(p.title) + "</b> <span class='tag tag-amber' style='margin-top:0;'>" + esc(p.urgency) + '</span>' +
          "<div style='font-size:12px;color:#059669;font-weight:700;margin-top:2px;'>" + formatPropPriceSummary(p) + (locText ? " <span style='color:#64748b;font-weight:400;'>&bull; " + esc(locText) + '</span>' : '') + '</div>' +
          "<div style='font-size:11px;color:#475569;'>Pemilik: " + esc(own ? own.name : '-') + (own ? ' (Komisi ' + esc(own.commission || 0) + '%)' : '') + '</div></div>' +
          "<div class='act-group'>" +
            "<button type='button' class='btn-sm btn-match' data-match-prop='" + p.id + "'>Cari Leads</button>" +
            (own ? "<a class='btn-wa' target='_blank' rel='noopener' href='" + waUrl(own.phone, 'Halo ' + own.name + ', terkait unit ' + p.title) + "'>WA</a>" : '') +
          '</div></div>';
      }).join('') : "<div style='color:#94a3b8;font-size:13px;'>Belum ada listing BU.</div>");
    });

    safeSection('Aktivitas', function () {
      setHtml('actBox', db.activities.slice(0, 6).map(function (a) {
        return "<div style='padding:8px;border:1px solid #e2e8f0;border-radius:8px;margin-bottom:6px;font-size:13px;'>" + esc(a.text) + " <span style='color:#94a3b8;font-size:11px;'>(" + esc(a.time) + ')</span></div>';
      }).join(''));
    });

    safeSection('Pipeline', function () {
      var dealCustom = getCustomFields('deal');
      setHtml('kanbanBox', stages.map(function (st) {
        var list = db.deals.filter(function (d) {
          return d.stage === st && JSON.stringify(d).toLowerCase().indexOf(q) !== -1;
        });
        var colValueSum = list.reduce(function (s, d) { return s + Number(d.value || 0); }, 0);
        var cards = list.map(function (d) {
          var lead = db.buyers.find(function (b) { return b.id === d.buyerId; });
          var prop = db.properties.find(function (p) { return p.id === d.propertyId; });
          var comm = calcDealCommission(d);
          var customHtml = dealCustom.map(function (cf) {
            var v = d[cf.key];
            if (!v && v !== 0) return '';
            return "<div style='font-size:11px;color:#475569;margin-top:2px;'>" + esc(cf.label) + ': <b>' + esc(cf.type === 'price' ? rp(v) : v) + '</b></div>';
          }).join('');

          return "<div draggable='true' data-did='" + d.id + "' class='dcard'>" +
            "<div style='font-weight:700;font-size:13px;'>" + esc(d.title) + '</div>' +
            (lead ? "<div style='font-size:11px;color:#475569;margin-top:3px;'>Leads: <b>" + esc(lead.name) + '</b></div>' : '') +
            (prop ? "<div style='font-size:11px;color:#475569;'>Unit: <b>" + esc(prop.title) + '</b></div>' : '') +
            (d.paymentMethod ? "<span class='tag tag-blue'>" + esc(d.paymentMethod) + '</span>' : '') +
            "<div style='font-size:13px;font-weight:700;color:#0f172a;margin-top:6px;'>Deal: " + rp(d.value) + '</div>' +
            "<div class='comm-box'><div>Komisi (" + comm.pct + '%): <b>' + rp(comm.gross) + '</b></div>' +
            "<div style='font-size:11px;'>Porsi Saya (" + comm.share + '% sisa): <b>' + rp(comm.net) + '</b></div></div>' +
            renderDealChecklistHtml(d) + customHtml +
            "<div class='act-group' style='margin-top:8px;padding-top:6px;border-top:1px solid #f1f5f9;'>" +
              "<button type='button' class='btn-sm btn-edit' data-edit-deal='" + d.id + "'>Edit</button>" +
              "<button type='button' class='btn-sm btn-del' data-del-deal='" + d.id + "'>Hapus</button>" +
            '</div></div>';
        }).join('');
        return "<div data-stage='" + esc(st) + "' class='col dropcol'>" +
          "<div style='display:flex;justify-content:space-between;align-items:center;'><strong>" + esc(st) + ' (' + list.length + ')</strong></div>' +
          "<div style='font-size:11px;color:#64748b;margin-top:2px;'>Total: " + rp(colValueSum) + '</div>' + cards + '</div>';
      }).join(''));

      document.querySelectorAll('.dcard').forEach(function (card) {
        card.addEventListener('dragstart', function () { dragId = this.getAttribute('data-did'); });
      });
      document.querySelectorAll('.dropcol').forEach(function (col) {
        col.addEventListener('dragover', function (e) { e.preventDefault(); });
        col.addEventListener('drop', function (e) {
          e.preventDefault();
          var st = this.getAttribute('data-stage');
          var deal = db.deals.find(function (x) { return x.id === dragId; });
          if (deal && deal.stage !== st) {
            deal.stage = st;
            if (st === 'Closing') {
              var prop = db.properties.find(function (p) { return p.id === deal.propertyId; });
              if (prop) prop.availability = 'Terjual / Tersewa';
              var lead = db.buyers.find(function (b) { return b.id === deal.buyerId; });
              if (lead) lead.status = 'Deal';
              addActivity('CLOSING: "' + deal.title + '" selesai.');
              recordAuditLog('DEAL_CLOSING', 'deal', deal.id, 'Closing transaksi: ' + (deal.title || ''));
            }
            saveDb();
          }
        });
      });
    });

    safeSection('Inventaris', function () {
      if (!byId('propBox')) return;
      updateCityAndDistrictFilterDropdowns();
      renderPropSummaryPanel();
      var fType = getVal('fPropType');
      var fStatus = getVal('fPropStatus');
      var fUrgency = getVal('fPropUrgency');
      var fAvail = getVal('fPropAvail');
      var fCity = getVal('fPropCity');
      var fDistrict = getVal('fPropDistrict');
      var fMaxP = parsePrice(getVal('fPropMaxPrice'));

      var filteredProps = db.properties.filter(function (p) {
        if (q && JSON.stringify(p).toLowerCase().indexOf(q) === -1) return false;
        if (fType && normalizeTypeLabel(p.type, [p.type, p.title, p.specs, p.address].filter(Boolean).join(' ')) !== normalizeTypeLabel(fType)) return false;
        if (fStatus && !propSupportsMode(p, fStatus)) return false;
        if (fUrgency && (p.urgency || '') !== fUrgency) return false;
        if (fAvail && (p.availability || 'Tersedia') !== fAvail) return false;
        if (fCity && p.city !== fCity) return false;
        if (fDistrict && (p.district || '') !== fDistrict) return false;
        if (fMaxP > 0 && getPropPriceForMode(p, fStatus === 'Sewa' ? 'Sewa' : 'Jual') > fMaxP) return false;
        return true;
      });

      setHtml('propBox', filteredProps.length ? filteredProps.map(function (p) {
        var own = db.owners.find(function (o) { return o.id === p.ownerId; });
        var loc = [p.district, p.city, p.province].filter(Boolean).join(', ');
        var isSold = (p.availability || 'Tersedia') !== 'Tersedia';
        var normPType = normalizeTypeLabel(p.type, [p.type, p.title, p.specs, p.address].filter(Boolean).join(' ')) || p.type || 'Property';
        return "<div class='card prop-card" + (isSold ? ' is-sold' : '') + "' data-card-prop='" + p.id + "'>" +
          "<div style='font-size:11px;font-weight:700;color:#047857;'>" + esc(normPType) + ' &bull; ' + esc(p.propertyStatus || 'Jual') + '</div>' +
          "<div style='font-weight:800;font-size:16px;margin-top:4px;'>" + esc(p.title) + '</div>' +
          "<div style='font-size:12px;color:#475569;margin-top:4px;'>" + esc(loc) + '</div>' +
          "<div style='font-weight:800;color:#047857;font-size:15px;margin-top:8px;'>" + formatPropPriceSummary(p) + '</div>' +
          "<div style='font-size:11px;color:#64748b;margin-top:3px;'>" + esc(own ? own.name : (p.coAgentName || '-')) + '</div>' +
          "<div class='act-group' style='margin-top:10px;'>" +
            "<button type='button' class='btn-sm btn-match' data-match-prop='" + p.id + "'>Cari Leads</button>" +
            "<button type='button' class='btn-sm btn-edit' data-edit-prop='" + p.id + "'>Edit</button>" +
            "<button type='button' class='btn-sm btn-del' data-del-prop='" + p.id + "'>Hapus</button>" +
          '</div></div>';
      }).join('') : "<div class='card' style='color:#64748b;'>Tidak ada properti yang sesuai dengan filter.</div>");
    });

    safeSection('Leads', function () {
      if (!byId('buyerBody')) return;
      var fLeadFu = getVal('fLeadFu');
      var fLeadStatus = getVal('fLeadStatus');
      var fLeadMatch = getVal('fLeadMatch');
      var fLeadType = getVal('fLeadType');
      var fLeadArea = getVal('fLeadArea').trim().toLowerCase();

      var filteredBuyers = db.buyers.filter(function (b) {
        if (q && JSON.stringify(b).toLowerCase().indexOf(q) === -1) return false;
        if (fLeadStatus && b.status !== fLeadStatus) return false;
        if (fLeadMatch && (b.matchStatus || '') !== fLeadMatch) return false;
        if (fLeadType && getLeadTypeLabel(b) !== normalizeTypeLabel(fLeadType)) return false;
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
        return '<tr><td><b>' + esc(b.name) + "</b><div style='font-size:12px;color:#64748b;'>" + esc(b.phone) + '</div></td>' +
          '<td><b>' + esc((b.seekMode || 'Beli') + ' ' + getLeadTypeLabel(b)) + '</b><div>' + esc(b.preferredCity || '-') + '</div><div>' + rp(b.budget) + '</div></td>' +
          "<td style='font-size:12px;'>" + esc(b.followUpDate || '-') + ' ' + fuBadge.html + '</td>' +
          '<td><b>' + esc(b.status || 'Baru') + '</b></td>' +
          "<td><div class='act-group'>" +
            "<button type='button' class='btn-sm' data-touchpoint-buyer='" + b.id + "'>Log Kontak</button>" +
            "<a class='btn-wa' target='_blank' rel='noopener' href='" + waUrl(b.phone, 'Halo ' + b.name) + "'>WA</a>" +
            "<button type='button' class='btn-sm btn-edit' data-edit-buyer='" + b.id + "'>Edit</button>" +
            "<button type='button' class='btn-sm btn-del' data-del-buyer='" + b.id + "'>Hapus</button>" +
          '</div></td></tr>';
      }).join(''));
    });

    safeSection('Pemilik', function () {
      if (!byId('ownerBody')) return;
      setHtml('ownerBody', db.owners.filter(function (o) {
        return JSON.stringify(o).toLowerCase().indexOf(q) !== -1;
      }).map(function (o) {
        return '<tr><td><b>' + esc(o.name) + "</b><div style='font-size:12px;color:#64748b;'>" + esc(o.phone) + '</div></td>' +
          '<td>' + esc(o.status || 'Jual') + ' &bull; ' + esc(o.role || '-') + '</td>' +
          '<td>' + esc(o.commission || 0) + '%</td>' +
          "<td><div class='act-group'>" +
            "<a class='btn-wa' target='_blank' rel='noopener' href='" + waUrl(o.phone, 'Halo ' + o.name) + "'>WA</a>" +
            "<button type='button' class='btn-sm btn-edit' data-edit-owner='" + o.id + "'>Edit</button>" +
            "<button type='button' class='btn-sm btn-del' data-del-owner='" + o.id + "'>Hapus</button>" +
          '</div></td></tr>';
      }).join(''));
    });

    showRenderErrors();
  }

  function renderMatchmakerTab() {
    var sumBox = byId('mmSummaryCard');
    var resBox = byId('mmResultsBox');
    if (!sumBox || !resBox) return;
    sumBox.innerHTML = '<b>Matchmaker Aktif</b> — ' + db.buyers.length + ' Leads &bull; ' + db.properties.length + ' Unit.';
    resBox.innerHTML = '';
  }

  // --- Firebase Firestore Cloud Sync (with safe fallback) ---
  var FIREBASE_CONFIG = {
    apiKey: 'AIzaSyB00611YXe3Wb8ukuS06FnjJgCjQ4ir2so',
    authDomain: 'malangjualrumah-bd9bd.firebaseapp.com',
    projectId: 'malangjualrumah-bd9bd',
    storageBucket: 'malangjualrumah-bd9bd.firebasestorage.app',
    messagingSenderId: '530256282304',
    appId: '1:530256282304:web:8c234fc6e4c1391c172325',
    measurementId: 'G-NPT7EE27VP'
  };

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

  function startCloudListener() {
    if (cloudUnsub) { cloudUnsub(); cloudUnsub = null; }
    if (!firestoreDb || !cloudUser) return;
    var docRef = firestoreDb.collection('mjr_workspaces').doc(cloudUser.uid);
    cloudEnabled = true;
    setCloudStatus('Cloud Aktif', 'Menghubungkan ' + (cloudUser.email || '') + '...', false);

    cloudUnsub = docRef.onSnapshot(function (snap) {
      if (snap.exists) {
        if (Date.now() < undoLockUntil) return;
        var remote = snap.data();
        if (remote && remote.data && typeof remote.data === 'object') {
          isApplyingRemote = true;
          try {
            db = Object.assign(JSON.parse(JSON.stringify(initData)), remote.data);
            migrateUrgencyToProperty();
            migrateSchemaFields();
            migrateLegacyLeadTypes();
            try { window.localStorage.setItem(KEY, JSON.stringify(db)); } catch (e) {}
            render();
          } finally {
            isApplyingRemote = false;
          }
          setCloudStatus('Cloud Tersinkron', 'Akun: ' + (cloudUser.email || 'Aktif'), false);
        }
      } else {
        pushToCloud();
      }
    }, function (err) {
      setCloudStatus('Mode Cache Lokal', (err && err.message) ? err.message : 'Akses Firestore dibatasi', true);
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
          setCloudStatus(localOnlyMode ? 'Mode Lokal Saja' : 'Belum Login Cloud', 'Masuk untuk sinkronisasi HP & Web.', true);
        }
      });
    } else {
      localOnlyMode = true;
      var ov = byId('authOverlay');
      if (ov) ov.classList.add('hidden');
      setCloudStatus('Mode Lokal Saja', 'Firebase SDK tidak termuat.', true);
    }
  } catch (fbErr) {
    localOnlyMode = true;
    var ovErr = byId('authOverlay');
    if (ovErr) ovErr.classList.add('hidden');
    setCloudStatus('Mode Lokal Saja', 'Inisialisasi Firebase gagal.', true);
  }

  var loginForm = byId('loginForm');
  if (loginForm) {
    loginForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var errBox = byId('loginError');
      var btn = byId('loginSubmitBtn');
      if (errBox) errBox.classList.add('hidden');
      var email = getVal('loginEmail').trim();
      var pass = getVal('loginPassword');
      if (!window.firebase || !firebase.auth) return;
      if (btn) { btn.disabled = true; btn.textContent = 'Memproses...'; }
      firebase.auth().signInWithEmailAndPassword(email, pass)
        .then(function () {
          if (btn) { btn.disabled = false; btn.textContent = 'Masuk & Sinkronkan Data'; }
        })
        .catch(function (err) {
          if (btn) { btn.disabled = false; btn.textContent = 'Masuk & Sinkronkan Data'; }
          if (errBox) {
            errBox.textContent = 'Login gagal: ' + (err && err.message ? err.message : 'Periksa email/password.');
            errBox.classList.remove('hidden');
          }
        });
    });
  }

  var offlineBtn = byId('offlineLocalBtn');
  if (offlineBtn) {
    offlineBtn.addEventListener('click', function () {
      localOnlyMode = true;
      cloudEnabled = false;
      try { window.sessionStorage.setItem(LOCAL_ONLY_KEY, '1'); } catch (e) {}
      var overlay = byId('authOverlay');
      if (overlay) overlay.classList.add('hidden');
      setCloudStatus('Mode Lokal Saja', 'Data tersimpan di browser perangkat ini.', true);
    });
  }

  var logoutBtn = byId('logoutBtn');
  if (logoutBtn) {
    logoutBtn.addEventListener('click', function () {
      localOnlyMode = false;
      try { window.sessionStorage.removeItem(LOCAL_ONLY_KEY); } catch (e) {}
      if (cloudUser && window.firebase && firebase.auth) {
        firebase.auth().signOut().finally(function () {
          var overlay = byId('authOverlay');
          if (overlay) overlay.classList.remove('hidden');
        });
      } else {
        var overlay = byId('authOverlay');
        if (overlay) overlay.classList.remove('hidden');
      }
    });
  }

  function openTouchpointModal(buyerId) {
    var b = db.buyers.find(function (x) { return x.id === buyerId; });
    if (!b) return;
    if (!Array.isArray(b.touchpoints)) b.touchpoints = [];
    var bg = byId('modalBg');
    var t = byId('modalTitle');
    var wrap = byId('modalBodyWrap');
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
        addActivity('Log interaksi untuk ' + b.name + '.');
        bg.classList.add('hidden');
        saveDb();
      };
    }
    bg.classList.remove('hidden');
  }

  document.addEventListener('click', function (e) {
    var target = e.target;
    var tabBtn = target.closest('[data-tab]');
    if (tabBtn) { setTab(tabBtn.getAttribute('data-tab')); return; }
    var tpBtn = target.closest('[data-touchpoint-buyer]');
    if (tpBtn) { openTouchpointModal(tpBtn.getAttribute('data-touchpoint-buyer')); return; }
    if (target.id === 'closeModalBtn') {
      var bg = byId('modalBg');
      if (bg) bg.classList.add('hidden');
    }
  });

  document.addEventListener('change', function (e) {
    var chk = e.target.closest('[data-deal-chk]');
    if (!chk) return;
    var did = chk.getAttribute('data-deal-chk');
    var idx = Number(chk.getAttribute('data-chk-idx'));
    var deal = db.deals.find(function (x) { return x.id === did; });
    if (!deal || isNaN(idx)) return;
    var items = normalizeDealChecklist(deal);
    if (!items[idx]) return;
    items[idx].done = !!chk.checked;
    deal.checklist = items;
    saveDb();
  });

  var searchEl = byId('searchInput');
  if (searchEl) {
    searchEl.addEventListener('input', function () { qText = this.value; render(); });
  }

  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('./sw.js').catch(function () {});
  }

  var fixedLeadsOnBoot = migrateLegacyLeadTypes();
  if (fixedLeadsOnBoot > 0) {
    try { window.localStorage.setItem(KEY, JSON.stringify(db)); } catch (e) {}
  }
  setTab('dashboard');
  render();
})();