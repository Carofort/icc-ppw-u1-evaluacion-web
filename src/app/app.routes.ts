import { Routes } from '@angular/router';
import { AppHero } from './components/app-hero/app-hero';
import { PaisesDetailPage } from './features/paises-detail-page/paises-detail-page';

export const routes: Routes = [
  { path: '', component: AppHero },
  { path: 'paises/:id', component: PaisesDetailPage },
  { path: '**', redirectTo: '' },
];
