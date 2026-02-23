import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, Router } from '@angular/router';
import { Product } from '../../models/product.model';
import { ProductService } from '../../services/product.service';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit {
  products: Product[] = [];
  deals: { product: Product; discountPercent: number }[] = [];
  featured: Product[] = [];

  categories = [
    { id: 'baby-care', title: 'Baby Care', icon: '🍼' },
    { id: 'vitamins', title: 'Vitamins', icon: '💊' },
    { id: 'physical-health-wellness', title: 'Wellness', icon: '🍃' },
    { id: 'protein-powder', title: 'Protein', icon: '🥤' },
    { id: 'first-aid', title: 'First Aid', icon: '🩹' },
    { id: 'old-age', title: 'Senior Care', icon: '🧓' }
  ];

  // Simulate prescription-required product ids
  prescriptionIds = new Set<number>([13, 25, 26, 82, 38, 63]);

  // Upload modal state
  showUploadModal = false;
  uploadTarget?: Product;
  uploadSuccess = false;

  constructor(
    private productService: ProductService,
    private cart: CartService,
    private router: Router
  ) { }

  ngOnInit(): void {
    this.productService.getAll().subscribe(products => {
      this.products = products;
      // Deals: first 4 even-indexed products
      this.deals = products.slice(0, 12).filter((_, i) => i % 2 === 0).slice(0, 4).map(p => ({
        product: p,
        discountPercent: 20 + (p.price % 15),
      }));
      // Featured: 6 varied products
      this.featured = products.slice(2, 8);
    });
  }

  navigateToProduct(id: number) {
    this.router.navigate(['/product', id]);
  }

  discountedPrice(product: Product, percent: number) {
    return Math.round(product.price * (1 - percent / 100));
  }

  requiresPrescription(p: Product) {
    return this.prescriptionIds.has(p.id);
  }

  handleAddToCart(p: Product, isDeal = false, discountPercent = 0) {
    if (this.prescriptionIds.has(p.id)) {
      this.uploadTarget = p;
      this.showUploadModal = true;
      this.uploadSuccess = false;
      return;
    }
    this.cart.addItem(p, 1);
  }

  handleFileSelected(files: FileList | null) {
    if (!files || files.length === 0 || !this.uploadTarget) return;
    setTimeout(() => {
      this.cart.addItem(this.uploadTarget as Product, 1);
      this.uploadSuccess = true;
      setTimeout(() => {
        this.showUploadModal = false;
        this.uploadTarget = undefined;
        this.uploadSuccess = false;
      }, 1100);
    }, 700);
  }

  handleFileSelectedEvent(event: Event) {
    const input = event.target as HTMLInputElement | null;
    this.handleFileSelected(input ? input.files : null);
  }

  closeModal() {
    this.showUploadModal = false;
    this.uploadTarget = undefined;
    this.uploadSuccess = false;
  }
}
