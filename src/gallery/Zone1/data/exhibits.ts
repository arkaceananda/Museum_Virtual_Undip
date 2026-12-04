import ekoImg from '../../../assets/eko.webp'
import imamImg from '../../../assets/imam.webp'
import jacubImg from '../../../assets/jacub.webp'
import johanImg from '../../../assets/johan.webp'
import mochtarImg from '../../../assets/mochtar.webp'
import moeljonoImg from '../../../assets/moeljono.webp'
import muladiImg from '../../../assets/muladi.webp'
import sudartoImg from '../../../assets/sudarto.webp'
import sudhartoImg from '../../../assets/sudharto.webp'
import suharmonoImg from '../../../assets/suharmono.webp'
import sunarioImg from '../../../assets/sunario.webp'
import suroyoImg from '../../../assets/suroyo.webp'
import susiloImg from '../../../assets/susilo.webp'

export interface Founder {
  id: string
  name: string
  title: string
  years: string
  tenure?: string
  role: string
  description: string
  quote?: string
  imagePath?: string
  category?: 'pendiri-utama' | 'rektorat'
}

export interface HistoryExhibit {
  id: string
  title: string
  category: 'history' | 'campus-photo' | 'decree' | 'archive'
  period: string
  shortLabel: string
  description: string
  fullContent: string
  imagePath?: string
  galleryImages?: string[]
  highlights?: string[]
  orientation?: 'landscape' | 'portrait' | 'square'
  size?: 'large' | 'medium' | 'small'
}

/**
 * 8 TOKOH PENDIRI UTAMA UNIVERSITAS DIPONEGORO
 * (Dewan Pengurus Yayasan Universitas Semarang - Akta Notaris No. 59 Tahun 1956)
 */
export const UNDIP_FOUNDERS_8: Founder[] = [
  {
    id: 'mr-soedarto',
    name: 'Mr. Soedarto',
    title: 'Ketua Yayasan Universitas Semarang (Akta Notaris No. 59)',
    years: '1956',
    tenure: '1956',
    role: 'Ketua pertama Yayasan Universitas Semarang (1956) serta salah satu dari empat jaksa perintis pendiri.',
    description: 'Mr. Soedarto adalah tokoh sentral di balik pendirian Yayasan Universitas Semarang pada tanggal 21 Desember 1956. Beliau bersama Mr. Dan Sulaiman dan Mr. Susanto Kartoatmodjo menghadap Notaris R.M. Soeprapto untuk mendirikan yayasan, di mana beliau ditetapkan sebagai Ketua pertama pengurus yayasan.',
    imagePath: sudartoImg,
    category: 'pendiri-utama',
  },
  {
    id: 'mr-dan-sulaiman',
    name: 'Mr. Dan Sulaiman',
    title: 'Wakil Ketua Yayasan Universitas Semarang (Akta Notaris No. 59)',
    years: '1956',
    tenure: '1956',
    role: 'Jaksa di Kejaksaan Negeri Semarang yang menerima pimpinan mahasiswa pada akhir tahun 1956 dan menjadi pemantik lahirnya gagasan pendirian universitas di Kota Semarang.',
    description: 'Berdasarkan catatan resmi Narasi Sejarah Pendirian Undip, pada akhir tahun 1956, pertemuan sejumlah pimpinan mahasiswa dengan Mr. Dan Sulaiman menjadi titik awal lahirnya gagasan mendirikan universitas di Kota Semarang. Dalam Akta Notaris No. 59 tanggal 21 Desember 1956, beliau ditetapkan sebagai Wakil Ketua pertama Yayasan.',
    category: 'pendiri-utama',
  },
  {
    id: 'mr-susanto-kartoatmodjo',
    name: 'Mr. Soesanto Kartoatmodjo',
    title: 'Panitera Yayasan Universitas Semarang (Akta Notaris No. 59)',
    years: '1956',
    tenure: '1956',
    role: 'Jaksa di Kejaksaan Negeri Semarang dan perintis pendiri yayasan yang mengawal legalitas formal pendirian serta menjabat sebagai Panitera pertama.',
    description: 'Mr. Soesanto Kartoatmodjo merupakan salah satu dari empat jaksa di Kejaksaan Negeri Semarang yang mempelopori pembentukan universitas baru di Jawa Tengah. Pada tanggal 21 Desember 1956, beliau bersama Mr. Soedarto dan Mr. Dan Sulaiman menghadap Notaris R.M. Soeprapto dan ditetapkan sebagai Panitera pertama pengurus harian yayasan.',
    category: 'pendiri-utama',
  },
  {
    id: 'achmad-tjokrokusumo',
    name: 'Achmad Tjokrokusumo',
    title: 'Bendahara Yayasan Universitas Semarang (Akta Notaris No. 59)',
    years: '1956',
    tenure: '1956',
    role: 'Bendahara pertama Pengurus Yayasan Universitas Semarang yang mengelola pendanaan awal dan gotong royong masyarakat Semarang bagi berdirinya universitas.',
    description: 'Berdasarkan Turunan Akta Notaris No. 59 tanggal 21 Desember 1956, Achmad Tjokrokusumo dipercaya menjabat sebagai Bendahara pertama Yayasan Universitas Semarang untuk mengawal dukungan dana dan fasilitas awal pendirian universitas.',
    category: 'pendiri-utama',
  },
  {
    id: 'mr-imam-bardjo',
    name: 'Mr. Imam Bardjo',
    title: 'Pembantu Pengurus Yayasan & Presiden Pertama Universitas Semarang (1957)',
    years: '1956–1957',
    tenure: '1956–1957',
    role: 'Presiden pertama Universitas Semarang yang meresmikan pembukaan perkuliahan perdana pada 9 Januari 1957 dan salah satu dari empat jaksa perintis pendiri.',
    description: 'Berdasarkan dokumen resmi Narasi Sejarah Pendirian Undip, pada 9 Januari 1957 Universitas Semarang resmi dibuka dengan Presiden Universitas yang pertama adalah Mr. Imam Bardjo. Beliau bersama para jaksa di Kejaksaan Negeri Semarang memperjuangkan berdirinya perguruan tinggi di Semarang.',
    imagePath: imamImg,
    category: 'pendiri-utama',
  },
  {
    id: 'mr-goenawan-goetomo',
    name: 'Mr. Goenawan',
    title: 'Pembantu Pengurus Yayasan (Akta Notaris No. 59)',
    years: '1956',
    tenure: '1956',
    role: 'Anggota Pembantu Pengurus Yayasan Universitas Semarang yang turut merintis pendirian perguruan tinggi di Jawa Tengah.',
    description: 'Mr. Goenawan (Goenawan Goetomo) tercatat dalam Akta Notaris No. 59 tanggal 21 Desember 1956 sebagai salah satu Pembantu Pengurus Yayasan Universitas Semarang.',
    category: 'pendiri-utama',
  },
  {
    id: 'mr-tan-tjing-hak',
    name: 'Mr. Tan Tjing Hak',
    title: 'Pembantu Pengurus Yayasan (Akta Notaris No. 59)',
    years: '1956',
    tenure: '1956',
    role: 'Anggota Pembantu Pengurus Yayasan Universitas Semarang yang mendukung legalitas dan operasional awal pendirian universitas.',
    description: 'Mr. Tan Tjing Hak tercatat dalam Akta Notaris No. 59 tanggal 21 Desember 1956 sebagai salah satu Pembantu Pengurus Yayasan Universitas Semarang.',
    category: 'pendiri-utama',
  },
  {
    id: 'mr-koo-swan-ik',
    name: 'Mr. Koo Swan Ik',
    title: 'Pembantu Pengurus Yayasan (Akta Notaris No. 59)',
    years: '1956',
    tenure: '1956',
    role: 'Anggota Pembantu Pengurus Yayasan Universitas Semarang yang turut berkontribusi pada masa awal pendirian universitas.',
    description: 'Mr. Koo Swan Ik tercatat dalam Akta Notaris No. 59 tanggal 21 Desember 1956 sebagai salah satu Pembantu Pengurus Yayasan Universitas Semarang.',
    category: 'pendiri-utama',
  },
]

export const UNDIP_FOUNDERS_5: Founder[] = UNDIP_FOUNDERS_8

export const UNDIP_LEADERSHIP_13: Founder[] = [
  // 1. Imam Bardjo (1957–1958)
  {
    id: 'prof-mr-imam-bardjo',
    name: 'Mr. Imam Bardjo, S.H.',
    title: 'Presiden Pertama Universitas Semarang 1957–1958',
    years: '1957–1958',
    tenure: '1957–1958',
    role: 'Presiden Universitas pertama yang membuka perkuliahan resmi perdana pada 9 Januari 1957 dan salah satu dari empat jaksa perintis pendiri universitas.',
    description: 'Berdasarkan dokumen resmi Narasi Sejarah Pendirian Undip, pada 9 Januari 1957 Universitas Semarang resmi dibuka dengan Presiden Universitas yang pertama adalah Mr. Imam Bardjo. Bersama empat tokoh perintis jaksa di Kejaksaan Negeri Semarang, beliau memperjuangkan terwujudnya perguruan tinggi kebanggaan masyarakat Semarang dan Jawa Tengah.',
    imagePath: imamImg,
    category: 'rektorat',
  },

  // 2. Prof. Soedarto (2 Masa Jabatan: 1958–1960 & 1977–1986)
  {
    id: 'prof-soedarto',
    name: 'Prof. Soedarto, S.H.',
    title: 'Ketua Yayasan & Rektor Universitas Diponegoro 1958–1960 & 1977–1986',
    years: '1958–1960 & 1977–1986',
    tenure: '1958–1960 (Mr. Soedarto, S.H.) & 1977–1986 (Prof. Soedarto, S.H.)',
    role: 'Ketua pertama Pengurus Yayasan Universitas Semarang (Akta Notaris No. 59 Tahun 1956) sekaligus pimpinan universitas pada dua masa bakti, yaitu periode 1958–1960 dan periode 1977–1986.',
    description: 'Berdasarkan Turunan Akta Notaris No. 59 tanggal 21 Desember 1956, beliau ditunjuk sebagai Ketua pertama Pengurus Yayasan Universitas Semarang. Beliau mengemban dua masa jabatan kepemimpinan universitas: pada masa jabatan pertama tahun 1958–1960 beliau masih menyandang gelar Mr. (Meester in de Rechten), sedangkan pada masa jabatan kedua tahun 1977–1986 (dua periode berturut-turut: 1977–1982 dan 1982–1986) beliau telah menyandang gelar profesor sebagai Prof. Soedarto dan merintis rencana strategis perluasan kampus menuju kawasan Tembalang.',
    imagePath: sudartoImg,
    category: 'rektorat',
  },

  // 3. Mochtar (1960–1962)
  {
    id: 'gubernur-mochtar',
    name: 'Mochtar',
    title: 'Ketua Presidium / Rektor Universitas Diponegoro 1960–1962',
    years: '1960–1962',
    tenure: '1960–1962',
    role: 'Ketua Presidium / Dewan Pelindung Universitas Diponegoro pada masa transisi penegerian 1960–1962.',
    description: 'Memimpin Universitas Diponegoro pada masa awal penegerian berdasarkan SK Mendikbud No. 101247/UU dan PP No. 7 Tahun 1961.',
    imagePath: mochtarImg,
    category: 'rektorat',
  },

  // 4. Sunario (1962–1965)
  {
    id: 'prof-mr-sunario',
    name: 'Prof. Mr. Sunario Sastrowardoyo',
    title: 'Rektor Universitas Diponegoro 1962–1965',
    years: '1962–1965',
    tenure: '1962–1965',
    role: 'Rektor Universitas Diponegoro periode 1962–1965 yang memperkuat tata kelola akademik pasca-penegerian.',
    description: 'Tokoh nasional dan akademisi yang memimpin penguatan struktur fakultas serta tradisi ilmiah Universitas Diponegoro pada periode 1962–1965.',
    imagePath: sunarioImg,
    category: 'rektorat',
  },

  // 5. JC Rais (1965–1966)
  {
    id: 'prof-jakub-rais',
    name: 'Prof. Dr. Ir. Jakub Rais (JC Rais)',
    title: 'Caretaker Rektor Universitas Diponegoro 1965–1966',
    years: '1965–1966',
    tenure: '1965–1966',
    role: 'Caretaker Rektor Universitas Diponegoro pada masa transisi kelembagaan tahun 1965–1966.',
    description: 'Menjaga kesinambungan roda akademik dan administrasi Universitas Diponegoro sebagai Caretaker Rektor pada periode 1965–1966.',
    imagePath: jacubImg,
    category: 'rektorat',
  },

  // 6. Suroyo (1966–1977)
  {
    id: 'prof-suroyo',
    name: 'Prof. Dr. dr. A. Suroyo',
    title: 'Rektor Universitas Diponegoro 1966–1977',
    years: '1966–1977',
    tenure: '1966–1977',
    role: 'Rektor Universitas Diponegoro periode 1966–1977 yang memantapkan pengembangan fakultas dan kampus Pleburan.',
    description: 'Memimpin Universitas Diponegoro selama lebih dari satu dekade (1966–1977), memperluas kapasitas fakultas, penelitian, dan infrastruktur kampus Pleburan.',
    imagePath: suroyoImg,
    category: 'rektorat',
  },

  // 7. Prof. Dr. dr. R. Moeljono S. Trastotenojo (1986–1994)
  {
    id: 'prof-moeljono',
    name: 'Prof. Dr. dr. R. Moeljono S. Trastotenojo',
    title: 'Rektor Universitas Diponegoro 1986–1994',
    years: '1986–1994',
    tenure: '1986–1994',
    role: 'Rektor pelopor pembangunan Kampus Terpadu Tembalang (1986–1994).',
    description: 'Memimpin peletakan batu pertama dan pembangunan besar-besaran Kampus Terpadu Tembalang serta peresmian Gedung Widya Puraya.',
    imagePath: moeljonoImg,
    category: 'rektorat',
  },

  // 8. Prof. Dr. Muladi, S.H. (1994–1998)
  {
    id: 'prof-muladi',
    name: 'Prof. Dr. Muladi, S.H.',
    title: 'Rektor Universitas Diponegoro 1994–1998',
    years: '1994–1998',
    tenure: '1994–1998',
    role: 'Rektor Universitas Diponegoro (1994–1998) & Guru Besar Ilmu Hukum yang membawa reputasi nasional dan internasional.',
    description: 'Memimpin akselerasi akademik dan tata kelola modern Universitas Diponegoro periode 1994–1998 sebelum mengemban amanah sebagai Menteri Kehakiman RI.',
    imagePath: muladiImg,
    category: 'rektorat',
  },

  // 9. Prof. Ir. Eko Budihardjo, M.Sc. (1998–2006)
  {
    id: 'prof-eko-budihardjo',
    name: 'Prof. Ir. Eko Budihardjo, M.Sc.',
    title: 'Rektor Universitas Diponegoro 1998–2006',
    years: '1998–2006',
    tenure: '1998–2006',
    role: 'Rektor Universitas Diponegoro periode 1998–2006 yang menguatkan visi arsitektur berkelanjutan dan budaya akademik.',
    description: 'Memimpin pengembangan kawasan kampus Tembalang berbasis wawasan lingkungan serta penguatan otonomi keilmuan pada 1998–2006.',
    imagePath: ekoImg,
    category: 'rektorat',
  },

  // 10. Prof. Dr. dr. Susilo Wibowo (2006–2010)
  {
    id: 'prof-susilo-wibowo',
    name: 'Prof. Dr. dr. Susilo Wibowo, M.S., Sp.And.',
    title: 'Rektor Universitas Diponegoro 2006–2010',
    years: '2006–2010',
    tenure: '2006–2010',
    role: 'Rektor Universitas Diponegoro periode 2006–2010 yang memperkuat riset kesehatan dan layanan pendidikan tinggi.',
    description: 'Mendorong transformasi Undip menuju universitas riset dan pengembangan fasilitas kesehatan akademik periode 2006–2010.',
    imagePath: susiloImg,
    category: 'rektorat',
  },

  // 11. Prof. Dr. Sudharto P. Hadi (2010–2015)
  {
    id: 'prof-sudharto',
    name: 'Prof. Dr. Sudharto P. Hadi, M.E.S., Ph.D.',
    title: 'Rektor Universitas Diponegoro 2010–2015',
    years: '2010–2015',
    tenure: '2010–2015',
    role: 'Rektor Universitas Diponegoro periode 2010–2015 yang mengantarkan Undip menuju status PTN-BH dan kampus hijau berkelanjutan.',
    description: 'Memimpin pencapaian peringkat kampus berkelanjutan dunia serta persiapan transisi menuju Perguruan Tinggi Negeri Badan Hukum (PTN-BH) periode 2010–2015.',
    imagePath: sudhartoImg,
    category: 'rektorat',
  },

  // 12. Prof. Dr. Yos Johan Utama (2015–2024)
  {
    id: 'prof-yos-johan-utama',
    name: 'Prof. Dr. Yos Johan Utama, S.H., M.Hum.',
    title: 'Rektor Universitas Diponegoro 2015–2024',
    years: '2015–2024',
    tenure: '2015–2024',
    role: 'Rektor Universitas Diponegoro periode 2015–2024 yang memimpin era PTN-BH dan lompatan peringkat dunia.',
    description: 'Memimpin konsolidasi PTN-BH, pembangunan fasilitas ikonik modern termasuk Gedung Muladi Dome, dan akselerasi peringkat Undip di tingkat global pada 2015–2024.',
    imagePath: johanImg,
    category: 'rektorat',
  },

  // 13. Prof. Dr. Suharnomo (2024–2029)
  {
    id: 'prof-suharnomo',
    name: 'Prof. Dr. Suharnomo, S.E., M.Si.',
    title: 'Rektor Universitas Diponegoro 2024–2029',
    years: '2024–2029',
    tenure: '2024–2029',
    role: 'Rektor Universitas Diponegoro periode 2024–2029 dengan visi "Undip Bermartabat, Undip Bermanfaat".',
    description: 'Memimpin penguatan hilirisasi riset, dampak nyata bagi masyarakat, dan reputasi internasional menuju World Class University sejak 2024.',
    imagePath: suharmonoImg,
    category: 'rektorat',
  },
]

export const UNDIP_FOUNDERS: Founder[] = [...UNDIP_FOUNDERS_5, ...UNDIP_LEADERSHIP_13]

/**
 * Historical exhibits for the History & Archives Wing:
 * Comprehensive dense collection organized for the authentic Masonry gallery wall layout
 * flanking the 3D Miniature Map of Universitas Diponegoro.
 */
export const HISTORY_EXHIBITS: HistoryExhibit[] = [
  // 1. Centerpiece Monumental Art
  {
    id: 'artwork-diponegoro-center',
    title: 'Lukisan Induk: Api Perjuangan Pangeran Diponegoro (1825–1830)',
    category: 'history',
    period: 'Karya Bersejarah',
    shortLabel: 'Lukisan Induk Diponegoro',
    description: '',
    fullContent: '',
    highlights: [],
    orientation: 'landscape',
    size: 'large',
  },

  // 2. SEJARAH LAHIRNYA UNIVERSITAS DIPONEGORO (Narasi Resmi Arsip Undip)
  {
    id: 'history-sejarah-lahirnya-undip',
    title: 'SEJARAH LAHIRNYA UNIVERSITAS DIPONEGORO',
    category: 'history',
    period: 'Dekade 1950-an – 1960',
    shortLabel: 'Sejarah Lahirnya Undip',
    description: 'Naskah narasi autentik sejarah lahirnya Universitas Diponegoro dari arsip resmi data dukung diorama Undip.',
    fullContent: 'SEJARAH LAHIRNYA UNIVERSITAS DIPONEGORO\n\nNARASI\n\nPada dekade 1950-an, masyarakat Semarang dan Jawa Tengah memiliki cita-cita besar untuk menghadirkan perguruan tinggi sebagai wadah pendidikan dan pembangunan generasi bangsa.\n\nPada akhir tahun 1956, pertemuan sejumlah pimpinan mahasiswa dengan Mr. Dan Sulaiman menjadi titik awal lahirnya gagasan untuk mendirikan universitas baru di Kota Semarang. Gagasan tersebut kemudian diperjuangkan oleh empat tokoh perintis, yaitu Mr. Imam Bardjo, Mr. Sudarto, Mr. Dan Sulaiman, dan Mr. Susanto Kartoatmodjo, yang saat itu merupakan jaksa di Kejaksaan Negeri Semarang. Berbekal semangat kebersamaan dan tekad yang kuat, mereka berupaya mewujudkan sebuah perguruan tinggi yang menjadi kebanggaan masyarakat Semarang dan Jawa Tengah, yang saat ini dikenal sebagai Universitas Diponegoro.\n\nMelalui perjuangan panjang, Yayasan Universitas Semarang didirikan berdasarkan Akta Notaris R.M. Soeprapto No. 59 tanggal 4 Desember 1956 atau yang saat ini berdasarkan Turunan akta notaris No. 59 tanggal 21 Desember 1956 sebagai langkah awal didirikannya universitas di Semarang dengan nama Universitas Semarang.\n\nPada 9 Januari 1957, Universitas Semarang resmi dibuka dengan Presiden Universitas yang pertama adalah Mr. Imam Bardjo, memulai kegiatan pendidikannya sebagai wujud nyata cita-cita masyarakat untuk membangun masa depan melalui ilmu pengetahuan. Perkembangannya tidak terlepas dari dukungan dan semangat gotong royong berbagai pihak, mulai dari tokoh masyarakat, pemerintah daerah, akademisi, mahasiswa, hingga masyarakat luas yang turut menyumbangkan pemikiran, tenaga, dana, fasilitas, dan dukungan moral.\n\nTanggal 9 Januari 1960 menjadi babak baru dalam perjalanan sejarah tersebut. Presiden RI Ir. Soekarno mengganti nama Universitas Semarang menjadi Universitas Diponegoro. Perubahan nama Universitas Semarang menjadi Universitas Diponegoro merupakan bentuk penghargaan atas kontribusinya dalam mengembangkan pendidikan tinggi di wilayah Jawa Tengah. Penetapan tersebut diperkuat melalui Peraturan Pemerintah Nomor 7 Tahun 1961 dan Surat Keputusan Menteri Pendidikan, Pengajaran dan Kebudayaan Nomor 101247/UU tanggal 3 Desember 1960, yang berlaku sejak 15 Oktober 1957 yang kemudian ditetapkan sebagai tanggal Dies Natalis Universitas Diponegoro (UNDIP). Penetapan tanggal ini memiliki nilai historis karena bertepatan dengan peristiwa Pertempuran Lima Hari di Semarang.',
    highlights: [
      'Dekade 1950-an: Aspirasi besar masyarakat Semarang dan Jawa Tengah memiliki perguruan tinggi',
      'Akhir 1956: Pertemuan pimpinan mahasiswa dengan Mr. Dan Sulaiman melahirkan gagasan universitas',
      'Empat Tokoh Jaksa Perintis Kejaksaan Negeri Semarang: Mr. Imam Bardjo, Mr. Sudarto, Mr. Dan Sulaiman, Mr. Susanto Kartoatmodjo',
      'Pendirian Yayasan Universitas Semarang melalui Akta Notaris No. 59',
      '9 Januari 1957: Pembukaan resmi Universitas Semarang dengan Presiden pertama Mr. Imam Bardjo',
      '9 Januari 1960: Presiden Ir. Soekarno mengganti nama menjadi Universitas Diponegoro',
      'Pengukuhan PP No. 7 Tahun 1961 & SK Mendikbud No. 101247/UU berlaku sejak 15 Oktober sebagai Dies Natalis bertepatan Pertempuran Lima Hari di Semarang',
    ],
    orientation: 'portrait',
    size: 'large',
  },

  // 3. NOTARIS DAN PEJABAT PEMBUAT AKTA TANAH (Akta No. 59 Tahun 1956 - 9 Halaman PDF Lengkap)
  {
    id: 'archives-notary-1956',
    title: 'Notaris dan Pejabat Pembuat Akta Tanah (Turunan Akta No. 59 Tahun 1956)',
    category: 'archive',
    period: '21 Desember 1956',
    shortLabel: 'Notaris & Akta Tanah No. 59',
    description: 'Dokumen autentik lengkap 9 halaman turunan resmi Akta Notaris R.M. Soeprapto Nomor 59 tanggal 21 Desember 1956 dari Kantor Notaris & PPAT Sri Ratnaningsih Hardjomuljo, S.H.',
    galleryImages: [
      '/assets/archives/akta_notaris_page_1.jpg',
      '/assets/archives/akta_notaris_page_2.jpg',
      '/assets/archives/akta_notaris_page_3.jpg',
      '/assets/archives/akta_notaris_page_4.jpg',
      '/assets/archives/akta_notaris_page_5.jpg',
      '/assets/archives/akta_notaris_page_6.jpg',
      '/assets/archives/akta_notaris_page_7.jpg',
      '/assets/archives/akta_notaris_page_8.jpg',
      '/assets/archives/akta_notaris_page_9.jpg',
    ],
    imagePath: '/assets/archives/akta_notaris_page_1.jpg',
    fullContent: 'KANTOR NOTARIS DAN PEJABAT PEMBUAT AKTA TANAH\nSRI RATNANINGSIH HARDJOMULJO, S.H.\nRUKO DARGO INDAH PLAZA BLOK B - 4, TELP. 024-3585959, SEMARANG\nTURUNAN AKTA NOTARIS NOMOR 59 TANGGAL 21 DESEMBER 1956: JAJASAN\n\nPembukaan Akta:\nPada hari ini, Djumat tanggal duapuluh satu December seribu sembilanratus limapuluh enam (21-12-1956).\nMenghadap dimuka saja, Raden Mas SOEPRAPTO, menurut fasal 8 Undang-Undang nomer 33 tahun seribu sembilan ratus limapuluh empat wakil Notaris diSemarang, dihadliri oleh saksi-saksi jang saja, notaris, kenal dan akan disebut dibawah:\n1. Tuan Meester SOEDARTO,\n2. Tuan Meester DAN SOELEIMAN,\n3. Tuan Meester SOESANTO KARTOATMODJO,\nketiga-tiganja Djaksa, bertempat tinggal diSemarang, didalam hal ini menurut keterangan mereka, ketiga-tiganja bertindak:\na. Untuk diri sendiri,\nb. Sebagai kuasa lisan dari- dan demikian itu untuk dan atas nama- serta bilamana perlu mendjamin kepentingannja Tuan-Tuan:\n   1. Meester IMAM BARDJO, pengawas Kedjaksaan Djawa Tengah,\n   2. Meester GOENAWAN, hakim,\n   3. Meester TAN TJING HAK, pengatjara,\n   4. Meester KOO SWAN IK, pengatjara,\n   5. ACHMAD TJOKROKUSUMO, Djaksa,\nkesemuanja bertempat tinggal diSemarang.\n\nPara penghadap jang saja, notaris, telah kenal, untuk diri sendiri dan didalam kedudukannja sebagaimana tersebut diatas, menerangkan dengan ini mendirikan suatu jajasan dengan peraturan dan perdjandjian sebagai berikut:\n\nFasal 1:\nDengan modal jang kini berdjumlah seratus rupiah (Rp. 100,-) jang telah dapat dikumpulkan guna mendirikan suatu jajasan, maka dengan ini didirikan jajasan dengan nama "JAJASAN UNIVERSITAS SEMARANG".\nJajasan ini berkedudukan diSemarang dan didirikan untuk waktu jang tidak tertentu lamanja, serta telah dimulai pada tanggal empat December seribu sembilan ratus lima puluh enam (4-12-1956).\n\nFasal 2:\nMaksud dan tudjuan jajasan ini ialah berusaha menjelenggarakan pendidikan dan pengadjaran tinggi jang bermutu serta bermanfaat bagi masjarakat, terlepas dari aliran politik manapun djuga dengan tidak mengadakan perbedaan antara golongan-golongan penduduk, atas dasar kenasionalan jang luas, dengan djalan mengadakan universitas dan lain-lain usaha jang bersangkutan dengan tudjuan itu.\n\nFasal 3:\nUntuk mentjapai maksud dan tudjuannja, jajasan ini akan berusaha:\na. Membuka universitas diSemarang dengan mula-mula mengadakan fakultas Hukum dengan djurusan perdata, pidana, tata negara dan ekonomi;\nb. Mendirikan gedung universitas pada waktu dan ditempat jang masih akan ditentukan kemudian;\nc. Mengambil langkah-langkah guna menjebarkan ilmu pengetahuan didalam kalangan masjarakat jang luas;\nd. Usaha-usaha lain jang dipandang perlu dan tidak bertentangan dengan Hukum.\n\nFasal 4:\nModal dari jajasan ini tidak tertentu djumlahnja dan didapat dari:\na. Sokongan para dermawan dan lain-lainnja jang tidak mengikat baik sokongan itu berupa uang atau barang-barang;\nb. Penghasilan dari usaha-usaha jajasan dan pendapatan-pendapatan lain jang sah;\nc. Bantuan dari Pemerintah (subsidie);\nd. Bilamana oleh pengurus dianggap perlu dari pindjaman (obligasi).\n\nFasal 5:\nJajasan ini diurus oleh sedikitnja lima orang dan terdiri atas seorang ketua, seorang wakil Ketua, seorang Panitera, seorang Bendahara dan beberapa orang pembantu.\nSelain pengurus, maka jajasan menurut kebutuhan dapat mempunjai djuga seorang Pelindung dan badan Penasehat jang diangkat dan diberhentikan oleh putusan rapat anggauta pengurus.\n\nFasal 6:\nUntuk pertama kali bertindak sebagai anggauta pengurus para penghadap dan mereka jang diwakili oleh para penghadap.\n\nFasal 7:\nBilamana terdapat lowongan didalam pengurus, maka lowongan itu akan diisi oleh pengurus sendiri.\nKeanggautaan dari pengurus akan berhenti dengan sendirinja bilamana anggauta jang bersangkutan itu: a. meninggal dunia, b. diberhentikan atas permintaan sendiri, c. diberhentikan menurut putusan anggauta pengurus. Anggauta pengurus tidak mendapat upah.\n\nFasal 8:\nPengurus memilih dari para anggautanja seorang ketua, seorang wakil Ketua, seorang Panitera, seorang Bendahara dan beberapa orang Pembantu, jang merupakan pengurus harian dari "JAJASAN UNIVERSITAS SEMARANG".\nUntuk pertama kali bertindak sebagai anggauta pengurus harian:\n• Ketua: Penghadap Meester SOEDARTO;\n• Wakil Ketua: Penghadap Meester SOELEIMAN;\n• Panitera: Penghadap Meester SOESANTO KARTOATMODJO;\n• Bendahara: Tuan ACHMAD TJOKROKUSUMO tersebut;\n• Pembantu: Tuan-Tuan Meester IMAM BARDJO, Meester GOENAWAN, Meester TAN TJING HAK, dan Meester KOO SWAN IK tersebut.\n\nFasal 9:\nPengurus mewakili jajasan didalam dan diluar Hukum dan dalam segala hal dan untuk segala tindakan, baik untuk melakukan segala perbuatan-milik (daden van eigendom) maupun untuk melakukan segala perbuatan-urusan (daden van beheer), sedang pengurus didalam dan diluar Hukum diwakili oleh Ketua, wakil Ketua dan Panitera, ketjuali untuk mendjual dan/atau melepas barang-barang tetap milik jajasan, dalam mana terlebih dahulu harus didapat persetudjuan dari rapat anggauta seperti tersebut dalam fasal 14 anggaran dasar ini.\nPengurus berkewadjiban mendjalankan anggaran dasar ini dengan tertib dan mengawasi usaha dari jajasan, serta mengaturnja.\nDengan anggaran rumah tangga maka pengurus mengatur pemberhentian para anggautanja dan soal-soal lain, jang tidak diatur dalam anggaran dasar dan membutuhkan peraturan.\nPengurus pula membuat anggaran rumah tangga jang dianggapnja perlu agar semua usaha dapat berdjalan lantjar.\nPengurus harian dapat mengangkat seorang pegawai atau lebih untuk mengurus pekerdjaan-pekerdjaan jang ditentukan oleh pengurus harian dengan diberi gadji.\n\nFasal 10:\nUntuk dapat mengadakan rapat atau mengambil putusan, maka dengan mengingat fasal 14 dan fasal 16 dari anggaran dasar ini diperlukan hadlirnja sedikit-sedikitnja separo dari djumlah anggauta pengurus.\nSemua putusan diambil dengan suara terbanjak, djika tidak terdapat suara terbanjak, maka putusan dipertangguhkan pada rapat berikutnja jang harus diadakan setjepat mungkin didalam rapat mana bila tidak terdapat suara terbanjak lagi, ketua akan memberi putusan dalam hal ini.\n\nFasal 11:\nSemua surat keluar ditandatangani oleh Ketua atau wakil Ketua dan Panitera, atau mereka jang mewakili Ketua, atau wakil Ketua dan Panitera atas nama pengurus, ketjuali surat-surat jang mengenai pekerdjaan sehari-hari, jang ditandatangani oleh Panitera atau wakilnja.\n\nFasal 12:\nSetelah suatu tahun penanggalan berachir, maka selekas mungkin pengurus harus mengadakan rapat dengan mengundang mereka jang pada waktu jajasan ini didirikan dan/atau kemudian memberi sokongan uang atau barang, jang oleh pengurus dianggap perlu untuk diundang.\n\nFasal 13:\nDalam rapat itu pengurus memberikan pertanggungan djawab tentang pekerdjaannja dalam tahun jang telah lalu serta pimpinannja mengenai keuangan.\n\nFasal 14:\nJajasan ini akan bubar berdasarkan putusan dari pengurus, jang diambil didalam rapat jang semata-mata diadakan untuk pembubaran tersebut, sedikitnja empatbelas hari sebelumnja, sedang dalam rapat itu harus hadlir semua anggauta pengurus, dan paling sedikit dua pertiga dari djumlah hadlirin harus menjetudjui pembubaran jajasan tersebut.\n\nFasal 15:\nPada waktu pembubaran jajasan ini maka pengurus jang ada pada waktu itu berkewadjiban menjelesaikan urusan-urusan jajasan sebagai likwidateurs, sedang sisa dari kekadjaan jajasan jang terdapat harus diserahkan dengan segera kepada suatu badan atau perhimpunan jang bertudjuan sama atau mirip dengan tudjuan jajasan ini menurut putusan rapat tersebut.\n\nFasal 16:\nUntuk mengadakan parobahan-perobahan anggaran dasar diperlukan putusan seperti dalam fasal 10 asal rapat jang diadakan semata-mata untuk itu dihadliri oleh sedikitnja dua pertiga dari djumlah anggauta pengurus.\n\nFasal 17:\nMengenai hal-hal jang tidak diatur atau tidak tjukup diaturnja dalam anggaran dasar ini, maka pengurus memberi putusan dalam tingkat tertinggi.\n\nPenutup Akta:\nDari keterangan-keterangan para penghadap dibuatlah akte ini.\nDibuat dan ditandatangani diSemarang, pada hari dan tanggal tersebut diatas, dimuka Tuan-Tuan Njoman dan Saminto, kedua-duanya pegawai kantor notaris, bertempat tinggal diSemarang, sebagai saksi.\nSetelah dibatjakan oleh saja, notaris, kepada para penghadap dan saksi-saksi, maka akte ini lantas ditandatangani oleh para penghadap, saksi-saksi dan saja, notaris.\nDibuat dengan pakai tiga renvoys, dua tambahan, tidak Pakai tjoretan.\n\nPengesahan Turunan Resmi:\nDikeluarkan sebagai turunan yang sama bunyinya oleh saya, SRI RATNANINGSIH HARDJOMULJO, Sarjana Hukum, Notaris di Kota Semarang sebagai penyimpan yang sah dari asli sahih akta ini, pada hari Selasa, tigabelas Desember dua ribu duapuluh dua (13-12-2022).\nNotaris di Semarang, ttd & cap resmi: SRI RATNANINGSIH HARDJOMULJO, SH.',
    highlights: [
      'Turunan Akta Notaris No. 59 bertanggal 21 Desember 1956 (berlaku sejak 4 Desember 1956)',
      'Kantor Notaris & PPAT Sri Ratnaningsih Hardjomuljo, S.H., Ruko Dargo Indah Plaza Blok B-4, Semarang',
      'Penghadap para jaksa pendiri: Meester Soedarto, Meester Dan Soeleiman, Meester Soesanto Kartoatmodjo',
      'Kuasa dari: Meester Imam Bardjo, Meester Goenawan, Meester Tan Tjing Hak, Meester Koo Swan Ik, Achmad Tjokrokusumo',
      'Modal awal pendirian yayasan sebesar seratus rupiah (Rp. 100,-)',
      'Membuka fakultas pertama: Fakultas Hukum (Jurusan Perdata, Pidana, Tata Negara, Ekonomi)',
      'Susunan pengurus harian pertama: Ketua Mr. Soedarto, Wakil Ketua Mr. Dan Soeleiman, Panitera Mr. Soesanto Kartoatmodjo, Bendahara Achmad Tjokrokusumo',
      'Seluruh 17 fasal anggaran dasar dimuat utuh sesuai dokumen autentik',
    ],
    orientation: 'portrait',
    size: 'large',
  },

  // 4. Pembukaan Resmi & Kuliah Perdana 9 Januari 1957
  {
    id: 'history-pembukaan-1957',
    title: 'Peresmian Pembukaan Universitas Semarang & Presiden Pertama Mr. Imam Bardjo (1957)',
    category: 'history',
    period: '9 Januari 1957',
    shortLabel: 'Pembukaan Univ Semarang 1957',
    description: '',
    fullContent: '',
    highlights: [],
    orientation: 'landscape',
    size: 'medium',
  },

  // 3. Statuta & Kurikulum Pertama 1957
  {
    id: 'archives-statuta-1957',
    title: 'Naskah Statuta & Kurikulum Perdana (1957)',
    category: 'archive',
    period: '9 Januari 1957',
    shortLabel: 'Statuta Perdana 1957',
    description: '',
    fullContent: '',
    highlights: [],
    orientation: 'portrait',
    size: 'medium',
  },

  // 4. Foto Gedung Perkuliahan Awal (Wisma Perdamaian & Jalan Pemuda)
  {
    id: 'early-photo-panti-budaya',
    title: 'Foto Bersejarah: Lokasi Perkuliahan Awal di Semarang (1957–1966)',
    category: 'campus-photo',
    period: 'Tahun 1957–1966',
    shortLabel: 'Gedung Kuliah Pertama',
    description: '',
    fullContent: '',
    highlights: [],
    orientation: 'landscape',
    size: 'medium',
  },

  // 5. Foto Mahasiswa Angkatan Pertama
  {
    id: 'early-photo-students-1957',
    title: 'Foto Angkatan Pertama Mahasiswa Undip (1957)',
    category: 'campus-photo',
    period: 'Tahun 1957',
    shortLabel: 'Mahasiswa Angkatan 1957',
    description: '',
    fullContent: '',
    highlights: [],
    orientation: 'landscape',
    size: 'small',
  },

  // 6. SK Penegerian Menteri PP & K (3 Halaman PDF Lengkap)
  {
    id: 'decree-sk-mendikbud-1960',
    title: 'Surat Keputusan Menteri Pendidikan, Pengajaran dan Kebudayaan Republik Indonesia No. 101247/UU',
    category: 'decree',
    period: '3 Desember 1960',
    shortLabel: 'SK Menteri PP & K No. 101247/UU',
    description: 'Dokumen autentik lengkap 3 halaman Surat Keputusan Menteri Pendidikan, Pengajaran dan Kebudayaan RI No. 101247/UU tanggal 3 Desember 1960 tentang Penegerian Universitas Diponegoro.',
    galleryImages: [
      '/assets/archives/sk_mendikbud_page_1.jpg',
      '/assets/archives/sk_mendikbud_page_2.jpg',
      '/assets/archives/sk_mendikbud_page_3.jpg',
    ],
    imagePath: '/assets/archives/sk_mendikbud_page_1.jpg',
    fullContent: 'SURAT KEPUTUSAN MENTERI PENDIDIKAN, PENGAJARAN DAN KEBUDAYAAN REPUBLIK INDONESIA\nNO. 101247/UU\nJAKARTA, 3 DESEMBER 1960\n\nMENTERI PENDIDIKAN, PENGAJARAN DAN KEBUDAYAAN REPUBLIK INDONESIA\n\nMenimbang:\n1. bahwa dalam rangka perluasan dan perkembangan Perguruan tinggi pada umumnya perlu menambah jumlah universitas negeri yang telah ada, khususnya di Semarang;\n2. bahwa persiapan ke arah itu telah dijalankan oleh suatu Panitia Persiapan Penegerian Universitas Diponegoro;\n3. bahwa sambil menunggu diundangkannya Peraturan Pemerintah tentang pendirian Universitas tersebut perlu menetapkan keputusan sementara tentang penegerian Universitas Diponegoro di Semarang.\n\nMengingat:\n1. Pasal 31 dan pasal II Aturan Peralihan, Undang-Undang Dasar 1945;\n2. Undang-Undang Darurat No. 7 tahun 1950, tentang Perguruan Tinggi;\n3. Peraturan Pemerintah No. 37 tahun 1950 dengan segala perubahannya, tentang Universitas Negeri Gadjah Mada;\n4. Ordonansi Pengajaran Tinggi tahun 1946 (S. 1947-47), yang telah berulang-ulang diubah dan ditambah, terakhir dengan Ordonansi 1949 (S. 1949-369);\n5. Keputusan Menteri Pendidikan, Pengajaran dan Kebudayaan tanggal 16 Juni 1960, No. 49691/UU, tentang panitya persiapan penegerian Universitas Diponegoro di Semarang.\n\nMEMUTUSKAN:\nSambil menunggu diundangkannya Peraturan Pemerintah tentang pendirian Universitas Diponegoro di Semarang.\n\nMenetapkan:\nPertama:\na. Menegerikan Universitas Diponegoro di Semarang dari Yayasan Universitas Diponegoro, menjadi \"UNIVERSITAS DIPONEGORO\" yang berkedudukan di Semarang;\nb. Untuk pertama kali Universitas Diponegoro tersebut di atas terdiri atas:\n   1. Fakultas Hukum,\n   2. Fakultas Ekonomi,\n   3. Fakultas Teknik, dan\n   4. Fakultas Keguruan dan Ilmu Pendidikan.\n\nKedua:\nPenyelenggaraan dan pelaksanaan lebih lanjut dari keputusan ini, akan diatur lebih lanjut.\n\nKetiga:\nKeputusan ini mulai berlaku pada hari ditetapkan, dan berlaku surut terhitung mulai dari tanggal 15 Oktober 1960 dengan ketentuan bahwa tanggal tersebut merupakan \"HARI LAHIR\" (DIES NATALIS) Universitas Diponegoro.\n\nMENTERI PENDIDIKAN, PENGAJARAN DAN KEBUDAYAAN\na.n.b. Sekretaris Jenderal\nttd.\nMr. SOEPARPO\n\nSalinan kepada:\n1. Menteri Pertama\n2. Sekretaris Negara\n3. Kabinet Perdana Menteri\n4. Semua Departemen\n5. Thesaurir Jenderal Dept. Keuangan\n6. Djk Bogor dan Perwk. di Yogyakarta\n7. Jwt. Perbendaharaan Negara dan Kaw2 Neg.\n8. Semua Kant. Pusat Perbendaharaan Negara\n9. Kas Negara di Semarang\n10. Gub. KDH Semarang\n11. Kom. Pol. Neg Jawa Tengah\n12. DPRD Jawa Tengah\n13. Pengawas Kejaksaan Jawa Tengah\n14. Kodam VII Jawa Tengah\n15. Semua Universitas Negeri\n16. Dir. Pend. Tinggi Dep. P.P. dan K.\n17. Biro U.U. Dep. P.P. dan K.\n18. Bag. Ur. Keuangan Dep. P.P. dan K.',
    highlights: [
      'Surat Keputusan Menteri PP dan K No. 101247/UU tanggal 3 Desember 1960 (lengkap 3 halaman)',
      'Penegerian Universitas Diponegoro dari Yayasan Universitas Diponegoro menjadi Perguruan Tinggi Negeri',
      'Empat fakultas perintis: Fakultas Hukum, Fakultas Ekonomi, Fakultas Teknik, dan Fakultas Keguruan dan Ilmu Pendidikan (FKIP)',
      'Penetapan berlaku surut terhitung mulai 15 Oktober 1960 sebagai Hari Lahir (Dies Natalis) resmi',
      'Ditandatangani a.n.b. Menteri PP dan K oleh Sekretaris Jenderal Mr. Soeparpo',
    ],
    orientation: 'portrait',
    size: 'large',
  },

  // 7. Peraturan Pemerintah No. 7 Tahun 1961 (2 Halaman PDF Lengkap)
  {
    id: 'decree-sk-1961',
    title: 'Peraturan Pemerintah Nomor 7 Tahun 1961 tentang Pendirian Universitas Diponegoro',
    category: 'decree',
    period: '23 Maret 1961',
    shortLabel: 'Peraturan Pemerintah No. 7/1961',
    description: 'Dokumen autentik lengkap 2 halaman Peraturan Pemerintah Republik Indonesia Nomor 7 Tahun 1961 tentang Pendirian Universitas Diponegoro di Semarang.',
    galleryImages: [
      '/assets/archives/pp7_1961_page_1.jpg',
      '/assets/archives/pp7_1961_page_2.jpg',
    ],
    imagePath: '/assets/archives/pp7_1961_page_1.jpg',
    fullContent: 'PERATURAN PEMERINTAH NOMOR 7 TAHUN 1961\nTENTANG\nPENDIRIAN UNIVERSITAS DIPONEGORO\n\nPRESIDEN REPUBLIK INDONESIA\n\nMenimbang:\nbahwa berhubung dengan kebutuhan akan tenaga ahli yang berpendidikan tinggi dalam pembangunan nasional semesta, dipandang perlu mendirikan suatu universitas negeri di Semarang;\n\nMengingat:\nPasal 5 ayat (2) Undang-Undang Dasar 1945 dan Undang-Undang Darurat No. 7 Tahun 1950 (Lembaran Negara Tahun 1950 No. 8);\n\nMEMUTUSKAN:\nMenetapkan: PERATURAN PEMERINTAH TENTANG PENDIRIAN UNIVERSITAS DIPONEGORO.\n\nPasal 1:\n(1) Mulai tanggal 15 Oktober 1960 di Semarang didirikan suatu universitas negeri dengan nama \"Universitas Diponegoro\".\n(2) Universitas Diponegoro berkedudukan di Semarang.\n\nPasal 2:\nUniversitas Diponegoro pada awal pendiriannya terdiri atas fakultas-fakultas:\n1. Fakultas Hukum;\n2. Fakultas Ekonomi;\n3. Fakultas Teknik;\n4. Fakultas Keguruan dan Ilmu Pendidikan.\n\nPasal 3:\nHal-hal yang mengenai penyelenggaraan, susunan, tata tertib, dan pengurusan universitas serta fakultas-fakultasnya diatur oleh Menteri Pendidikan, Pengajaran dan Kebudayaan.\n\nPasal 4:\nPeraturan Pemerintah ini mulai berlaku pada hari diundangkan dan mempunyai daya surut sampai pada tanggal 15 Oktober 1960.\n\nAgar supaya setiap orang dapat mengetahuinya, memerintahkan pengundangan Peraturan Pemerintah ini dengan penempatan dalam Lembaran Negara Republik Indonesia.\n\nDitetapkan di Jakarta pada tanggal 23 Maret 1961.\nPRESIDEN REPUBLIK INDONESIA,\nttd.\nSUKARNO\n\nDiundangkan di Jakarta pada tanggal 23 Maret 1961.\nSEKRETARIS NEGARA,\nttd.\nMOHD. ICHSAN\n\nLEMBARAN NEGARA REPUBLIK INDONESIA TAHUN 1961 NOMOR 25.',
    highlights: [
      'Peraturan Pemerintah No. 7 Tahun 1961 (dokumen autentik lengkap 2 halaman arsip)',
      'Ditetapkan oleh Presiden Republik Indonesia Ir. Soekarno pada 23 Maret 1961',
      'Diundangkan dalam Lembaran Negara RI Tahun 1961 Nomor 25 oleh Sekretaris Negara Mohd. Ichsan',
      'Pendirian resmi Universitas Diponegoro di Semarang dengan daya surut sejak 15 Oktober 1960',
      'Mengukuhkan empat fakultas perintis: Hukum, Ekonomi, Teknik, dan FKIP',
    ],
    orientation: 'portrait',
    size: 'large',
  },

  // 8. Salinan Lembaran Negara 1961
  {
    id: 'decree-lembaran-negara',
    title: 'Salinan Lembaran Berita Negara Penegerian Undip',
    category: 'decree',
    period: 'Tahun 1961',
    shortLabel: 'Lembaran Negara 1961',
    description: '',
    fullContent: '',
    highlights: [],
    orientation: 'portrait',
    size: 'small',
  },

  // 9. Naskah Pidato Presiden Soekarno 1960
  {
    id: 'archives-soekarno-1960',
    title: 'Amanat Presiden Ir. Soekarno: Penganugerahan Nama Undip (9 Januari 1960)',
    category: 'archive',
    period: '9 Januari 1960',
    shortLabel: 'Pidato Presiden Soekarno',
    description: '',
    fullContent: '',
    highlights: [],
    orientation: 'landscape',
    size: 'large',
  },

  // 10. Nilai Historis Dies Natalis & Pertempuran Lima Hari Semarang
  {
    id: 'history-dies-natalis-pertempuran5hari',
    title: 'Penetapan Dies Natalis 15 Oktober & Memori Pertempuran Lima Hari di Semarang',
    category: 'history',
    period: '15 Oktober 1957',
    shortLabel: 'Dies Natalis 15 Oktober',
    description: '',
    fullContent: '',
    highlights: [],
    orientation: 'portrait',
    size: 'medium',
  },

  // 9. Foto Kunjungan Bung Karno di Semarang
  {
    id: 'early-photo-soekarno-visit',
    title: 'Dokumentasi Kunjungan Bung Karno di Dies Natalis III',
    category: 'campus-photo',
    period: '9 Januari 1960',
    shortLabel: 'Kunjungan Presiden 1960',
    description: '',
    fullContent: '',
    highlights: [],
    orientation: 'landscape',
    size: 'medium',
  },

  // 10. Foto Kampus Pleburan & Gedung Rektorat Lama
  {
    id: 'early-campus-pleburan',
    title: 'Foto Kampus Pleburan & Gedung Rektorat (1969–1985)',
    category: 'campus-photo',
    period: '1969–1985',
    shortLabel: 'Kampus Pleburan Lama',
    description: '',
    fullContent: '',
    highlights: [],
    orientation: 'landscape',
    size: 'medium',
  },

  // 11. Masterplan Kampus Tembalang
  {
    id: 'history-masterplan-tembalang',
    title: 'Masterplan & Pembangunan Kampus Tembalang (1985–1990)',
    category: 'history',
    period: '1985–1990-an',
    shortLabel: 'Masterplan Tembalang',
    description: '',
    fullContent: '',
    highlights: [],
    orientation: 'portrait',
    size: 'medium',
  },

  // 12. Peletakan Batu Pertama Tembalang 1987 (NEW)
  {
    id: 'history-groundbreaking-tembalang',
    title: 'Foto Peletakan Batu Pertama Kampus Tembalang (1987)',
    category: 'campus-photo',
    period: 'Tahun 1987',
    shortLabel: 'Batu Pertama Tembalang',
    description: '',
    fullContent: '',
    highlights: [],
    orientation: 'landscape',
    size: 'medium',
  },

  // 13. Pembangunan Widya Puraya & Rektorat (1993) (NEW)
  {
    id: 'history-widya-puraya',
    title: 'Foto Pembangunan Menara Rektorat Widya Puraya (1993)',
    category: 'campus-photo',
    period: 'Tahun 1993',
    shortLabel: 'Pembangunan Widya Puraya',
    description: '',
    fullContent: '',
    highlights: [],
    orientation: 'portrait',
    size: 'medium',
  },

  // 14. Gedung Muladi Dome (NEW)
  {
    id: 'history-muladi-dome',
    title: 'Gedung Muladi Dome: Mahakarya Convention & Expo Hall',
    category: 'history',
    period: '2024–Modern',
    shortLabel: 'Gedung Muladi Dome',
    description: '',
    fullContent: '',
    highlights: [],
    orientation: 'landscape',
    size: 'large',
  },

  // 15. Rumah Sakit Nasional Diponegoro (RSND) (NEW)
  {
    id: 'history-rsnd',
    title: 'Rumah Sakit Nasional Diponegoro (RSND) & FK Tembalang',
    category: 'campus-photo',
    period: '2014–Modern',
    shortLabel: 'RSND & Kedokteran',
    description: '',
    fullContent: '',
    highlights: [],
    orientation: 'landscape',
    size: 'medium',
  },

  // 16. Waduk Undip & Konservasi Hijau (NEW)
  {
    id: 'history-waduk-undip',
    title: 'Waduk Pendidikan Undip & Sabuk Hijau Konservasi',
    category: 'campus-photo',
    period: 'Sejak 2016',
    shortLabel: 'Waduk & Eco-Campus',
    description: '',
    fullContent: '',
    highlights: [],
    orientation: 'landscape',
    size: 'small',
  },

  // 17. Wisuda Perdana di Pleburan (NEW)
  {
    id: 'history-wisuda-perdana',
    title: 'Foto Wisuda Sarjana Perdana Universitas Diponegoro (1962)',
    category: 'campus-photo',
    period: 'Tahun 1962',
    shortLabel: 'Wisuda Perdana 1962',
    description: '',
    fullContent: '',
    highlights: [],
    orientation: 'portrait',
    size: 'medium',
  },

  // 18. Transformasi Menuju PTN-BH
  {
    id: 'history-transformation',
    title: 'Transformasi Menuju PTN-BH & World Class University',
    category: 'history',
    period: 'Sejak 2015',
    shortLabel: 'Transformasi PTN-BH',
    description: '',
    fullContent: '',
    highlights: [],
    orientation: 'landscape',
    size: 'large',
  },
]
