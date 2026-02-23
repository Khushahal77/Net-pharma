import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, Router } from '@angular/router';
import { CartService, CartItem } from '../../services/cart.service';
import { OrderService } from '../../services/order.service';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './cart.component.html',
  styleUrls: ['./cart.component.css']
})
export class CartComponent {
  orderLoading = false;
  orderError = '';
  orderSuccess = false;

  constructor(
    public cart: CartService,
    private orderService: OrderService,
    private authService: AuthService,
    private router: Router
  ) { }

  removeItem(productId: number): void {
    this.cart.removeItem(productId);
  }

  updateQuantity(productId: number, delta: number): void {
    const item = this.cart.items.find(i => i.product.id === productId);
    if (item) {
      this.cart.updateQuantity(productId, item.quantity + delta);
    }
  }

  placeOrder(): void {
    if (!this.authService.isLoggedIn()) {
      this.router.navigate(['/login']);
      return;
    }

    this.orderLoading = true;
    this.orderError = '';
    this.orderSuccess = false;

    const items = this.cart.items.map(i => ({
      productId: i.product.id,
      quantity: i.quantity
    }));

    this.orderService.placeOrder(items).subscribe({
      next: (res) => {
        this.orderLoading = false;
        this.orderSuccess = true;
        this.cart.clear();
        // Navigate to orders page after short delay
        setTimeout(() => {
          this.router.navigate(['/order']);
        }, 2000);
      },
      error: (err) => {
        this.orderLoading = false;
        if (err.status === 0) {
          this.orderError = 'Unable to reach server. Please ensure the API is running.';
        } else if (typeof err.error === 'string') {
          this.orderError = err.error;
        } else {
          this.orderError = 'Failed to place order. Please try again.';
        }
      }
    });
  }
}
