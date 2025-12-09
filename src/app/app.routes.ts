import { Routes } from '@angular/router';
import { AuthGuard, NoAuthGuard } from './guards/auth.guard';

export const routes: Routes = [

  {
    path: 'login',
    canActivate: [NoAuthGuard],
    loadComponent: () => import('./pages/auth/login/login.component').then(m => m.LoginComponent)
  },


  {
    path: '',
    canActivate: [AuthGuard],
    loadComponent: () => import('./layouts/main-layout/main-layout.component').then(m => m.MainLayoutComponent),
    children: [
      {
        path: '',
        redirectTo: 'dashboard',
        pathMatch: 'full'
      },
      {
        path: 'dashboard',
        loadComponent: () => import('./pages/dashboard/dashboard/dashboard.component').then(m => m.DashboardComponent)
      },
      {
        path: 'categories',
        loadComponent: () => import('./pages/catalogue/categories/categories.component').then(m => m.CategoriesComponent)
      },
      { 
        path: 'subcategories',
        loadComponent: () => import('./pages/catalogue/subcategories/subcategories.component').then(m => m.SubcategoriesComponent)
      },
      { 
        path: 'articles',
        loadComponent: () => import('./pages/catalogue/articles/articles.component').then(m => m.ArticlesComponent)
      },
      { 
        path: 'brands',
        loadComponent: () => import('./pages/catalogue/brands/brands.component').then(m => m.BrandsComponent)
      },
      { 
        path: 'models',
        loadComponent: () => import('./pages/catalogue/models/models.component').then(m => m.ModelsComponent)
      },
      { 
        path: 'variants',
        loadComponent: () => import('./pages/catalogue/variants/variants.component').then(m => m.VariantsComponent)
      },
      { 
        path: 'features',
        loadComponent: () => import('./pages/catalogue/features/features.component').then(m => m.FeaturesComponent)
      },
      { 
        path: 'delivery',
        loadComponent: () => import('./pages/orders/delivery/delivery.component').then(m => m.DeliveryComponent)
      },
      { 
        path: 'orders',
        loadComponent: () => import('./pages/orders/orders/orders.component').then(m => m.OrdersComponent)
      },
      { 
        path: 'transactions',
        loadComponent: () => import('./pages/finance/transactions/transactions.component').then(m => m.TransactionsComponent)
      },
      { 
        path: 'payments',
        loadComponent: () => import('./pages/finance/payments/payments.component').then(m => m.PaymentsComponent)
      },
    ]
  },
  
  { path: '**', redirectTo: '' }

];
