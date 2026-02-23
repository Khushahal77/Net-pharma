import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Product } from '../../models/product.model';
import { ProductService } from '../../services/product.service';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-product',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './product.component.html',
  styleUrls: ['./product.component.css']
})
export class ProductComponent implements OnInit {
  product?: Product;
  related: Product[] = [];
  prescriptionRequired = false;
  // extended details
  currentImage?: string;
  gallery: string[] = [];
  batchNumber?: string;
  manufactureDate?: string;
  expiryDate?: string;
  manufacturer?: string;
  origin?: string;
  sku?: string;

  private prescriptionIds = new Set<number>([13, 25, 26, 82, 38, 63]);

  constructor(
    private route: ActivatedRoute,
    public cart: CartService,
    private productService: ProductService
  ) { }

  ngOnInit(): void {
    const idParam = this.route.snapshot.paramMap.get('id');
    if (!idParam) return;
    const id = Number(idParam);

    this.productService.getById(id).subscribe(product => {
      this.product = product;
      this.prescriptionRequired = this.prescriptionIds.has(product.id);
      this.initExtendedDetails(product);

      // Fetch related products (same category)
      this.productService.getByCategory(product.category).subscribe(catProducts => {
        this.related = catProducts.filter(x => x.id !== product.id).slice(0, 4);
      });
    });
  }

  addToCart() {
    if (!this.product) return;
    if (this.prescriptionRequired) {
      alert('This product requires a prescription. Please upload a prescription from the Cart or Orders page.');
      return;
    }
    this.cart.addItem(this.product, 1);
  }

  private initExtendedDetails(p: Product) {
    this.gallery = [
      p.imageUrl,
      p.imageUrl + '?v=1',
      p.imageUrl + '?v=2'
    ];
    this.currentImage = this.gallery[0];

    this.batchNumber = 'BN-' + p.id + '-' + (1000 + Math.floor(Math.random() * 9000));
    this.sku = 'SKU-' + p.id;

    const makers = ['Healix Pharma', 'Wellcare Labs', 'GreenLeaf Remedies', 'Nova Meds'];
    this.manufacturer = makers[Math.floor(Math.random() * makers.length)];
    const origins = ['India', 'USA', 'Germany', 'UK', 'China'];
    this.origin = origins[Math.floor(Math.random() * origins.length)];

    const now = new Date();
    const mfg = new Date(now.getFullYear(), now.getMonth() - Math.floor(Math.random() * 18), 1);
    const exp = new Date(mfg.getFullYear() + 2, mfg.getMonth(), 1);
    this.manufactureDate = mfg.toISOString().slice(0, 10);
    this.expiryDate = exp.toISOString().slice(0, 10);
  }

  changeImage(url: string) {
    this.currentImage = url;
  }
}
