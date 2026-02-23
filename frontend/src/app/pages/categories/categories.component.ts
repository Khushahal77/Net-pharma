import { Component, OnInit, AfterViewChecked } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, ActivatedRoute } from '@angular/router';
import { CartService } from '../../services/cart.service';
import { Product } from '../../models/product.model';
import { ProductService } from '../../services/product.service';

const CATEGORY_SECTIONS = [
  { id: 'baby-care', title: 'Baby Care', banner: 'https://placehold.co/1200x200/e8f4f8/1a1a2e?text=Baby+Care' },
  { id: 'pregnancy', title: 'Pregnancy', banner: 'https://placehold.co/1200x200/e8f4f8/1a1a2e?text=Pregnancy' },
  { id: 'physical-health-wellness', title: 'Physical Health & Wellness', banner: 'https://placehold.co/1200x200/e8f4f8/1a1a2e?text=Health+%26+Wellness' },
  { id: 'vitamins', title: 'Vitamins', banner: 'https://placehold.co/1200x200/e8f4f8/1a1a2e?text=Vitamins' },
  { id: 'daily-needs', title: 'Daily Needs', banner: 'https://placehold.co/1200x200/e8f4f8/1a1a2e?text=Daily+Needs' },
  { id: 'protein-powder', title: 'Protein Powder', banner: 'https://placehold.co/1200x200/e8f4f8/1a1a2e?text=Protein+Powder' },
  { id: 'old-age', title: 'Old Age (60+)', banner: 'https://placehold.co/1200x200/e8f4f8/1a1a2e?text=Senior+Care' },
  { id: 'first-aid', title: 'First Aid', banner: 'https://placehold.co/1200x200/e8f4f8/1a1a2e?text=First+Aid' },
] as const;

interface ProductWithDiscount extends Product {
  originalPrice?: number;
  discountPercent?: number;
  isLimited?: boolean;
}

@Component({
  selector: 'app-categories',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './categories.component.html',
  styleUrls: ['./categories.component.css']
})
export class CategoriesComponent implements OnInit, AfterViewChecked {
  sections = CATEGORY_SECTIONS;
  productsByCategory: Record<string, ProductWithDiscount[]> = {};
  private scrollPending: string | null = null;
  visibleProducts: Set<number> = new Set();

  constructor(
    private route: ActivatedRoute,
    public cart: CartService,
    private productService: ProductService
  ) { }

  ngOnInit(): void {
    const fragment = this.route.snapshot.fragment;
    if (fragment) {
      this.scrollPending = fragment;
    }
    this.route.fragment.subscribe(f => {
      if (f) this.scrollPending = f;
    });

    // Fetch products from API
    this.productService.getAll().subscribe(products => {
      for (const section of CATEGORY_SECTIONS) {
        this.productsByCategory[section.id] = (products.filter(p => p.category === section.id) as ProductWithDiscount[]).map((product, index) => {
          if (index % 3 === 0) {
            const discount = [15, 20, 25][index % 3];
            return {
              ...product,
              originalPrice: product.price,
              discountPercent: discount,
              price: Math.round(product.price * (1 - discount / 100)),
              isLimited: index % 5 === 0
            };
          }
          return product;
        });
      }
    });
  }

  ngAfterViewChecked(): void {
    if (this.scrollPending) {
      const el = document.getElementById(this.scrollPending);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        this.scrollPending = null;
      }
    }
  }

  addToCart(product: ProductWithDiscount): void {
    this.cart.addItem(product);
  }

  onProductVisible(productId: number): void {
    this.visibleProducts.add(productId);
  }
}
