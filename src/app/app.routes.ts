import { Routes } from '@angular/router';
import { inject } from '@angular/core';
import { AuthService } from './services/auth';

import LoginComponent from './pages/login/login';
import RecordsComponent from './pages/records/records';
import RecordDetailsComponent from './pages/record-details/record-details';
import AddRecordComponent from './pages/add-record/add-record';
import UpdateRecordComponent from './pages/update-record/update-record';

export const routes: Routes = [
    { path: 'login', component: LoginComponent },
    {path: 'records',loadComponent: () => import('./pages/records/records'),canActivate: [() => inject(AuthService).isLoggedIn()]},
    { path: 'records/:id', component: RecordDetailsComponent },
    { path: 'records/:id/edit', component: UpdateRecordComponent },
    { path: 'add', component: AddRecordComponent },
    { path: '', redirectTo: 'login', pathMatch: 'full' }
];