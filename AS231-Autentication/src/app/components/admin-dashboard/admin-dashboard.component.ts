import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-admin-dashboard',
  templateUrl: './admin-dashboard.component.html',
  styleUrls: ['./admin-dashboard.component.css'],
  standalone: true,
  imports: [CommonModule]
})
export class AdminDashboardComponent implements OnInit {
  currentUser: any;
  activeTab = 'overview';

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.currentUser = this.authService.getCurrentUser();
  }

  logout(): void {
    this.authService.logout();
  }

  setActiveTab(tab: string): void {
    this.activeTab = tab;
  }

  // Datos simulados para el dashboard
  stats = {
    totalUsers: 1247,
    totalProducts: 89,
    totalOrders: 342,
    revenue: 45678.90
  };

  recentOrders = [
    { id: '#1234', customer: 'Juan Pérez', amount: 1299.99, status: 'Completado', date: '2024-01-15' },
    { id: '#1235', customer: 'María García', amount: 499.99, status: 'Pendiente', date: '2024-01-14' },
    { id: '#1236', customer: 'Carlos López', amount: 89.99, status: 'En proceso', date: '2024-01-13' },
    { id: '#1237', customer: 'Ana Martínez', amount: 1599.99, status: 'Completado', date: '2024-01-12' }
  ];

  products = [
    { id: 1, name: 'Laptop Gaming Pro', stock: 15, price: 1299.99, category: 'Laptops' },
    { id: 2, name: 'Monitor 4K Ultra HD', stock: 8, price: 499.99, category: 'Monitores' },
    { id: 3, name: 'Teclado Mecánico RGB', stock: 25, price: 89.99, category: 'Periféricos' },
    { id: 4, name: 'Mouse Gaming Wireless', stock: 30, price: 59.99, category: 'Periféricos' }
  ];

  users = [
    { id: 1, name: 'Juan Pérez', email: 'juan@example.com', role: 'CLIENT', status: 'Activo' },
    { id: 2, name: 'María García', email: 'maria@example.com', role: 'CLIENT', status: 'Activo' },
    { id: 3, name: 'Carlos López', email: 'carlos@example.com', role: 'ADMIN', status: 'Activo' },
    { id: 4, name: 'Ana Martínez', email: 'ana@example.com', role: 'CLIENT', status: 'Inactivo' }
  ];

  getStatusColor(status: string): string {
    switch (status) {
      case 'Completado':
      case 'Activo':
        return 'bg-green-100 text-green-800';
      case 'Pendiente':
        return 'bg-yellow-100 text-yellow-800';
      case 'En proceso':
        return 'bg-blue-100 text-blue-800';
      case 'Inactivo':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  }

  getRoleColor(role: string): string {
    return role === 'ADMIN' ? 'bg-purple-100 text-purple-800' : 'bg-blue-100 text-blue-800';
  }
}
