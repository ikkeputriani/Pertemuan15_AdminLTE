import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-dashboard-page',
  imports: [RouterLink],
  template: `
    <section class="content-header">
      <div class="container-fluid">
        <div class="page-heading">
          <div>
            <p class="eyebrow">RINGKASAN HARI INI</p>
            <h1>Dashboard</h1>
            <p class="page-subtitle">
              Selamat datang kembali. Berikut ringkasan aktivitas aplikasi Anda.
            </p>
          </div>
          <button class="btn btn-primary btn-create" type="button">
            <i class="fas fa-plus mr-2" aria-hidden="true"></i>
            Buat laporan
          </button>
        </div>
      </div>
    </section>

    <section class="content">
      <div class="container-fluid">
        <div class="row">
          <div class="col-xl-3 col-sm-6">
            <div class="info-box dashboard-stat stat-blue">
              <span class="info-box-icon"><i class="fas fa-users" aria-hidden="true"></i></span>
              <div class="info-box-content">
                <span class="info-box-text">Total pengguna</span>
                <span class="info-box-number">1.284</span>
                <span class="stat-trend"
                  ><i class="fas fa-arrow-up" aria-hidden="true"></i> 12,8% bulan ini</span
                >
              </div>
            </div>
          </div>
          <div class="col-xl-3 col-sm-6">
            <div class="info-box dashboard-stat stat-violet">
              <span class="info-box-icon"><i class="fas fa-box-open" aria-hidden="true"></i></span>
              <div class="info-box-content">
                <span class="info-box-text">Produk aktif</span>
                <span class="info-box-number">356</span>
                <span class="stat-trend"
                  ><i class="fas fa-arrow-up" aria-hidden="true"></i> 8 produk baru</span
                >
              </div>
            </div>
          </div>
          <div class="col-xl-3 col-sm-6">
            <div class="info-box dashboard-stat stat-amber">
              <span class="info-box-icon"><i class="fas fa-receipt" aria-hidden="true"></i></span>
              <div class="info-box-content">
                <span class="info-box-text">Transaksi hari ini</span>
                <span class="info-box-number">48</span>
                <span class="stat-trend"
                  ><i class="fas fa-arrow-up" aria-hidden="true"></i> 6,4% dari kemarin</span
                >
              </div>
            </div>
          </div>
          <div class="col-xl-3 col-sm-6">
            <div class="info-box dashboard-stat stat-green">
              <span class="info-box-icon"><i class="fas fa-wallet" aria-hidden="true"></i></span>
              <div class="info-box-content">
                <span class="info-box-text">Pendapatan bulan ini</span>
                <span class="info-box-number">Rp 24,8 jt</span>
                <span class="stat-trend"
                  ><i class="fas fa-arrow-up" aria-hidden="true"></i> 15,2% dari bulan lalu</span
                >
              </div>
            </div>
          </div>
        </div>

        <div class="row">
          <div class="col-lg-8">
            <div class="card dashboard-card chart-card">
              <div class="card-header">
                <div>
                  <h3 class="card-title">Ikhtisar aktivitas</h3>
                  <p class="card-subtitle">Perbandingan transaksi dan pengguna baru</p>
                </div>
                <button class="btn btn-tool" type="button" aria-label="Opsi grafik">
                  <i class="fas fa-ellipsis-v" aria-hidden="true"></i>
                </button>
              </div>
              <div class="card-body">
                <div class="chart-legend">
                  <span><i class="legend-dot dot-blue"></i> Transaksi</span>
                  <span><i class="legend-dot dot-mint"></i> Pengguna baru</span>
                  <span class="chart-period">7 bulan terakhir</span>
                </div>
                <div
                  class="chart-area"
                  role="img"
                  aria-label="Grafik transaksi dan pengguna baru dari Januari sampai Juli"
                >
                  <div class="chart-y-labels">
                    <span>200</span><span>150</span><span>100</span><span>50</span><span>0</span>
                  </div>
                  <div class="chart-plot">
                    <div class="chart-grid">
                      <span></span><span></span><span></span><span></span><span></span>
                    </div>
                    <div class="chart-bars">
                      <div class="month-bars">
                        <i style="--height: 38%"></i><i style="--height: 22%"></i><small>Jan</small>
                      </div>
                      <div class="month-bars">
                        <i style="--height: 49%"></i><i style="--height: 31%"></i><small>Feb</small>
                      </div>
                      <div class="month-bars">
                        <i style="--height: 43%"></i><i style="--height: 28%"></i><small>Mar</small>
                      </div>
                      <div class="month-bars">
                        <i style="--height: 66%"></i><i style="--height: 40%"></i><small>Apr</small>
                      </div>
                      <div class="month-bars">
                        <i style="--height: 58%"></i><i style="--height: 35%"></i><small>Mei</small>
                      </div>
                      <div class="month-bars">
                        <i style="--height: 79%"></i><i style="--height: 51%"></i><small>Jun</small>
                      </div>
                      <div class="month-bars">
                        <i style="--height: 92%"></i><i style="--height: 66%"></i><small>Jul</small>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div class="col-lg-4">
            <div class="card dashboard-card activity-card">
              <div class="card-header">
                <div>
                  <h3 class="card-title">Aktivitas terbaru</h3>
                  <p class="card-subtitle">Pembaruan dari aplikasi</p>
                </div>
                <button class="btn btn-tool" type="button" aria-label="Opsi aktivitas">
                  <i class="fas fa-ellipsis-v" aria-hidden="true"></i>
                </button>
              </div>
              <div class="card-body">
                <div class="activity-item">
                  <span class="activity-icon activity-purple"
                    ><i class="fas fa-user-plus" aria-hidden="true"></i
                  ></span>
                  <div>
                    <p><strong>Pengguna baru</strong> ditambahkan</p>
                    <small>Rina Amelia · 5 menit lalu</small>
                  </div>
                </div>
                <div class="activity-item">
                  <span class="activity-icon activity-blue"
                    ><i class="fas fa-box" aria-hidden="true"></i
                  ></span>
                  <div>
                    <p>Produk <strong>“Paket Premium”</strong> diperbarui</p>
                    <small>oleh Admin · 24 menit lalu</small>
                  </div>
                </div>
                <div class="activity-item">
                  <span class="activity-icon activity-green"
                    ><i class="fas fa-check" aria-hidden="true"></i
                  ></span>
                  <div>
                    <p>Transaksi <strong>#TRX-2407</strong> selesai</p>
                    <small>Rp 850.000 · 1 jam lalu</small>
                  </div>
                </div>
                <div class="activity-item">
                  <span class="activity-icon activity-orange"
                    ><i class="fas fa-file-alt" aria-hidden="true"></i
                  ></span>
                  <div>
                    <p>Laporan bulanan berhasil dibuat</p>
                    <small>oleh Admin · 3 jam lalu</small>
                  </div>
                </div>
                <a class="activity-more" routerLink="/laporan"
                  >Lihat semua aktivitas <i class="fas fa-arrow-right ml-1" aria-hidden="true"></i
                ></a>
              </div>
            </div>
          </div>
        </div>

        <div class="card dashboard-card">
          <div class="card-header">
            <div>
              <h3 class="card-title">Transaksi terbaru</h3>
              <p class="card-subtitle">Daftar transaksi yang baru saja masuk</p>
            </div>
            <a class="btn btn-outline-primary btn-sm" routerLink="/transaksi">Lihat semua</a>
          </div>
          <div class="card-body p-0 table-responsive">
            <table class="table table-hover dashboard-table mb-0">
              <thead>
                <tr>
                  <th>ID TRANSAKSI</th>
                  <th>PELANGGAN</th>
                  <th>TANGGAL</th>
                  <th>JUMLAH</th>
                  <th>STATUS</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td class="transaction-id">#TRX-2408</td>
                  <td><span class="table-avatar">DA</span> Dimas Aditya</td>
                  <td>12 Jul 2025</td>
                  <td>Rp 1.250.000</td>
                  <td><span class="status-badge status-success">Selesai</span></td>
                </tr>
                <tr>
                  <td class="transaction-id">#TRX-2407</td>
                  <td><span class="table-avatar avatar-pink">RA</span> Rina Amelia</td>
                  <td>12 Jul 2025</td>
                  <td>Rp 850.000</td>
                  <td><span class="status-badge status-success">Selesai</span></td>
                </tr>
                <tr>
                  <td class="transaction-id">#TRX-2406</td>
                  <td><span class="table-avatar avatar-gold">BP</span> Budi Pratama</td>
                  <td>11 Jul 2025</td>
                  <td>Rp 2.400.000</td>
                  <td><span class="status-badge status-pending">Menunggu</span></td>
                </tr>
                <tr>
                  <td class="transaction-id">#TRX-2405</td>
                  <td><span class="table-avatar avatar-cyan">SN</span> Siti Nurfadila</td>
                  <td>11 Jul 2025</td>
                  <td>Rp 475.000</td>
                  <td><span class="status-badge status-success">Selesai</span></td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  `,
})
export class DashboardPage {}
