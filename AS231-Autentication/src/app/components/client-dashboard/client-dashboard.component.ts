import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-client-dashboard',
  templateUrl: './client-dashboard.component.html',
  styleUrls: ['./client-dashboard.component.css'],
  standalone: true,
  imports: [CommonModule]
})
export class ClientDashboardComponent implements OnInit {
  currentUser: any;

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

  // Simulación de productos
  products = [
    {
      id: 1,
      name: 'Laptop Gaming Pro',
      price: 1299.99,
      image: 'https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=300&h=200&fit=crop',
      category: 'Laptops'
    },
    {
      id: 2,
      name: 'Monitor 4K Ultra HD',
      price: 499.99,
      image: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=300&h=200&fit=crop',
      category: 'Monitores'
    },
    {
      id: 3,
      name: 'Teclado Mecánico RGB',
      price: 89.99,
      image: 'https://images.unsplash.com/photo-1541140532154-b024d705b90a?w=300&h=200&fit=crop',
      category: 'Periféricos'
    },
    {
      id: 4,
      name: 'Mouse Gaming Wireless',
      price: 59.99,
      image: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=300&h=200&fit=crop',
      category: 'Periféricos'
    }
  ];

  cart = [
    { product: this.products[0], quantity: 1 },
    { product: this.products[2], quantity: 2 }
  ];

  getTotalPrice(): number {
    return this.cart.reduce((total, item) => total + (item.product.price * item.quantity), 0);
  }
}
