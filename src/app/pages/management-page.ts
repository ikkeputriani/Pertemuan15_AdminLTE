import { Component, computed, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { map } from 'rxjs';

interface PageDefinition {
  title: string;
  description: string;
  icon: string;
  columns: string[];
  records: string[][];
  action: string;
}

const PAGE_DEFINITIONS: Record<string, PageDefinition> = {
  pengguna: {
    title: 'Data Pengguna',
    description: 'Kelola akun, peran, dan status pengguna aplikasi.',
    icon: 'fas fa-users',
    columns: ['NAMA PENGGUNA', 'EMAIL', 'PERAN', 'STATUS'],
    records: [
      ['Dimas Aditya', 'dimas@example.com', 'Administrator', 'Aktif'],
      ['Rina Amelia', 'rina@example.com', 'Editor', 'Aktif'],
      ['Budi Pratama', 'budi@example.com', 'Pengguna', 'Aktif'],
      ['Siti Nurfadila', 'siti@example.com', 'Pengguna', 'Nonaktif'],
    ],
    action: 'Tambah pengguna',
  },
  produk: {
    title: 'Data Produk',
    description: 'Kelola daftar produk dan informasi yang ditampilkan.',
    icon: 'fas fa-box-open',
    columns: ['NAMA PRODUK', 'KATEGORI', 'HARGA', 'STATUS'],
    records: [
      ['Paket Basic', 'Langganan', 'Rp 250.000', 'Aktif'],
      ['Paket Premium', 'Langganan', 'Rp 850.000', 'Aktif'],
      ['Konsultasi Pro', 'Layanan', 'Rp 1.200.000', 'Aktif'],
      ['Paket Starter', 'Langganan', 'Rp 150.000', 'Draft'],
    ],
    action: 'Tambah produk',
  },
  kategori: {
    title: 'Kategori',
    description: 'Kelompokkan produk agar data lebih teratur.',
    icon: 'fas fa-tags',
    columns: ['NAMA KATEGORI', 'DESKRIPSI', 'JUMLAH PRODUK', 'STATUS'],
    records: [
      ['Langganan', 'Paket berlangganan bulanan dan tahunan', '12 produk', 'Aktif'],
      ['Layanan', 'Layanan konsultasi dan dukungan', '8 produk', 'Aktif'],
      ['Aksesoris', 'Produk tambahan', '5 produk', 'Aktif'],
      ['Lainnya', 'Produk kategori lain', '2 produk', 'Nonaktif'],
    ],
    action: 'Tambah kategori',
  },
  transactions: {
    title: 'Transaksi',
    description: 'Pantau transaksi dan status pembayaran.',
    icon: 'fas fa-receipt',
    columns: ['ID TRANSAKSI', 'PELANGGAN', 'TANGGAL', 'JUMLAH', 'STATUS'],
    records: [
      ['#TRX-2408', 'Dimas Aditya', '12 Jul 2025', 'Rp 1.250.000', 'Selesai'],
      ['#TRX-2407', 'Rina Amelia', '12 Jul 2025', 'Rp 850.000', 'Selesai'],
      ['#TRX-2406', 'Budi Pratama', '11 Jul 2025', 'Rp 2.400.000', 'Menunggu'],
      ['#TRX-2405', 'Siti Nurfadila', '11 Jul 2025', 'Rp 475.000', 'Selesai'],
    ],
    action: 'Buat transaksi',
  },
  reports: {
    title: 'Laporan',
    description: 'Ringkasan laporan aktivitas dan performa aplikasi.',
    icon: 'fas fa-chart-bar',
    columns: ['NAMA LAPORAN', 'PERIODE', 'DIBUAT OLEH', 'STATUS'],
    records: [
      ['Ringkasan transaksi', 'Juli 2025', 'Administrator', 'Tersedia'],
      ['Pengguna aktif', 'Juli 2025', 'Administrator', 'Tersedia'],
      ['Performa produk', 'Juni 2025', 'Administrator', 'Tersedia'],
      ['Rekap kategori', 'Juni 2025', 'Administrator', 'Tersedia'],
    ],
    action: 'Buat laporan',
  },
  settings: {
    title: 'Pengaturan',
    description: 'Kelola preferensi dan informasi dasar aplikasi.',
    icon: 'fas fa-cog',
    columns: ['PENGATURAN', 'KETERANGAN', 'NILAI', 'STATUS'],
    records: [
      ['Nama aplikasi', 'Nama yang tampil di navigasi', 'PanelKita', 'Aktif'],
      ['Zona waktu', 'Zona waktu laporan', 'Asia/Jakarta', 'Aktif'],
      ['Notifikasi email', 'Kirim ringkasan ke admin', 'Diaktifkan', 'Aktif'],
      ['Mode pemeliharaan', 'Batasi akses pengguna', 'Nonaktif', 'Nonaktif'],
    ],
    action: 'Simpan pengaturan',
  },
};

function isPageKey(value: unknown): value is keyof typeof PAGE_DEFINITIONS {
  return typeof value === 'string' && Object.hasOwn(PAGE_DEFINITIONS, value);
}

@Component({
  selector: 'app-management-page',
  imports: [RouterLink],
  template: `
    <section class="content-header">
      <div class="container-fluid">
        <div class="page-heading">
          <div>
            <p class="eyebrow">MANAJEMEN APLIKASI</p>
            <h1>
              <i class="{{ page().icon }} page-heading-icon" aria-hidden="true"></i
              >{{ page().title }}
            </h1>
            <p class="page-subtitle">{{ page().description }}</p>
          </div>
          <button class="btn btn-primary btn-create" type="button">
            <i class="fas fa-plus mr-2" aria-hidden="true"></i>{{ page().action }}
          </button>
        </div>
      </div>
    </section>

    <section class="content">
      <div class="container-fluid">
        <div class="card dashboard-card management-card">
          <div class="card-header">
            <div>
              <h3 class="card-title">Daftar {{ page().title }}</h3>
              <p class="card-subtitle">{{ page().records.length }} data ditampilkan</p>
            </div>
            <div class="management-tools">
              <label class="table-search">
                <i class="fas fa-search" aria-hidden="true"></i>
                <input type="search" placeholder="Cari data..." aria-label="Cari data" />
              </label>
              <button class="btn btn-light btn-filter" type="button">
                <i class="fas fa-filter mr-1" aria-hidden="true"></i> Filter
              </button>
            </div>
          </div>
          <div class="card-body p-0 table-responsive">
            <table class="table table-hover dashboard-table mb-0">
              <thead>
                <tr>
                  @for (column of page().columns; track column) {
                    <th>{{ column }}</th>
                  }
                  <th class="text-right">AKSI</th>
                </tr>
              </thead>
              <tbody>
                @for (record of page().records; track $index) {
                  <tr>
                    @for (cell of record; track $index) {
                      <td>
                        @if (
                          $last &&
                          (cell === 'Aktif' ||
                            cell === 'Nonaktif' ||
                            cell === 'Selesai' ||
                            cell === 'Menunggu' ||
                            cell === 'Tersedia' ||
                            cell === 'Draft')
                        ) {
                          <span
                            class="status-badge"
                            [class.status-success]="
                              cell === 'Aktif' || cell === 'Selesai' || cell === 'Tersedia'
                            "
                            [class.status-pending]="cell === 'Menunggu' || cell === 'Draft'"
                            [class.status-inactive]="cell === 'Nonaktif'"
                            >{{ cell }}</span
                          >
                        } @else {
                          <span [class.transaction-id]="cell.startsWith('#TRX-')">{{ cell }}</span>
                        }
                      </td>
                    }
                    <td class="text-right">
                      <button
                        class="btn btn-tool action-button"
                        type="button"
                        aria-label="Edit data"
                      >
                        <i class="fas fa-pen" aria-hidden="true"></i>
                      </button>
                      <button
                        class="btn btn-tool action-button action-delete"
                        type="button"
                        aria-label="Hapus data"
                      >
                        <i class="far fa-trash-alt" aria-hidden="true"></i>
                      </button>
                    </td>
                  </tr>
                } @empty {
                  <tr>
                    <td class="empty-state" [attr.colspan]="page().columns.length + 1">
                      Belum ada data untuk ditampilkan.
                    </td>
                  </tr>
                }
              </tbody>
            </table>
          </div>
          <div class="card-footer management-footer">
            <span
              >Menampilkan 1–{{ page().records.length }} dari {{ page().records.length }} data</span
            >
            <div class="pagination-controls">
              <button class="btn btn-light btn-sm" type="button" disabled>Sebelumnya</button>
              <button class="btn btn-primary btn-sm" type="button">1</button>
              <button class="btn btn-light btn-sm" type="button" disabled>Berikutnya</button>
            </div>
          </div>
        </div>
        <a class="back-link" routerLink="/"
          ><i class="fas fa-arrow-left mr-2" aria-hidden="true"></i>Kembali ke dashboard</a
        >
      </div>
    </section>
  `,
})
export class ManagementPage {
  private readonly route = inject(ActivatedRoute);

  private readonly pageKey = toSignal(
    this.route.paramMap.pipe(
      map((params) => {
        const key = params.get('jenis');
        if (!isPageKey(key)) {
          throw new Error(`Jenis data master tidak dikenal: ${key ?? '(kosong)'}`);
        }
        return key;
      }),
    ),
    { initialValue: 'pengguna' },
  );

  private readonly routeData = toSignal(this.route.data, {
    initialValue: this.route.snapshot.data,
  });

  protected readonly page = computed(() => {
    const key = this.routeData()['pageKey'];
    if (key !== undefined) {
      if (!isPageKey(key)) {
        throw new Error(`Konfigurasi halaman tidak dikenal: ${String(key)}`);
      }
      return PAGE_DEFINITIONS[key];
    }
    return PAGE_DEFINITIONS[this.pageKey()];
  });
}
