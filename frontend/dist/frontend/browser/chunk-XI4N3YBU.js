import {
  ProductService
} from "./chunk-BH3PONXV.js";
import {
  CartService
} from "./chunk-OZYCBPCB.js";
import {
  ActivatedRoute,
  CommonModule,
  Component,
  NgForOf,
  NgIf,
  RouterLink,
  TitleCasePipe,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵclassProp,
  ɵɵdefineComponent,
  ɵɵdirectiveInject,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind1,
  ɵɵproperty,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵsanitizeUrl,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1
} from "./chunk-L4XC4GRF.js";

// src/app/pages/product/product.component.ts
function ProductComponent_main_0_div_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 23);
    \u0275\u0275text(1, "Prescription");
    \u0275\u0275elementEnd();
  }
}
function ProductComponent_main_0_img_8_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "img", 24);
    \u0275\u0275listener("click", function ProductComponent_main_0_img_8_Template_img_click_0_listener() {
      const g_r3 = \u0275\u0275restoreView(_r2).$implicit;
      const ctx_r3 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r3.changeImage(g_r3));
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const g_r3 = ctx.$implicit;
    const ctx_r3 = \u0275\u0275nextContext(2);
    \u0275\u0275classProp("active", g_r3 === ctx_r3.currentImage);
    \u0275\u0275property("src", g_r3, \u0275\u0275sanitizeUrl);
  }
}
function ProductComponent_main_0_div_52_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 25);
    \u0275\u0275text(1, "\u26A0\uFE0F This medicine may require a valid prescription. Upload one at checkout.");
    \u0275\u0275elementEnd();
  }
}
function ProductComponent_main_0_section_53_article_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "article", 29);
    \u0275\u0275element(1, "img", 7);
    \u0275\u0275elementStart(2, "div", 30);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 31);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "button", 32);
    \u0275\u0275listener("click", function ProductComponent_main_0_section_53_article_4_Template_button_click_6_listener() {
      const r_r6 = \u0275\u0275restoreView(_r5).$implicit;
      const ctx_r3 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r3.cart.addItem(r_r6, 1));
    });
    \u0275\u0275text(7, "Add");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const r_r6 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275property("src", r_r6.imageUrl, \u0275\u0275sanitizeUrl)("alt", r_r6.name);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(r_r6.name);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("\u20B9", r_r6.price, "");
  }
}
function ProductComponent_main_0_section_53_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "section", 26)(1, "h3");
    \u0275\u0275text(2, "Related Products");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 27);
    \u0275\u0275template(4, ProductComponent_main_0_section_53_article_4_Template, 8, 4, "article", 28);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(4);
    \u0275\u0275property("ngForOf", ctx_r3.related);
  }
}
function ProductComponent_main_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "main", 2)(1, "div", 3)(2, "div", 4)(3, "div", 5)(4, "div", 6);
    \u0275\u0275element(5, "img", 7);
    \u0275\u0275template(6, ProductComponent_main_0_div_6_Template, 2, 0, "div", 8);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "div", 9);
    \u0275\u0275template(8, ProductComponent_main_0_img_8_Template, 1, 3, "img", 10);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(9, "div", 11)(10, "h1", 12);
    \u0275\u0275text(11);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "div", 13);
    \u0275\u0275text(13, "Category: ");
    \u0275\u0275elementStart(14, "strong");
    \u0275\u0275text(15);
    \u0275\u0275pipe(16, "titlecase");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(17, "p", 14);
    \u0275\u0275text(18);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "div", 15)(20, "div")(21, "strong");
    \u0275\u0275text(22, "Batch:");
    \u0275\u0275elementEnd();
    \u0275\u0275text(23);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(24, "div")(25, "strong");
    \u0275\u0275text(26, "Mfg Date:");
    \u0275\u0275elementEnd();
    \u0275\u0275text(27);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(28, "div")(29, "strong");
    \u0275\u0275text(30, "Expiry:");
    \u0275\u0275elementEnd();
    \u0275\u0275text(31);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(32, "div")(33, "strong");
    \u0275\u0275text(34, "Manufacturer:");
    \u0275\u0275elementEnd();
    \u0275\u0275text(35);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(36, "div")(37, "strong");
    \u0275\u0275text(38, "Origin:");
    \u0275\u0275elementEnd();
    \u0275\u0275text(39);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(40, "div")(41, "strong");
    \u0275\u0275text(42, "SKU:");
    \u0275\u0275elementEnd();
    \u0275\u0275text(43);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(44, "div", 16)(45, "div", 17);
    \u0275\u0275text(46);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(47, "div", 18)(48, "button", 19);
    \u0275\u0275listener("click", function ProductComponent_main_0_Template_button_click_48_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.addToCart());
    });
    \u0275\u0275text(49, "Add to Cart");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(50, "a", 20);
    \u0275\u0275text(51, "Go to Cart");
    \u0275\u0275elementEnd()()();
    \u0275\u0275template(52, ProductComponent_main_0_div_52_Template, 2, 0, "div", 21);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(53, ProductComponent_main_0_section_53_Template, 5, 1, "section", 22);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275advance(5);
    \u0275\u0275property("src", ctx_r3.currentImage || ctx_r3.product.imageUrl, \u0275\u0275sanitizeUrl)("alt", ctx_r3.product.name);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r3.prescriptionRequired);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngForOf", ctx_r3.gallery);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r3.product.name);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(16, 16, ctx_r3.product.category));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r3.product.description);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", ctx_r3.batchNumber, "");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", ctx_r3.manufactureDate, "");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", ctx_r3.expiryDate, "");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", ctx_r3.manufacturer, "");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", ctx_r3.origin, "");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", ctx_r3.sku, "");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("\u20B9", ctx_r3.product.price, "");
    \u0275\u0275advance(6);
    \u0275\u0275property("ngIf", ctx_r3.prescriptionRequired);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r3.related.length);
  }
}
function ProductComponent_div_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 33)(1, "p");
    \u0275\u0275text(2, "Product not found.");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "a", 34);
    \u0275\u0275text(4, "Back to Categories");
    \u0275\u0275elementEnd()();
  }
}
var ProductComponent = class _ProductComponent {
  route;
  cart;
  productService;
  product;
  related = [];
  prescriptionRequired = false;
  // extended details
  currentImage;
  gallery = [];
  batchNumber;
  manufactureDate;
  expiryDate;
  manufacturer;
  origin;
  sku;
  prescriptionIds = /* @__PURE__ */ new Set([13, 25, 26, 82, 38, 63]);
  constructor(route, cart, productService) {
    this.route = route;
    this.cart = cart;
    this.productService = productService;
  }
  ngOnInit() {
    const idParam = this.route.snapshot.paramMap.get("id");
    if (!idParam)
      return;
    const id = Number(idParam);
    this.productService.getById(id).subscribe((product) => {
      this.product = product;
      this.prescriptionRequired = this.prescriptionIds.has(product.id);
      this.initExtendedDetails(product);
      this.productService.getByCategory(product.category).subscribe((catProducts) => {
        this.related = catProducts.filter((x) => x.id !== product.id).slice(0, 4);
      });
    });
  }
  addToCart() {
    if (!this.product)
      return;
    if (this.prescriptionRequired) {
      alert("This product requires a prescription. Please upload a prescription from the Cart or Orders page.");
      return;
    }
    this.cart.addItem(this.product, 1);
  }
  initExtendedDetails(p) {
    this.gallery = [
      p.imageUrl,
      p.imageUrl + "?v=1",
      p.imageUrl + "?v=2"
    ];
    this.currentImage = this.gallery[0];
    this.batchNumber = "BN-" + p.id + "-" + (1e3 + Math.floor(Math.random() * 9e3));
    this.sku = "SKU-" + p.id;
    const makers = ["Healix Pharma", "Wellcare Labs", "GreenLeaf Remedies", "Nova Meds"];
    this.manufacturer = makers[Math.floor(Math.random() * makers.length)];
    const origins = ["India", "USA", "Germany", "UK", "China"];
    this.origin = origins[Math.floor(Math.random() * origins.length)];
    const now = /* @__PURE__ */ new Date();
    const mfg = new Date(now.getFullYear(), now.getMonth() - Math.floor(Math.random() * 18), 1);
    const exp = new Date(mfg.getFullYear() + 2, mfg.getMonth(), 1);
    this.manufactureDate = mfg.toISOString().slice(0, 10);
    this.expiryDate = exp.toISOString().slice(0, 10);
  }
  changeImage(url) {
    this.currentImage = url;
  }
  static \u0275fac = function ProductComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ProductComponent)(\u0275\u0275directiveInject(ActivatedRoute), \u0275\u0275directiveInject(CartService), \u0275\u0275directiveInject(ProductService));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ProductComponent, selectors: [["app-product"]], decls: 2, vars: 2, consts: [["class", "product-page", 4, "ngIf"], ["class", "not-found", 4, "ngIf"], [1, "product-page"], [1, "container"], [1, "grid"], [1, "left"], [1, "image-wrap"], [3, "src", "alt"], ["class", "ribbon", 4, "ngIf"], [1, "thumbs"], ["alt", "thumb", 3, "src", "active", "click", 4, "ngFor", "ngForOf"], [1, "right"], [1, "title"], [1, "meta"], [1, "desc"], [1, "specs"], [1, "buy"], [1, "price"], [1, "actions"], [1, "btn", "btn-primary", 3, "click"], ["routerLink", "/cart", 1, "btn", "btn-ghost"], ["class", "presc-note", 4, "ngIf"], ["class", "related", 4, "ngIf"], [1, "ribbon"], ["alt", "thumb", 3, "click", "src"], [1, "presc-note"], [1, "related"], [1, "rel-grid"], ["class", "rel-card", 4, "ngFor", "ngForOf"], [1, "rel-card"], [1, "r-name"], [1, "r-price"], [1, "btn", "btn-sm", 3, "click"], [1, "not-found"], ["routerLink", "/categories", 1, "btn", "btn-ghost"]], template: function ProductComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275template(0, ProductComponent_main_0_Template, 54, 18, "main", 0)(1, ProductComponent_div_1_Template, 5, 0, "div", 1);
    }
    if (rf & 2) {
      \u0275\u0275property("ngIf", ctx.product);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", !ctx.product);
    }
  }, dependencies: [CommonModule, NgForOf, NgIf, TitleCasePipe, RouterLink], styles: ["\n\n.product-page[_ngcontent-%COMP%]   .container[_ngcontent-%COMP%] {\n  max-width: 1100px;\n  margin: 28px auto;\n  padding: 0 16px;\n}\n.grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 24px;\n  align-items: start;\n}\n.image-wrap[_ngcontent-%COMP%] {\n  border-radius: 12px;\n  overflow: hidden;\n  box-shadow: 0 12px 30px rgba(10, 12, 20, 0.08);\n}\n.image-wrap[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 420px;\n  object-fit: cover;\n  display: block;\n}\n.image-wrap[_ngcontent-%COMP%]   .ribbon[_ngcontent-%COMP%] {\n  position: absolute;\n  left: 12px;\n  top: 12px;\n  background: #ef4444;\n  color: #fff;\n  padding: 6px 10px;\n  border-radius: 8px;\n  font-weight: 700;\n  box-shadow: 0 6px 18px rgba(239, 68, 68, 0.18);\n}\n.thumbs[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 8px;\n  margin-top: 10px;\n}\n.thumbs[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  width: 64px;\n  height: 64px;\n  object-fit: cover;\n  border-radius: 8px;\n  cursor: pointer;\n  transition: transform .18s;\n}\n.thumbs[_ngcontent-%COMP%]   img[_ngcontent-%COMP%]:hover {\n  transform: translateY(-4px);\n}\n.thumbs[_ngcontent-%COMP%]   img.active[_ngcontent-%COMP%] {\n  outline: 3px solid var(--accent,#6dd5ed);\n  transform: translateY(-4px);\n}\n.title[_ngcontent-%COMP%] {\n  font-size: 1.4rem;\n  margin: 0 0 8px 0;\n}\n.meta[_ngcontent-%COMP%] {\n  color: var(--text-secondary);\n  margin-bottom: 12px;\n}\n.desc[_ngcontent-%COMP%] {\n  line-height: 1.6;\n  color: var(--text-secondary);\n  margin-bottom: 18px;\n}\n.buy[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  gap: 12px;\n}\n.price[_ngcontent-%COMP%] {\n  font-size: 1.6rem;\n  color: var(--accent,#6dd5ed);\n  font-weight: 800;\n}\n.actions[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 10px;\n}\n.presc-note[_ngcontent-%COMP%] {\n  margin-top: 14px;\n  color: #b45309;\n  font-weight: 700;\n}\n.related[_ngcontent-%COMP%] {\n  margin-top: 28px;\n}\n.rel-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(4, 1fr);\n  gap: 12px;\n}\n.rel-card[_ngcontent-%COMP%] {\n  background: var(--card-bg);\n  padding: 12px;\n  border-radius: 10px;\n  box-shadow: var(--card-shadow);\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n  align-items: center;\n}\n.rel-card[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 120px;\n  object-fit: cover;\n  border-radius: 8px;\n}\n.r-name[_ngcontent-%COMP%] {\n  font-size: 0.9rem;\n  font-weight: 700;\n  text-align: center;\n}\n.r-price[_ngcontent-%COMP%] {\n  color: var(--accent,#6dd5ed);\n  font-weight: 800;\n}\n.not-found[_ngcontent-%COMP%] {\n  max-width: 800px;\n  margin: 60px auto;\n  text-align: center;\n}\n@media (max-width: 900px) {\n  .grid[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n  .rel-grid[_ngcontent-%COMP%] {\n    grid-template-columns: repeat(2, 1fr);\n  }\n  .image-wrap[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n    height: 320px;\n  }\n}\n/*# sourceMappingURL=product.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ProductComponent, [{
    type: Component,
    args: [{ selector: "app-product", standalone: true, imports: [CommonModule, RouterLink], template: '<main class="product-page" *ngIf="product">\r\n  <div class="container">\r\n    <div class="grid">\r\n      <div class="left">\r\n        <div class="image-wrap">\r\n          <img [src]="currentImage || product.imageUrl" [alt]="product.name" />\r\n          <div class="ribbon" *ngIf="prescriptionRequired">Prescription</div>\r\n        </div>\r\n        <div class="thumbs">\r\n          <img *ngFor="let g of gallery" [src]="g" (click)="changeImage(g)" [class.active]="g===currentImage" alt="thumb" />\r\n        </div>\r\n      </div>\r\n      <div class="right">\r\n        <h1 class="title">{{ product.name }}</h1>\r\n        <div class="meta">Category: <strong>{{ product.category | titlecase }}</strong></div>\r\n        <p class="desc">{{ product.description }}</p>\r\n        <div class="specs">\r\n          <div><strong>Batch:</strong> {{ batchNumber }}</div>\r\n          <div><strong>Mfg Date:</strong> {{ manufactureDate }}</div>\r\n          <div><strong>Expiry:</strong> {{ expiryDate }}</div>\r\n          <div><strong>Manufacturer:</strong> {{ manufacturer }}</div>\r\n          <div><strong>Origin:</strong> {{ origin }}</div>\r\n          <div><strong>SKU:</strong> {{ sku }}</div>\r\n        </div>\r\n        <div class="buy">\r\n          <div class="price">\u20B9{{ product.price }}</div>\r\n          <div class="actions">\r\n            <button class="btn btn-primary" (click)="addToCart()">Add to Cart</button>\r\n            <a routerLink="/cart" class="btn btn-ghost">Go to Cart</a>\r\n          </div>\r\n        </div>\r\n        <div *ngIf="prescriptionRequired" class="presc-note">\u26A0\uFE0F This medicine may require a valid prescription. Upload one at checkout.</div>\r\n      </div>\r\n    </div>\r\n\r\n    <section class="related" *ngIf="related.length">\r\n      <h3>Related Products</h3>\r\n      <div class="rel-grid">\r\n        <article *ngFor="let r of related" class="rel-card">\r\n          <img [src]="r.imageUrl" [alt]="r.name" />\r\n          <div class="r-name">{{ r.name }}</div>\r\n          <div class="r-price">\u20B9{{ r.price }}</div>\r\n          <button class="btn btn-sm" (click)="cart.addItem(r,1)">Add</button>\r\n        </article>\r\n      </div>\r\n    </section>\r\n  </div>\r\n</main>\r\n\r\n<div *ngIf="!product" class="not-found">\r\n  <p>Product not found.</p>\r\n  <a routerLink="/categories" class="btn btn-ghost">Back to Categories</a>\r\n</div>\r\n', styles: ["/* src/app/pages/product/product.component.css */\n.product-page .container {\n  max-width: 1100px;\n  margin: 28px auto;\n  padding: 0 16px;\n}\n.grid {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 24px;\n  align-items: start;\n}\n.image-wrap {\n  border-radius: 12px;\n  overflow: hidden;\n  box-shadow: 0 12px 30px rgba(10, 12, 20, 0.08);\n}\n.image-wrap img {\n  width: 100%;\n  height: 420px;\n  object-fit: cover;\n  display: block;\n}\n.image-wrap .ribbon {\n  position: absolute;\n  left: 12px;\n  top: 12px;\n  background: #ef4444;\n  color: #fff;\n  padding: 6px 10px;\n  border-radius: 8px;\n  font-weight: 700;\n  box-shadow: 0 6px 18px rgba(239, 68, 68, 0.18);\n}\n.thumbs {\n  display: flex;\n  gap: 8px;\n  margin-top: 10px;\n}\n.thumbs img {\n  width: 64px;\n  height: 64px;\n  object-fit: cover;\n  border-radius: 8px;\n  cursor: pointer;\n  transition: transform .18s;\n}\n.thumbs img:hover {\n  transform: translateY(-4px);\n}\n.thumbs img.active {\n  outline: 3px solid var(--accent,#6dd5ed);\n  transform: translateY(-4px);\n}\n.title {\n  font-size: 1.4rem;\n  margin: 0 0 8px 0;\n}\n.meta {\n  color: var(--text-secondary);\n  margin-bottom: 12px;\n}\n.desc {\n  line-height: 1.6;\n  color: var(--text-secondary);\n  margin-bottom: 18px;\n}\n.buy {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  gap: 12px;\n}\n.price {\n  font-size: 1.6rem;\n  color: var(--accent,#6dd5ed);\n  font-weight: 800;\n}\n.actions {\n  display: flex;\n  gap: 10px;\n}\n.presc-note {\n  margin-top: 14px;\n  color: #b45309;\n  font-weight: 700;\n}\n.related {\n  margin-top: 28px;\n}\n.rel-grid {\n  display: grid;\n  grid-template-columns: repeat(4, 1fr);\n  gap: 12px;\n}\n.rel-card {\n  background: var(--card-bg);\n  padding: 12px;\n  border-radius: 10px;\n  box-shadow: var(--card-shadow);\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n  align-items: center;\n}\n.rel-card img {\n  width: 100%;\n  height: 120px;\n  object-fit: cover;\n  border-radius: 8px;\n}\n.r-name {\n  font-size: 0.9rem;\n  font-weight: 700;\n  text-align: center;\n}\n.r-price {\n  color: var(--accent,#6dd5ed);\n  font-weight: 800;\n}\n.not-found {\n  max-width: 800px;\n  margin: 60px auto;\n  text-align: center;\n}\n@media (max-width: 900px) {\n  .grid {\n    grid-template-columns: 1fr;\n  }\n  .rel-grid {\n    grid-template-columns: repeat(2, 1fr);\n  }\n  .image-wrap img {\n    height: 320px;\n  }\n}\n/*# sourceMappingURL=product.component.css.map */\n"] }]
  }], () => [{ type: ActivatedRoute }, { type: CartService }, { type: ProductService }], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ProductComponent, { className: "ProductComponent", filePath: "src/app/pages/product/product.component.ts", lineNumber: 15 });
})();
export {
  ProductComponent
};
//# sourceMappingURL=chunk-XI4N3YBU.js.map
