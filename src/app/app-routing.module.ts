import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AuthGaurdGuard } from './shared/guards/auth-gaurd.guard';
import { PreventGuard } from './shared/guards/preventGuard';

const routes: Routes = [
  {
    path: 'layout', loadChildren: () => import('./layout/layout.module').then(m => m.LayoutModule),
    canActivate: [AuthGaurdGuard]

  },
  {
    path: 'login', loadChildren: () => import('./components/login/login.module').then(m => m.logInmodule),
    canActivate: [PreventGuard],
    data: { login: true }
  },
  {
    path: 'register', loadChildren: () => import('./components/login/login.module').then(m => m.logInmodule),
    data: { login: false }
  },
  {
    path: '', redirectTo: 'login', pathMatch: 'full'
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
