import { Routes } from '@angular/router';
import { DashboardPage } from './pages/dashboard-page';
import { ManagementPage } from './pages/management-page';

export const routes: Routes = [
  {
    path: '',
    component: DashboardPage,
    title: 'Dashboard | PanelKita',
  },
  {
    path: 'master/:jenis',
    component: ManagementPage,
    title: 'Data Master | PanelKita',
  },
  {
    path: 'transaksi',
    component: ManagementPage,
    data: { pageKey: 'transactions' },
    title: 'Transaksi | PanelKita',
  },
  {
    path: 'laporan',
    component: ManagementPage,
    data: { pageKey: 'reports' },
    title: 'Laporan | PanelKita',
  },
  {
    path: 'pengaturan',
    component: ManagementPage,
    data: { pageKey: 'settings' },
    title: 'Pengaturan | PanelKita',
  },
  {
    path: '**',
    redirectTo: '',
  },
];
