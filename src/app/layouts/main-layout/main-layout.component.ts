import { Component, OnInit } from '@angular/core';
import { Router, RouterModule, NavigationEnd } from '@angular/router';
import { CommonModule } from '@angular/common';
import { filter } from 'rxjs/operators';
import { AuthService } from '../../services/auth.service';
import { User } from '../../models/auth.model';

@Component({
  selector: 'app-main-layout',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './main-layout.component.html',
  styleUrls: ['./main-layout.component.scss']
})
export class MainLayoutComponent implements OnInit {
  pageTitle = 'Tableau de bord';
  currentSection = 'Dashboard';
  
  currentUser: User | null = null;
  isAuthenticated = false;
  
  userMenuOpen = false;
  notificationCount = 0;
  unreadMessages = 0;
  totalOrders = 0;
  totalMeetups = 0;
  
  private breadcrumbMap: { [key: string]: string } = {
    'dashboard': 'Dashboard',
    'categories': 'Catégories',
    'subcategories': 'Sous-catégories',
    'articles': 'Articles',
    'brands': 'Marques',
    'models': 'Modèles',
    'variants': 'Variantes',
    'features': 'Caractéristiques',
    'orders': 'Commandes',
    'delivery': 'Livraisons',
    'meetups': 'Rendez-vous',
    'users': 'Utilisateurs',
    'sellers': 'Vendeurs',
    'buyers': 'Acheteurs',
    'messages': 'Messagerie',
    'transactions': 'Transactions',
    'payments': 'Paiements en ligne',
    'cash-payments': 'Paiements main propre',
    'settings': 'Paramètres',
    'reports': 'Rapports',
    'promotions': 'Promotions'
  };

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.authService.isAuthenticated$.subscribe(isAuth => {
      this.isAuthenticated = isAuth;
      if (isAuth) {
        this.startTokenRefresh();
      }
    });

    this.authService.currentUser$.subscribe(user => {
      this.currentUser = user;
    });

    this.router.events
      .pipe(filter(event => event instanceof NavigationEnd))
      .subscribe((event: any) => {
        this.updateTitleFromRoute(event.urlAfterRedirects || event.url);
      });

    this.updateTitleFromRoute(this.router.url);
    this.loadDashboardData();
  }

  private updateTitleFromRoute(url: string): void {
    const segments = url.split('/').filter(segment => segment);
    const mainSegment = segments[0] || 'dashboard';
    
    this.currentSection = this.breadcrumbMap[mainSegment] || this.formatSegment(mainSegment);
    this.pageTitle = this.currentSection;
  }

  private formatSegment(segment: string): string {
    return segment
      .split('-')
      .map(word => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ');
  }

  private startTokenRefresh(): void {
    this.authService.startTokenRefreshInterval();
  }

  toggleUserMenu(): void {
    this.userMenuOpen = !this.userMenuOpen;
  }

  closeUserMenu(): void {
    this.userMenuOpen = false;
  }

  logout(): void {
    this.authService.logout();
    this.closeUserMenu();
  }


  getUserInitials(): string {
    if (!this.currentUser?.email) return 'A';
    const emailParts = this.currentUser.email.split('@')[0];
    return emailParts.charAt(0).toUpperCase();
  }


  hasRole(role: string): boolean {
    return this.authService.hasRole(role);
  }


  isAdmin(): boolean {
    return this.hasRole('ROLE_ADMIN') || this.hasRole('ROLE_SUPER_ADMIN');
  }


  onSearch(searchTerm: string): void {
    if (searchTerm.trim()) {
      console.log('Recherche:', searchTerm);
    }
  }

 
  private loadDashboardData(): void {
    setTimeout(() => {
      this.notificationCount = 3;
      this.unreadMessages = 5;
      this.totalOrders = 24;
      this.totalMeetups = 8;
    }, 1000);
  }

  getDisplayEmail(): string {
    if (!this.currentUser?.email) return 'admin@greenkidz.com';
    
    const [username, domain] = this.currentUser.email.split('@');
    if (username.length > 15) {
      return `${username.substring(0, 12)}...@${domain}`;
    }
    return this.currentUser.email;
  }

  getMainRole(): string {
    if (!this.currentUser?.roles?.length) return 'Administrateur';
    
    const roleMap: { [key: string]: string } = {
      'ROLE_SUPER_ADMIN': 'Super Admin',
      'ROLE_ADMIN': 'Administrateur',
      'ROLE_VENDEUR': 'Vendeur',
      'ROLE_USER': 'Utilisateur'
    };
    
    if (this.currentUser.roles.includes('ROLE_SUPER_ADMIN')) {
      return 'Super Admin';
    } else if (this.currentUser.roles.includes('ROLE_ADMIN')) {
      return 'Administrateur';
    } else if (this.currentUser.roles.includes('ROLE_VENDEUR')) {
      return 'Vendeur';
    }
    
    return roleMap[this.currentUser.roles[0]] || 'Utilisateur';
  }
}