
export type UserRole = 'admin' | 'viewer';

export type AppTheme = 'jungle' | 'midnight' | 'maroon' | 'stealth';

export interface ViolationRecord {
  id: string;
  satuan: string;
  perkara: string;
  nama: string;
  pangkat: string;
  nrp: string;
  jabatan: string;
  tanggal: string;
  status: 'Selesai' | 'Proses Hukum';
  ketTindakan?: string;
  kronologis: string;
  history?: {
    timestamp: string;
    changes: Partial<ViolationRecord>;
  }[];
}

export enum ViewType {
  DASHBOARD = 'beranda',
  DATABASE = 'daftar',
  INPUT = 'input',
  AI = 'ai',
  SETTINGS = 'pengaturan'
}

export interface AppSettings {
  dashboard: {
    showSummaryTable: boolean;
    showCharts: boolean;
    showUnitCards: boolean;
  };
  database: {
    allowDeleteAll: boolean; // if false, only 'Selesai' can be deleted
    showNrp: boolean;
    showJabatan: boolean;
  };
  general: {
    compactMode: boolean;
    animationsEnabled: boolean;
    theme: AppTheme;
  };
}
