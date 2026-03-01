
export const ADMIN_PASS = "brigif4dr";

export const SATUAN_LIST = [
  "Denma Brigif 4/DR",
  "Yonif 405/SK",
  "Yonif 406/CK",
  "Yonif 407/PK",
  "Yonif TP 838/PW",
  "Yonif TP 888/SS"
];

export const PANGKAT_LIST = [
  "Prada", "Pratu", "Praka", "Kopda", "Koptu", 
  "Serda", "Sertu", "Serka", "Serma", 
  "Letda", "Lettu", "Kapten", "Mayor", "Letkol"
];

export const PERKARA_LIST = [
  "Asusila", "THTI", "Desersi", "Narkoba", 
  "Judi Online", "Penganiayaan", "Lalu Lintas", "Lain-lain"
];

export const TINDAKAN_LIST = [
  "Usul Schorsing",
  "Usul Pencabutan Schorsing",
  "Usul PDTH",
  "Usul Desersi",
  "Tahanan Satuan",
  "Tahanan Pom",
  "Sidang",
  "Tahanan Cimahi",
  "Usul Lapbangpri"
];

export const TINDAKAN_DESCRIPTIONS: Record<string, string> = {
  "Usul Schorsing": "Usulan pemberhentian sementara dari jabatan/tugas selama proses hukum.",
  "Usul Pencabutan Schorsing": "Usulan pengembalian hak jabatan setelah masa schorsing selesai.",
  "Usul PDTH": "Usulan Pemberhentian Dengan Tidak Hormat dari dinas militer.",
  "Usul Desersi": "Usulan penetapan status desersi bagi personel yang meninggalkan tugas tanpa izin.",
  "Tahanan Satuan": "Personel sedang menjalani masa penahanan di sel tahanan satuan.",
  "Tahanan Pom": "Personel sedang dititipkan di sel tahanan Polisi Militer.",
  "Sidang": "Berkas perkara sedang dalam proses persidangan di Pengadilan Militer.",
  "Tahanan Cimahi": "Personel menjalani penahanan di Lembaga Pemasyarakatan Militer (Masmil) Cimahi.",
  "Usul Lapbangpri": "Usulan Laporan Pengembangan Pribadi sebagai bahan evaluasi pimpinan."
};

export const UNIT_LOGO = "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjYjSsZVtaywJ8A2lDDkvRk4_Z4wQHx87JYBSyvT1MnGXAR95LX4WNuBr-PLFHv-PaZ2OKKQ-RHizYBS4ywaO3FaWT0EZNvxTy_xybMaK0PG4epPl2Q9ha2HRQSqCpWVo9KDAm9OvAv1roi27T6UsdxetgwJY9qGntSW_fE-IyaIpZ_ur5IZT_48Aq7af26/s200/LOGO_BRIGIF_4.png";

export const THEME_CONFIGS = {
  jungle: {
    gradient: 'linear-gradient(135deg, #2d3a2a 0%, #1a2418 100%)',
    accent: '#22c55e',
    light: '#dcfce7',
    dark: '#166534',
    name: 'Jungle (Army)'
  },
  midnight: {
    gradient: 'linear-gradient(135deg, #1e293b 0%, #0f172a 100%)',
    accent: '#3b82f6',
    light: '#dbeafe',
    dark: '#1e40af',
    name: 'Midnight (Navy)'
  },
  maroon: {
    gradient: 'linear-gradient(135deg, #450a0a 0%, #180404 100%)',
    accent: '#ef4444',
    light: '#fee2e2',
    dark: '#991b1b',
    name: 'Maroon (Elite)'
  },
  stealth: {
    gradient: 'linear-gradient(135deg, #27272a 0%, #09090b 100%)',
    accent: '#71717a',
    light: '#f4f4f5',
    dark: '#18181b',
    name: 'Stealth (Modern)'
  }
};
