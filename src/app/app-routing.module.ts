import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { PageDataResolver } from './service/page-data.resolver';

const routes: Routes = [
  { 
    path: '', 
    loadComponent: () => import('./pages/home/home.component').then(m => m.HomeComponent),
    resolve: { pageData: PageDataResolver }
  },
  { 
    path: ":page", 
    loadComponent: () => import('./pages/home/home.component').then(m => m.HomeComponent),
    resolve: { pageData: PageDataResolver }
  },
  { 
    path: ":page/:v1", 
    loadComponent: () => import('./pages/home/home.component').then(m => m.HomeComponent),
    resolve: { pageData: PageDataResolver }
  },
  { 
    path: ":page/:v1/:v2", 
    loadComponent: () => import('./pages/home/home.component').then(m => m.HomeComponent),
    resolve: { pageData: PageDataResolver }
  },
  { 
    path: ":page/:v1/:v2/:v3", 
    loadComponent: () => import('./pages/home/home.component').then(m => m.HomeComponent),
    resolve: { pageData: PageDataResolver }
  }
];



@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
