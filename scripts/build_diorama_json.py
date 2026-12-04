"""
Builds comprehensive JSON representations for Data-Dukung-Diorama-Arsip-UNDIP.
Extracts and structures information from:
1. Narasi Sejarah Pendirian Undip.docx
2. Turunan Akta Pendirian Universitas Semarang.pdf (Akta Notaris No. 59)
3. SK Menteri Pendidikan, Pengajaran dan Kebudayaan No 101247 ttg Penegerian Universitas Diponegoro.pdf
4. Peraturan Pemerintah No.7 Tahun 1961-Pendirian Universitas Diponegoro.pdf
"""

import json
import os

data = {
    "metadata": {
        "title": "Data Pendukung Diorama Arsip Sejarah Universitas Diponegoro",
        "subtitle": "Dokumentasi Digital & Transkripsi Autentik Lengkap Arsip Pendirian dan Penegerian UNDIP",
        "folder": "src/assets/Data-Dukung-Diorama-Arsip-UNDIP",
        "versi": "1.0.0",
        "format": "JSON",
        "totalDokumen": 4,
        "tanggalDibuat": "2026-11-30",
        "deskripsi": "Kompilasi data terstruktur format JSON dari seluruh dokumen arsip sejarah pendirian Universitas Semarang hingga penegerian menjadi Universitas Diponegoro. Dirancang agar mudah dibaca, diakses secara langsung oleh aplikasi tanpa memerlukan pembacaan manual docx/pdf lewat Python."
    },
    "ringkasanSejarah": {
        "namaAwal": "Universitas Semarang",
        "namaResmi": "Universitas Diponegoro",
        "akronim": "UNDIP",
        "kedudukan": "Semarang, Jawa Tengah",
        "kronologiUtama": {
            "1956_akhir": "Pertemuan pimpinan mahasiswa dengan Mr. Dan Sulaiman menjadi titik awal lahirnya gagasan pendirian universitas di Kota Semarang.",
            "1956_12_04": "Tanggal mulai berlakunya Yayasan Universitas Semarang sebagaimana diatur dalam Fasal 1 Akta Notaris No. 59.",
            "1956_12_21": "Penandatanganan Akta Notaris R.M. Soeprapto No. 59 tentang Pendirian Yayasan Universitas Semarang dengan modal awal Rp 100,-",
            "1957_01_09": "Pembukaan resmi perkuliahan Universitas Semarang dengan Presiden Universitas pertama Mr. Imam Bardjo, S.H.",
            "1960_01_09": "Presiden RI Ir. Soekarno mengganti nama Universitas Semarang menjadi Universitas Diponegoro pada upacara Dies Natalis ke-3.",
            "1960_12_03": "Penerbitan Surat Keputusan Menteri Pendidikan, Pengajaran dan Kebudayaan RI No. 101247/UU tentang Penegerian Universitas Diponegoro, berlaku surut sejak 15 Oktober 1960 sebagai Dies Natalis resmi.",
            "1961_03_23": "Presiden RI Soekarno menetapkan Peraturan Pemerintah Nomor 7 Tahun 1961 tentang Pendirian Universitas Diponegoro, diundangkan dalam Lembaran Negara RI Tahun 1961 Nomor 25."
        },
        "empatJaksaPerintis": [
            {
                "nama": "Mr. Imam Bardjo, S.H.",
                "jabatan1956": "Pengawas Kejaksaan Jawa Tengah",
                "peranSejarah": "Presiden pertama Universitas Semarang (1957) dan tokoh perintis utama kelahiran perguruan tinggi di Semarang."
            },
            {
                "nama": "Mr. Sudarto",
                "jabatan1956": "Jaksa di Kejaksaan Negeri Semarang",
                "peranSejarah": "Ketua pertama Pengurus Yayasan Universitas Semarang (Akta No. 59 Tahun 1956), kelak menjabat Rektor Undip dan begawan hukum pidana nasional."
            },
            {
                "nama": "Mr. Dan Sulaiman",
                "jabatan1956": "Jaksa di Kejaksaan Negeri Semarang",
                "peranSejarah": "Wakil Ketua pertama Yayasan Universitas Semarang, penerima aspirasi awal delegasi mahasiswa akhir 1956."
            },
            {
                "nama": "Mr. Susanto Kartoatmodjo",
                "jabatan1956": "Jaksa di Kejaksaan Negeri Semarang",
                "peranSejarah": "Panitera pertama Yayasan Universitas Semarang yang merumuskan anggaran dasar dan mengawal legalitas formal pendirian yayasan."
            }
        ],
        "dewanPengurusYayasan1956": {
            "ketua": "Mr. Soedarto",
            "wakilKetua": "Mr. Dan Soeleiman",
            "panitera": "Mr. Soesanto Kartoatmodjo",
            "bendahara": "Achmad Tjokrokusumo",
            "pembantu": [
                "Mr. Imam Bardjo",
                "Mr. Goenawan",
                "Mr. Tan Tjing Hak",
                "Mr. Koo Swan Ik"
            ]
        },
        "empatFakultasPerintisAwal": [
            {
                "id": "fh",
                "nama": "Fakultas Hukum",
                "tahun": "1957",
                "jurusanAwal": ["Perdata", "Pidana", "Tata Negara", "Ekonomi"],
                "keterangan": "Fakultas pertama yang dibuka pada 9 Januari 1957 bersamaan dengan pembukaan resmi Universitas Semarang."
            },
            {
                "id": "feb",
                "nama": "Fakultas Ekonomi",
                "tahun": "1958",
                "jurusanAwal": ["Manajemen", "Akuntansi", "Ilmu Ekonomi dan Studi Pembangunan"],
                "keterangan": "Diresmikan 14 Maret 1958 menjawab kebutuhan industrialisasi dan ekonomi nasional."
            },
            {
                "id": "ft",
                "nama": "Fakultas Teknik",
                "tahun": "1958",
                "jurusanAwal": ["Teknik Sipil", "Teknik Mesin", "Teknik Perkapalan"],
                "keterangan": "Diresmikan 20 Oktober 1958, pelopor riset rekayasa perkapalan & kemaritiman."
            },
            {
                "id": "fkip",
                "nama": "Fakultas Keguruan dan Ilmu Pendidikan (FKIP)",
                "tahun": "1960",
                "jurusanAwal": ["Pendidikan Ilmu Sosial", "Pendidikan Ilmu Pengetahuan Alam"],
                "keterangan": "Salah satu dari empat fakultas negeri pertama berdasarkan SK Mendikbud No. 101247/UU."
            }
        ],
        "maknaDiesNatalis15Oktober": "Tanggal 15 Oktober ditetapkan sebagai Hari Lahir (Dies Natalis) Universitas Diponegoro melalui SK Mendikbud No. 101247/UU dan PP No. 7 Tahun 1961. Tanggal ini memiliki nilai historis dan patriotik luhur karena bertepatan dengan pecahnya Pertempuran Lima Hari di Semarang (15–20 Oktober 1945), melambangkan keberanian, keteguhan watak ksatria, dan pengorbanan generasi muda bagi kedaulatan bangsa."
    },
    "dokumen": {
        "narasiSejarah": {
            "id": "dokumen-narasi-sejarah",
            "namaFile": "Narasi Sejarah Pendirian Undip.docx",
            "judul": "SEJARAH LAHIRNYA UNIVERSITAS DIPONEGORO",
            "jenis": "Naskah Narasi Kuratorial & Sejarah Resmi",
            "formatAsli": "DOCX",
            "totalParagraf": 7,
            "paragraf": [
                {
                    "nomor": 1,
                    "tipe": "judul",
                    "teks": "SEJARAH LAHIRNYA UNIVERSITAS DIPONEGORO"
                },
                {
                    "nomor": 2,
                    "tipe": "subjudul",
                    "teks": "NARASI"
                },
                {
                    "nomor": 3,
                    "tipe": "isi",
                    "fokus": "Aspirasi Dekade 1950-an",
                    "teks": "Pada dekade 1950-an, masyarakat Semarang dan Jawa Tengah memiliki cita-cita besar untuk menghadirkan perguruan tinggi sebagai wadah pendidikan dan pembangunan generasi bangsa."
                },
                {
                    "nomor": 4,
                    "tipe": "isi",
                    "fokus": "Prakarsa Akhir 1956 & Empat Tokoh Jaksa Perintis",
                    "teks": "Pada akhir tahun 1956, pertemuan sejumlah pimpinan mahasiswa dengan Mr. Dan Sulaiman menjadi titik awal lahirnya gagasan untuk mendirikan universitas baru di Kota Semarang. Gagasan tersebut kemudian diperjuangkan oleh empat tokoh perintis, yaitu Mr. Imam Bardjo, Mr. Sudarto, Mr. Dan Sulaiman, dan Mr. Susanto Kartoatmodjo, yang saat itu merupakan jaksa di Kejaksaan Negeri Semarang. Berbekal semangat kebersamaan dan tekad yang kuat, mereka berupaya mewujudkan sebuah perguruan tinggi yang menjadi kebanggaan masyarakat Semarang dan Jawa Tengah, yang saat ini dikenal sebagai Universitas Diponegoro."
                },
                {
                    "nomor": 5,
                    "tipe": "isi",
                    "fokus": "Pendirian Yayasan Universitas Semarang (Akta No. 59)",
                    "teks": "Melalui perjuangan panjang, Yayasan Universitas Semarang didirikan berdasarkan Akta Notaris R.M. Soeprapto No. 59 tanggal 4 Desember 1956 atau yang saat ini berdasarkan Turunan akta notaris No. 59 tanggal 21 Desember 1956 sebagai langkah awal didirikannya universitas di Semarang dengan nama Universitas Semarang."
                },
                {
                    "nomor": 6,
                    "tipe": "isi",
                    "fokus": "Peresmian 9 Januari 1957 & Presiden Pertama Mr. Imam Bardjo",
                    "teks": "Pada 9 Januari 1957, Universitas Semarang resmi dibuka dengan Presiden Universitas yang pertama adalah Mr. Imam Bardjo. memulai kegiatan pendidikannya sebagai wujud nyata cita-cita masyarakat untuk membangun masa depan melalui ilmu pengetahuan. Perkembangannya tidak terlepas dari dukungan dan semangat gotong royong berbagai pihak, mulai dari tokoh masyarakat, pemerintah daerah, akademisi, mahasiswa, hingga masyarakat luas yang turut menyumbangkan pemikiran, tenaga, dana, fasilitas, dan dukungan moral."
                },
                {
                    "nomor": 7,
                    "tipe": "isi",
                    "fokus": "Penganugerahan Nama Undip oleh Soekarno & Penetapan Dies Natalis",
                    "teks": "Tanggal 9 Januari 1960 menjadi babak baru dalam perjalanan sejarah tersebut. Presiden RI Ir. Soekarno mengganti nama Universitas Semarang menjadi Universitas Diponegoro. Perubahan nama Universitas Semarang menjadi Universitas Diponegoro merupakan bentuk penghargaan atas kontribusinya dalam mengembangkan pendidikan tinggi di wilayah Jawa Tengah. Penetapan tersebut diperkuat melalui Peraturan Pemerintah Nomor 7 Tahun 1961 dan Surat Keputusan Menteri Pendidikan, Pengajaran dan Kebudayaan Nomor 101247/UU tanggal 3 Desember 1960, yang berlaku sejak 15 Oktober 1957 yang kemudian ditetapkan sebagai tanggal Dies Natalis Universitas Diponegoro (UNDIP). Penetapan tanggal ini memiliki nilai historis karena bertepatan dengan peristiwa Pertempuran Lima Hari di Semarang."
                }
            ],
            "poinKunci": [
                "Cita-cita besar masyarakat Semarang dan Jawa Tengah pada dekade 1950-an untuk memiliki perguruan tinggi.",
                "Pertemuan pimpinan mahasiswa dengan Mr. Dan Sulaiman pada akhir 1956 memicu inisiatif pendirian.",
                "Empat tokoh jaksa perintis Kejaksaan Negeri Semarang: Mr. Imam Bardjo, Mr. Sudarto, Mr. Dan Sulaiman, Mr. Susanto Kartoatmodjo.",
                "Pendirian Yayasan Universitas Semarang melalui Akta Notaris No. 59 bertanggal 21 Desember 1956 (berlaku sejak 4 Desember 1956).",
                "Pembukaan resmi pada 9 Januari 1957 dipimpin Presiden Universitas pertama Mr. Imam Bardjo, S.H.",
                "Perubahan nama menjadi Universitas Diponegoro dianugerahkan langsung oleh Presiden RI Ir. Soekarno pada 9 Januari 1960.",
                "Dies Natalis resmi ditetapkan tanggal 15 Oktober yang bertepatan dengan nilai kepahlawanan Pertempuran Lima Hari di Semarang."
            ]
        },
        "aktaPendirian1956": {
            "id": "dokumen-akta-notaris-1956",
            "namaFile": "Turunan Akta Pendirian Universitas Semarang.pdf",
            "judul": "TURUNAN AKTA NOTARIS NOMOR 59 TANGGAL 21 DESEMBER 1956: JAJASAN UNIVERSITAS SEMARANG",
            "jenis": "Akta Notaris Pendirian Badan Hukum Yayasan",
            "formatAsli": "PDF Dokumen Arsip Pindai Asli (9 Halaman)",
            "notarisPembuat": "Raden Mas SOEPRAPTO (Wakil Notaris di Semarang menurut Fasal 8 UU No. 33 Tahun 1954)",
            "kantorNotarisPengesahTurunan": "SRI RATNANINGSIH HARDJOMULJO, S.H. (Notaris & PPAT Kota Semarang, Ruko Dargo Indah Plaza Blok B - 4, Telp. 024-3585959)",
            "tanggalTurunanDikeluarkan": "Selasa, 13 Desember 2022",
            "tanggalAkta": "Djumat, 21 Desember 1956",
            "tanggalMulaiBerlaku": "Selasa, 4 Desember 1956",
            "modalAwal": "Rp 100,- (seratus rupiah)",
            "paraPenghadap": [
                {
                    "nama": "Meester SOEDARTO",
                    "pekerjaan": "Djaksa di Semarang",
                    "tindakan": "Untuk diri sendiri dan sebagai kuasa lisan para pendiri lainnya."
                },
                {
                    "nama": "Meester DAN SOELEIMAN",
                    "pekerjaan": "Djaksa di Semarang",
                    "tindakan": "Untuk diri sendiri dan sebagai kuasa lisan para pendiri lainnya."
                },
                {
                    "nama": "Meester SOESANTO KARTOATMODJO",
                    "pekerjaan": "Djaksa di Semarang",
                    "tindakan": "Untuk diri sendiri dan sebagai kuasa lisan para pendiri lainnya."
                }
            ],
            "paraPemberiKuasaLisan": [
                { "nama": "Meester IMAM BARDJO", "pekerjaan": "Pengawas Kedjaksaan Djawa Tengah, bertempat tinggal di Semarang" },
                { "nama": "Meester GOENAWAN", "pekerjaan": "Hakim, bertempat tinggal di Semarang" },
                { "nama": "Meester TAN TJING HAK", "pekerjaan": "Pengatjara (Advokat), bertempat tinggal di Semarang" },
                { "nama": "Meester KOO SWAN IK", "pekerjaan": "Pengatjara (Advokat), bertempat tinggal di Semarang" },
                { "nama": "ACHMAD TJOKROKUSUMO", "pekerjaan": "Djaksa, bertempat tinggal di Semarang" }
            ],
            "saksiSaksi": [
                { "nama": "Njoman", "pekerjaan": "Pegawai kantor notaris, bertempat tinggal di Semarang" },
                { "nama": "Saminto", "pekerjaan": "Pegawai kantor notaris, bertempat tinggal di Semarang" }
            ],
            "susunanPengurusHarianPertama": {
                "ketua": "Meester SOEDARTO",
                "wakilKetua": "Meester DAN SOELEIMAN",
                "panitera": "Meester SOESANTO KARTOATMODJO",
                "bendahara": "Tuan ACHMAD TJOKROKUSUMO",
                "pembantu": [
                    "Meester IMAM BARDJO",
                    "Meester GOENAWAN",
                    "Meester TAN TJING HAK",
                    "Meester KOO SWAN IK"
                ]
            },
            "fasalAnggaranDasar": [
                {
                    "nomor": 1,
                    "fasal": "Fasal 1",
                    "subjek": "Nama, Kedudukan, Waktu dan Modal Awal",
                    "isi": "Dengan modal jang kini berdjumlah seratus rupiah (Rp. 100,-) jang telah dapat dikumpulkan guna mendirikan suatu jajasan, maka dengan ini didirikan jajasan dengan nama 'JAJASAN UNIVERSITAS SEMARANG'. Jajasan ini berkedudukan diSemarang dan didirikan untuk waktu jang tidak tertentu lamanja, serta telah dimulai pada tanggal empat December seribu sembilan ratus lima puluh enam (4-12-1956)."
                },
                {
                    "nomor": 2,
                    "fasal": "Fasal 2",
                    "subjek": "Maksud dan Tudjuan",
                    "isi": "Maksud dan tudjuan jajasan ini ialah berusaha menjelenggarakan pendidikan dan pengadjaran tinggi jang bermutu serta bermanfaat bagi masjarakat, terlepas dari aliran politik manapun djuga dengan tidak mengadakan perbedaan antara golongan-golongan penduduk, atas dasar kenasionalan jang luas, dengan djalan mengadakan universitas dan lain-lain usaha jang bersangkutan dengan tudjuan itu."
                },
                {
                    "nomor": 3,
                    "fasal": "Fasal 3",
                    "subjek": "Usaha-usaha Yayasan",
                    "isi": "Untuk mentjapai maksud dan tudjuannja, jajasan ini akan berusaha: a. Membuka universitas diSemarang dengan mula-mula mengadakan fakultas Hukum dengan djurusan perdata, pidana, tata negara dan ekonomi; b. Mendirikan gedung universitas pada waktu dan ditempat jang masih akan ditentukan kemudian; c. Mengambil langkah-langkah guna menjebarkan ilmu pengetahuan didalam kalangan masjarakat jang luas; d. Usaha-usaha lain jang dipandang perlu dan tidak bertentangan dengan Hukum."
                },
                {
                    "nomor": 4,
                    "fasal": "Fasal 4",
                    "subjek": "Modal dan Sumber Keuangan",
                    "isi": "Modal dari jajasan ini tidak tertentu djumlahnja dan didapat dari: a. Sokongan para dermawan dan lain-lainnja jang tidak mengikat baik sokongan itu berupa uang atau barang-barang; b. Penghasilan dari usaha-usaha jajasan dan pendapatan-pendapatan lain jang sah; c. Bantuan dari Pemerintah (subsidie); d. Bilamana oleh pengurus dianggap perlu dari pindjaman (obligasi)."
                },
                {
                    "nomor": 5,
                    "fasal": "Fasal 5",
                    "subjek": "Struktur Pengurus, Pelindung dan Penasehat",
                    "isi": "Jajasan ini diurus oleh sedikitnja lima orang dan terdiri atas seorang ketua, seorang wakil Ketua, seorang Panitera, seorang Bendahara dan beberapa orang pembantu. Selain pengurus, maka jajasan menurut kebutuhan dapat mempunjai djuga seorang Pelindung dan badan Penasehat jang diangkat dan diberhentikan oleh putusan rapat anggauta pengurus."
                },
                {
                    "nomor": 6,
                    "fasal": "Fasal 6",
                    "subjek": "Pengurus Pertama Kali",
                    "isi": "Untuk pertama kali bertindak sebagai anggauta pengurus para penghadap dan mereka jang diwakili oleh para penghadap."
                },
                {
                    "nomor": 7,
                    "fasal": "Fasal 7",
                    "subjek": "Lowongan dan Berhentinya Anggota Pengurus",
                    "isi": "Bilamana terdapat lowongan didalam pengurus, maka lowongan itu akan diisi oleh pengurus sendiri. Keanggautaan dari pengurus akan berhenti dengan sendirinja bilamana anggauta jang bersangkutan itu: a. meninggal dunia, b. diberhentikan atas permintaan sendiri, c. diberhentikan menurut putusan anggauta pengurus. Anggauta pengurus tidak mendapat upah."
                },
                {
                    "nomor": 8,
                    "fasal": "Fasal 8",
                    "subjek": "Pengurus Harian dan Penetapan Susunan Perdana",
                    "isi": "Pengurus memilih dari para anggautanja seorang ketua, seorang wakil Ketua, seorang Panitera, seorang Bendahara dan beberapa orang Pembantu, jang merupakan pengurus harian dari 'JAJASAN UNIVERSITAS SEMARANG'. Untuk pertama kali bertindak sebagai anggauta pengurus harian: Ketua: Penghadap Meester SOEDARTO; Wakil Ketua: Penghadap Meester SOELEIMAN; Panitera: Penghadap Meester SOESANTO KARTOATMODJO; Bendahara: Tuan ACHMAD TJOKROKUSUMO tersebut; Pembantu: Tuan-Tuan Meester IMAM BARDJO, Meester GOENAWAN, Meester TAN TJING HAK, dan Meester KOO SWAN IK tersebut."
                },
                {
                    "nomor": 9,
                    "fasal": "Fasal 9",
                    "subjek": "Kewenangan Pengurus di Dalam & Luar Pengadilan serta Anggaran Rumah Tangga",
                    "isi": "Pengurus mewakili jajasan didalam dan diluar Hukum dan dalam segala hal dan untuk segala tindakan, baik untuk melakukan segala perbuatan-milik (daden van eigendom) maupun untuk melakukan segala perbuatan-urusan (daden van beheer), sedang pengurus didalam dan diluar Hukum diwakili oleh Ketua, wakil Ketua dan Panitera, ketjuali untuk mendjual dan/atau melepas barang-barang tetap milik jajasan, dalam mana terlebih dahulu harus didapat persetudjuan dari rapat anggauta seperti tersebut dalam fasal 14 anggaran dasar ini. Pengurus berkewadjiban mendjalankan anggaran dasar ini dengan tertib dan mengawasi usaha dari jajasan, serta mengaturnja. Dengan anggaran rumah tangga maka pengurus mengatur pemberhentian para anggautanja dan soal-soal lain, jang tidak diatur dalam anggaran dasar dan membutuhkan peraturan. Pengurus pula membuat anggaran rumah tangga jang dianggapnja perlu agar semua usaha dapat berdjalan lantjar. Pengurus harian dapat mengangkat seorang pegawai atau lebih untuk mengurus pekerdjaan-pekerdjaan jang ditentukan oleh pengurus harian dengan diberi gadji."
                },
                {
                    "nomor": 10,
                    "fasal": "Fasal 10",
                    "subjek": "Kuorum dan Pengambilan Putusan Rapat",
                    "isi": "Untuk dapat mengadakan rapat atau mengambil putusan, maka dengan mengingat fasal 14 dan fasal 16 dari anggaran dasar ini diperlukan hadlirnja sedikit-sedikitnja separo dari djumlah anggauta pengurus. Semua putusan diambil dengan suara terbanjak, djika tidak terdapat suara terbanjak, maka putusan dipertangguhkan pada rapat berikutnja jang harus diadakan setjepat mungkin didalam rapat mana bila tidak terdapat suara terbanjak lagi, ketua akan memberi putusan dalam hal ini."
                },
                {
                    "nomor": 11,
                    "fasal": "Fasal 11",
                    "subjek": "Penandatanganan Dokumen & Surat Keluar",
                    "isi": "Semua surat keluar ditandatangani oleh Ketua atau wakil Ketua dan Panitera, atau mereka jang mewakili Ketua, atau wakil Ketua dan Panitera atas nama pengurus, ketjuali surat-surat jang mengenai pekerdjaan sehari-hari, jang ditandatangani oleh Panitera atau wakilnja."
                },
                {
                    "nomor": 12,
                    "fasal": "Fasal 12",
                    "subjek": "Rapat Tahunan dengan Penyokong Yayasan",
                    "isi": "Setelah suatu tahun penanggalan berachir, maka selekas mungkin pengurus harus mengadakan rapat dengan mengundang mereka jang pada waktu jajasan ini didirikan dan/atau kemudian memberi sokongan uang atau barang, jang oleh pengurus dianggap perlu untuk diundang."
                },
                {
                    "nomor": 13,
                    "fasal": "Fasal 13",
                    "subjek": "Pertanggungjawaban Tahunan Pengurus dan Keuangan",
                    "isi": "Dalam rapat itu pengurus memberikan pertanggungan djawab tentang pekerdjaannja dalam tahun jang telah lalu serta pimpinannja mengenai keuangan."
                },
                {
                    "nomor": 14,
                    "fasal": "Fasal 14",
                    "subjek": "Syarat dan Prosedur Pembubaran Yayasan",
                    "isi": "Jajasan ini akan bubar berdasarkan putusan dari pengurus, jang diambil didalam rapat jang semata-mata diadakan untuk pembubaran tersebut, sedikitnja empatbelas hari sebelumnja, sedang dalam rapat itu harus hadlir semua anggauta pengurus, dan paling sedikit dua pertiga dari djumlah hadlirin harus menjetudjui pembubaran jajasan tersebut."
                },
                {
                    "nomor": 15,
                    "fasal": "Fasal 15",
                    "subjek": "Likuidasi dan Pengalihan Sisa Kekayaan",
                    "isi": "Pada waktu pembubaran jajasan ini maka pengurus jang ada pada waktu itu berkewadjiban menjelesaikan urusan-urusan jajasan sebagai likwidateurs, sedang sisa dari kekadjaan jajasan jang terdapat harus diserahkan dengan segera kepada suatu badan atau perhimpunan jang bertudjuan sama atau mirip dengan tudjuan jajasan ini menurut putusan rapat tersebut."
                },
                {
                    "nomor": 16,
                    "fasal": "Fasal 16",
                    "subjek": "Perubahan Anggaran Dasar",
                    "isi": "Untuk mengadakan parobahan-perobahan anggaran dasar diperlukan putusan seperti dalam fasal 10 asal rapat jang diadakan semata-mata untuk itu dihadliri oleh sedikitnja dua pertiga dari djumlah anggauta pengurus."
                },
                {
                    "nomor": 17,
                    "fasal": "Fasal 17",
                    "subjek": "Kewenangan Tertinggi atas Hal yang Belum Diatur",
                    "isi": "Mengenai hal-hal jang tidak diatur atau tidak tjukup diaturnja dalam anggaran dasar ini, maka pengurus memberi putusan dalam tingkat tertinggi."
                }
            ],
            "transkripAutentikLengkap": "KANTOR NOTARIS DAN PEJABAT PEMBUAT AKTA TANAH\nSRI RATNANINGSIH HARDJOMULJO, S.H.\nRUKO DARGO INDAH PLAZA BLOK B - 4, TELP. 024-3585959, SEMARANG\nTURUNAN AKTA NOTARIS NOMOR 59 TANGGAL 21 DESEMBER 1956: JAJASAN\n\nPembukaan Akta:\nPada hari ini, Djumat tanggal duapuluh satu December seribu sembilanratus limapuluh enam (21-12-1956).\nMenghadap dimuka saja, Raden Mas SOEPRAPTO, menurut fasal 8 Undang-Undang nomer 33 tahun seribu sembilan ratus limapuluh empat wakil Notaris diSemarang, dihadliri oleh saksi-saksi jang saja, notaris, kenal dan akan disebut dibawah:\n1. Tuan Meester SOEDARTO,\n2. Tuan Meester DAN SOELEIMAN,\n3. Tuan Meester SOESANTO KARTOATMODJO,\nketiga-tiganja Djaksa, bertempat tinggal diSemarang, didalam hal ini menurut keterangan mereka, ketiga-tiganja bertindak:\na. Untuk diri sendiri,\nb. Sebagai kuasa lisan dari- dan demikian itu untuk dan atas nama- serta bilamana perlu mendjamin kepentingannja Tuan-Tuan:\n   1. Meester IMAM BARDJO, pengawas Kedjaksaan Djawa Tengah,\n   2. Meester GOENAWAN, hakim,\n   3. Meester TAN TJING HAK, pengatjara,\n   4. Meester KOO SWAN IK, pengatjara,\n   5. ACHMAD TJOKROKUSUMO, Djaksa,\nkesemuanja bertempat tinggal diSemarang.\n\nPara penghadap jang saja, notaris, telah kenal, untuk diri sendiri dan didalam kedudukannja sebagaimana tersebut diatas, menerangkan dengan ini mendirikan suatu jajasan dengan peraturan dan perdjandjian sebagaimana tercantum dalam Fasal 1 sampai Fasal 17 anggaran dasar.\n\nPenutup Akta:\nDari keterangan-keterangan para penghadap dibuatlah akte ini.\nDibuat dan ditandatangani diSemarang, pada hari dan tanggal tersebut diatas, dimuka Tuan-Tuan Njoman dan Saminto, kedua-duanya pegawai kantor notaris, bertempat tinggal diSemarang, sebagai saksi.\nSetelah dibatjakan oleh saja, notaris, kepada para penghadap dan saksi-saksi, maka akte ini lantas ditandatangani oleh para penghadap, saksi-saksi dan saja, notaris.\nDibuat dengan pakai tiga renvoys, dua tambahan, tidak Pakai tjoretan.\n\nPengesahan Turunan Resmi:\nDikeluarkan sebagai turunan yang sama bunyinya oleh saya, SRI RATNANINGSIH HARDJOMULJO, Sarjana Hukum, Notaris di Kota Semarang sebagai penyimpan yang sah dari asli sahih akta ini, pada hari Selasa, tigabelas Desember dua ribu duapuluh dua (13-12-2022).\nNotaris di Semarang, ttd & cap resmi: SRI RATNANINGSIH HARDJOMULJO, SH."
        },
        "skMendikbud1960": {
            "id": "dokumen-sk-mendikbud-1960",
            "namaFile": "SK Menteri Pendidikan, Pengajaran dan Kebudayaan No 101247  ttg Penegerian Universitas Diponegoro.pdf",
            "nomor": "101247/UU",
            "judul": "SURAT KEPUTUSAN MENTERI PENDIDIKAN, PENGAJARAN DAN KEBUDAYAAN REPUBLIK INDONESIA NO. 101247/UU",
            "jenis": "Surat Keputusan Menteri (Penegerian Perguruan Tinggi)",
            "formatAsli": "PDF Arsip Ketikan Asli (3 Halaman)",
            "tempatTanggalDitetapkan": "Jakarta, 3 Desember 1960",
            "penandatangan": "Sekretaris Jenderal Departemen PP dan K a.n.b. Menteri: Mr. SOEPARPO",
            "menimbang": [
                "1. bahwa dalam rangka perluasan dan perkembangan Perguruan tinggi pada umumnya perlu menambah jumlah universitas negeri yang telah ada, khususnya di Semarang;",
                "2. bahwa persiapan ke arah itu telah dijalankan oleh suatu Panitia Persiapan Penegerian Universitas Diponegoro;",
                "3. bahwa sambil menunggu diundangkannya Peraturan Pemerintah tentang pendirian Universitas tersebut perlu menetapkan keputusan sementara tentang penegerian Universitas Diponegoro di Semarang."
            ],
            "mengingat": [
                "1. Pasal 31 dan pasal II Aturan Peralihan, Undang-Undang Dasar 1945;",
                "2. Undang-Undang Darurat No. 7 tahun 1950, tentang Perguruan Tinggi;",
                "3. Peraturan Pemerintah No. 37 tahun 1950 dengan segala perubahannya, tentang Universitas Negeri Gadjah Mada;",
                "4. Ordonansi Pengajaran Tinggi tahun 1946 (S. 1947-47), yang telah berulang-ulang diubah dan ditambah, terakhir dengan Ordonansi 1949 (S. 1949-369);",
                "5. Keputusan Menteri Pendidikan, Pengajaran dan Kebudayaan tanggal 16 Juni 1960, No. 49691/UU, tentang panitya persiapan penegerian Universitas Diponegoro di Semarang."
            ],
            "diktumMemutuskan": {
                "preambule": "Sambil menunggu diundangkannya Peraturan Pemerintah tentang pendirian Universitas Diponegoro di Semarang.",
                "diktumPertama": {
                    "poinA": "Menegerikan Universitas Diponegoro di Semarang dari Yayasan Universitas Diponegoro, menjadi 'UNIVERSITAS DIPONEGORO' yang berkedudukan di Semarang;",
                    "poinB": "Untuk pertama kali Universitas Diponegoro tersebut di atas terdiri atas: 1. Fakultas Hukum, 2. Fakultas Ekonomi, 3. Fakultas Teknik, dan 4. Fakultas Keguruan dan Ilmu Pendidikan."
                },
                "diktumKedua": "Penyelenggaraan dan pelaksanaan lebih lanjut dari keputusan ini, akan diatur lebih lanjut.",
                "diktumKetiga": "Keputusan ini mulai berlaku pada hari ditetapkan, dan berlaku surut terhitung mulai dari tanggal 15 Oktober 1960 dengan ketentuan bahwa tanggal tersebut merupakan 'HARI LAHIR' (DIES NATALIS) Universitas Diponegoro."
            },
            "daftarSalinan": [
                "1. Menteri Pertama",
                "2. Sekretaris Negara",
                "3. Kabinet Perdana Menteri",
                "4. Semua Departemen",
                "5. Thesaurir Jenderal Dept. Keuangan",
                "6. Djk Bogor dan Perwk. di Yogyakarta",
                "7. Jwt. Perbendaharaan Negara dan Kaw2 Neg.",
                "8. Semua Kant. Pusat Perbendaharaan Negara",
                "9. Kas Negara di Semarang",
                "10. Gub. KDH Semarang",
                "11. Kom. Pol. Neg Jawa Tengah",
                "12. DPRD Jawa Tengah",
                "13. Pengawas Kejaksaan Jawa Tengah",
                "14. Kodam VII Jawa Tengah",
                "15. Semua Universitas Negeri",
                "16. Dir. Pend. Tinggi Dep. P.P. dan K.",
                "17. Biro U.U. Dep. P.P. dan K.",
                "18. Bag. Ur. Keuangan Dep. P.P. dan K."
            ],
            "poinKunci": [
                "Status hukum penegerian resmi Undip dari perguruan tinggi swasta yayasan menjadi Universitas Negeri.",
                "Menetapkan empat fakultas perintis: FH, FE, FT, FKIP.",
                "Menetapkan tanggal 15 Oktober sebagai Hari Lahir (Dies Natalis) resmi dengan asas daya surut."
            ]
        },
        "ppNo7Tahun1961": {
            "id": "dokumen-pp-7-1961",
            "namaFile": "Peraturan Pemerintah No.7 Tahun 1961-Pendirian Universitas Diponegoro.pdf",
            "nomor": "Peraturan Pemerintah Nomor 7 Tahun 1961",
            "judul": "PERATURAN PEMERINTAH NOMOR 7 TAHUN 1961 TENTANG PENDIRIAN UNIVERSITAS DIPONEGORO",
            "jenis": "Peraturan Pemerintah Republik Indonesia",
            "formatAsli": "PDF Arsip Lembaran Negara (2 Halaman)",
            "lembaranNegara": "Lembaran Negara Republik Indonesia Tahun 1961 Nomor 25",
            "tempatTanggalDitetapkan": "Jakarta, 23 Maret 1961",
            "ditetapkanOleh": "Presiden Republik Indonesia SUKARNO",
            "tempatTanggalDiundangkan": "Jakarta, 23 Maret 1961",
            "diundangkanOleh": "Sekretaris Negara MOHD. ICHSAN",
            "menimbang": "bahwa berhubung dengan kebutuhan akan tenaga ahli yang berpendidikan tinggi dalam pembangunan nasional semesta, dipandang perlu mendirikan suatu universitas negeri di Semarang;",
            "mengingat": "Pasal 5 ayat (2) Undang-Undang Dasar 1945 dan Undang-Undang Darurat No. 7 Tahun 1950 (Lembaran Negara Tahun 1950 No. 8);",
            "pasalPasal": [
                {
                    "nomor": 1,
                    "pasal": "Pasal 1",
                    "isi": [
                        "(1) Mulai tanggal 15 Oktober 1960 di Semarang didirikan suatu universitas negeri dengan nama 'Universitas Diponegoro'.",
                        "(2) Universitas Diponegoro berkedudukan di Semarang."
                    ]
                },
                {
                    "nomor": 2,
                    "pasal": "Pasal 2",
                    "isi": [
                        "Universitas Diponegoro pada awal pendiriannya terdiri atas fakultas-fakultas: 1. Fakultas Hukum; 2. Fakultas Ekonomi; 3. Fakultas Teknik; 4. Fakultas Keguruan dan Ilmu Pendidikan."
                    ]
                },
                {
                    "nomor": 3,
                    "pasal": "Pasal 3",
                    "isi": [
                        "Hal-hal yang mengenai penyelenggaraan, susunan, tata tertib, dan pengurusan universitas serta fakultas-fakultasnya diatur oleh Menteri Pendidikan, Pengajaran dan Kebudayaan."
                    ]
                },
                {
                    "nomor": 4,
                    "pasal": "Pasal 4",
                    "isi": [
                        "Peraturan Pemerintah ini mulai berlaku pada hari diundangkan dan mempunyai daya surut sampai pada tanggal 15 Oktober 1960."
                    ]
                }
            ],
            "perintahPengundangan": "Agar supaya setiap orang dapat mengetahuinya, memerintahkan pengundangan Peraturan Pemerintah ini dengan penempatan dalam Lembaran Negara Republik Indonesia.",
            "poinKunci": [
                "Payung hukum tertinggi pendirian Universitas Diponegoro tingkat Peraturan Pemerintah yang diteken langsung Presiden Soekarno.",
                "Diundangkan dalam Lembaran Negara Tahun 1961 No. 25 oleh Sekretaris Negara Mohd. Ichsan.",
                "Mempertegas keabsahan nama Universitas Diponegoro dan berkedudukan di Semarang.",
                "Memiliki daya surut (retroaktif) berlaku sejak 15 Oktober 1960."
            ]
        }
    }
}

def main():
    root_dir = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
    assets_dir = os.path.join(root_dir, 'src', 'assets', 'Data-Dukung-Diorama-Arsip-UNDIP')
    public_dir = os.path.join(root_dir, 'public', 'data')

    os.makedirs(assets_dir, exist_ok=True)
    os.makedirs(public_dir, exist_ok=True)

    target_files = [
        os.path.join(assets_dir, 'data-pendukung-diorama-undip.json'),
        os.path.join(assets_dir, 'data.json'),
        os.path.join(public_dir, 'data-pendukung-diorama-undip.json'),
    ]

    for p in target_files:
        with open(p, 'w', encoding='utf-8') as f:
            json.dump(data, f, ensure_ascii=False, indent=2)
        print(f"Generated: {p} ({os.path.getsize(p):,} bytes)")

if __name__ == '__main__':
    main()
