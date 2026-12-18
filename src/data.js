export const materi = [
  {
    id: 'pengertian',
    icon: 'eye',
    judul: 'Apa Itu Katarak?',
    ringkas: 'Kenali dulu, yuk!',
    intro:
      'Katarak adalah kondisi ketika lensa mata yang seharusnya bening berubah menjadi keruh. Akibatnya, penglihatan jadi buram seperti melihat lewat kaca yang berembun.',
    catatan:
      'Katarak biasanya muncul perlahan dan sering dialami oleh orang yang sudah lanjut usia. Kabar baiknya, katarak bisa ditangani dengan operasi.',
  },
  {
    id: 'gejala',
    icon: 'alert',
    judul: 'Tanda dan Gejala',
    ringkas: 'Kenali tanda-tandanya',
    intro: 'Yuk, kenali tanda-tandanya!',
    poin: [
      'Penglihatan mulai buram atau berkabut.',
      'Mata terasa silau saat terkena cahaya.',
      'Sulit melihat saat malam hari.',
      'Warna terlihat kurang cerah.',
      'Sering mengganti ukuran kacamata.',
      'Melihat lingkaran cahaya di sekitar lampu.',
    ],
    catatan: 'Gejala katarak biasanya muncul bertahap dan tidak terasa nyeri.',
  },
  {
    id: 'penyebab',
    icon: 'search',
    judul: 'Penyebab Katarak',
    ringkas: 'Kenapa bisa terjadi?',
    intro: 'Katarak bisa terjadi karena beberapa hal, seperti:',
    poin: [
      'Bertambahnya usia.',
      'Kadar gula darah yang tinggi (diabetes).',
      'Cedera atau benturan pada mata.',
      'Penggunaan obat tertentu dalam waktu lama.',
      'Terlalu sering terpapar sinar matahari.',
      'Kelainan mata sejak lahir.',
    ],
  },
  {
    id: 'risiko',
    icon: 'shield',
    judul: 'Faktor Risiko',
    ringkas: 'Siapa yang lebih berisiko?',
    intro: 'Beberapa kondisi yang bisa meningkatkan risiko terkena katarak:',
    poin: [
      'Berusia lanjut.',
      'Memiliki keluarga dengan riwayat katarak.',
      'Menderita diabetes.',
      'Memiliki kebiasaan merokok.',
      'Sering terpapar sinar matahari tanpa pelindung.',
      'Pernah mengalami cedera mata.',
    ],
    catatan:
      'Kurangi risikonya: pakai kacamata pelindung UV, berhenti merokok, kontrol gula darah, dan periksa mata secara rutin.',
  },
  {
    id: 'jenis',
    icon: 'layers',
    judul: 'Jenis-Jenis Katarak',
    ringkas: '5 jenis yang perlu diketahui',
    intro: 'Ada beberapa jenis katarak yang perlu kamu ketahui:',
    jenis: [
      { nama: 'Katarak Nuklear', ket: 'Kekeruhan terjadi di bagian tengah lensa mata.', posisi: 'tengah' },
      { nama: 'Katarak Kortikal', ket: 'Kekeruhan muncul di bagian pinggir lensa mata.', posisi: 'pinggir' },
      { nama: 'Katarak Subkapsular Posterior', ket: 'Kekeruhan terjadi di bagian belakang lensa mata.', posisi: 'belakang' },
      { nama: 'Katarak Kongenital', ket: 'Katarak yang sudah ada sejak lahir atau saat masih anak-anak.', posisi: 'bayi' },
      { nama: 'Katarak Traumatik', ket: 'Katarak yang terjadi akibat cedera atau benturan pada mata.', posisi: 'cedera' },
    ],
  },
  {
    id: 'praoperasi',
    icon: 'clipboard',
    judul: 'Sebelum Operasi',
    ringkas: 'Persiapan praoperasi',
    intro: 'Sebelum menjalani operasi, pastikan kamu:',
    poin: [
      'Melakukan pemeriksaan mata dan kesehatan.',
      'Memberitahu dokter tentang penyakit, alergi, dan obat yang sedang dikonsumsi.',
      'Mengikuti aturan makan dan minum dari dokter.',
      'Mengikuti petunjuk penggunaan obat sebelum operasi.',
      'Menyiapkan keluarga atau pendamping untuk menemani pulang.',
    ],
    catatan: 'Jangan ragu bertanya ke dokter atau perawat kalau ada yang belum dipahami.',
  },
  {
    id: 'pascaoperasi',
    icon: 'heart',
    judul: 'Setelah Operasi',
    ringkas: 'Perawatan pascaoperasi',
    intro: 'Setelah operasi, jangan lupa untuk:',
    poin: [
      'Menggunakan obat tetes mata sesuai resep.',
      'Tidak mengucek atau menekan mata.',
      'Menggunakan pelindung mata sesuai anjuran.',
      'Menghindari aktivitas berat sementara waktu.',
      'Menjaga mata agar tidak terkena debu dan air kotor.',
      'Rutin melakukan kontrol sesuai jadwal dokter.',
    ],
    bahaya:
      'Jika mata terasa sangat nyeri, sangat merah, penglihatan tiba-tiba menurun, atau keluar cairan dari mata setelah operasi, segera periksa ke dokter.',
  },
  {
    id: 'tips',
    icon: 'sparkle',
    judul: 'Tips Jaga Mata',
    ringkas: 'Kebiasaan baik sehari-hari',
    intro: 'Kebiasaan kecil yang bikin mata tetap sehat:',
    poin: [
      'Pakai kacamata hitam atau topi saat di bawah terik matahari.',
      'Makan sayur dan buah berwarna (wortel, bayam, jeruk).',
      'Jaga gula darah tetap normal.',
      'Hindari rokok.',
      'Istirahatkan mata setiap 20 menit melihat layar.',
      'Periksa mata rutin, minimal setahun sekali.',
    ],
  },
]

export const referensi = [
  'National Eye Institute (NEI) – Cataracts',
  'National Eye Institute (NEI) – Types of Cataract',
  'National Eye Institute (NEI) – Cataract Surgery',
  'NHS – Cataract Surgery',
]

export const games = [
  { id: 'bentuk', warna: '#ffd23f', judul: 'Tebak Bentuk', ket: 'Latihan visual', icon: 'shapes' },
  { id: 'gambar', warna: '#6cc4ff', judul: 'Tebak Gambar', ket: 'Pengenalan objek', icon: 'image' },
  { id: 'suara', warna: '#b69cff', judul: 'Tebak Suara', ket: 'Latihan pendengaran', icon: 'music' },
  { id: 'warna', warna: '#ff8a7a', judul: 'Cari Warna', ket: 'Pengenalan warna', icon: 'palette' },
  { id: 'cocok', warna: '#5ee0a8', judul: 'Cocokkan Gambar', ket: 'Visual & perhatian', icon: 'match' },
  { id: 'irama', warna: '#ffa94d', judul: 'Ikuti Irama', ket: 'Pendengaran & koordinasi', icon: 'drum' },
]

export const aksen = ['#ffd23f', '#6cc4ff', '#ff8a7a', '#5ee0a8', '#b69cff', '#ffa94d', '#6cc4ff', '#5ee0a8']
