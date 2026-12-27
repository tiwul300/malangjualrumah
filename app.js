(function () {
      var KEY = 'mjr_crm_data_v4';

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

      var db = JSON.parse(JSON.stringify(initData));
      try {
        var saved = window.localStorage.getItem(KEY) || window.localStorage.getItem('mjr_crm_data_v3');
        if (saved) {
          var parsed = JSON.parse(saved);
          db = Object.assign(JSON.parse(JSON.stringify(initData)), parsed);
          if (!db.schemas) db.schemas = JSON.parse(JSON.stringify(DEFAULT_SCHEMAS));
          if (!Array.isArray(db.coAgents)) db.coAgents = JSON.parse(JSON.stringify(initData.coAgents));
        }
      } catch (err) {}

      // Buang entri kosong/rusak agar satu data jelek tidak membuat layar kosong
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
              if (defItem.key === 'bathrooms') {
                var bedIdx = db.schemas[m].findIndex(function (it) { return it && it.key === 'bedrooms'; });
                if (bedIdx !== -1) insertAt = bedIdx + 1;
              } else if (defItem.key === 'rentPrice') {
                var prIdx = db.schemas[m].findIndex(function (it) { return it && it.key === 'price'; });
                if (prIdx !== -1) insertAt = prIdx + 1;
              } else if (defItem.key === 'marketType') {
                var avIdx = db.schemas[m].findIndex(function (it) { return it && it.key === 'availability'; });
                if (avIdx !== -1) insertAt = avIdx;
              } else if (defItem.key === 'furnishing') {
                var flIdx = db.schemas[m].findIndex(function (it) { return it && it.key === 'floors'; });
                if (flIdx !== -1) insertAt = flIdx + 1;
              }
              db.schemas[m].splice(insertAt, 0, clone);
            }
          });
        });
      }

      migrateSchemaFields();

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

      function bindPriceInputs(container) {
        var inputs = container.querySelectorAll('.price-input');
        for (var i = 0; i < inputs.length; i++) {
          inputs[i].addEventListener('input', function () {
            this.value = formatThousands(this.value);
          });
        }
        var phoneInputs = container.querySelectorAll("input[name='phone']");
        for (var j = 0; j < phoneInputs.length; j++) {
          phoneInputs[j].setAttribute('inputmode', 'tel');
          phoneInputs[j].setAttribute('placeholder', 'Contoh: 0812... atau +62812... (otomatis jadi 62812...)');
          phoneInputs[j].addEventListener('blur', function () {
            if (this.value.trim()) this.value = normalizeWaPhone(this.value);
          });
          phoneInputs[j].addEventListener('paste', function () {
            var self = this;
            setTimeout(function () {
              if (self.value.trim()) self.value = normalizeWaPhone(self.value);
            }, 10);
          });
        }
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

      function saveDb() {
        try { window.localStorage.setItem(KEY, JSON.stringify(db)); } catch (err) {}
        render();
      }

      var undoTimer = null;
      function showToast(msg, onUndo, btnLabel) {
        var box = document.getElementById('mjrToast');
        if (!box) {
          box = document.createElement('div');
          box.id = 'mjrToast';
          box.style.cssText = 'position:fixed;bottom:18px;left:50%;transform:translateX(-50%);background:#0f172a;color:#fff;padding:10px 14px;border-radius:10px;font-size:13px;display:flex;align-items:center;gap:12px;z-index:9999;box-shadow:0 10px 25px rgba(0,0,0,0.22);max-width:92vw;';
          document.body.appendChild(box);
        }
        box.innerHTML = '<span>' + esc(msg) + '</span>' +
          (onUndo ? "<button type='button' id='mjrToastUndo' style='background:#10b981;color:#fff;border:none;padding:6px 10px;border-radius:6px;font-weight:700;cursor:pointer;white-space:nowrap;'>" + esc(btnLabel || 'Urungkan') + '</button>' : '');
        box.classList.remove('hidden');

        if (undoTimer) clearTimeout(undoTimer);
        if (onUndo) {
          var undoBtn = document.getElementById('mjrToastUndo');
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

      var undoLockUntil = 0;

      function recordAuditLog(action, targetType, targetId, summary) {
        var entry = {
          id: 'audit_' + Date.now() + '_' + Math.floor(Math.random() * 1000),
          action: action,
          targetType: targetType,
          targetId: targetId || '',
          summary: summary || '',
          actorEmail: (typeof cloudUser !== 'undefined' && cloudUser && cloudUser.email) ? cloudUser.email : 'local-only',
          actorUid: (typeof cloudUser !== 'undefined' && cloudUser && cloudUser.uid) ? cloudUser.uid : '',
          createdAt: new Date().toISOString()
        };

        if (!Array.isArray(db.auditLogs)) db.auditLogs = [];
        db.auditLogs.unshift(entry);
        if (db.auditLogs.length > 200) db.auditLogs = db.auditLogs.slice(0, 200);

        if (typeof cloudEnabled !== 'undefined' && cloudEnabled && typeof cloudUser !== 'undefined' && cloudUser && typeof firestoreDb !== 'undefined' && firestoreDb) {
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
        var diffDays = Math.floor((Date.now() - t) / 86400000);
        return diffDays > 7;
      }

      function setTab(name) {
        var panels = document.querySelectorAll('.tab-panel');
        for (var i = 0; i < panels.length; i++) panels[i].classList.add('hidden');
        var target = document.getElementById('tab-' + name);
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

      function updateCityAndDistrictFilterDropdowns() {
        var citySel = document.getElementById('fPropCity');
        var distSel = document.getElementById('fPropDistrict');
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

      function isKostText(txt) {
        return /\b(kost|kos|pondokan|indekos|rumah\s*kost|rumah\s*kos)\b/i.test(String(txt || ''));
      }

      function getLeadTypeBlob(b) {
        if (!b) return '';
        return [b.propertyType, b.need, b.nextTask].filter(Boolean).join(' ');
      }

      function getLeadTypeLabel(b) {
        if (!b) return 'Rumah';
        var blob = getLeadTypeBlob(b);
        if (b.propertyType === 'Rumah Kost' || isKostText(blob)) return 'Rumah Kost';
        return normalizeTypeLabel(b.propertyType, [b.need, b.nextTask].filter(Boolean).join(' ')) || b.propertyType || 'Rumah';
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

      function findDuplicateWarnings(type, payload, excludeId) {
        var warnings = [];
        if (type === 'buyer' || type === 'owner') {
          var list = type === 'buyer' ? db.buyers : db.owners;
          var phoneNorm = normalizeWaPhone(payload.phone);
          var nameNorm = String(payload.name || '').trim().toLowerCase();
          list.forEach(function (item) {
            if (excludeId && item.id === excludeId) return;
            var itemPhone = normalizeWaPhone(item.phone);
            if (phoneNorm && itemPhone && phoneNorm === itemPhone) {
              warnings.push('Nomor WA ' + phoneNorm + ' sudah terdaftar atas nama "' + item.name + '"');
            } else if (nameNorm && String(item.name || '').trim().toLowerCase() === nameNorm) {
              warnings.push('Nama "' + item.name + '" sudah pernah terdaftar');
            }
          });
        } else if (type === 'property') {
          var titleNorm = String(payload.title || '').trim().toLowerCase();
          var addrNorm = String(payload.address || '').trim().toLowerCase();
          var distNorm = String(payload.district || '').trim().toLowerCase();
          db.properties.forEach(function (p) {
            if (excludeId && p.id === excludeId) return;
            var pTitle = String(p.title || '').trim().toLowerCase();
            var pAddr = String(p.address || '').trim().toLowerCase();
            var pDist = String(p.district || '').trim().toLowerCase();
            if (titleNorm && pTitle && titleNorm === pTitle) {
              warnings.push('Judul properti "' + p.title + '" sudah ada di inventaris');
            } else if (addrNorm && addrNorm.length >= 6 && pAddr && addrNorm === pAddr && (!distNorm || !pDist || distNorm === pDist)) {
              warnings.push('Alamat "' + p.address + '" mirip dengan unit "' + p.title + '"');
            }
          });
        }
        return warnings;
      }

      function extractSpecsFromText(txt) {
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
          if (fNum >= 3) res.floors = '3 Lantai';
          else if (fNum === 2) res.floors = '2 Lantai';
          else if (fNum === 1) res.floors = '1 Lantai';
        }
        var facingMap = [
          { re: /hadap\s*timur\s*laut/i, v: 'Timur Laut' },
          { re: /hadap\s*tenggara/i, v: 'Tenggara' },
          { re: /hadap\s*barat\s*daya/i, v: 'Barat Daya' },
          { re: /hadap\s*barat\s*laut/i, v: 'Barat Laut' },
          { re: /hadap\s*utara|\bhdp\s*utara\b/i, v: 'Utara' },
          { re: /hadap\s*timur|\bhdp\s*timur\b/i, v: 'Timur' },
          { re: /hadap\s*selatan|\bhdp\s*selatan\b/i, v: 'Selatan' },
          { re: /hadap\s*barat|\bhdp\s*barat\b/i, v: 'Barat' }
        ];
        for (var i = 0; i < facingMap.length; i++) {
          if (facingMap[i].re.test(s)) { res.facing = facingMap[i].v; break; }
        }
        return res;
      }

      function getNormalizedPropSpecs(p) {
        var parsed = extractSpecsFromText(p.specs);
        return {
          landArea: Number(p.landArea || 0) || parsed.landArea,
          buildingArea: Number(p.buildingArea || 0) || parsed.buildingArea,
          bedrooms: Number(p.bedrooms || 0) || parsed.bedrooms,
          bathrooms: Number(p.bathrooms || 0) || parsed.bathrooms,
          facing: (p.facing && p.facing !== 'Tidak Ditentukan') ? p.facing : parsed.facing,
          floors: p.floors || parsed.floors
        };
      }

      function getNormalizedBuyerCriteria(b) {
        var parsed = extractSpecsFromText(b.need);
        return {
          minLandArea: Number(b.minLandArea || 0) || parsed.landArea,
          minBedrooms: Number(b.minBedrooms || 0) || parsed.bedrooms,
          facing: (b.facing && b.facing !== 'Bebas / Semua Arah') ? b.facing : parsed.facing,
          floors: (b.floors && b.floors !== 'Bebas') ? b.floors : parsed.floors
        };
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
      function getListingFreshness(p) {
        if (!p || typeof p !== 'object') {
          return { label: 'Update tdk tercatat', days: null, color: '#64748b', bg: '#f1f5f9' };
        }
        var raw = p.updatedAt || p.lastUpdated || p.updated_at || p.tglUpdate || p.listedAt || p.tanggalInput || p.createdAt || p.created_at || p.date || p.timestamp;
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
          return { label: 'Fresh · ' + diffDays + ' hr (' + dateStr + ')', days: diffDays, color: '#059669', bg: '#ecfdf5' };
        }
        if (diffDays <= 45) {
          return { label: 'DOM ' + diffDays + ' hr (' + dateStr + ')', days: diffDays, color: '#d97706', bg: '#fffbeb' };
        }
        return { label: 'Perlu cek · ' + diffDays + ' hr (' + dateStr + ')', days: diffDays, color: '#dc2626', bg: '#fef2f2' };
      }

      function scorePropertyForBuyer(p, b) {
        var targetMode = b.seekMode === 'Sewa' ? 'Sewa' : 'Jual';
        var budget = Number(b.budget || 0);
        var prefCity = String(b.preferredCity || '').toLowerCase().trim();
        var crit = getNormalizedBuyerCriteria(b);
        var pSpec = getNormalizedPropSpecs(p);

        var targetType = getLeadTypeLabel(b);
        var propBlob = [p.type, p.title, p.specs, p.address].filter(Boolean).join(' ');
        var propType = normalizeTypeLabel(p.type, propBlob);
        var typeMatch = !targetType || propType === targetType;
        var isLandOnly = targetType === 'Tanah';

        var score = 0;
        var reasons = [];
        var warnings = [];

        if (targetType) {
          if (propType === targetType) {
            score += 25;
            reasons.push('Tipe ' + propType);
          } else if (
            (targetType === 'Rumah Kost' && propType === 'Rumah') ||
            (targetType === 'Rumah' && propType === 'Rumah Kost')
          ) {
            score += 8;
            warnings.push('Tipe ' + propType + ' (bukan ' + targetType + ')');
          } else {
            warnings.push('Beda tipe: ' + propType + ' (cari ' + targetType + ')');
          }
        } else {
          score += 15;
          reasons.push('Tipe ' + propType);
        }

        var modePrice = getPropPriceForMode(p, targetMode);
        if (propSupportsMode(p, targetMode)) {
          score += 15;
          reasons.push((p.propertyStatus === 'Jual & Sewa') ? ('Bisa Jual & Sewa (' + targetMode + ')') : targetMode);
        } else {
          warnings.push('Status ' + (p.propertyStatus || 'Jual') + ' (cari ' + targetMode + ')');
        }

        if (budget > 0 && modePrice > 0) {
          if (modePrice <= budget) {
            score += 20;
            reasons.push('Masuk budget ' + targetMode.toLowerCase());
          } else if (modePrice <= budget * 1.15) {
            score += 10;
            reasons.push('Mendekati budget (+15%)');
          } else {
            warnings.push('Di atas budget (' + rp(modePrice) + ')');
          }
        } else if (budget > 0) {
          score += 10;
        }

        if (prefCity) {
          var propLocBlob = [p.city, p.district, p.address, p.title].join(' ').toLowerCase();
          var tokens = prefCity.split(/[,;/]+/).map(function (s) { return s.trim(); }).filter(Boolean);
          var areaMatched = tokens.some(function (tk) { return propLocBlob.indexOf(tk) !== -1; });
          if (areaMatched) {
            score += 10;
            reasons.push('Area ' + (p.district || p.city));
          } else {
            warnings.push('Area ' + [p.district, p.city].filter(Boolean).join(', '));
          }
        } else {
          score += 5;
        }

        if (crit.minLandArea > 0) {
          if (pSpec.landArea >= crit.minLandArea) {
            score += 12;
            reasons.push('LT ' + pSpec.landArea + 'm² (min ' + crit.minLandArea + 'm²)');
          } else if (pSpec.landArea > 0) {
            warnings.push('LT ' + pSpec.landArea + 'm² < min ' + crit.minLandArea + 'm²');
          } else {
            warnings.push('LT belum tercatat (min ' + crit.minLandArea + 'm²)');
          }
        } else {
          score += isLandOnly ? 12 : 5;
        }

        if (!isLandOnly) {
          if (crit.minBedrooms > 0) {
            if (pSpec.bedrooms >= crit.minBedrooms) {
              score += 10;
              reasons.push(pSpec.bedrooms + ' KT (min ' + crit.minBedrooms + ')');
            } else if (pSpec.bedrooms > 0) {
              warnings.push(pSpec.bedrooms + ' KT < min ' + crit.minBedrooms);
            } else {
              warnings.push('KT belum tercatat (min ' + crit.minBedrooms + ')');
            }
          } else {
            score += 5;
          }

          if (crit.floors) {
            if (pSpec.floors && pSpec.floors === crit.floors) {
              score += 4;
              reasons.push(pSpec.floors);
            } else if (pSpec.floors) {
              warnings.push(pSpec.floors + ' (cari ' + crit.floors + ')');
            } else {
              warnings.push('Jml lantai belum tercatat');
            }
          } else {
            score += 2;
          }
        } else {
          score += 10;
        }

        if (crit.facing) {
          if (pSpec.facing && pSpec.facing.toLowerCase() === crit.facing.toLowerCase()) {
            score += 4;
            reasons.push('Hadap ' + pSpec.facing);
          } else if (pSpec.facing) {
            warnings.push('Hadap ' + pSpec.facing + ' (cari ' + crit.facing + ')');
          } else {
            warnings.push('Arah hadap belum tercatat');
          }
        } else {
          score += 4;
        }

        return {
          prop: p,
          score: Math.min(100, score),
          reasons: reasons,
          warnings: warnings,
          pSpec: pSpec,
          crit: crit,
          typeMatch: typeMatch,
          targetType: targetType,
          propType: propType,
          isLandOnly: isLandOnly
        };
      }

      function scoreBuyerForProperty(b, p) {
        var res = scorePropertyForBuyer(p, b);
        return {
          buyer: b,
          score: res.score,
          reasons: res.reasons,
          warnings: res.warnings,
          pSpec: res.pSpec,
          crit: res.crit,
          typeMatch: res.typeMatch,
          targetType: res.targetType,
          propType: res.propType,
          isLandOnly: res.isLandOnly
        };
      }

      function buildOfferWaMessage(leadName, prop, propType, specLine) {
        var area = [prop.district, prop.city].filter(Boolean).join(', ');
        return 'Halo Kak ' + leadName + ', saya Bobby dari Malang Jual Rumah. Tadi saya cek ada unit yang cukup sesuai dengan kriteria yang Kakak cari: ' +
          prop.title + ' (' + propType + ') di area ' + area + ' dengan harga ' + rp(prop.price) +
          (specLine ? ' (' + specLine + ')' : '') +
          '. Kalau berkenan, saya bisa kirimkan detail info dan foto/spesifikasinya, atau kita jadwalkan survei. Cocokkah untuk Kakak?';
      }

      function renderMatchmakerTab(rebuildOptions) {
        var modeSel = document.getElementById('mmMode');
        var targetSel = document.getElementById('mmTargetSelect');
        var minScoreSel = document.getElementById('mmMinScore');
        var buOnlyEl = document.getElementById('mmBuOnly');
        var strictEl = document.getElementById('mmStrict');
        var sumBox = document.getElementById('mmSummaryCard');
        var resBox = document.getElementById('mmResultsBox');
        if (!modeSel || !targetSel || !sumBox || !resBox) return;

        var mode = modeSel.value;
        var prevVal = targetSel.value;

        if (rebuildOptions || targetSel.options.length === 0) {
          if (mode === 'buyer_to_prop') {
            targetSel.innerHTML = db.buyers.map(function (b) {
              var tLbl = getLeadTypeLabel(b) || b.propertyType || 'Properti';
              return "<option value='" + esc(b.id) + "'>" + esc(b.name) + ' — ' + esc((b.seekMode || 'Beli') + ' ' + tLbl) + (Number(b.budget) > 0 ? ' (' + rp(b.budget) + ')' : '') + '</option>';
            }).join('');
          } else {
            targetSel.innerHTML = db.properties.map(function (p) {
              var isBu = String(p.urgency || '').indexOf('Cepat') !== -1;
              return "<option value='" + esc(p.id) + "'>" + esc(p.title) + (isBu ? ' [BU]' : '') + ' — ' + rp(p.price) + '</option>';
            }).join('');
          }
          if (prevVal && Array.prototype.some.call(targetSel.options, function (o) { return o.value === prevVal; })) {
            targetSel.value = prevVal;
          }
        }

        var minScore = Number(minScoreSel ? minScoreSel.value : 40);
        var buOnly = !!(buOnlyEl && buOnlyEl.checked);
        var strictOnly = !!(strictEl && strictEl.checked);

        if (mode === 'buyer_to_prop') {
          var b = db.buyers.find(function (x) { return x.id === targetSel.value; }) || db.buyers[0];
          if (!b) {
            sumBox.innerHTML = "<div style='font-size:13px;color:#64748b;'>Belum ada data Leads.</div>";
            resBox.innerHTML = '';
            return;
          }
          var tType = getLeadTypeLabel(b) || b.propertyType || '-';
          var crit = getNormalizedBuyerCriteria(b);
          var isLandOnly = tType === 'Tanah';
          sumBox.innerHTML =
            "<div style='display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;'>" +
              '<div><b>Profil Leads:</b> ' + esc(b.name) + " <span class='tag'>" + esc(b.status || 'Baru') + '</span>' +
              "<div style='font-size:12px;color:#475569;margin-top:4px;'>" +
                'Cari: <b>' + esc((b.seekMode || 'Beli') + ' ' + tType) + '</b> &bull; ' +
                'Area: <b>' + esc(b.preferredCity || 'Bebas') + '</b> &bull; ' +
                'Budget: <b>' + (Number(b.budget) > 0 ? rp(b.budget) : 'Bebas') + '</b>' +
                (crit.minLandArea > 0 ? ' &bull; LT Min: <b>' + crit.minLandArea + 'm²</b>' : '') +
                (!isLandOnly && crit.minBedrooms > 0 ? ' &bull; KT Min: <b>' + crit.minBedrooms + '</b>' : '') +
              '</div></div>' +
              "<div class='act-group'><button type='button' class='btn-sm' id='copyShortlistWaBtn'>Salin Shortlist WA</button><button type='button' class='btn-sm btn-match' data-match-buyer='" + b.id + "'>Modal Detail</button></div>" +
            '</div>';

         var targetMode = b.seekMode === 'Sewa' ? 'Sewa' : 'Jual';
      var matches = db.properties.filter(function (p) {
        if ((p.availability || 'Tersedia') !== 'Tersedia') return false;
        if (!propSupportsMode(p, targetMode)) return false;
        if (buOnly && String(p.urgency || '').indexOf('Cepat') === -1) return false;
        return true;
      })
      .map(function (p) {
        var s = scorePropertyForBuyer(p, b);
            s.strictPass = s.typeMatch && s.warnings.length === 0;
            return s;
          }).filter(function (item) {
            if (!item.typeMatch) return false;
            if (strictOnly) return item.strictPass;
            return item.score >= minScore;
          }).sort(function (a, c) {
            if (a.strictPass !== c.strictPass) return a.strictPass ? -1 : 1;
            return c.score - a.score;
          });

          resBox.innerHTML = matches.length ? matches.map(function (item) {
            var p = item.prop;
            var ps = item.pSpec;
            var specLine = [
              ps.landArea > 0 ? 'LT ' + ps.landArea + 'm²' : '',
              !item.isLandOnly && ps.buildingArea > 0 ? 'LB ' + ps.buildingArea + 'm²' : '',
              !item.isLandOnly && ps.bedrooms > 0 ? ps.bedrooms + ' KT' : '',
              ps.facing ? 'Hadap ' + ps.facing : '',
              !item.isLandOnly && ps.floors ? ps.floors : ''
            ].filter(Boolean).join(' • ');
            var targetMode = b.seekMode === 'Sewa' ? 'Sewa' : 'Jual';
            var activeModePrice = getPropPriceForMode(p, targetMode);
            var offerPropObj = Object.assign({}, p, { price: activeModePrice > 0 ? activeModePrice : p.price });
            var waText = buildOfferWaMessage(b.name, offerPropObj, item.propType, specLine) + (targetMode === 'Sewa' && Number(p.rentPrice || 0) > 0 ? ' (sewa/tahun)' : '');
            var isBu = String(p.urgency || '').indexOf('Cepat') !== -1;

            return "<div class='match-item' style='margin-bottom:0;'>" +
              "<div style='display:flex;justify-content:space-between;align-items:center;gap:8px;'>" +
                '<b>' + esc(p.title) + (isBu ? " <span class='tag tag-amber' style='margin-top:0;'>BU</span>" : '') + '</b>' +
                "<span class='match-score'>" + (item.strictPass ? '100% Pas • ' : '') + 'Skor ' + item.score + '%</span>' +
              '</div>' +
              "<div style='font-size:12px;color:#475569;margin-top:3px;'>" + esc([p.district, p.city].filter(Boolean).join(', ')) + ' &bull; <b style="color:#059669;">' + (activeModePrice > 0 ? rp(activeModePrice) + (targetMode === 'Sewa' && Number(p.rentPrice || 0) > 0 ? '/thn' : '') : formatPropPriceSummary(p)) + '</b></div>' +
              (specLine ? "<div style='font-size:12px;color:#0f172a;font-weight:600;margin-top:3px;'>" + esc(specLine) + '</div>' : '') +
              "<div style='margin-top:5px;'>" +
                item.reasons.map(function (r) { return "<span class='tag tag-green'>" + esc(r) + '</span>'; }).join('') +
                item.warnings.map(function (w) { return "<span class='tag tag-amber'>" + esc(w) + '</span>'; }).join('') +
              '</div>' +
              "<div class='act-group' style='margin-top:8px;'>" +
                "<a class='btn-wa' target='_blank' rel='noopener' href='" + waUrl(b.phone, waText) + "'>Kirim WA</a>" +
                "<button type='button' class='btn-sm' data-copy-wa='" + esc(waText) + "'>Salin Draf WA</button>" +
                "<button type='button' class='btn-sm btn-edit' data-quick-deal-buyer='" + b.id + "' data-quick-deal-prop='" + p.id + "'>+ Buat Transaksi</button>" +
              '</div>' +
            '</div>';
          }).join('') : "<div class='card' style='color:#64748b;font-size:13px;'>Belum ada unit yang memenuhi filter kecocokan saat ini. Coba turunkan Skor Min atau matikan 100% Tanpa Selisih.</div>";
          var copyShortBtn = document.getElementById('copyShortlistWaBtn');
          if (copyShortBtn) {
            copyShortBtn.onclick = function () {
              var top5 = matches.slice(0, 5);
              if (!top5.length) {
                window.alert('Belum ada unit shortlist untuk disalin.');
                return;
              }
              var lines = [
                'Halo Kak ' + b.name + ', berikut shortlist unit dari Malang Jual Rumah yang sesuai kriteria Kakak:',
                ''
              ];
              top5.forEach(function (it, idx) {
                var pr = it.prop;
                var sp = it.pSpec || {};
                var specTxt = [
                  sp.landArea > 0 ? 'LT ' + sp.landArea + 'm²' : '',
                  !it.isLandOnly && sp.buildingArea > 0 ? 'LB ' + sp.buildingArea + 'm²' : '',
                  !it.isLandOnly && sp.bedrooms > 0 ? sp.bedrooms + ' KT' : '',
                  sp.facing ? 'Hadap ' + sp.facing : ''
                ].filter(Boolean).join(', ');
                var areaTxt = [pr.district, pr.city].filter(Boolean).join(', ');
                lines.push((idx + 1) + '. *' + pr.title + '* (' + areaTxt + ')');
                lines.push('   Harga: ' + formatPropPriceSummary(pr) + (specTxt ? ' | ' + specTxt : '') + ' | Cocok ' + it.score + '%');
              });
              lines.push('', 'Boleh info unit nomor berapa yang paling menarik untuk dikirim detail & jadwal survei?');
              var finalText = lines.join('\n');
              if (navigator.clipboard && navigator.clipboard.writeText) {
                navigator.clipboard.writeText(finalText).then(function () {
                  showToast('Shortlist ' + top5.length + ' unit disalin ke clipboard.');
                }).catch(function () {
                  window.prompt('Salin teks shortlist WA:', finalText);
                });
              } else {
                window.prompt('Salin teks shortlist WA:', finalText);
              }
            };
          }
        } else {
          var p = db.properties.find(function (x) { return x.id === targetSel.value; }) || db.properties[0];
          if (!p) {
            sumBox.innerHTML = "<div style='font-size:13px;color:#64748b;'>Belum ada data Properti.</div>";
            resBox.innerHTML = '';
            return;
          }
          var pType = normalizeTypeLabel(p.type, [p.type, p.title, p.specs, p.address].filter(Boolean).join(' ')) || p.type || 'Property';
          var isBu = String(p.urgency || '').indexOf('Cepat') !== -1;
          sumBox.innerHTML =
            "<div style='display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;'>" +
              '<div><b>Unit Properti:</b> ' + esc(p.title) + (isBu ? " <span class='tag tag-amber' style='margin-top:0;'>" + esc(p.urgency) + '</span>' : '') +
              "<div style='font-size:12px;color:#475569;margin-top:4px;'>" +
                'Tipe: <b>' + esc(pType) + '</b> &bull; ' +
                'Lokasi: <b>' + esc([p.district, p.city].filter(Boolean).join(', ')) + '</b> &bull; ' +
                'Harga: <b style="color:#059669;">' + formatPropPriceSummary(p) + '</b>' +
              '</div></div>' +
              "<button type='button' class='btn-sm btn-match' data-match-prop='" + p.id + "'>Modal Detail</button>" +
            '</div>';

          var leadMatches = db.buyers.filter(function (b) {
            if (['Deal', 'Batal'].indexOf(b.status) !== -1) return false;
            var bType = getLeadTypeLabel(b);
            return !bType || bType === pType;
          }).map(function (b) {
            var s = scoreBuyerForProperty(b, p);
            s.strictPass = s.typeMatch && s.warnings.length === 0;
            return s;
          }).filter(function (item) {
            if (strictOnly) return item.strictPass;
            return item.score >= minScore;
          }).sort(function (a, c) {
            if (a.strictPass !== c.strictPass) return a.strictPass ? -1 : 1;
            return c.score - a.score;
          });

          resBox.innerHTML = leadMatches.length ? leadMatches.map(function (item) {
            var b = item.buyer;
            var waText = buildOfferWaMessage(b.name, p, pType, '');
            return "<div class='match-item' style='margin-bottom:0;'>" +
              "<div style='display:flex;justify-content:space-between;align-items:center;gap:8px;'>" +
                '<b>' + esc(b.name) + " <span class='tag'>" + esc(b.status || 'Baru') + '</span></b>' +
                "<span class='match-score'>" + (item.strictPass ? '100% Pas • ' : '') + 'Skor ' + item.score + '%</span>' +
              '</div>' +
              "<div style='font-size:12px;color:#475569;margin-top:3px;'>Budget: <b>" + (Number(b.budget) > 0 ? rp(b.budget) : '-') + '</b>' + (b.preferredCity ? ' &bull; Area: ' + esc(b.preferredCity) : '') + '</div>' +
              (b.need ? "<div style='font-size:11px;color:#64748b;margin-top:2px;'>" + esc(b.need) + '</div>' : '') +
              "<div style='margin-top:5px;'>" +
                item.reasons.map(function (r) { return "<span class='tag tag-green'>" + esc(r) + '</span>'; }).join('') +
                item.warnings.map(function (w) { return "<span class='tag tag-amber'>" + esc(w) + '</span>'; }).join('') +
              '</div>' +
              "<div class='act-group' style='margin-top:8px;'>" +
                "<a class='btn-wa' target='_blank' rel='noopener' href='" + waUrl(b.phone, waText) + "'>Kirim WA</a>" +
                "<button type='button' class='btn-sm' data-copy-wa='" + esc(waText) + "'>Salin Draf WA</button>" +
                "<button type='button' class='btn-sm btn-edit' data-quick-deal-buyer='" + b.id + "' data-quick-deal-prop='" + p.id + "'>+ Buat Transaksi</button>" +
              '</div>' +
            '</div>';
          }).join('') : "<div class='card' style='color:#64748b;font-size:13px;'>Belum ada Leads aktif yang cocok dengan unit ini pada filter saat ini.</div>";
        }
      }

      
      var propSummaryOpen = false;
      var togglePropSummaryBtn = document.getElementById('togglePropSummaryBtn');
      if (togglePropSummaryBtn) {
        togglePropSummaryBtn.addEventListener('click', function () {
          propSummaryOpen = !propSummaryOpen;
          this.setAttribute('aria-expanded', String(propSummaryOpen));
          renderPropSummaryPanel();
        });
      }

      function renderPropSummaryPanel() {
        var panel = document.getElementById('propSummaryPanel');
        if (!panel) return;
        if (!propSummaryOpen) {
          panel.classList.add('hidden');
          return;
        }
        panel.classList.remove('hidden');

        var types = ['Rumah', 'Rumah Kost', 'Ruko', 'Tanah', 'Apartemen', 'Gudang', 'Hotel'];
        var activeType = document.getElementById('fPropType') ? document.getElementById('fPropType').value : '';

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
            '<span>' + esc(tp) + '</span>' +
            '<b>' + items.length + '</b>' +
            "<span style='color:#64748b;font-size:11px;'>(Jual: " + forSale + ' &bull; Laku: ' + sold + ')</span>' +
          '</button>';
        }).join('');

        panel.innerHTML =
          "<div style='width:100%;display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:4px;'>" +
            "<strong style='font-size:12px;color:#0f172a;'>Ringkasan Stok per Tipe (klik untuk filter)</strong>" +
            "<button type='button' id='clearQuickTypeBtn' class='btn-sm'>Semua Tipe</button>" +
          '</div>' +
          chips;

        panel.querySelectorAll('[data-quick-type]').forEach(function (btn) {
          btn.addEventListener('click', function () {
            var sel = document.getElementById('fPropType');
            if (sel) {
              sel.value = this.getAttribute('data-quick-type');
              render();
            }
          });
        });
        var clrBtn = document.getElementById('clearQuickTypeBtn');
        if (clrBtn) {
          clrBtn.addEventListener('click', function () {
            var sel = document.getElementById('fPropType');
            if (sel) {
              sel.value = '';
              render();
            }
          });
        }
      }

      var renderErrors = [];

      function safeSection(name, fn) {
        try { fn(); } catch (err) {
          console.error(name, err);
          renderErrors.push(name + ': ' + (err && err.message ? err.message : err));
        }
      }

      function showRenderErrors() {
        var box = document.getElementById('renderErrorBox');
        if (!box) {
          box = document.createElement('div');
          box.id = 'renderErrorBox';
          box.className = 'dup-warn';
          var main = document.querySelector('.content');
          main.insertBefore(box, main.firstChild);
        }
        box.classList.toggle('hidden', !renderErrors.length);
        box.textContent = renderErrors.length ? 'Ada data bermasalah. ' + renderErrors.join(' | ') : '';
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

        document.getElementById('kpiBox').innerHTML =
          "<div class='card'><div style='font-size:12px;color:#64748b;'>Pipeline Aktif (" + activeDeals.length + " Deal)</div><div style='font-size:18px;font-weight:700;margin-top:4px;'>" + rp(pipeSum) + '</div></div>' +
          "<div class='card'><div style='font-size:12px;color:#64748b;'>Proyeksi Komisi Bersih</div><div style='font-size:18px;font-weight:700;color:#059669;margin-top:4px;'>" + rp(projCommSum) + '</div></div>' +
          "<div class='card'><div style='font-size:12px;color:#64748b;'>Komisi Closing (" + closedDeals.length + " Deal)</div><div style='font-size:18px;font-weight:700;color:#1d4ed8;margin-top:4px;'>" + rp(realizedCommSum) + '</div></div>' +
          "<div class='card'><div style='font-size:12px;color:#64748b;'>Inventaris &amp; Leads</div><div style='font-size:18px;font-weight:700;margin-top:4px;'>" + db.properties.length + ' Unit / ' + db.buyers.length + ' Leads</div></div>';
        var attrBox = document.getElementById('sourceAttrBox'); if (!attrBox) { attrBox = document.createElement('div'); attrBox.id = 'sourceAttrBox'; var kpiEl = document.getElementById('kpiBox'); if (kpiEl && kpiEl.parentNode) kpiEl.parentNode.insertBefore(attrBox, kpiEl.nextSibling); } if (attrBox) attrBox.innerHTML = renderSourceAttributionHtml();
        });

        safeSection('Follow Up', function () {
        var dueLeads = db.buyers.filter(function (b) {
          var st = getFollowUpBadge(b).code;
          return st === 'overdue' || st === 'today';
        }).sort(function (a, b) {
          return String(a.followUpDate).localeCompare(String(b.followUpDate));
        });

        var fuNavBadge = document.getElementById('fuNavBadge');
        if (dueLeads.length > 0) {
          fuNavBadge.textContent = dueLeads.length;
          fuNavBadge.classList.remove('hidden');
        } else {
          fuNavBadge.classList.add('hidden');
        }

        document.getElementById('fuDashBox').innerHTML = dueLeads.length ? dueLeads.map(function (b) {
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
        }).join('') : "<div style='color:#94a3b8;font-size:13px;'>Semua jadwal follow up aman hari ini.</div>";
        });
        var staleLeads = db.buyers.filter(isStaleLead);
        var staleBox = document.getElementById('staleDashBox');
        if (!staleBox) {
          var fuParent = document.getElementById('fuDashBox').parentNode;
          var wrap = document.createElement('div');
          wrap.style.marginTop = '12px';
          wrap.innerHTML = "<div style='display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;'><strong style='font-size:13px;color:#b45309;'>Stale Leads (&gt; 7 hari tanpa FU)</strong><span id='staleDashCount' class='tag tag-amber' style='margin-top:0;'>0</span></div><div id='staleDashBox'></div>";
          fuParent.appendChild(wrap);
          staleBox = document.getElementById('staleDashBox');
        }
        var staleCntEl = document.getElementById('staleDashCount');
        if (staleCntEl) staleCntEl.textContent = staleLeads.length;
        staleBox.innerHTML = staleLeads.length ? staleLeads.slice(0, 8).map(function (b) {
          var refD = b.lastFollowUpDate || b.entryDate || '-';
          var daysAgo = Math.floor((Date.now() - new Date(refD + 'T00:00:00').getTime()) / 86400000);
          return "<div style='padding:7px 8px;border:1px solid #fed7aa;background:#fff7ed;border-radius:8px;margin-bottom:6px;display:flex;justify-content:space-between;align-items:center;gap:8px;'>" +
            "<div><b>" + esc(b.name) + "</b> <span class='tag tag-amber'>" + daysAgo + " hari</span>" +
            "<div style='font-size:11px;color:#7c2d12;'>FU terakhir: " + esc(refD) + " &bull; " + esc(b.preferredCity || b.propertyType || '-') + "</div></div>" +
            "<div class='act-group'><button type='button' class='btn-sm btn-edit' data-done-fu='" + b.id + "'>FU Sekarang</button></div>" +
            "</div>";
        }).join('') : "<div style='color:#94a3b8;font-size:12px;'>Tidak ada leads mengendap &gt; 7 hari.</div>";

        safeSection('Listing BU', function () {
        var bus = db.properties.filter(function (p) {
          return String(p.urgency || '').indexOf('Cepat') !== -1 && (p.availability || 'Tersedia') === 'Tersedia';
        });
        document.getElementById('buBox').innerHTML = bus.length ? bus.map(function (p) {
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
        }).join('') : "<div style='color:#94a3b8;font-size:13px;'>Belum ada listing BU.</div>";
        });

        safeSection('Aktivitas', function () {
        document.getElementById('actBox').innerHTML = db.activities.slice(0, 6).map(function (a) {
          return "<div style='padding:8px;border:1px solid #e2e8f0;border-radius:8px;margin-bottom:6px;font-size:13px;'>" + esc(a.text) + " <span style='color:#94a3b8;font-size:11px;'>(" + esc(a.time) + ')</span></div>';
        }).join('');
        });

        safeSection('Pipeline', function () {
        var dealCustom = getCustomFields('deal');
        document.getElementById('kanbanBox').innerHTML = stages.map(function (st) {
          var list = db.deals.filter(function (d) {
            return d.stage === st && JSON.stringify(d).toLowerCase().indexOf(q) !== -1;
          });
          var colValueSum = list.reduce(function (s, d) { return s + Number(d.value || 0); }, 0);
          var cards = list.map(function (d) {
            var lead = db.buyers.find(function (b) { return b.id === d.buyerId; });
            var prop = db.properties.find(function (p) { return p.id === d.propertyId; });
            var isCoProp = prop && (prop.sourceType || 'Listing Sendiri') === 'Co-Broke Agent Lain';
            var coAgentObj = (isCoProp && prop.coAgentId && Array.isArray(db.coAgents))
              ? db.coAgents.find(function (ca) { return ca.id === prop.coAgentId; })
              : null;
            var coAgentLabel = coAgentObj
              ? (coAgentObj.name + (coAgentObj.agencyName ? ' (' + coAgentObj.agencyName + ')' : ''))
              : (prop && prop.coAgentName ? prop.coAgentName : '');
            var coAgentPhone = coAgentObj ? coAgentObj.phone : '';
            if (!coAgentPhone && prop && prop.coAgentName) {
              var mPhone = String(prop.coAgentName).match(/(?:\+?62|0)[0-9\-\s]{7,15}/);
              if (mPhone) coAgentPhone = normalizeWaPhone(mPhone[0]);
            }
            var coWaText = 'Halo ' + (coAgentObj ? coAgentObj.name : 'Rekan Agent') + ', update transaksi ' + d.title + (prop ? ' (unit ' + prop.title + ')' : '') + ' - tahap ' + d.stage + '.';
            var coBrokeHtml = isCoProp
              ? "<div style='margin-top:5px;padding:6px 8px;background:#eff6ff;border:1px solid #bfdbfe;border-radius:7px;font-size:11px;color:#1e3a8a;display:flex;justify-content:space-between;align-items:center;gap:6px;'>" +
                  "<div><span style='font-weight:700;'>Co-Broke Agent:</span> " + esc(coAgentLabel || 'Agent Rekanan') + "</div>" +
                  (coAgentPhone ? "<a class='btn-wa' style='flex-shrink:0;' target='_blank' rel='noopener' href='" + waUrl(coAgentPhone, coWaText) + "'>WA Agent</a>" : '') +
                "</div>"
              : '';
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
              coBrokeHtml +
              (d.paymentMethod ? "<span class='tag tag-blue'>" + esc(d.paymentMethod) + '</span>' : '') +
              "<div style='font-size:13px;font-weight:700;color:#0f172a;margin-top:6px;'>Deal: " + rp(d.value) + '</div>' +
              "<div class='comm-box'>" +
                '<div>Komisi (' + comm.pct + '%): <b>' + rp(comm.gross) + '</b></div>' +
                "<div style='font-size:11px;'>Kantor (" + comm.agencyPct + '%): ' + rp(comm.agencyAmt) + ' &bull; Sisa: ' + rp(comm.remaining) + '</div>' +
                "<div style='font-size:11px;'>Porsi Saya (" + comm.share + '% sisa): <b>' + rp(comm.net) + '</b></div>' +
              '</div>' +
              (d.dealNotes ? "<div style='font-size:11px;color:#64748b;margin-top:5px;white-space:pre-line;'>" + esc(d.dealNotes) + '</div>' : '') +
              renderDealChecklistHtml(d) +
              customHtml +
              "<div class='act-group' style='margin-top:8px;padding-top:6px;border-top:1px solid #f1f5f9;'>" +
                "<button type='button' class='btn-sm btn-edit' data-edit-deal='" + d.id + "'>Edit</button>" +
                "<button type='button' class='btn-sm btn-del' data-del-deal='" + d.id + "'>Hapus</button>" +
              '</div>' +
            '</div>';
          }).join('');
          return "<div data-stage='" + esc(st) + "' class='col dropcol'>" +
            "<div style='display:flex;justify-content:space-between;align-items:center;'><strong>" + esc(st) + ' (' + list.length + ')</strong></div>' +
            "<div style='font-size:11px;color:#64748b;margin-top:2px;'>Total: " + rp(colValueSum) + '</div>' +
            cards + '</div>';
        }).join('');

        var dCards = document.querySelectorAll('.dcard');
        for (var i = 0; i < dCards.length; i++) {
          dCards[i].addEventListener('dragstart', function () { dragId = this.getAttribute('data-did'); });
        }
        var cols = document.querySelectorAll('.dropcol');
        for (var j = 0; j < cols.length; j++) {
          cols[j].addEventListener('dragover', function (e) { e.preventDefault(); });
          cols[j].addEventListener('drop', function (e) {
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
                addActivity('CLOSING: "' + deal.title + '" selesai (Komisi bersih ' + rp(calcDealCommission(deal).net) + ').');
                recordAuditLog('DEAL_CLOSING', 'deal', deal.id, 'Closing transaksi: ' + (deal.title || '') + ' (' + rp(deal.value) + ')');
              } else {
                addActivity('Transaksi "' + deal.title + '" dipindah ke ' + st + '.');
              }
              saveDb();
            }
          });
        }
        });

        safeSection('Inventaris', function () {
        updateCityAndDistrictFilterDropdowns();
        renderPropSummaryPanel();
        var fType = document.getElementById('fPropType').value;
        var fStatus = document.getElementById('fPropStatus').value;
        var fUrgency = document.getElementById('fPropUrgency').value;
        var fAvail = document.getElementById('fPropAvail').value;
        var fMarket = document.getElementById('fPropMarket') ? document.getElementById('fPropMarket').value : '';
        var fFurnish = document.getElementById('fPropFurnish') ? document.getElementById('fPropFurnish').value : '';
        var fSource = document.getElementById('fPropSource') ? document.getElementById('fPropSource').value : '';
        var fCity = document.getElementById('fPropCity').value;
        var fDistrict = document.getElementById('fPropDistrict') ? document.getElementById('fPropDistrict').value : '';
        var fMaxP = parsePrice(document.getElementById('fPropMaxPrice').value);

        var propCustom = getCustomFields('property');
        var filteredProps = db.properties.filter(function (p) {
          if (q && JSON.stringify(p).toLowerCase().indexOf(q) === -1) return false;
          if (fType && normalizeTypeLabel(p.type, [p.type, p.title, p.specs, p.address].filter(Boolean).join(' ')) !== normalizeTypeLabel(fType)) return false;
          if (fStatus && !propSupportsMode(p, fStatus)) return false;
          if (fUrgency && (p.urgency || '') !== fUrgency) return false;
          if (fAvail && (p.availability || 'Tersedia') !== fAvail) return false;
          if (fMarket && (p.marketType || 'Secondary') !== fMarket) return false;
          if (fFurnish && (p.furnishing || '') !== fFurnish) return false;
          if (fSource && (p.sourceType || 'Listing Sendiri') !== fSource) return false;
          if (fCity && p.city !== fCity) return false;
          if (fDistrict && (p.district || '') !== fDistrict) return false;
          if (fMaxP > 0) {
            var cmpPrice = fStatus === 'Sewa' ? getPropPriceForMode(p, 'Sewa') : (fStatus === 'Jual' ? getPropPriceForMode(p, 'Jual') : Math.min.apply(null, [Number(p.price || 0), Number(p.rentPrice || 0)].filter(function (v) { return v > 0; }).concat([Number(p.price || 0)])));
            if (cmpPrice > fMaxP) return false;
          }
          return true;
        });

        document.getElementById('propBox').innerHTML = filteredProps.length ? filteredProps.map(function (p) {
          var own = db.owners.find(function (o) { return o.id === p.ownerId; });
          var loc = [p.district, p.city, p.province].filter(Boolean).join(', ');
          var isSold = (p.availability || 'Tersedia') !== 'Tersedia';
          var normPType = normalizeTypeLabel(p.type, [p.type, p.title, p.specs, p.address].filter(Boolean).join(' ')) || p.type || 'Property';
          var customHtml = propCustom.map(function (cf) {
            var v = p[cf.key];
            if (!v && v !== 0) return '';
            return "<div style='font-size:12px;color:#334155;margin-top:3px;'><b>" + esc(cf.label) + ':</b> ' + esc(cf.type === 'price' ? rp(v) : v) + '</div>';
          }).join('');

          var isBuUnit = String(p.urgency || '').indexOf('Cepat') !== -1;
          var isCoUnit = (p.sourceType || 'Listing Sendiri') === 'Co-Broke Agent Lain';
          var mktShort = (p.marketType || 'Secondary') === 'Primary (Developer)' ? 'Primary' : 'Secondary';
              var fresh = getListingFreshness(p);
          var freshBadgeHtml = "<span style='background:" + fresh.bg + ";color:" + fresh.color + ";padding:2px 6px;border-radius:999px;font-weight:700;font-size:10px;white-space:nowrap;'>" + esc(fresh.label) + "</span>";
          return "<div class='card prop-card" + (isSold ? ' is-sold' : '') + "' data-card-prop='" + p.id + "'>" +
            '<div>' +
              "<div style='display:flex;justify-content:space-between;align-items:flex-start;gap:8px;'>" +
                "<span style='font-size:11px;font-weight:700;letter-spacing:0.02em;color:#047857;text-transform:uppercase;'>" + esc(normPType) + ' &bull; ' + esc(p.propertyStatus || 'Jual') + '</span>' +
                "<div style='display:flex;gap:4px;align-items:center;flex-wrap:wrap;justify-content:flex-end;'>" +
                  "<span class='tag' style='margin-top:0;margin-right:0;'>" + esc(mktShort) + '</span>' +
                  (isBuUnit ? "<span class='tag tag-amber' style='margin-top:0;margin-right:0;'>BU</span>" : (p.urgency === 'Overprice' ? "<span class='tag tag-red' style='margin-top:0;margin-right:0;'>Overprice</span>" : '')) +
                  "<span class='tag " + (isSold ? 'tag-gray' : 'tag-green') + "' style='margin-top:0;margin-right:0;'>" + esc(p.availability || 'Tersedia') + '</span>' +
                '</div>' +
              '</div>' +
              "<div style='font-weight:800;font-size:16px;line-height:1.35;color:#0f172a;margin-top:6px;'>" + esc(p.title) + '</div>' +
              (loc ? "<div style='font-size:12px;color:#475569;font-weight:500;margin-top:4px;'>" + esc(loc) + '</div>' : '') +
              (hasField('property', 'address') ? "<div style='font-size:12px;color:#64748b;margin-top:1px;'>" + esc(p.address || '-') + '</div>' : '') +
              "<div style='margin-top:6px;display:flex;align-items:center;gap:6px;flex-wrap:wrap;'>" +
  (hasField('property', 'certificate') ? "<span class='tag' style='margin-top:0;'>" + esc(p.certificate || '-') + ' &bull; ' + esc(p.certificateStatus || '-') + '</span>' : '') +
  freshBadgeHtml +
'</div>' +
              (function () {
                var ps = getNormalizedPropSpecs(p);
                var chips = [];
                if (ps.landArea > 0) chips.push('LT ' + ps.landArea + 'm²');
                if (normPType !== 'Tanah') {
                  if (ps.buildingArea > 0) chips.push('LB ' + ps.buildingArea + 'm²');
                  if (ps.bedrooms > 0) chips.push(ps.bedrooms + ' KT');
                  if (ps.bathrooms > 0) chips.push(ps.bathrooms + ' KM');
                  if (ps.floors) chips.push(ps.floors);
                }
                if (ps.facing) chips.push('Hadap ' + ps.facing);
                if (p.furnishing) chips.push(p.furnishing);
                return chips.length ? "<div style='margin-top:8px;display:flex;flex-wrap:wrap;gap:4px;'>" + chips.map(function (c) { return "<span class='tag tag-blue' style='margin-top:0;margin-right:0;'>" + esc(c) + '</span>'; }).join('') + '</div>' : '';
              })() +
              (hasField('property', 'specs') && p.specs ? "<div style='font-size:12px;color:#475569;margin-top:8px;white-space:pre-line;line-height:1.45;'>" + esc(p.specs) + '</div>' : '') +
              (p.catalogUrl ? "<div style='margin-top:6px;'><a href='" + esc(p.catalogUrl) + "' target='_blank' rel='noopener' style='font-size:11px;font-weight:700;color:#047857;text-decoration:underline;'>Buka di Katalog Web</a></div>" : '') +
              customHtml +
            '</div>' +
            "<div style='margin-top:12px;padding-top:10px;border-top:1px solid #f1f5f9;'>" +
              "<div style='background:#f8fafc;border:1px solid #eef2f6;border-radius:10px;padding:8px 10px;'>" +
                "<div style='font-weight:800;color:#047857;font-size:15px;'>" + formatPropPriceSummary(p) + '</div>' +
                "<div style='font-size:11px;color:#64748b;margin-top:3px;'>" +
                  (isCoUnit
                    ? "<span style='color:#047857;font-weight:700;'>Co-Broke</span> &bull; " + esc(p.coAgentName || '-')
                    : "<span style='color:#334155;font-weight:600;'>Listing Sendiri</span> &bull; " + esc(own ? own.name : '-')) +
                '</div>' +
              '</div>' +
              "<div class='act-group' style='margin-top:10px;justify-content:space-between;'>" +
                "<button type='button' class='btn-sm btn-match' data-match-prop='" + p.id + "'>Cari Leads</button>" +
                "<div class='act-group'>" +
                  "<button type='button' class='btn-sm btn-edit' data-edit-prop='" + p.id + "'>Edit</button>" +
                  "<button type='button' class='btn-sm btn-del' data-del-prop='" + p.id + "'>Hapus</button>" +
                '</div>' +
              '</div>' +
            '</div>' +
          '</div>';
        }).join('') : "<div class='card' style='color:#64748b;'>Tidak ada properti yang sesuai dengan filter.</div>";
        });

        safeSection('Leads', function () {
        var fLeadFu = document.getElementById('fLeadFu').value;
        var fLeadStatus = document.getElementById('fLeadStatus').value;
        var fLeadMatch = document.getElementById('fLeadMatch').value;
        var fLeadType = document.getElementById('fLeadType').value;
        var fLeadArea = document.getElementById('fLeadArea') ? document.getElementById('fLeadArea').value.trim().toLowerCase() : '';

        var buyerCustom = getCustomFields('buyer');
        document.getElementById('buyerHead').innerHTML =
          '<tr>' +
            '<th>Nama &amp; Asal Lead</th>' +
            '<th>Cari, Area &amp; Budget</th>' +
            '<th>Masuk / Pengingat FU</th>' +
            '<th>Status</th>' +
            buyerCustom.map(function (cf) { return '<th>' + esc(cf.label) + '</th>'; }).join('') +
            '<th>Aksi</th>' +
          '</tr>';

        var filteredBuyers = db.buyers.filter(function (b) {
          if (q && JSON.stringify(b).toLowerCase().indexOf(q) === -1) return false;
          if (fLeadStatus && b.status !== fLeadStatus) return false;
          if (fLeadMatch && (b.matchStatus || '') !== fLeadMatch) return false;
          if (fLeadType) {
            var bTypeNorm = getLeadTypeLabel(b);
            if (bTypeNorm !== normalizeTypeLabel(fLeadType)) return false;
          }
          if (fLeadArea) {
            var areaBlob = [b.preferredCity || '', b.need || ''].join(' ').toLowerCase();
            if (areaBlob.indexOf(fLeadArea) === -1) return false;
          }
          if (fLeadFu) {
            var code = getFollowUpBadge(b).code;
            if (fLeadFu === 'due' && code !== 'overdue' && code !== 'today') return false;
            if (fLeadFu === 'overdue' && code !== 'overdue') return false;
            if (fLeadFu === 'today' && code !== 'today') return false;
            if (fLeadFu === 'upcoming' && code !== 'upcoming') return false;
          }
          return true;
        });

        document.getElementById('buyerBody').innerHTML = filteredBuyers.map(function (b) {
          var budgetText = Number(b.budget) > 0 ? rp(b.budget) : '-';
          var fuBadge = getFollowUpBadge(b);
          var bTypeLabel = getLeadTypeLabel(b);
          var tpCount = Array.isArray(b.touchpoints) ? b.touchpoints.length : 0;
          var customCells = buyerCustom.map(function (cf) {
            var v = b[cf.key];
            return '<td>' + esc(v || v === 0 ? (cf.type === 'price' ? rp(v) : v) : '-') + '</td>';
          }).join('');

          return '<tr>' +
            '<td><b>' + esc(b.name) + "</b><div style='font-size:12px;color:#64748b;'>" + esc(b.phone) + "</div><span class='tag'>" + esc(b.leadSource || '-') + '</span></td>' +
            '<td><b>' + esc(b.seekMode || 'Beli') + ' ' + esc(bTypeLabel) + '</b>' +
              (b.preferredCity ? " <span class='tag'>" + esc(b.preferredCity) + '</span>' : '') +
              (function () {
                var bc = getNormalizedBuyerCriteria(b);
                var tags = [];
                if (bc.minLandArea > 0) tags.push('LT ≥ ' + bc.minLandArea + 'm²');
                if (bTypeLabel !== 'Tanah') {
                  if (bc.minBedrooms > 0) tags.push('KT ≥ ' + bc.minBedrooms);
                  if (bc.floors) tags.push(bc.floors);
                }
                if (bc.facing) tags.push('Hadap ' + bc.facing);
                return tags.length ? "<div style='margin-top:3px;'>" + tags.map(function (t) { return "<span class='tag tag-blue'>" + esc(t) + '</span>'; }).join('') + '</div>' : '';
              })() +
              "<div style='white-space:pre-line;margin-top:2px;'>" + esc(b.need || '-') + "</div><div style='font-weight:700;color:#059669;'>Budget: " + budgetText + '</div></td>' +
            "<td style='font-size:12px;'>" +
              "<div>Masuk: " + esc(b.entryDate || '-') + '</div>' +
              (b.lastFollowUpDate ? "<div style='color:#64748b;'>FU Terakhir: " + esc(b.lastFollowUpDate) + '</div>' : '') +
              (b.nextTask ? "<div style='margin-top:3px;font-weight:600;color:#0f172a;'>Task: " + esc(b.nextTask) + '</div>' : '') +
              "<div>Jadwal: <b>" + esc(b.followUpDate || '-') + '</b></div>' +
              fuBadge.html +
            '</td>' +
            '<td><div><b>' + esc(b.status || 'Baru') + '</b></div>' +
              (b.matchStatus ? "<span class='tag " + (b.matchStatus === 'Menunggu Listing Cocok' ? 'tag-amber' : (b.matchStatus === 'Siap Survei' ? 'tag-green' : 'tag-blue')) + "'>" + esc(b.matchStatus) + '</span>' : '') +
            '</td>' +
            customCells +
            "<td><div class='act-group'>" +
              "<button type='button' class='btn-sm' data-touchpoint-buyer='" + b.id + "'>Log Kontak" + (tpCount > 0 ? ' (' + tpCount + ')' : '') + "</button>" +
              "<button type='button' class='btn-sm btn-edit' data-done-fu='" + b.id + "'>Selesai FU</button>" +
              "<button type='button' class='btn-sm btn-match' data-match-buyer='" + b.id + "'>Cocokkan Unit</button>" +
              "<a class='btn-wa' target='_blank' rel='noopener' href='" + waUrl(b.phone, 'Halo ' + b.name) + "'>WA</a>" +
              "<button type='button' class='btn-sm btn-edit' data-edit-buyer='" + b.id + "'>Edit</button>" +
              "<button type='button' class='btn-sm btn-del' data-del-buyer='" + b.id + "'>Hapus</button>" +
            '</div></td>' +
          '</tr>';
        }).join('');
        });

        safeSection('Pemilik', function () {
        var ownerCustom = getCustomFields('owner');
        document.getElementById('ownerHead').innerHTML =
          '<tr>' +
            '<th>Nama &amp; Asal Lead</th>' +
            '<th>Status &amp; Peran</th>' +
            '<th>Unit Titipan</th>' +
            '<th>Komisi</th>' +
            ownerCustom.map(function (cf) { return '<th>' + esc(cf.label) + '</th>'; }).join('') +
            '<th>Aksi</th>' +
          '</tr>';

        document.getElementById('ownerBody').innerHTML = db.owners.filter(function (o) {
          return JSON.stringify(o).toLowerCase().indexOf(q) !== -1;
        }).map(function (o) {
          var units = db.properties.filter(function (p) { return p.ownerId === o.id; });
          var buCount = units.filter(function (p) { return String(p.urgency || '').indexOf('Cepat') !== -1; }).length;
          var stTag = (o.status || 'Jual') === 'Sewa' ? 'tag-blue' : 'tag-green';
          var customCells = ownerCustom.map(function (cf) {
            var v = o[cf.key];
            return '<td>' + esc(v || v === 0 ? (cf.type === 'price' ? rp(v) : v) : '-') + '</td>';
          }).join('');

          return '<tr>' +
            '<td><b>' + esc(o.name) + "</b><div style='font-size:12px;color:#64748b;'>" + esc(o.phone) + "</div><span class='tag'>" + esc(o.leadSource || '-') + '</span></td>' +
            "<td><span class='tag " + stTag + "' style='margin-top:0;margin-right:4px;'>" + esc(o.status || 'Jual') + '</span><b>' + esc(o.role || '-') + '</b></td>' +
            '<td><b>' + units.length + ' Unit</b>' + (buCount > 0 ? " <span class='tag tag-amber'>" + buCount + ' BU</span>' : '') + '</td>' +
            '<td><b>' + esc(o.commission || 0) + '%</b> (' + esc(o.contract || '-') + ')</td>' +
            customCells +
            "<td><div class='act-group'>" +
              "<a class='btn-wa' target='_blank' rel='noopener' href='" + waUrl(o.phone, 'Halo ' + o.name) + "'>WA</a>" +
              "<button type='button' class='btn-sm btn-edit' data-edit-owner='" + o.id + "'>Edit</button>" +
              "<button type='button' class='btn-sm btn-del' data-del-owner='" + o.id + "'>Hapus</button>" +
            '</div></td>' +
          '</tr>';
        }).join('');
        });

        safeSection('Setting', renderSettings);
        safeSection('Matchmaker', function () {
          var mmPanel = document.getElementById('tab-matchmaker');
          if (mmPanel && !mmPanel.classList.contains('hidden')) renderMatchmakerTab(true);
        });
        showRenderErrors();
      }

      function openMatchBuyerModal(buyerId) {
        var b = db.buyers.find(function (x) { return x.id === buyerId; });
        if (!b) return;
        var bg = document.getElementById('modalBg');
        var t = document.getElementById('modalTitle');
        var wrap = document.getElementById('modalBodyWrap');

        var targetType = getLeadTypeLabel(b) || b.propertyType || '-';
        t.textContent = 'Pencocokan Detail Unit untuk: ' + b.name;
        var budget = Number(b.budget || 0);
        var crit = getNormalizedBuyerCriteria(b);
        var isLandOnly = getLeadTypeLabel(b) === 'Tanah';

        var critSummaryParts = [
          (b.seekMode || 'Beli') + ' <b>' + esc(targetType) + '</b>',
          b.preferredCity ? 'Area: <b>' + esc(b.preferredCity) + '</b>' : '',
          budget > 0 ? 'Budget: <b>' + rp(budget) + '</b>' : 'Budget: Bebas',
          crit.minLandArea > 0 ? 'LT Min: <b>' + crit.minLandArea + 'm²</b>' : '',
          (!isLandOnly && crit.minBedrooms > 0) ? 'KT Min: <b>' + crit.minBedrooms + '</b>' : '',
          crit.facing ? 'Hadap: <b>' + esc(crit.facing) + '</b>' : '',
          (!isLandOnly && crit.floors) ? 'Lantai: <b>' + esc(crit.floors) + '</b>' : ''
        ].filter(Boolean);

        var allScored = db.properties.filter(function (p) {
          return (p.availability || 'Tersedia') === 'Tersedia';
        }).map(function (p) {
          var s = scorePropertyForBuyer(p, b);
          s.strictPass = s.typeMatch && s.warnings.length === 0;
          return s;
        }).sort(function (a, c) {
          if (a.typeMatch !== c.typeMatch) return a.typeMatch ? -1 : 1;
          if (a.strictPass !== c.strictPass) return a.strictPass ? -1 : 1;
          return c.score - a.score;
        });

        function renderBuyerMatchList(strictOnly, includeOtherTypes) {
          var items = allScored.filter(function (it) {
            if (!includeOtherTypes && !it.typeMatch) return false;
            if (strictOnly) return it.strictPass;
            return it.typeMatch ? it.score >= 25 : it.score >= 20;
          });
          if (!items.length) {
            return "<div style='color:#64748b;font-size:13px;padding:12px 0;'>" +
              (strictOnly
                ? 'Belum ada unit ' + esc(targetType) + ' yang memenuhi 100% semua kriteria sekaligus. Matikan centang <b>Wajib sesuai semua spek</b> untuk melihat kandidat terdekat.'
                : 'Belum ada unit tersedia dengan tipe <b>' + esc(targetType) + '</b> yang cocok dengan kriteria leads ini.') +
              '</div>';
          }
          return items.map(function (item) {
            var p = item.prop;
            var ps = item.pSpec;
            var specLine = [
              ps.landArea > 0 ? 'LT ' + ps.landArea + 'm²' : '',
              !item.isLandOnly && ps.buildingArea > 0 ? 'LB ' + ps.buildingArea + 'm²' : '',
              !item.isLandOnly && ps.bedrooms > 0 ? ps.bedrooms + ' KT' : '',
              ps.facing ? 'Hadap ' + ps.facing : '',
              !item.isLandOnly && ps.floors ? ps.floors : ''
            ].filter(Boolean).join(' • ');
            var waText = buildOfferWaMessage(b.name, p, item.propType, specLine);
            return "<div class='match-item'>" +
              "<div style='display:flex;justify-content:space-between;align-items:center;gap:8px;'>" +
                '<b>' + esc(p.title) + " <span class='tag'>" + esc(item.propType) + '</span></b>' +
                "<span class='match-score'>" + (item.strictPass ? '100% Pas • ' : '') + 'Skor ' + item.score + '%</span>' +
              '</div>' +
              "<div style='font-size:12px;color:#475569;margin-top:3px;'>" + esc([p.district, p.city].filter(Boolean).join(', ')) + ' &bull; <b style="color:#059669;">' + rp(p.price) + '</b></div>' +
              (specLine ? "<div style='font-size:12px;color:#0f172a;font-weight:600;margin-top:3px;'>" + esc(specLine) + '</div>' : '') +
              (p.specs ? "<div style='font-size:11px;color:#64748b;margin-top:2px;'>" + esc(p.specs) + '</div>' : '') +
              "<div style='margin-top:5px;'>" +
                item.reasons.map(function (r) { return "<span class='tag tag-green'>" + esc(r) + '</span>'; }).join('') +
                item.warnings.map(function (w) { return "<span class='tag tag-amber'>" + esc(w) + '</span>'; }).join('') +
              '</div>' +
              "<div class='act-group' style='margin-top:8px;'>" +
                "<a class='btn-wa' target='_blank' rel='noopener' href='" + waUrl(b.phone, waText) + "'>Tawarkan via WA</a>" +
                "<button type='button' class='btn-sm' data-copy-wa='" + esc(waText) + "'>Salin Teks WA</button>" +
                "<button type='button' class='btn-sm btn-edit' data-quick-deal-buyer='" + b.id + "' data-quick-deal-prop='" + p.id + "'>+ Buat Transaksi</button>" +
              '</div>' +
            '</div>';
          }).join('');
        }

        var hasAnySpecCriteria = !!(crit.minLandArea > 0 || (!isLandOnly && crit.minBedrooms > 0) || crit.facing || (!isLandOnly && crit.floors) || b.preferredCity || budget > 0);
        var headerInfo =
          "<div style='background:#f1f5f9;padding:10px;border-radius:8px;margin-bottom:10px;font-size:12px;'>" +
            '<div><b>Kriteria Leads:</b> ' + critSummaryParts.join(' &bull; ') + '</div>' +
            (b.need ? "<div style='margin-top:4px;color:#475569;'>Catatan: " + esc(b.need) + '</div>' : '') +
            "<div style='margin-top:8px;padding-top:6px;border-top:1px solid #e2e8f0;font-size:11px;color:#047857;font-weight:700;'>Tipe properti dikunci otomatis ke: " + esc(targetType) + '</div>' +
            (hasAnySpecCriteria
              ? "<label style='display:flex;align-items:center;gap:6px;margin-top:6px;font-weight:700;color:#047857;cursor:pointer;'><input type='checkbox' id='strictMatchToggle' /> Wajib sesuai semua spek &amp; kriteria tanpa selisih (100% cocok)</label>"
              : '') +
            "<label style='display:flex;align-items:center;gap:6px;margin-top:6px;font-weight:600;color:#475569;cursor:pointer;'><input type='checkbox' id='includeOtherTypeToggle' /> Tampilkan juga tipe properti lain (misal Rumah/Ruko) sebagai alternatif</label>" +
          '</div>';

        wrap.innerHTML = headerInfo + "<div id='matchResultsContainer'>" + renderBuyerMatchList(false, false) + '</div>';
        var strictEl = document.getElementById('strictMatchToggle');
        var otherTypeEl = document.getElementById('includeOtherTypeToggle');
        function refreshBuyerMatch() {
          document.getElementById('matchResultsContainer').innerHTML = renderBuyerMatchList(
            strictEl ? strictEl.checked : false,
            otherTypeEl ? otherTypeEl.checked : false
          );
        }
        if (strictEl) strictEl.addEventListener('change', refreshBuyerMatch);
        if (otherTypeEl) otherTypeEl.addEventListener('change', refreshBuyerMatch);
        bg.classList.remove('hidden');
      }

      function openMatchPropModal(propId) {
        var p = db.properties.find(function (x) { return x.id === propId; });
        if (!p) return;
        var bg = document.getElementById('modalBg');
        var t = document.getElementById('modalTitle');
        var wrap = document.getElementById('modalBodyWrap');

        var propType = normalizeTypeLabel(p.type, [p.type, p.title, p.specs, p.address].filter(Boolean).join(' ')) || p.type || 'Property';
        var isLandOnly = propType === 'Tanah';

        t.textContent = 'Leads Cocok untuk: ' + p.title;
        var pSpec = getNormalizedPropSpecs(p);
        var propSpecLine = [
          propType + ' (' + (p.propertyStatus || 'Jual') + ')',
          [p.district, p.city].filter(Boolean).join(', '),
          '<b style="color:#059669;">' + formatPropPriceSummary(p) + '</b>',
          pSpec.landArea > 0 ? 'LT ' + pSpec.landArea + 'm²' : '',
          !isLandOnly && pSpec.bedrooms > 0 ? pSpec.bedrooms + ' KT' : '',
          pSpec.facing ? 'Hadap ' + pSpec.facing : '',
          !isLandOnly && pSpec.floors ? pSpec.floors : ''
        ].filter(Boolean).join(' &bull; ');

        var scored = db.buyers.filter(function (b) {
          if (['Deal', 'Batal'].indexOf(b.status) !== -1) return false;
          var bType = getLeadTypeLabel(b);
          return !bType || bType === propType;
        }).map(function (b) {
          return scoreBuyerForProperty(b, p);
        }).filter(function (item) {
          return item.score >= 25;
        }).sort(function (a, c) {
          return c.score - a.score;
        });

        var headerInfo =
          "<div style='background:#f1f5f9;padding:10px;border-radius:8px;margin-bottom:12px;font-size:12px;'>" +
            '<b>Info Unit:</b> ' + propSpecLine +
          '</div>';

        var listHtml = scored.length ? scored.map(function (item) {
          var b = item.buyer;
          var waText = buildOfferWaMessage(b.name, p, propType, '');
          return "<div class='match-item'>" +
            "<div style='display:flex;justify-content:space-between;align-items:center;gap:8px;'>" +
              '<b>' + esc(b.name) + ' <span style="font-weight:400;color:#64748b;">(' + esc(b.status) + ')</span></b>' +
              "<span class='match-score'>Skor " + item.score + '%</span>' +
            '</div>' +
            "<div style='font-size:12px;color:#475569;margin-top:3px;'>Budget: <b>" + (Number(b.budget) > 0 ? rp(b.budget) : '-') + '</b>' + (b.need ? ' &bull; ' + esc(b.need) : '') + '</div>' +
            "<div style='margin-top:5px;'>" +
              item.reasons.map(function (r) { return "<span class='tag tag-green'>" + esc(r) + '</span>'; }).join('') +
              item.warnings.map(function (w) { return "<span class='tag tag-amber'>" + esc(w) + '</span>'; }).join('') +
            '</div>' +
            "<div class='act-group' style='margin-top:8px;'>" +
              "<a class='btn-wa' target='_blank' rel='noopener' href='" + waUrl(b.phone, waText) + "'>Tawarkan via WA</a>" +
              "<button type='button' class='btn-sm' data-copy-wa='" + esc(waText) + "'>Salin Teks WA</button>" +
              "<button type='button' class='btn-sm btn-edit' data-quick-deal-buyer='" + b.id + "' data-quick-deal-prop='" + p.id + "'>+ Buat Transaksi</button>" +
            '</div>' +
          '</div>';
        }).join('') : "<div style='color:#64748b;font-size:13px;padding:10px 0;'>Belum ada leads aktif yang mencari <b>" + esc(propType) + '</b> dan cocok dengan unit ini.</div>';

        wrap.innerHTML = headerInfo + listHtml;
        bg.classList.remove('hidden');
      }

      function openImportModal() {
        var bg = document.getElementById('modalBg');
        var t = document.getElementById('modalTitle');
        var wrap = document.getElementById('modalBodyWrap');

        t.textContent = 'Import Data (Restore JSON / CSV Spreadsheet)';
        wrap.innerHTML =
          "<div class='card' style='margin-bottom:12px;background:#f8fafc;'>" +
            "<h4 style='margin:0 0 6px;'>1. Restore File Backup JSON</h4>" +
            "<p style='font-size:12px;color:#64748b;margin:0 0 8px;'>Pulihkan seluruh database (Property, Leads, Pemilik, Transaksi, dan Setting Field) dari file <code>.json</code> hasil Backup.</p>" +
            "<input type='file' id='jsonFileInput' accept='.json,application/json' style='font-size:12px;' />" +
            "<div style='margin-top:8px;'><button type='button' id='doImportJsonBtn' class='btn-primary'>Restore Backup JSON</button></div>" +
          '</div>' +
          "<div class='card' style='background:#f8fafc;'>" +
            "<h4 style='margin:0 0 6px;'>2. Import Massal dari Excel / CSV</h4>" +
            "<p style='font-size:12px;color:#64748b;margin:0 0 8px;'>Simpan sheet Excel Anda sebagai <b>CSV (Comma delimited)</b> lalu unggah ke menu tujuan.</p>" +
            "<div class='row2'>" +
              "<div class='field'><label>Target Menu</label><select id='csvTargetMenu'>" +
                "<option value='property'>Inventaris Property</option>" +
                "<option value='buyer'>Leads</option>" +
                "<option value='owner'>Pemilik Property</option>" +
              '</select></div>' +
              "<div class='field'><label>Unduh Contoh Format</label><button type='button' id='dlCsvTplBtn' class='btn' style='width:100%;'>Download Template CSV</button></div>" +
            '</div>' +
            "<input type='file' id='csvFileInput' accept='.csv,text/csv' style='font-size:12px;margin-bottom:8px;' />" +
            "<div><button type='button' id='doImportCsvBtn' class='btn-primary'>Import File CSV</button></div>" +
          '</div>';

        document.getElementById('doImportJsonBtn').addEventListener('click', function () {
          var fileInput = document.getElementById('jsonFileInput');
          if (!fileInput.files || !fileInput.files[0]) {
            window.alert('Pilih file .json terlebih dahulu.');
            return;
          }
          var reader = new FileReader();
          reader.onload = function (ev) {
            try {
              var rawParsed = JSON.parse(ev.target.result);
              if (!rawParsed || typeof rawParsed !== 'object') throw new Error('Format tidak valid');
              var imported = (rawParsed.data && typeof rawParsed.data === 'object' && rawParsed.meta) ? rawParsed.data : rawParsed;
              var metaInfo = rawParsed.meta ? ('\nTanggal Backup: ' + (rawParsed.meta.exportedAt || '-') + '\nOleh: ' + (rawParsed.meta.exportedBy || '-')) : '';
              var pCnt = Array.isArray(imported.properties) ? imported.properties.length : 0;
              var bCnt = Array.isArray(imported.buyers) ? imported.buyers.length : 0;
              var oCnt = Array.isArray(imported.owners) ? imported.owners.length : 0;
              var dCnt = Array.isArray(imported.deals) ? imported.deals.length : 0;
              if (!window.confirm('Restore backup JSON ini?' + metaInfo + '\n\nIsi file:\n- Properti: ' + pCnt + '\n- Leads: ' + bCnt + '\n- Pemilik: ' + oCnt + '\n- Transaksi: ' + dCnt + '\n\nData saat ini akan diganti.')) {
                return;
              }
              db = Object.assign(JSON.parse(JSON.stringify(initData)), imported);
              if (!db.schemas) db.schemas = JSON.parse(JSON.stringify(DEFAULT_SCHEMAS));
              recordAuditLog('RESTORE_JSON', 'workspace', '', 'Restore JSON (' + pCnt + ' properti, ' + bCnt + ' leads, ' + oCnt + ' pemilik, ' + dCnt + ' transaksi)');
              addActivity('Berhasil restore data dari file Backup JSON.');
              bg.classList.add('hidden');
              saveDb();
              window.alert('Data berhasil dipulihkan!');
            } catch (err) {
              window.alert('File JSON rusak atau format tidak sesuai: ' + err.message);
            }
          };
          reader.readAsText(fileInput.files[0]);
        });

        document.getElementById('dlCsvTplBtn').addEventListener('click', function () {
          var target = document.getElementById('csvTargetMenu').value;
          var csvContent = '';
          if (target === 'property') {
            csvContent = 'Judul Properti,Tipe,Status,Urgensi,Provinsi,Kota,Kecamatan,Alamat,Sertifikat,Status Sertifikat,Harga,Spesifikasi\n' +
              'Rumah Siap Huni Sawojajar,Rumah,Jual,Butuh Cepat (BU),Jawa Timur,Kota Malang,Kedungkandang,Jl. Danau Ranau 15,SHM,On Hand,950000000,LT 90 / LB 70 2KT 1KM';
          } else if (target === 'buyer') {
            csvContent = 'Nama,No WA,Asal Lead,Cari Property,Mode,Area Incaran,Tanggal Masuk,Tanggal Follow Up,Status,Budget,Kriteria\n' +
              'Andi Pratama,6281233445566,Instagram,Rumah,Beli,Kota Malang,' + TODAY_STR + ',' + TODAY_STR + ',Baru,1200000000,Minimal 3 kamar tidur';
          } else {
            csvContent = 'Nama Pemilik,No WA,Asal Lead,Status,Peran,Komisi,Kontrak,Catatan\n' +
              'Pak Slamet,6281299887766,FSBO,Jual,Pemilik Langsung,3,Exclusive Listing,Nego tipis';
          }
          var blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
          var a = document.createElement('a');
          a.href = URL.createObjectURL(blob);
          a.download = 'template-' + target + '.csv';
          a.click();
        });

        document.getElementById('doImportCsvBtn').addEventListener('click', function () {
          var fileInput = document.getElementById('csvFileInput');
          var target = document.getElementById('csvTargetMenu').value;
          if (!fileInput.files || !fileInput.files[0]) {
            window.alert('Pilih file .csv terlebih dahulu.');
            return;
          }
          var reader = new FileReader();
          reader.onload = function (ev) {
            var text = ev.target.result || '';
            var lines = text.split(/\r?\n/).filter(function (l) { return l.trim() !== ''; });
            if (lines.length < 2) {
              window.alert('File CSV kosong atau tidak memiliki baris data.');
              return;
            }
            var sep = lines[0].indexOf(';') !== -1 ? ';' : ',';
            var count = 0;
            for (var i = 1; i < lines.length; i++) {
              var cols = lines[i].split(sep).map(function (c) { return c.replace(/^"|"$/g, '').trim(); });
              if (!cols[0]) continue;
              var id = target.charAt(0) + Date.now() + '_' + i;
              if (target === 'property') {
                db.properties.unshift({
                  id: id,
                  title: cols[0] || 'Unit Import',
                  type: cols[1] || 'Rumah',
                  propertyStatus: cols[2] || 'Jual',
                  urgency: cols[3] || 'Harga Pasar',
                  availability: 'Tersedia',
                  province: cols[4] || 'Jawa Timur',
                  city: cols[5] || 'Kota Malang',
                  district: cols[6] || '',
                  address: cols[7] || '-',
                  certificate: cols[8] || 'SHM',
                  certificateStatus: cols[9] || 'On Hand',
                  price: parsePrice(cols[10]),
                  specs: cols[11] || '-',
                  ownerId: db.owners[0] ? db.owners[0].id : ''
                });
              } else if (target === 'buyer') {
                db.buyers.unshift({
                  id: id,
                  name: cols[0],
                  phone: normalizeWaPhone(cols[1] || ''),
                  leadSource: cols[2] || 'Instagram',
                  propertyType: cols[3] || 'Rumah',
                  seekMode: cols[4] || 'Beli',
                  preferredCity: cols[5] || '',
                  entryDate: cols[6] || TODAY_STR,
                  followUpDate: cols[7] || TODAY_STR,
                  status: cols[8] || 'Baru',
                  budget: parsePrice(cols[9]),
                  need: cols[10] || ''
                });
              } else if (target === 'owner') {
                db.owners.unshift({
                  id: id,
                  name: cols[0],
                  phone: normalizeWaPhone(cols[1] || ''),
                  leadSource: cols[2] || 'FSBO',
                  status: cols[3] || 'Jual',
                  role: cols[4] || 'Pemilik Langsung',
                  commission: Number(cols[5] || 3),
                  contract: cols[6] || 'Open Listing',
                  notes: cols[7] || ''
                });
              }
              count++;
            }
            addActivity('Import CSV berhasil menambahkan ' + count + ' data ke ' + target + '.');
            bg.classList.add('hidden');
            saveDb();
            window.alert('Berhasil mengimpor ' + count + ' baris data!');
          };
          reader.readAsText(fileInput.files[0]);
        });

        bg.classList.remove('hidden');
      }

      function renderSettings() {
        var btns = document.querySelectorAll('.s-menu-btn');
        for (var i = 0; i < btns.length; i++) {
          var active = btns[i].getAttribute('data-smenu') === currentSettingMenu;
          btns[i].style.background = active ? '#059669' : '#fff';
          btns[i].style.color = active ? '#fff' : '#334155';
          btns[i].style.borderColor = active ? '#059669' : '#cbd5e1';
        }

        var list = getSchema(currentSettingMenu);
        var typeLabels = {
          text: 'Teks Singkat',
          textarea: 'Teks Panjang',
          number: 'Angka / Persen',
          price: 'Harga (Titik Ribuan)',
          date: 'Tanggal',
          select: 'Dropdown Pilihan',
          location: 'Wilayah Bertingkat',
          owner_select: 'Pilih Pemilik',
          buyer_select: 'Pilih Leads',
          property_select: 'Pilih Property'
        };

        if (!Array.isArray(db.coAgents)) db.coAgents = [];
        var coAgentsBody = document.getElementById('coAgentsBody');
        if (coAgentsBody) {
          coAgentsBody.innerHTML = db.coAgents.length ? db.coAgents.map(function (ca) {
            return '<tr>' +
              '<td><b>' + esc(ca.name) + '</b></td>' +
              '<td>' + esc(ca.phone || '-') + '</td>' +
              '<td>' + esc(ca.agencyName || '-') + '</td>' +
              '<td>' + esc(ca.notes || '-') + '</td>' +
              "<td><div class='act-group'>" +
                (ca.phone ? "<a class='btn-wa' target='_blank' rel='noopener' href='" + waUrl(ca.phone, 'Halo ' + ca.name + ', terkait co-broke properti MalangJualRumah.') + "'>WA</a>" : '') +
                "<button type='button' class='btn-sm btn-edit' data-edit-coagent='" + ca.id + "'>Edit</button>" +
                "<button type='button' class='btn-sm btn-del' data-del-coagent='" + ca.id + "'>Hapus</button>" +
              '</div></td>' +
            '</tr>';
          }).join('') : "<tr><td colspan='5' style='color:#64748b;'>Belum ada data agent rekanan. Klik <b>+ Tambah Agent Rekanan</b>.</td></tr>";
        }

        var sBody = document.getElementById('settingsBody');
        sBody.innerHTML = list.map(function (f, idx) {
          var optText = f.options && f.options.length ? f.options.join(', ') : '-';
          return "<tr draggable='true' data-fidx='" + idx + "' style='transition:background 0.12s;'>" +
            "<td style='text-align:center;cursor:grab;user-select:none;color:#64748b;font-weight:700;font-size:15px;' title='Tarik untuk menggeser urutan field'>&#8942;&#8942;</td>" +
            '<td><b>' + esc(f.label) + "</b><div style='font-size:11px;color:#94a3b8;'>key: " + esc(f.key) + '</div></td>' +
            '<td>' + esc(typeLabels[f.type] || f.type) + '</td>' +
            "<td style='max-width:260px;font-size:12px;color:#475569;'>" + esc(optText) + '</td>' +
            '<td>' + (f.required ? 'Ya' : 'Opsional') + '</td>' +
            '<td>' + (f.system ? "<span class='sys-pill'>Bawaan</span>" : "<span class='custom-pill'>Custom</span>") + '</td>' +
            "<td><div class='act-group'>" +
              "<button type='button' class='btn-sm btn-edit' data-edit-field='" + idx + "'>Edit</button>" +
              "<button type='button' class='btn-sm btn-del' data-del-field='" + idx + "'>Hapus</button>" +
            '</div></td>' +
          '</tr>';
        }).join('');

        var draggedFieldIdx = null;
        var fieldRows = sBody.querySelectorAll('tr[data-fidx]');
        for (var r = 0; r < fieldRows.length; r++) {
          fieldRows[r].addEventListener('dragstart', function (e) {
            draggedFieldIdx = Number(this.getAttribute('data-fidx'));
            this.style.opacity = '0.55';
            if (e.dataTransfer) {
              e.dataTransfer.effectAllowed = 'move';
              try { e.dataTransfer.setData('text/plain', String(draggedFieldIdx)); } catch (err) {}
            }
          });
          fieldRows[r].addEventListener('dragend', function () {
            this.style.opacity = '';
            for (var k = 0; k < fieldRows.length; k++) {
              fieldRows[k].style.borderTop = '';
              fieldRows[k].style.borderBottom = '';
              fieldRows[k].style.background = '';
            }
            draggedFieldIdx = null;
          });
          fieldRows[r].addEventListener('dragover', function (e) {
            e.preventDefault();
            var targetIdx = Number(this.getAttribute('data-fidx'));
            if (draggedFieldIdx === null || draggedFieldIdx === targetIdx) return;
            this.style.background = '#ecfdf5';
            if (draggedFieldIdx < targetIdx) {
              this.style.borderBottom = '2px solid #059669';
              this.style.borderTop = '';
            } else {
              this.style.borderTop = '2px solid #059669';
              this.style.borderBottom = '';
            }
          });
          fieldRows[r].addEventListener('dragleave', function () {
            this.style.borderTop = '';
            this.style.borderBottom = '';
            this.style.background = '';
          });
          fieldRows[r].addEventListener('drop', function (e) {
            e.preventDefault();
            var targetIdx = Number(this.getAttribute('data-fidx'));
            var fromIdx = draggedFieldIdx;
            if (fromIdx === null && e.dataTransfer) {
              var raw = e.dataTransfer.getData('text/plain');
              if (raw !== '') fromIdx = Number(raw);
            }
            if (fromIdx === null || isNaN(fromIdx) || fromIdx === targetIdx) return;
            var arr = getSchema(currentSettingMenu);
            if (fromIdx < 0 || fromIdx >= arr.length || targetIdx < 0 || targetIdx >= arr.length) return;
            var moved = arr.splice(fromIdx, 1)[0];
            arr.splice(targetIdx, 0, moved);
            addActivity('Mengubah urutan field "' + moved.label + '" pada menu ' + currentSettingMenu + '.');
            saveDb();
          });
        }
      }

      function opts(arr, sel) {
        return (arr || []).map(function (x) {
          return "<option value='" + esc(x) + "'" + (x === sel ? ' selected' : '') + '>' + esc(x) + '</option>';
        }).join('');
      }

      function setupLocationDropdowns(form, existing) {
        var provSel = form.querySelector("[name='province']");
        var citySel = form.querySelector("[name='city']");
        var cityManual = form.querySelector("[name='cityManual']");
        var distSel = form.querySelector("[name='district']");
        var distManual = form.querySelector("[name='districtManual']");
        if (!provSel || !citySel || !distSel) return;

        var initProv = (existing && existing.province) || 'Jawa Timur';
        var initCity = (existing && existing.city) || (initProv === 'Jawa Timur' ? 'Kota Malang' : '');
        var initDist = (existing && existing.district) || (initCity === 'Kota Malang' ? 'Klojen' : '');
        var firstLoad = true;

        provSel.value = PROVINCES.indexOf(initProv) !== -1 ? initProv : 'Jawa Timur';

        function updateDistricts() {
          var chosenCity = citySel.value === '__MANUAL__' ? cityManual.value.trim() : citySel.value;
          var list = DISTRICTS_BY_CITY[chosenCity] || [];
          var targetDist = firstLoad ? initDist : (chosenCity === 'Kota Malang' ? 'Klojen' : (list[0] || ''));
          var isCustomDist = targetDist && list.indexOf(targetDist) === -1;

          var html = list.map(function (d) {
            return "<option value='" + esc(d) + "'" + (!isCustomDist && d === targetDist ? ' selected' : '') + '>' + esc(d) + '</option>';
          }).join('') + "<option value='__MANUAL__'" + (list.length === 0 || isCustomDist ? ' selected' : '') + '>-- Ketik Kecamatan Lain --</option>';

          distSel.innerHTML = html;

          if (distSel.value === '__MANUAL__') {
            distManual.classList.remove('hidden');
            distManual.required = true;
            if (firstLoad && isCustomDist) distManual.value = targetDist;
          } else {
            distManual.classList.add('hidden');
            distManual.required = false;
            distManual.value = '';
          }
          firstLoad = false;
        }

        function updateCities() {
          var prov = provSel.value;
          var list = CITIES_BY_PROVINCE[prov] || [];
          var targetCity = firstLoad ? initCity : (prov === 'Jawa Timur' ? 'Kota Malang' : (list[0] || ''));
          var isCustomCity = targetCity && list.indexOf(targetCity) === -1;

          var html = list.map(function (c) {
            return "<option value='" + esc(c) + "'" + (!isCustomCity && c === targetCity ? ' selected' : '') + '>' + esc(c) + '</option>';
          }).join('') + "<option value='__MANUAL__'" + (list.length === 0 || isCustomCity ? ' selected' : '') + '>-- Ketik Kota/Kabupaten Lain --</option>';

          citySel.innerHTML = html;

          if (citySel.value === '__MANUAL__') {
            cityManual.classList.remove('hidden');
            cityManual.required = true;
            if (firstLoad && isCustomCity) cityManual.value = targetCity;
          } else {
            cityManual.classList.add('hidden');
            cityManual.required = false;
            cityManual.value = '';
          }
          updateDistricts();
        }

        provSel.addEventListener('change', updateCities);
        citySel.addEventListener('change', function () {
          if (citySel.value === '__MANUAL__') {
            cityManual.classList.remove('hidden');
            cityManual.required = true;
          } else {
            cityManual.classList.add('hidden');
            cityManual.required = false;
            cityManual.value = '';
          }
          updateDistricts();
        });
        distSel.addEventListener('change', function () {
          if (distSel.value === '__MANUAL__') {
            distManual.classList.remove('hidden');
            distManual.required = true;
          } else {
            distManual.classList.add('hidden');
            distManual.required = false;
            distManual.value = '';
          }
        });

        updateCities();
      }

      function renderDynamicField(f, record) {
        var val = record && record[f.key] !== undefined ? record[f.key] : '';
        var req = f.required ? ' required' : '';

        if (f.type === 'location') {
          return "<div class='row3'>" +
            "<div class='field'><label>Provinsi</label><select name='province'>" + opts(PROVINCES, (record && record.province) || 'Jawa Timur') + '</select></div>' +
            "<div class='field'><label>Kota / Kabupaten</label><select name='city'></select><input name='cityManual' class='hidden' style='margin-top:6px;' placeholder='Ketik kota/kabupaten...' /></div>" +
            "<div class='field'><label>Kecamatan</label><select name='district'></select><input name='districtManual' class='hidden' style='margin-top:6px;' placeholder='Ketik kecamatan...' /></div>" +
          '</div>';
        }
        if (f.type === 'owner_select') {
          var oOpts = "<option value=''>-- Pilih Pemilik Properti --</option>" + db.owners.map(function (o) {
            return "<option value='" + o.id + "'" + (o.id === val ? ' selected' : '') + '>' + esc(o.name) + '</option>';
          }).join('');
          return "<div class='field' data-field-key='" + esc(f.key) + "'><label>" + esc(f.label) + "</label><select name='" + esc(f.key) + "'" + req + '>' + oOpts + '</select></div>';
        }
        if (f.type === 'coagent_select') {
          if (!Array.isArray(db.coAgents)) db.coAgents = [];
          var caOpts = "<option value=''>-- Pilih Agent Rekanan --</option>" + db.coAgents.map(function (ca) {
            var labelCa = ca.name + (ca.agencyName ? ' (' + ca.agencyName + ')' : '') + (ca.phone ? ' - ' + ca.phone : '');
            return "<option value='" + ca.id + "'" + (ca.id === val ? ' selected' : '') + '>' + esc(labelCa) + '</option>';
          }).join('');
          return "<div class='field' data-field-key='" + esc(f.key) + "'><label>" + esc(f.label) + "</label><select name='" + esc(f.key) + "'" + req + '>' + caOpts + "</select><div style='margin-top:4px;'><button type='button' class='btn-sm' id='quickAddCoAgentInFormBtn'>+ Tambah Agent Rekanan Baru</button></div></div>";
        }
        if (f.type === 'buyer_select') {
          var bOpts = db.buyers.map(function (b) {
            return "<option value='" + b.id + "'" + (b.id === val ? ' selected' : '') + '>' + esc(b.name) + '</option>';
          }).join('');
          return "<div class='field'><label>" + esc(f.label) + "</label><select name='" + esc(f.key) + "'" + req + '>' + bOpts + '</select></div>';
        }
        if (f.type === 'property_select') {
          var pOpts = db.properties.map(function (p) {
            var stLbl = (p.availability || 'Tersedia') !== 'Tersedia' ? ' [Deal]' : '';
            return "<option value='" + esc(p.id) + "'" + (p.id === val ? ' selected' : '') + '>' + esc(p.title) + ' (' + formatPropPriceSummary(p) + ')' + stLbl + '</option>';
          }).join('');
          return "<div class='field'><label>" + esc(f.label) + "</label><select name='" + esc(f.key) + "'" + req + '>' + pOpts + '</select></div>';
        }
        if (f.type === 'select') {
          var list = f.options || [];
          var selVal = val || list[0] || '';
          return "<div class='field'><label>" + esc(f.label) + "</label><select name='" + esc(f.key) + "'" + req + '>' + opts(list, selVal) + '</select></div>';
        }
        if (f.type === 'textarea') {
          var rows = (f.key === 'specs' || f.key === 'need') ? 4 : 3;
          return "<div class='field'><label>" + esc(f.label) + "</label><textarea name='" + esc(f.key) + "' rows='" + rows + "'" + req + '>' + esc(val) + '</textarea></div>';
        }
        if (f.type === 'price') {
          var formatted = Number(val) > 0 ? formatThousands(val) : '';
          return "<div class='field'><label>" + esc(f.label) + "</label><input name='" + esc(f.key) + "' type='text' inputmode='numeric' class='price-input' value='" + esc(formatted) + "' placeholder='Contoh: 1.500.000.000'" + req + ' /></div>';
        }
        if (f.type === 'number') {
          var numVal = val !== '' ? val : '';
          if (numVal === '' && !record) {
            if (f.key === 'commission' || f.key === 'commissionPct') numVal = '3';
            if (f.key === 'agencySharePct') numVal = '50';
            if (f.key === 'mySharePct') numVal = '100';
          }
          return "<div class='field'><label>" + esc(f.label) + "</label><input name='" + esc(f.key) + "' type='number' step='0.5' value='" + esc(numVal) + "'" + req + ' /></div>';
        }
        if (f.type === 'date') {
          var dateVal = val || (f.key === 'entryDate' && !record ? TODAY_STR : '');
          return "<div class='field'><label>" + esc(f.label) + "</label><input name='" + esc(f.key) + "' type='date' value='" + esc(dateVal) + "'" + req + ' /></div>';
        }
        return "<div class='field'><label>" + esc(f.label) + "</label><input name='" + esc(f.key) + "' type='text' value='" + esc(val) + "'" + req + ' /></div>';
      }

      function setupDealCalculator(form) {
        var propSel = form.querySelector("[name='propertyId']");
        var valInput = form.querySelector("[name='value']");
        var pctInput = form.querySelector("[name='commissionPct']");
        var agencyInput = form.querySelector("[name='agencySharePct']");
        var schemeSel = form.querySelector("[name='coBrokerType']");
        var shareInput = form.querySelector("[name='mySharePct']");
        var previewBox = document.getElementById('dealCommPreview');
        if (!valInput || !pctInput || !shareInput || !previewBox) return;
        var initialPropId = propSel ? propSel.value : '';

        function refreshPreview() {
          var v = parsePrice(valInput.value);
          var p = Number(pctInput.value || 0);
          var agPct = agencyInput ? Number(agencyInput.value || 0) : 50;
          var s = Number(shareInput.value || 0);
          var gross = (v * p) / 100;
          var agAmt = (gross * agPct) / 100;
          var rem = Math.max(0, gross - agAmt);
          var net = (rem * s) / 100;
          previewBox.innerHTML =
            '<div><b>Simulasi Komisi Transaksi:</b></div>' +
            '<div>Komisi Kotor (' + p + '%): <b>' + rp(gross) + '</b></div>' +
            '<div>Potongan Kantor (' + agPct + '%): <b>' + rp(agAmt) + '</b> &bull; Sisa: <b>' + rp(rem) + '</b></div>' +
            '<div>Komisi Bersih Saya (' + s + '% dari sisa): <b style="font-size:14px;">' + rp(net) + '</b></div>';
        }

        if (propSel) {
          propSel.addEventListener('change', function () {
            var prop = db.properties.find(function (x) { return x.id === propSel.value; });
            if (prop) {
              var buyerSel = form.querySelector("[name='buyerId']");
              var selBuyer = buyerSel ? db.buyers.find(function (x) { return x.id === buyerSel.value; }) : null;
              var desiredMode = (selBuyer && selBuyer.seekMode === 'Sewa') ? 'Sewa' : ((prop.propertyStatus === 'Sewa') ? 'Sewa' : 'Jual');
              var autoVal = getPropPriceForMode(prop, desiredMode);
              if (autoVal > 0 && (prop.id !== initialPropId || parsePrice(valInput.value) === 0)) valInput.value = formatThousands(autoVal);
              var own = db.owners.find(function (o) { return o.id === prop.ownerId; });
              if (own && own.commission !== undefined) pctInput.value = own.commission;
              if (schemeSel) {
                if ((prop.sourceType || 'Listing Sendiri') === 'Co-Broke Agent Lain') {
                  schemeSel.value = 'Co-Broking (Agency 50% / Sisa 50:50)';
                  if (agencyInput) agencyInput.value = 50;
                  shareInput.value = 50;
                } else {
                  schemeSel.value = 'Solo (Agency 50% / Agent 50%)';
                  if (agencyInput) agencyInput.value = 50;
                  shareInput.value = 100;
                }
              }
              refreshPreview();
            }
          });
        }

        if (schemeSel) {
          schemeSel.addEventListener('change', function () {
            if (schemeSel.value.indexOf('Solo') !== -1) {
              if (agencyInput) agencyInput.value = 50;
              shareInput.value = 100;
            } else if (schemeSel.value.indexOf('Co-Broking') !== -1) {
              if (agencyInput) agencyInput.value = 50;
              shareInput.value = 50;
            }
            refreshPreview();
          });
        }

        valInput.addEventListener('input', refreshPreview);
        pctInput.addEventListener('input', refreshPreview);
        if (agencyInput) agencyInput.addEventListener('input', refreshPreview);
        shareInput.addEventListener('input', refreshPreview);
        refreshPreview();
      }

      function openMod(type, editId, preset) {
        var bg = document.getElementById('modalBg');
        var t = document.getElementById('modalTitle');
        var wrap = document.getElementById('modalBodyWrap');
        wrap.innerHTML = "<form id='modalForm'></form>";
        var f = document.getElementById('modalForm');

        var titles = {
          owner: editId ? 'Edit Pemilik Property' : 'Tambah Pemilik Property',
          property: editId ? 'Edit Property' : 'Tambah Property',
          buyer: editId ? 'Edit Leads' : 'Tambah Leads',
          deal: editId ? 'Edit Transaksi' : 'Transaksi Baru'
        };
        t.textContent = titles[type] || 'Form Data';

        var collectionMap = { owner: db.owners, property: db.properties, buyer: db.buyers, deal: db.deals };
        var list = collectionMap[type] || [];
        var existing = editId ? list.find(function (item) { return item.id === editId; }) : (preset || null);

        var schema = getSchema(type);
        var btnLabel = editId ? 'Simpan Perubahan' : 'Simpan Data';

        var extraHtml = type === 'deal' ? "<div id='dealCommPreview' class='comm-box' style='margin-bottom:12px;'></div>" : '';
        var dupHtml = (type === 'buyer' || type === 'owner' || type === 'property')
          ? "<div id='dupWarnBox' class='dup-warn hidden'></div>"
          : '';

        f.innerHTML = dupHtml + schema.map(function (field) {
          return renderDynamicField(field, existing);
        }).join('') + extraHtml + "<button type='submit' class='btn-primary' style='width:100%;margin-top:4px;'>" + btnLabel + '</button>';

        function refreshLiveDupCheck() {
          var box = document.getElementById('dupWarnBox');
          if (!box) return;
          var probe = {};
          var phoneEl = f.querySelector("[name='phone']");
          var nameEl = f.querySelector("[name='name']");
          var titleEl = f.querySelector("[name='title']");
          var addrEl = f.querySelector("[name='address']");
          var distEl = f.querySelector("[name='district']");
          if (phoneEl) probe.phone = phoneEl.value;
          if (nameEl) probe.name = nameEl.value;
          if (titleEl) probe.title = titleEl.value;
          if (addrEl) probe.address = addrEl.value;
          if (distEl) probe.district = distEl.value;
          var warns = findDuplicateWarnings(type, probe, editId);
          if (warns.length > 0) {
            box.innerHTML = '<b>Perhatian Potensi Data Duplikat:</b><ul style="margin:4px 0 0 18px;padding:0;">' +
              warns.map(function (w) { return '<li>' + esc(w) + '</li>'; }).join('') + '</ul>';
            box.classList.remove('hidden');
          } else {
            box.classList.add('hidden');
            box.innerHTML = '';
          }
        }

        ['phone', 'name', 'title', 'address'].forEach(function (fld) {
          var el = f.querySelector("[name='" + fld + "']");
          if (el) {
            el.addEventListener('input', refreshLiveDupCheck);
            el.addEventListener('blur', refreshLiveDupCheck);
          }
        });

        if (type === 'property') {
          if (hasField('property', 'location')) setupLocationDropdowns(f, existing);
          var pStatusSel = f.querySelector("[name='propertyStatus']");
          var salePriceInp = f.querySelector("[name='price']");
          var rentPriceInp = f.querySelector("[name='rentPrice']");
          var salePriceWrap = salePriceInp ? salePriceInp.closest('.field') : null;
          var rentPriceWrap = rentPriceInp ? rentPriceInp.closest('.field') : null;

          function syncPriceFieldsByStatus() {
            var stVal = pStatusSel ? pStatusSel.value : 'Jual';
            var showSale = (stVal === 'Jual' || stVal === 'Jual & Sewa');
            var showRent = (stVal === 'Sewa' || stVal === 'Jual & Sewa');
            if (salePriceWrap) salePriceWrap.classList.toggle('hidden', !showSale);
            if (rentPriceWrap) rentPriceWrap.classList.toggle('hidden', !showRent);
            if (salePriceInp) {
              salePriceInp.required = (stVal === 'Jual');
              var sLbl = salePriceWrap ? salePriceWrap.querySelector('label') : null;
              if (sLbl) sLbl.textContent = (stVal === 'Jual & Sewa') ? 'Harga Jual (Rp)' : 'Harga Jual (Rp) *';
            }
            if (rentPriceInp) {
              rentPriceInp.required = (stVal === 'Sewa');
              var rLbl = rentPriceWrap ? rentPriceWrap.querySelector('label') : null;
              if (rLbl) rLbl.textContent = (stVal === 'Jual & Sewa') ? 'Harga Sewa / Tahun (Rp)' : 'Harga Sewa / Tahun (Rp) *';
            }
          }

          if (pStatusSel) {
            pStatusSel.addEventListener('change', syncPriceFieldsByStatus);
            syncPriceFieldsByStatus();
          }
          var srcSel = f.querySelector("[name='sourceType']");
          var ownerWrap = f.querySelector("[data-field-key='ownerId']");
          var coAgentWrap = f.querySelector("[data-field-key='coAgentId']");
          var ownerSelEl = f.querySelector("[name='ownerId']");
          var coAgentSelEl = f.querySelector("[name='coAgentId']");

          function syncSourceFields() {
            var isCo = srcSel && srcSel.value === 'Co-Broke Agent Lain';
            if (ownerWrap) ownerWrap.classList.toggle('hidden', !!isCo);
            if (coAgentWrap) coAgentWrap.classList.toggle('hidden', !isCo);
            if (ownerSelEl) ownerSelEl.required = !isCo;
            if (coAgentSelEl) coAgentSelEl.required = !!isCo;
          }

          if (srcSel) {
            srcSel.addEventListener('change', syncSourceFields);
            syncSourceFields();
          }

          var quickCoBtn = f.querySelector('#quickAddCoAgentInFormBtn');
          if (quickCoBtn) {
            quickCoBtn.addEventListener('click', function () {
              var newName = window.prompt('Nama Agent Rekanan:');
              if (!newName || !newName.trim()) return;
              var newPhone = window.prompt('No. WhatsApp Agent Rekanan (contoh 0812...):') || '';
              var newAgency = window.prompt('Kantor / Area Agent Rekanan (opsional):') || '';
              var newId = 'ca' + Date.now();
              if (!Array.isArray(db.coAgents)) db.coAgents = [];
              db.coAgents.unshift({ id: newId, name: newName.trim(), phone: normalizeWaPhone(newPhone), agencyName: newAgency.trim(), notes: '' });
              if (coAgentSelEl) {
                var opt = document.createElement('option');
                opt.value = newId;
                opt.textContent = newName.trim() + (newAgency.trim() ? ' (' + newAgency.trim() + ')' : '') + (normalizeWaPhone(newPhone) ? ' - ' + normalizeWaPhone(newPhone) : '');
                coAgentSelEl.appendChild(opt);
                coAgentSelEl.value = newId;
              }
              saveDb();
            });
          }
        }
        bindPriceInputs(f);
        if (type === 'deal') {
          setupDealCalculator(f);
        }
        refreshLiveDupCheck();

        f.onsubmit = function (e) {
          e.preventDefault();
          var payload = (editId && existing) ? Object.assign({}, existing) : { id: type.charAt(0) + Date.now() };

          schema.forEach(function (field) {
            if (field.type === 'location') {
              var provEl = f.querySelector("[name='province']");
              var cityEl = f.querySelector("[name='city']");
              var cityManEl = f.querySelector("[name='cityManual']");
              var distEl = f.querySelector("[name='district']");
              var distManEl = f.querySelector("[name='districtManual']");
              payload.province = provEl ? provEl.value : '';
              payload.city = cityEl ? (cityEl.value === '__MANUAL__' ? (cityManEl.value || '').trim() : cityEl.value) : '';
              payload.district = distEl ? (distEl.value === '__MANUAL__' ? (distManEl.value || '').trim() : distEl.value) : '';
              return;
            }
            var el = f.querySelector("[name='" + field.key + "']");
            if (!el) return;
            if (field.type === 'price') {
              payload[field.key] = parsePrice(el.value);
            } else if (field.type === 'number') {
              payload[field.key] = el.value !== '' ? Number(el.value) : 0;
            } else if (field.key === 'phone') {
              payload[field.key] = normalizeWaPhone(el.value);
            } else {
              payload[field.key] = el.value;
            }
          });

          var dupWarns = findDuplicateWarnings(type, payload, editId);
          if (dupWarns.length > 0) {
            if (!window.confirm('Terdeteksi data mirip:\n- ' + dupWarns.join('\n- ') + '\n\nTetap simpan data ini?')) {
              return;
            }
          }
         
          if (type === 'property') {
                 var nowIso = new Date().toISOString();
            if (!editId || !payload.createdAt) payload.createdAt = nowIso;
            payload.updatedAt = nowIso;
            payload.lastUpdated = nowIso;
            if (payload.sourceType === 'Co-Broke Agent Lain' && payload.coAgentId) {
              var chosenCa = (db.coAgents || []).find(function (x) { return x.id === payload.coAgentId; });
              if (chosenCa) {
                payload.coAgentName = chosenCa.name + (chosenCa.agencyName ? ' (' + chosenCa.agencyName + ')' : '') + (chosenCa.phone ? ' - ' + chosenCa.phone : '');
              }
            } else {
              payload.coAgentId = '';
              payload.coAgentName = '';
            }
          }

          if (type === 'deal') { payload.checklist = normalizeDealChecklist(payload); }
          if (type === 'deal' && payload.stage === 'Closing') {
            var prop = db.properties.find(function (p) { return p.id === payload.propertyId; });
            if (prop) prop.availability = 'Terjual / Tersewa';
            var lead = db.buyers.find(function (b) { return b.id === payload.buyerId; });
            if (lead) lead.status = 'Deal';
          }

          if (editId && existing) {
            var idx = list.findIndex(function (x) { return x.id === editId; });
            if (idx !== -1) list[idx] = payload;
            addActivity('Memperbarui data ' + (payload.name || payload.title || '') + '.');
          } else {
            list.unshift(payload);
            addActivity('Menambahkan data baru: ' + (payload.name || payload.title || '') + '.');
          }

          bg.classList.add('hidden');
          saveDb();

          if (type === 'property' && !editId && (payload.availability || 'Tersedia') === 'Tersedia') {
            var pTypeNorm = normalizeTypeLabel(payload.type, payload.title + ' ' + payload.specs);
            var matchedLeads = db.buyers.filter(function (b) {
              if (['Deal', 'Batal'].indexOf(b.status) !== -1) return false;
              var bSeek = b.seekMode || 'Beli';
              if (!propSupportsMode(payload, bSeek)) return false;
              var bTypeNorm = getLeadTypeLabel(b);
              if (bTypeNorm && pTypeNorm && bTypeNorm !== pTypeNorm) return false;
              var budget = Number(b.budget || 0);
              var modeP = getPropPriceForMode(payload, bSeek);
              if (budget > 0 && modeP > 0 && modeP > budget * 1.15) return false;
              return true;
            });
            if (matchedLeads.length > 0) {
              if (window.confirm('Unit baru "' + payload.title + '" cocok dengan ' + matchedLeads.length + ' leads aktif (termasuk yang menunggu listing cocok). Lihat daftar leads sekarang?')) {
                openMatchPropModal(payload.id);
              }
            }
          }
        };

        bg.classList.remove('hidden');
      }

      function openFieldModal(editIdx) {
        var bg = document.getElementById('modalBg');
        var t = document.getElementById('modalTitle');
        var wrap = document.getElementById('modalBodyWrap');
        wrap.innerHTML = "<form id='modalForm'></form>";
        var f = document.getElementById('modalForm');

        var schema = getSchema(currentSettingMenu);
        var existing = (editIdx !== undefined && editIdx !== null) ? schema[editIdx] : null;

        t.textContent = existing ? 'Edit Field (' + existing.label + ')' : 'Tambah Field Baru';

        var typeChoices = [
          { v: 'text', l: 'Teks Singkat' },
          { v: 'textarea', l: 'Teks Panjang (Paragraf)' },
          { v: 'number', l: 'Angka / Persen' },
          { v: 'price', l: 'Harga (Otomatis Titik Ribuan)' },
          { v: 'date', l: 'Tanggal' },
          { v: 'select', l: 'Dropdown Pilihan' }
        ];

        var lockType = existing && (existing.type === 'location' || existing.type === 'owner_select' || existing.type === 'buyer_select' || existing.type === 'property_select');

        f.innerHTML =
          "<div class='field'><label>Nama / Label Field</label><input name='label' required value='" + esc(existing ? existing.label : '') + "' placeholder='Contoh: Sumber Dana, Luas Tanah, Catatan Survey...' /></div>" +
          (lockType
            ? "<div class='field'><label>Tipe Input</label><input value='Field Khusus Sistem' disabled /></div>"
            : "<div class='field'><label>Tipe Input</label><select name='type'>" +
                typeChoices.map(function (c) {
                  return "<option value='" + c.v + "'" + ((existing ? existing.type : 'text') === c.v ? ' selected' : '') + '>' + c.l + '</option>';
                }).join('') +
              '</select></div>') +
          "<div id='optWrap' class='field" + ((existing && existing.type === 'select') ? '' : ' hidden') + "'>" +
            "<label>Daftar Pilihan Dropdown (pisahkan dengan koma)</label>" +
            "<textarea name='options' rows='3' placeholder='Contoh: Cash Keras, KPR Bank, Cash Bertahap'>" + esc(existing && existing.options ? existing.options.join(', ') : '') + '</textarea>' +
          '</div>' +
          "<div class='field'><label>Status Pengisian</label><select name='required'>" +
            "<option value='0'" + (!existing || !existing.required ? ' selected' : '') + '>Opsional (Boleh Kosong)</option>' +
            "<option value='1'" + (existing && existing.required ? ' selected' : '') + '>Wajib Diisi</option>' +
          '</select></div>' +
          "<button type='submit' class='btn-primary' style='width:100%;'>Simpan Pengaturan Field</button>";

        var typeSel = f.querySelector("[name='type']");
        var optWrap = document.getElementById('optWrap');
        if (typeSel && optWrap) {
          typeSel.addEventListener('change', function () {
            if (this.value === 'select') optWrap.classList.remove('hidden');
            else optWrap.classList.add('hidden');
          });
        }

        f.onsubmit = function (e) {
          e.preventDefault();
          var labelVal = f.querySelector("[name='label']").value.trim();
          if (!labelVal) return;

          var chosenType = lockType ? existing.type : f.querySelector("[name='type']").value;
          var reqVal = f.querySelector("[name='required']").value === '1';
          var rawOpts = f.querySelector("[name='options']").value;
          var parsedOpts = rawOpts.split(',').map(function (s) { return s.trim(); }).filter(Boolean);

          if (chosenType === 'select' && parsedOpts.length === 0) {
            window.alert('Isi minimal satu pilihan dropdown (pisahkan dengan koma).');
            return;
          }

          if (existing) {
            existing.label = labelVal;
            existing.type = chosenType;
            existing.required = reqVal;
            if (chosenType === 'select') existing.options = parsedOpts;
          } else {
            var genKey = 'cf_' + labelVal.toLowerCase().replace(/[^a-z0-9]+/g, '_') + '_' + Date.now().toString().slice(-4);
            var newField = {
              key: genKey,
              label: labelVal,
              type: chosenType,
              required: reqVal,
              system: false
            };
            if (chosenType === 'select') newField.options = parsedOpts;
            schema.push(newField);
          }

          bg.classList.add('hidden');
          saveDb();
        };

        bg.classList.remove('hidden');
      }

      function addDaysStr(days) {
        var d = new Date(Date.now() + days * 86400000);
        return d.getFullYear() + '-' +
          String(d.getMonth() + 1).padStart(2, '0') + '-' +
          String(d.getDate()).padStart(2, '0');
      }

      function openDoneFuModal(buyerId) {
        var b = db.buyers.find(function (x) { return x.id === buyerId; });
        if (!b) return;
        var bg = document.getElementById('modalBg');
        var t = document.getElementById('modalTitle');
        var wrap = document.getElementById('modalBodyWrap');
        t.textContent = 'Catat Hasil FU & Task Berikutnya - ' + b.name;

        var defaultDays = (b.status === 'Survei') ? 1 : (b.matchStatus === 'Menunggu Listing Cocok' ? 7 : 3);
        var defaultNextDate = addDaysStr(defaultDays);

        wrap.innerHTML =
          "<form id='doneFuForm'>" +
            "<div style='background:#f8fafc;border:1px solid #e2e8f0;border-radius:8px;padding:8px 10px;margin-bottom:10px;'>" +
              "<div style='font-size:11px;font-weight:700;color:#475569;margin-bottom:6px;'>Template Cepat Skenario FU:</div>" +
              "<div class='act-group'>" +
                "<button type='button' class='btn-sm btn-match' id='tplSurveyBtn'>Jadwalkan Survei (+1 Hari)</button>" +
                "<button type='button' class='btn-sm btn-edit' id='tplWaitUnitBtn'>Belum Ada Unit Cocok (+7 Hari)</button>" +
                "<button type='button' class='btn-sm' id='tplFollowUpBtn'>FU Lanjutan (+3 Hari)</button>" +
              '</div>' +
            '</div>' +
            "<div class='row2'>" +
              "<div class='field'><label>Tanggal FU Dilakukan</label>" +
                "<input name='lastFollowUpDate' type='date' required value='" + esc(TODAY_STR) + "' /></div>" +
              "<div class='field'><label>Status Leads</label>" +
                "<select name='status'>" + opts(['Baru', 'Dihubungi', 'Survei', 'Negosiasi', 'Deal', 'No Respon', 'Batal'], b.status || 'Dihubungi') + '</select></div>' +
            '</div>' +
            "<div class='field'><label>Status Kecocokan Unit</label>" +
              "<select name='matchStatus'>" + opts(['Menunggu Listing Cocok', 'Sudah Ada Unit Cocok', 'Siap Survei', 'Perlu Revisi Budget/Area'], b.matchStatus || 'Menunggu Listing Cocok') + '</select></div>' +
            "<div class='field'><label>Task / Rencana Follow Up Berikutnya</label>" +
              "<input name='nextTask' type='text' value='" + esc(b.nextTask || '') + "' placeholder='Contoh: Kirim rincian KPR / Konfirmasi survei / Cari listing baru' /></div>" +
            "<div class='field'><label>Tanggal Target Task Berikutnya</label>" +
              "<input name='followUpDate' type='date' value='" + esc(defaultNextDate) + "' /></div>" +
            "<button type='submit' class='btn-primary' style='width:100%;'>Simpan &amp; Perbarui Jadwal</button>" +
          '</form>';

        var formEl = document.getElementById('doneFuForm');
        var statusSel = formEl.querySelector("[name='status']");
        var matchSel = formEl.querySelector("[name='matchStatus']");
        var taskInp = formEl.querySelector("[name='nextTask']");
        var dateInp = formEl.querySelector("[name='followUpDate']");

        statusSel.addEventListener('change', function () {
          if (this.value === 'Survei') {
            matchSel.value = 'Siap Survei';
            dateInp.value = addDaysStr(1);
          }
        });

        matchSel.addEventListener('change', function () {
          if (this.value === 'Menunggu Listing Cocok') {
            dateInp.value = addDaysStr(7);
          } else if (this.value === 'Siap Survei') {
            dateInp.value = addDaysStr(1);
          }
        });

        document.getElementById('tplSurveyBtn').addEventListener('click', function () {
          statusSel.value = 'Survei';
          matchSel.value = 'Siap Survei';
          taskInp.value = 'Konfirmasi jam & titik kumpul survei lokasi';
          dateInp.value = addDaysStr(1);
        });

        document.getElementById('tplWaitUnitBtn').addEventListener('click', function () {
          if (statusSel.value === 'Survei') statusSel.value = 'Dihubungi';
          matchSel.value = 'Menunggu Listing Cocok';
          taskInp.value = 'Cek listing baru sesuai kriteria (' + (b.propertyType || 'Properti') + ') & kabari update';
          dateInp.value = addDaysStr(7);
        });

        document.getElementById('tplFollowUpBtn').addEventListener('click', function () {
          if (statusSel.value === 'Baru') statusSel.value = 'Dihubungi';
          taskInp.value = 'Follow up respon & ketertarikan unit';
          dateInp.value = addDaysStr(3);
        });

        formEl.onsubmit = function (e) {
          e.preventDefault();
          b.lastFollowUpDate = formEl.querySelector("[name='lastFollowUpDate']").value || TODAY_STR;
          b.status = statusSel.value;
          b.matchStatus = matchSel.value;
          b.nextTask = taskInp.value.trim();
          b.followUpDate = dateInp.value;
          addActivity('Follow up ' + b.name + ' selesai (' + b.lastFollowUpDate + ') — ' + b.matchStatus + (b.nextTask ? ' | Task: ' + b.nextTask : '') + '.');
          bg.classList.add('hidden');
          saveDb();
        };

        bg.classList.remove('hidden');
      }

      document.addEventListener('click', function (e) {
        var target = e.target;

        var copyWaBtn = target.closest('[data-copy-wa]');
        if (copyWaBtn) {
          var txtToCopy = copyWaBtn.getAttribute('data-copy-wa') || '';
          if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(txtToCopy).then(function () {
              window.alert('Teks tawaran WA berhasil disalin!');
            }).catch(function () {
              window.prompt('Salin teks WA berikut:', txtToCopy);
            });
          } else {
            window.prompt('Salin teks WA berikut:', txtToCopy);
          }
          return;
        }

        var tabBtn = target.closest('[data-tab]');
        if (tabBtn) { setTab(tabBtn.getAttribute('data-tab')); return; }

        var modBtn = target.closest('[data-modal]');
        if (modBtn) { openMod(modBtn.getAttribute('data-modal'), null, null); return; }

        var matchBuyer = target.closest('[data-match-buyer]');
        if (matchBuyer) { openMatchBuyerModal(matchBuyer.getAttribute('data-match-buyer')); return; }

        var matchProp = target.closest('[data-match-prop]');
        if (matchProp) {
          e.stopPropagation();
          var mPid = matchProp.getAttribute('data-match-prop');
          var mObj = db.properties.find(function (x) { return x.id === mPid; });
          if (mObj && (mObj.availability || 'Tersedia') !== 'Tersedia') {
            window.alert('Unit ini sudah berstatus Terjual / Tersewa.');
            return;
          }
          openMatchPropModal(mPid);
          return;
        }

        var quickDeal = target.closest('[data-quick-deal-buyer]');
        if (quickDeal) {
          var bId = quickDeal.getAttribute('data-quick-deal-buyer');
          var pId = quickDeal.getAttribute('data-quick-deal-prop');
          var bObj = db.buyers.find(function (x) { return x.id === bId; });
          var pObj = db.properties.find(function (x) { return x.id === pId; });
          var oObj = pObj ? db.owners.find(function (o) { return o.id === pObj.ownerId; }) : null;
          var isCoBroke = pObj && pObj.sourceType === 'Co-Broke Agent Lain';
          var leadSeekMode = (bObj && bObj.seekMode === 'Sewa') ? 'Sewa' : 'Beli';
          var dealValInit = pObj ? (leadSeekMode === 'Sewa' ? getPropPriceForMode(pObj, 'Sewa') : getPropPriceForMode(pObj, 'Jual')) : 0;
          openMod('deal', null, {
            title: (pObj ? pObj.title : 'Transaksi') + ' - ' + (bObj ? bObj.name : ''),
            buyerId: bId,
            propertyId: pId,
            value: dealValInit,
            paymentMethod: leadSeekMode === 'Sewa' ? 'Sewa Tahunan' : 'KPR Bank',
            commissionPct: oObj ? oObj.commission : 3,
            coBrokerType: isCoBroke ? 'Co-Broking (Agency 50% / Sisa 50:50)' : 'Solo (Agency 50% / Agent 50%)',
            agencySharePct: 50,
            mySharePct: isCoBroke ? 50 : 100,
            stage: 'Survei Lokasi'
          });
          return;
        }

        var editOwner = target.closest('[data-edit-owner]');
        if (editOwner) { openMod('owner', editOwner.getAttribute('data-edit-owner'), null); return; }
        var delOwner = target.closest('[data-del-owner]');
        if (delOwner) {
          var oid = delOwner.getAttribute('data-del-owner');
          var idxO = db.owners.findIndex(function (o) { return o.id === oid; });
          if (idxO !== -1 && window.confirm('Yakin hapus data Pemilik Property ini?')) {
            var removedO = db.owners.splice(idxO, 1)[0];
            recordAuditLog('DELETE_OWNER', 'owner', removedO.id, 'Hapus pemilik: ' + (removedO.name || ''));
            saveDb();
            showToast('Pemilik "' + (removedO.name || '') + '" dihapus.', function () {
              undoLockUntil = Date.now() + 2500;
              db.owners.splice(idxO, 0, removedO);
              recordAuditLog('UNDO_DELETE_OWNER', 'owner', removedO.id, 'Urungkan hapus pemilik: ' + (removedO.name || ''));
              saveDb();
            });
          }
          return;
        }

        var tpBtn = target.closest('[data-touchpoint-buyer]');
        if (tpBtn) { openTouchpointModal(tpBtn.getAttribute('data-touchpoint-buyer')); return; }
        var doneFuBtn = target.closest('[data-done-fu]');
        if (doneFuBtn) { openDoneFuModal(doneFuBtn.getAttribute('data-done-fu')); return; }

        var editBuyer = target.closest('[data-edit-buyer]');
        if (editBuyer) { openMod('buyer', editBuyer.getAttribute('data-edit-buyer'), null); return; }
        var delBuyer = target.closest('[data-del-buyer]');
        if (delBuyer) {
          var bid = delBuyer.getAttribute('data-del-buyer');
          var idxB = db.buyers.findIndex(function (b) { return b.id === bid; });
          if (idxB !== -1 && window.confirm('Yakin hapus data Leads ini?')) {
            var removedB = db.buyers.splice(idxB, 1)[0];
            recordAuditLog('DELETE_BUYER', 'buyer', removedB.id, 'Hapus leads: ' + (removedB.name || ''));
            saveDb();
            showToast('Leads "' + (removedB.name || '') + '" dihapus.', function () {
              undoLockUntil = Date.now() + 2500;
              db.buyers.splice(idxB, 0, removedB);
              recordAuditLog('UNDO_DELETE_BUYER', 'buyer', removedB.id, 'Urungkan hapus leads: ' + (removedB.name || ''));
              saveDb();
            });
          }
          return;
        }

        var editProp = target.closest('[data-edit-prop]');
        if (editProp) {
          e.stopPropagation();
          openMod('property', editProp.getAttribute('data-edit-prop'), null);
          return;
        }
        var delProp = target.closest('[data-del-prop]');
        if (delProp) {
          e.stopPropagation();
          var pid = delProp.getAttribute('data-del-prop');
          var idxP = db.properties.findIndex(function (p) { return p.id === pid; });
          if (idxP !== -1 && window.confirm('Yakin hapus Property ini?')) {
            var removedP = db.properties.splice(idxP, 1)[0];
            recordAuditLog('DELETE_PROPERTY', 'property', removedP.id, 'Hapus properti: ' + (removedP.title || ''));
            saveDb();
            showToast('Properti "' + (removedP.title || '') + '" dihapus.', function () {
              undoLockUntil = Date.now() + 2500;
              db.properties.splice(idxP, 0, removedP);
              recordAuditLog('UNDO_DELETE_PROPERTY', 'property', removedP.id, 'Urungkan hapus properti: ' + (removedP.title || ''));
              saveDb();
            });
          }
          return;
        }
        var cardProp = target.closest('[data-card-prop]');
        if (cardProp) { openMod('property', cardProp.getAttribute('data-card-prop'), null); return; }

        var editDeal = target.closest('[data-edit-deal]');
        if (editDeal) {
          e.stopPropagation();
          openMod('deal', editDeal.getAttribute('data-edit-deal'), null);
          return;
        }
        var delDeal = target.closest('[data-del-deal]');
        if (delDeal) {
          e.stopPropagation();
          var did = delDeal.getAttribute('data-del-deal');
          var idxD = db.deals.findIndex(function (d) { return d.id === did; });
          if (idxD !== -1 && window.confirm('Yakin hapus Transaksi ini?')) {
            var removedD = db.deals.splice(idxD, 1)[0];
            recordAuditLog('DELETE_DEAL', 'deal', removedD.id, 'Hapus transaksi: ' + (removedD.title || ''));
            saveDb();
            showToast('Transaksi "' + (removedD.title || '') + '" dihapus.', function () {
              undoLockUntil = Date.now() + 2500;
              db.deals.splice(idxD, 0, removedD);
              recordAuditLog('UNDO_DELETE_DEAL', 'deal', removedD.id, 'Urungkan hapus transaksi: ' + (removedD.title || ''));
              saveDb();
            });
          }
          return;
        }

        var smenuBtn = target.closest('[data-smenu]');
        if (smenuBtn) {
          currentSettingMenu = smenuBtn.getAttribute('data-smenu');
          renderSettings();
          return;
        }

        var editFieldBtn = target.closest('[data-edit-field]');
        if (editFieldBtn) { openFieldModal(Number(editFieldBtn.getAttribute('data-edit-field'))); return; }
        var editCoBtn = target.closest('[data-edit-coagent]');
        if (editCoBtn) { openCoAgentModal(editCoBtn.getAttribute('data-edit-coagent')); return; }
        var delCoBtn = target.closest('[data-del-coagent]');
        if (delCoBtn) {
          var caId = delCoBtn.getAttribute('data-del-coagent');
          if (!Array.isArray(db.coAgents)) db.coAgents = [];
          var idxCa = db.coAgents.findIndex(function (c) { return c.id === caId; });
          if (idxCa !== -1 && window.confirm('Hapus agent rekanan ini?')) {
            var removedCa = db.coAgents.splice(idxCa, 1)[0];
            recordAuditLog('DELETE_COAGENT', 'coAgent', removedCa.id, 'Hapus agent rekanan: ' + (removedCa.name || ''));
            saveDb();
            showToast('Agent "' + (removedCa.name || '') + '" dihapus.', function () {
              undoLockUntil = Date.now() + 2500;
              db.coAgents.splice(idxCa, 0, removedCa);
              recordAuditLog('UNDO_DELETE_COAGENT', 'coAgent', removedCa.id, 'Urungkan hapus agent rekanan: ' + (removedCa.name || ''));
              saveDb();
            });
          }
          return;
        }

        var delFieldBtn = target.closest('[data-del-field]');
        if (delFieldBtn) {
          var fIdx = Number(delFieldBtn.getAttribute('data-del-field'));
          var fObj = getSchema(currentSettingMenu)[fIdx];
          if (fObj && window.confirm('Hapus field "' + fObj.label + '" dari menu ini?')) {
            getSchema(currentSettingMenu).splice(fIdx, 1);
            saveDb();
          }
          return;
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
        recordAuditLog('UPDATE_DEAL_CHECKLIST', 'deal', deal.id, (chk.checked ? 'Selesai' : 'Buka') + ': ' + items[idx].label + ' (' + (deal.title || '') + ')');
        saveDb();
      });

            ['mmMode', 'mmTargetSelect', 'mmMinScore', 'mmBuOnly', 'mmStrict'].forEach(function (id) {
        var el = document.getElementById(id);
        if (!el) return;
        el.addEventListener('change', function () {
          renderMatchmakerTab(id === 'mmMode');
        });
      });
      var refreshMatchBtn = document.getElementById('refreshMatchBtn');
      if (refreshMatchBtn) {
        refreshMatchBtn.addEventListener('click', function () { renderMatchmakerTab(true); });
      }

      ['fPropType', 'fPropStatus', 'fPropUrgency', 'fPropAvail', 'fPropMarket', 'fPropFurnish', 'fPropSource', 'fPropCity', 'fPropDistrict', 'fLeadFu', 'fLeadStatus', 'fLeadMatch', 'fLeadType'].forEach(function (id) {
        var el = document.getElementById(id);
        if (el) el.addEventListener('change', render);
      });
      var fLeadAreaEl = document.getElementById('fLeadArea');
      if (fLeadAreaEl) fLeadAreaEl.addEventListener('input', render);
      var fMaxPriceEl = document.getElementById('fPropMaxPrice');
      if (fMaxPriceEl) {
        fMaxPriceEl.addEventListener('input', function () {
          this.value = formatThousands(this.value);
          render();
        });
      }
      document.getElementById('clearPropFilter').addEventListener('click', function () {
        document.getElementById('fPropType').value = '';
        document.getElementById('fPropStatus').value = '';
        document.getElementById('fPropUrgency').value = '';
        document.getElementById('fPropAvail').value = '';
        if (document.getElementById('fPropMarket')) document.getElementById('fPropMarket').value = '';
        if (document.getElementById('fPropFurnish')) document.getElementById('fPropFurnish').value = '';
        if (document.getElementById('fPropSource')) document.getElementById('fPropSource').value = '';
        document.getElementById('fPropCity').value = '';
        if (document.getElementById('fPropDistrict')) document.getElementById('fPropDistrict').value = '';
        document.getElementById('fPropMaxPrice').value = '';
        render();
      });
      document.getElementById('clearLeadFilter').addEventListener('click', function () {
        document.getElementById('fLeadFu').value = '';
        document.getElementById('fLeadStatus').value = '';
        document.getElementById('fLeadMatch').value = '';
        document.getElementById('fLeadType').value = '';
        if (document.getElementById('fLeadArea')) document.getElementById('fLeadArea').value = '';
        render();
      });

      document.getElementById('importBtn').addEventListener('click', openImportModal);
      document.getElementById('settingsBtn').addEventListener('click', function () { setTab('settings'); });
      document.getElementById('addFieldBtn').addEventListener('click', function () { openFieldModal(null); });

      function openCoAgentModal(editId) {
        if (!Array.isArray(db.coAgents)) db.coAgents = [];
        var bg = document.getElementById('modalBg');
        var t = document.getElementById('modalTitle');
        var wrap = document.getElementById('modalBodyWrap');
        wrap.innerHTML = "<form id='modalForm'></form>";
        var f = document.getElementById('modalForm');
        var existing = editId ? db.coAgents.find(function (x) { return x.id === editId; }) : null;
        t.textContent = existing ? 'Edit Agent Rekanan' : 'Tambah Agent Rekanan';
        f.innerHTML =
          "<div class='field'><label>Nama Agent Rekanan</label><input name='name' type='text' required value='" + esc(existing ? existing.name : '') + "' placeholder='Contoh: Rizal Pratama' /></div>" +
          "<div class='field'><label>No. WhatsApp</label><input name='phone' type='text' value='" + esc(existing ? existing.phone : '') + "' /></div>" +
          "<div class='field'><label>Kantor / Area</label><input name='agencyName' type='text' value='" + esc(existing ? existing.agencyName : '') + "' placeholder='Contoh: Partner Malang / Area Suhat' /></div>" +
          "<div class='field'><label>Catatan</label><textarea name='notes' rows='3' placeholder='Catatan skema co-broke atau area...'>" + esc(existing ? existing.notes : '') + '</textarea></div>' +
          "<button type='submit' class='btn-primary' style='width:100%;'>" + (existing ? 'Simpan Perubahan' : 'Simpan Agent Rekanan') + '</button>';
        bindPriceInputs(f);
        f.onsubmit = function (e) {
          e.preventDefault();
          var rec = {
            id: existing ? existing.id : ('ca' + Date.now()),
            name: f.querySelector("[name='name']").value.trim(),
            phone: normalizeWaPhone(f.querySelector("[name='phone']").value),
            agencyName: f.querySelector("[name='agencyName']").value.trim(),
            notes: f.querySelector("[name='notes']").value.trim()
          };
          if (!rec.name) return;
          if (existing) {
            var idx = db.coAgents.findIndex(function (x) { return x.id === existing.id; });
            if (idx !== -1) db.coAgents[idx] = rec;
            addActivity('Memperbarui agent rekanan: ' + rec.name + '.');
          } else {
            db.coAgents.unshift(rec);
            addActivity('Menambahkan agent rekanan: ' + rec.name + '.');
          }
          bg.classList.add('hidden');
          saveDb();
        };
        bg.classList.remove('hidden');
      }

      var addCoAgentBtn = document.getElementById('addCoAgentBtn');
      if (addCoAgentBtn) addCoAgentBtn.addEventListener('click', function () { openCoAgentModal(null); });
      document.getElementById('closeModalBtn').addEventListener('click', function () {
        document.getElementById('modalBg').classList.add('hidden');
      });
      document.getElementById('resetBtn').addEventListener('click', function () {
        if (window.confirm('Reset semua data dan pengaturan field ke awal?')) {
          db = JSON.parse(JSON.stringify(initData));
          saveDb();
        }
      });
      document.getElementById('exportBtn').addEventListener('click', function () {
        var payload = {
          meta: {
            app: 'malangjualrumah-crm',
            exportedAt: new Date().toISOString(),
            exportedBy: (typeof cloudUser !== 'undefined' && cloudUser && cloudUser.email) ? cloudUser.email : 'local-only',
            counts: {
              owners: (db.owners || []).length,
              coAgents: (db.coAgents || []).length,
              buyers: (db.buyers || []).length,
              properties: (db.properties || []).length,
              deals: (db.deals || []).length
            }
          },
          data: db
        };
        recordAuditLog('EXPORT_JSON', 'workspace', '', 'Export backup JSON (' + payload.meta.counts.properties + ' properti, ' + payload.meta.counts.buyers + ' leads)');
        var blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
        var a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = 'malangjualrumah-backup-' + getTodayStr() + '.json';
        a.click();
      });

      function renderGlobalSearchDrop(forceOpen) {
        var drop = document.getElementById('globalSearchDrop');
        var clearBtn = document.getElementById('clearSearchBtn');
        if (!drop) return;
        var term = qText.trim().toLowerCase();
        if (clearBtn) clearBtn.classList.toggle('hidden', !term);
        if (!term) {
          drop.classList.add('hidden');
          drop.innerHTML = '';
          return;
        }

        var matchBuyers = db.buyers.filter(function (b) { return JSON.stringify(b).toLowerCase().indexOf(term) !== -1; });
        var matchProps = db.properties.filter(function (p) { return JSON.stringify(p).toLowerCase().indexOf(term) !== -1; });
        var matchOwners = db.owners.filter(function (o) { return JSON.stringify(o).toLowerCase().indexOf(term) !== -1; });
        var matchDeals = db.deals.filter(function (d) { return JSON.stringify(d).toLowerCase().indexOf(term) !== -1; });

        var total = matchBuyers.length + matchProps.length + matchOwners.length + matchDeals.length;
        if (total === 0) {
          drop.innerHTML = "<div style='padding:10px;font-size:12px;color:#64748b;text-align:center;'>Tidak ditemukan hasil untuk <b>\"" + esc(qText) + "\"</b></div>";
          if (forceOpen) drop.classList.remove('hidden');
          return;
        }

        var html = "<div style='font-size:11px;color:#64748b;padding:2px 6px 6px;border-bottom:1px solid #e2e8f0;display:flex;justify-content:space-between;'>" +
          "<span>Ditemukan <b>" + total + "</b> hasil</span><span>Klik item untuk buka</span></div>";

        if (matchBuyers.length) {
          html += "<div style='font-size:10px;font-weight:700;color:#047857;padding:6px 6px 2px;text-transform:uppercase;'>Leads (" + matchBuyers.length + ")</div>";
          html += matchBuyers.slice(0, 5).map(function (b) {
            return "<div data-gsearch-type='buyer' data-gsearch-id='" + b.id + "' style='padding:6px 8px;border-radius:7px;cursor:pointer;font-size:12px;' onmouseover=\"this.style.background='#f1f5f9'\" onmouseout=\"this.style.background='transparent'\">" +
              "<b>" + esc(b.name) + "</b> <span class='tag'>" + esc(b.status || 'Baru') + "</span>" +
              "<div style='font-size:11px;color:#64748b;'>" + esc(b.seekMode || 'Beli') + " " + esc(b.propertyType || '') + " &bull; " + esc(b.phone || '') + "</div></div>";
          }).join('');
        }

        if (matchProps.length) {
          html += "<div style='font-size:10px;font-weight:700;color:#047857;padding:6px 6px 2px;text-transform:uppercase;'>Inventaris Property (" + matchProps.length + ")</div>";
          html += matchProps.slice(0, 5).map(function (p) {
            return "<div data-gsearch-type='property' data-gsearch-id='" + p.id + "' style='padding:6px 8px;border-radius:7px;cursor:pointer;font-size:12px;' onmouseover=\"this.style.background='#f1f5f9'\" onmouseout=\"this.style.background='transparent'\">" +
              "<b>" + esc(p.title) + "</b> <span class='tag tag-green'>" + rp(p.price) + "</span>" + (p.urgency ? " <span class='tag tag-amber'>" + esc(p.urgency) + "</span>" : "") +
              "<div style='font-size:11px;color:#64748b;'>" + esc(p.type || '') + " &bull; " + esc([p.district, p.city].filter(Boolean).join(', ')) + "</div></div>";
          }).join('');
        }

        if (matchOwners.length) {
          html += "<div style='font-size:10px;font-weight:700;color:#047857;padding:6px 6px 2px;text-transform:uppercase;'>Pemilik Property (" + matchOwners.length + ")</div>";
          html += matchOwners.slice(0, 5).map(function (o) {
            return "<div data-gsearch-type='owner' data-gsearch-id='" + o.id + "' style='padding:6px 8px;border-radius:7px;cursor:pointer;font-size:12px;' onmouseover=\"this.style.background='#f1f5f9'\" onmouseout=\"this.style.background='transparent'\">" +
              "<b>" + esc(o.name) + "</b> <span class='tag'>" + esc(o.role || '') + "</span>" +
              "<div style='font-size:11px;color:#64748b;'>" + esc(o.phone || '') + " &bull; Komisi " + esc(o.commission || 0) + "%</div></div>";
          }).join('');
        }

        if (matchDeals.length) {
          html += "<div style='font-size:10px;font-weight:700;color:#047857;padding:6px 6px 2px;text-transform:uppercase;'>Pipeline Transaksi (" + matchDeals.length + ")</div>";
          html += matchDeals.slice(0, 5).map(function (d) {
            return "<div data-gsearch-type='deal' data-gsearch-id='" + d.id + "' style='padding:6px 8px;border-radius:7px;cursor:pointer;font-size:12px;' onmouseover=\"this.style.background='#f1f5f9'\" onmouseout=\"this.style.background='transparent'\">" +
              "<b>" + esc(d.title) + "</b> <span class='tag tag-blue'>" + esc(d.stage || '') + "</span>" +
              "<div style='font-size:11px;color:#64748b;'>Deal: " + rp(d.value) + "</div></div>";
          }).join('');
        }

        drop.innerHTML = html;
        if (forceOpen) drop.classList.remove('hidden');
      }

      var searchEl = document.getElementById('searchInput');
      searchEl.addEventListener('input', function () {
        qText = this.value;
        render();
        renderGlobalSearchDrop(true);
      });
      searchEl.addEventListener('focus', function () {
        if (this.value.trim()) renderGlobalSearchDrop(true);
      });
      searchEl.addEventListener('keydown', function (e) {
        if (e.key === 'Enter') {
          e.preventDefault();
          qText = this.value;
          render();
          renderGlobalSearchDrop(true);
          var firstItem = document.querySelector('#globalSearchDrop [data-gsearch-type]');
          if (firstItem) {
            firstItem.click();
          }
        } else if (e.key === 'Escape') {
          document.getElementById('globalSearchDrop').classList.add('hidden');
        }
      });

      document.getElementById('clearSearchBtn').addEventListener('click', function () {
        searchEl.value = '';
        qText = '';
        renderGlobalSearchDrop(false);
        render();
        searchEl.focus();
      });

      document.addEventListener('click', function (e) {
        var gsItem = e.target.closest('[data-gsearch-type]');
        if (gsItem) {
          var gType = gsItem.getAttribute('data-gsearch-type');
          var gId = gsItem.getAttribute('data-gsearch-id');
          document.getElementById('globalSearchDrop').classList.add('hidden');
          var tabMap = { buyer: 'buyers', property: 'properties', owner: 'owners', deal: 'deals' };
          if (tabMap[gType]) setTab(tabMap[gType]);
          openMod(gType, gId, null);
          return;
        }
        if (!e.target.closest('.search-wrap')) {
          var drop = document.getElementById('globalSearchDrop');
          if (drop) drop.classList.add('hidden');
        }
      });

      // --- Firebase Firestore Cloud Sync ---
      var FIREBASE_CONFIG = {'apiKey': 'AIzaSyB00611YXe3Wb8ukuS06FnjJgCjQ4ir2so', 'authDomain': 'malangjualrumah-bd9bd.firebaseapp.com', 'projectId': 'malangjualrumah-bd9bd', 'storageBucket': 'malangjualrumah-bd9bd.firebasestorage.app', 'messagingSenderId': '530256282304', 'appId': '1:530256282304:web:8c234fc6e4c1391c172325', 'measurementId': 'G-NPT7EE27VP'};
      var cloudEnabled = false;
      var cloudUser = null;
      var cloudUnsub = null;
      var isApplyingRemote = false;
      var localOnlyMode = false;
      var firestoreDb = null;

      function setCloudStatus(title, desc, isWarn) {
        var tEl = document.getElementById('appStatusTitle');
        var dEl = document.getElementById('appStatusDesc');
        var box = document.getElementById('appStatus');
        if (tEl) tEl.textContent = title;
        if (dEl) dEl.textContent = desc;
        if (box) {
          box.style.background = isWarn ? '#fffbeb' : '#ecfdf5';
          box.style.borderColor = isWarn ? '#fde68a' : '#a7f3d0';
          box.style.color = isWarn ? '#92400e' : '#065f46';
        }
      }

      function getUserDocRef() {
        if (!firestoreDb || !cloudUser) return null;
        return firestoreDb.collection('mjr_workspaces').doc(cloudUser.uid);
      }

      function pushToCloud() {
        if (!cloudEnabled || !cloudUser || isApplyingRemote) return;
        var docRef = getUserDocRef();
        if (!docRef) return;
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

      function startCloudListener() {
        if (cloudUnsub) {
          cloudUnsub();
          cloudUnsub = null;
        }
        var docRef = getUserDocRef();
        if (!docRef) return;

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
              if (!db.schemas) db.schemas = JSON.parse(JSON.stringify(DEFAULT_SCHEMAS));
              migrateUrgencyToProperty();
              migrateSchemaFields();
              var fixedFromCloud = migrateLegacyLeadTypes();
              try { window.localStorage.setItem(KEY, JSON.stringify(db)); } catch (e) {}
              render();
              if (fixedFromCloud > 0 && cloudEnabled && cloudUser) {
                setTimeout(function () {
                  pushToCloud();
                  showToast('Berhasil merapikan ' + fixedFromCloud + ' data tipe Leads lama (contoh: Rumah → Rumah Kost) di Cloud.');
                }, 400);
              }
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

      var origSaveDb = saveDb;
      saveDb = function () {
        origSaveDb();
        if (cloudEnabled && cloudUser && !isApplyingRemote) {
          pushToCloud();
        }
      };

      try {
        if (window.firebase && FIREBASE_CONFIG.apiKey) {
          if (!firebase.apps.length) firebase.initializeApp(FIREBASE_CONFIG);
          firestoreDb = firebase.firestore();

          firebase.auth().onAuthStateChanged(function (user) {
            var overlay = document.getElementById('authOverlay');
            if (user) {
              cloudUser = user;
              localOnlyMode = false;
              if (overlay) overlay.classList.add('hidden');
              startCloudListener();
            } else {
              cloudUser = null;
              cloudEnabled = false;
              if (cloudUnsub) { cloudUnsub(); cloudUnsub = null; }
              if (!localOnlyMode && overlay) overlay.classList.remove('hidden');
              setCloudStatus('Belum Login Cloud', 'Masuk untuk sinkronisasi HP & Web.', true);
            }
          });
        }
      } catch (fbErr) {
        setCloudStatus('Lokal Saja', 'Firebase SDK tidak termuat.', true);
      }

      var loginForm = document.getElementById('loginForm');
      if (loginForm) {
        loginForm.addEventListener('submit', function (e) {
          e.preventDefault();
          var errBox = document.getElementById('loginError');
          var btn = document.getElementById('loginSubmitBtn');
          if (errBox) errBox.classList.add('hidden');
          var email = document.getElementById('loginEmail').value.trim();
          var pass = document.getElementById('loginPassword').value;
          if (!firebase || !firebase.auth) return;
          btn.disabled = true;
          btn.textContent = 'Memproses...';
          firebase.auth().signInWithEmailAndPassword(email, pass)
            .then(function () {
              btn.disabled = false;
              btn.textContent = 'Masuk & Sinkronkan Data';
            })
            .catch(function (err) {
              btn.disabled = false;
              btn.textContent = 'Masuk & Sinkronkan Data';
              if (errBox) {
                errBox.textContent = 'Login gagal: ' + (err && err.message ? err.message : 'Periksa email/password.');
                errBox.classList.remove('hidden');
              }
            });
        });
      }

      var offlineBtn = document.getElementById('offlineLocalBtn');
      if (offlineBtn) {
        offlineBtn.addEventListener('click', function () {
          localOnlyMode = true;
          cloudEnabled = false;
          document.getElementById('authOverlay').classList.add('hidden');
          setCloudStatus('Mode Lokal Saja', 'Data tersimpan di browser perangkat ini.', true);
        });
      }

      var logoutBtn = document.getElementById('logoutBtn');
      if (logoutBtn) {
        logoutBtn.addEventListener('click', function () {
          if (cloudUser && firebase && firebase.auth) {
            firebase.auth().signOut().then(function () {
              localOnlyMode = false;
              document.getElementById('authOverlay').classList.remove('hidden');
            });
          } else {
            localOnlyMode = false;
            document.getElementById('authOverlay').classList.remove('hidden');
          }
        });
      }

      if ('serviceWorker' in navigator) {
        navigator.serviceWorker.register('./sw.js').then(function (reg) {
          reg.addEventListener('updatefound', function () {
            var newWorker = reg.installing;
            if (!newWorker) return;
            newWorker.addEventListener('statechange', function () {
              if (newWorker.state === 'installed' && navigator.serviceWorker.controller) {
                showToast('Versi baru tersedia.', function () {
                  window.location.reload();
                }, 'Muat Ulang');
              }
            });
          });
        }).catch(function () {});
      }




      function openTouchpointModal(buyerId) {
        var b = db.buyers.find(function (x) { return x.id === buyerId; });
        if (!b) return;
        if (!Array.isArray(b.touchpoints)) b.touchpoints = [];
        var bg = document.getElementById('modalBg');
        var t = document.getElementById('modalTitle');
        var wrap = document.getElementById('modalBodyWrap');
        t.textContent = 'Riwayat Interaksi (Touchpoint) - ' + b.name;

        function renderTpList() {
          if (!b.touchpoints.length) {
            return "<div style='color:#64748b;font-size:12px;padding:8px 0;'>Belum ada catatan interaksi untuk leads ini.</div>";
          }
          return b.touchpoints.map(function (tp) {
            return "<div style='padding:8px 10px;border:1px solid #e2e8f0;border-radius:8px;margin-bottom:6px;background:#fff;'>" +
              "<div style='display:flex;justify-content:space-between;align-items:center;gap:8px;font-size:11px;color:#475569;'>" +
                "<span><b>" + esc(tp.channel || 'WA') + "</b> &bull; " + esc(tp.date || '-') + "</span>" +
                "<span class='tag tag-blue' style='margin:0;'>" + esc(tp.outcome || 'Tercatat') + "</span>" +
              "</div>" +
              "<div style='font-size:12px;color:#0f172a;margin-top:4px;white-space:pre-line;'>" + esc(tp.notes || '') + "</div>" +
            "</div>";
          }).join('');
        }

        wrap.innerHTML =
          "<form id='tpForm' style='margin-bottom:12px;padding-bottom:12px;border-bottom:1px solid #e2e8f0;'>" +
            "<div class='row3'>" +
              "<div class='field'><label>Tanggal</label><input name='date' type='date' required value='" + esc(TODAY_STR) + "' /></div>" +
              "<div class='field'><label>Kanal</label><select name='channel'>" +
                opts(['WhatsApp', 'Telepon', 'Survei Lokasi', 'Video Call / Zoom', 'Email', 'Portal / DM'], 'WhatsApp') +
              "</select></div>" +
              "<div class='field'><label>Hasil / Respon</label><select name='outcome'>" +
                opts(['Menunggu Respon', 'Tertarik / Minta Info', 'Jadwal Survei', 'Negosiasi Harga', 'No Respon', 'Revisi Kriteria'], 'Tertarik / Minta Info') +
              "</select></div>" +
            "</div>" +
            "<div class='field'><label>Ringkasan Interaksi</label>" +
              "<textarea name='notes' rows='2' required placeholder='Contoh: Kirim brosur unit Ijen, buyer minta info cicilan KPR 15 thn.'></textarea></div>" +
            "<label style='display:flex;align-items:center;gap:6px;font-size:12px;color:#334155;margin-bottom:8px;cursor:pointer;'>" +
              "<input type='checkbox' name='updateLastFu' checked /> Perbarui tanggal Terakhir FU otomatis ke tanggal interaksi ini" +
            "</label>" +
            "<button type='submit' class='btn-primary' style='width:100%;'>+ Simpan Catatan Interaksi</button>" +
          "</form>" +
          "<div style='font-size:12px;font-weight:700;color:#0f172a;margin-bottom:6px;'>Riwayat (" + b.touchpoints.length + ")</div>" +
          "<div id='tpHistoryList' style='max-height:260px;overflow-y:auto;'>" + renderTpList() + "</div>";

        var tpForm = document.getElementById('tpForm');
        tpForm.onsubmit = function (e) {
          e.preventDefault();
          var dt = tpForm.querySelector("[name='date']").value || TODAY_STR;
          var ch = tpForm.querySelector("[name='channel']").value;
          var oc = tpForm.querySelector("[name='outcome']").value;
          var nt = tpForm.querySelector("[name='notes']").value.trim();
          var syncFu = tpForm.querySelector("[name='updateLastFu']").checked;
          if (!nt) return;
          var entry = {
            id: 'tp_' + Date.now(),
            date: dt,
            channel: ch,
            outcome: oc,
            notes: nt
          };
          b.touchpoints.unshift(entry);
          if (syncFu && (!b.lastFollowUpDate || dt >= b.lastFollowUpDate)) {
            b.lastFollowUpDate = dt;
          }
          recordAuditLog('ADD_TOUCHPOINT', 'buyer', b.id, ch + ' (' + oc + ') untuk ' + b.name + ': ' + nt.slice(0, 60));
          addActivity('Log ' + ch + ' (' + oc + ') untuk leads ' + b.name + '.');
          saveDb();
          openTouchpointModal(buyerId);
        };

        bg.classList.remove('hidden');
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
        (db.buyers || []).forEach(function (b) {
          ensureSrc(b.leadSource).leads++;
        });
        (db.deals || []).forEach(function (d) {
          var lead = buyerById[d.buyerId];
          var row = ensureSrc(lead ? lead.leadSource : 'Lainnya');
          var net = calcDealCommission(d).net;
          if (d.stage === 'Closing') {
            row.closingDeals++;
            row.netComm += net;
          } else {
            row.activeDeals++;
          }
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
            "<span style='font-size:11px;color:#64748b;'>Berbasis relasi Leads &rarr; Transaksi</span>" +
          "</div>" +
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
                "<td style='padding:6px 8px;font-weight:700;'>" + rp(r.netComm) + "</td>" +
              "</tr>";
            }).join('') +
          "</tbody></table></div></div>";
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
            "<span style='color:" + (pct === 100 ? '#059669' : '#475569') + ";'>" + doneCount + '/' + items.length + ' (' + pct + '%)</span>' +
          '</div>' +
          "<div style='height:4px;background:#e2e8f0;border-radius:999px;overflow:hidden;margin-bottom:6px;'>" +
            "<div style='height:100%;width:" + pct + "%;background:" + (pct === 100 ? '#059669' : '#0284c7') + ";'></div>" +
          '</div>' +
          items.map(function (it, idx) {
            return "<label style='display:flex;align-items:center;gap:6px;font-size:11px;color:" + (it.done ? '#065f46' : '#334155') + ";cursor:pointer;margin-bottom:3px;'>" +
              "<input type='checkbox' data-deal-chk='" + esc(deal.id) + "' data-chk-idx='" + idx + "'" + (it.done ? ' checked' : '') + " style='margin:0;cursor:pointer;' />" +
              "<span style='" + (it.done ? 'text-decoration:line-through;opacity:0.85;' : '') + "'>" + esc(it.label) + '</span>' +
            '</label>';
          }).join('') +
        '</div>';
      }

      function archiveAndClearDeals() {
        var dealCount = Array.isArray(db.deals) ? db.deals.length : 0;
        if (dealCount === 0) {
          window.alert('Tidak ada data transaksi (deals) untuk diarsipkan.');
          return;
        }
        var yearLabel = String(new Date().getFullYear());
        var ok = window.confirm(
          'Arsipkan & kosongkan ' + dealCount + ' transaksi (deals) saat ini?\n\n' +
          '1. File arsip JSON khusus transaksi akan otomatis diunduh.\n' +
          '2. Setelah itu, Pipeline & KPI Transaksi akan mulai bersih dari 0.\n' +
          '3. Data Pemilik, Co-Agent, Leads, dan Properti tetap aman.'
        );
        if (!ok) return;

        var archivedDeals = JSON.parse(JSON.stringify(db.deals));
        var payload = {
          meta: {
            app: 'malangjualrumah-crm',
            type: 'deals-archive',
            archivedAt: new Date().toISOString(),
            archivedBy: (typeof cloudUser !== 'undefined' && cloudUser && cloudUser.email) ? cloudUser.email : 'local-only',
            count: dealCount
          },
          deals: archivedDeals
        };

        var blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
        var a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = 'malangjualrumah-arsip-transaksi-' + yearLabel + '-' + getTodayStr() + '.json';
        a.click();

        db.deals = [];
        recordAuditLog('ARCHIVE_CLEAR_DEALS', 'deal', '', 'Arsipkan & kosongkan ' + dealCount + ' transaksi (' + yearLabel + ')');
        addActivity('Tutup buku ' + yearLabel + ': ' + dealCount + ' transaksi diarsipkan ke JSON & pipeline dikosongkan.');
        saveDb();
        showToast('Arsip ' + dealCount + ' transaksi diunduh & pipeline siap untuk periode baru.', function () {
          undoLockUntil = Date.now() + 2500;
          db.deals = archivedDeals;
          recordAuditLog('UNDO_ARCHIVE_CLEAR_DEALS', 'deal', '', 'Urungkan pengosongan transaksi');
          saveDb();
        }, 'Urungkan');
      }

      function ensureArchiveDealsButton() {
        if (document.getElementById('archiveDealsBtn')) return;
        var exportBtn = document.getElementById('exportBtn');
        var resetBtn = document.getElementById('resetBtn');
        var host = (resetBtn && resetBtn.parentNode) ? resetBtn.parentNode : ((exportBtn && exportBtn.parentNode) ? exportBtn.parentNode : null);
        if (!host) return;
        var btn = document.createElement('button');
        btn.type = 'button';
        btn.id = 'archiveDealsBtn';
        btn.className = 'btn-sm';
        btn.style.cssText = 'border:1px solid #f59e0b;background:#fffbeb;color:#92400e;font-weight:700;';
        btn.textContent = 'Arsipkan & Kosongkan Transaksi';
        btn.addEventListener('click', archiveAndClearDeals);
        if (resetBtn && resetBtn.parentNode === host) {
          host.insertBefore(btn, resetBtn);
        } else {
          host.appendChild(btn);
        }
      }

      ensureArchiveDealsButton();
      var fixedLeadsOnBoot = migrateLegacyLeadTypes();
      if (fixedLeadsOnBoot > 0) { try { window.localStorage.setItem(KEY, JSON.stringify(db)); } catch (e) {} }
      setTab('dashboard');
      render();
    })();
