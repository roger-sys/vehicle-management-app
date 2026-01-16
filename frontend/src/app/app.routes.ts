import { Routes } from '@angular/router';
import { VehicleListComponent } from './components/vehicle-list/vehicle-list';
import { VehicleFormComponent } from './components/vehicle-form/vehicle-form';
import { MainLayoutComponent } from './components/layout/main-layout';
import { ServiceRecordListComponent } from './components/service-records/service-record-list';
import { InsuranceListComponent } from './components/insurance/insurance-list';
import { LoginComponent } from './components/login/login';
import { authGuard } from './guards/auth.guard';

export const routes: Routes = [
  { path: 'login', component: LoginComponent },
  {
    path: '',
    component: MainLayoutComponent,
    canActivate: [authGuard],
    children: [
      { path: '', redirectTo: 'vehicles', pathMatch: 'full' },
      { path: 'vehicles', component: VehicleListComponent },
      { path: 'vehicles/new', component: VehicleFormComponent },
      { path: 'vehicles/edit/:id', component: VehicleFormComponent },
      { path: 'services', component: ServiceRecordListComponent },
      { path: 'insurance', component: InsuranceListComponent }
    ]
  }
];
