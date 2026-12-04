import dioramaDataJson from './data.json'

export interface DokumenParagraf {
  nomor: number
  tipe: 'judul' | 'subjudul' | 'isi'
  fokus?: string
  teks: string
}

export interface FasalAnggaranDasar {
  nomor: number
  fasal: string
  subjek: string
  isi: string
}

export interface PerintisJaksa {
  nama: string
  jabatan1956: string
  peranSejarah: string
}

export interface FakultasPerintis {
  id: string
  nama: string
  tahun: string
  jurusanAwal: string[]
  keterangan: string
}

export interface DioramaUndipData {
  metadata: {
    title: string
    subtitle: string
    folder: string
    versi: string
    format: string
    totalDokumen: number
    tanggalDibuat: string
    deskripsi: string
  }
  ringkasanSejarah: {
    namaAwal: string
    namaResmi: string
    akronim: string
    kedudukan: string
    kronologiUtama: Record<string, string>
    empatJaksaPerintis: PerintisJaksa[]
    dewanPengurusYayasan1956: {
      ketua: string
      wakilKetua: string
      panitera: string
      bendahara: string
      pembantu: string[]
    }
    empatFakultasPerintisAwal: FakultasPerintis[]
    maknaDiesNatalis15Oktober: string
  }
  dokumen: {
    narasiSejarah: {
      id: string
      namaFile: string
      judul: string
      jenis: string
      formatAsli: string
      totalParagraf: number
      paragraf: DokumenParagraf[]
      poinKunci: string[]
    }
    aktaPendirian1956: {
      id: string
      namaFile: string
      judul: string
      jenis: string
      formatAsli: string
      notarisPembuat: string
      kantorNotarisPengesahTurunan: string
      tanggalTurunanDikeluarkan: string
      tanggalAkta: string
      tanggalMulaiBerlaku: string
      modalAwal: string
      paraPenghadap: Array<{ nama: string; pekerjaan: string; tindakan: string }>
      paraPemberiKuasaLisan: Array<{ nama: string; pekerjaan: string }>
      saksiSaksi: Array<{ nama: string; pekerjaan: string }>
      susunanPengurusHarianPertama: {
        ketua: string
        wakilKetua: string
        panitera: string
        bendahara: string
        pembantu: string[]
      }
      fasalAnggaranDasar: FasalAnggaranDasar[]
      transkripAutentikLengkap: string
    }
    skMendikbud1960: {
      id: string
      namaFile: string
      nomor: string
      judul: string
      jenis: string
      formatAsli: string
      tempatTanggalDitetapkan: string
      penandatangan: string
      menimbang: string[]
      mengingat: string[]
      diktumMemutuskan: {
        preambule: string
        diktumPertama: {
          poinA: string
          poinB: string
        }
        diktumKedua: string
        diktumKetiga: string
      }
      daftarSalinan: string[]
      poinKunci: string[]
    }
    ppNo7Tahun1961: {
      id: string
      namaFile: string
      nomor: string
      judul: string
      jenis: string
      formatAsli: string
      lembaranNegara: string
      tempatTanggalDitetapkan: string
      ditetapkanOleh: string
      tempatTanggalDiundangkan: string
      diundangkanOleh: string
      menimbang: string
      mengingat: string
      pasalPasal: Array<{
        nomor: number
        pasal: string
        isi: string[]
      }>
      perintahPengundangan: string
      poinKunci: string[]
    }
  }
}

export const dioramaUndipData: DioramaUndipData = dioramaDataJson as DioramaUndipData

export const narasiSejarah = dioramaUndipData.dokumen.narasiSejarah
export const aktaPendirian1956 = dioramaUndipData.dokumen.aktaPendirian1956
export const skMendikbud1960 = dioramaUndipData.dokumen.skMendikbud1960
export const ppNo7Tahun1961 = dioramaUndipData.dokumen.ppNo7Tahun1961

export default dioramaUndipData
