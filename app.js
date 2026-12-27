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
        window.mjrDb = db;
        window.mjrRenderHook = function () {
          if (typeof window.decorateMatchmakerCards === 'function') window.decorateMatchmakerCards();
        };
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
          var undoBtn =