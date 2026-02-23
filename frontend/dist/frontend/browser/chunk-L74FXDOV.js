import {
  ProductService
} from "./chunk-BH3PONXV.js";
import {
  CartService
} from "./chunk-OZYCBPCB.js";
import {
  CommonModule,
  Component,
  NgForOf,
  NgIf,
  Router,
  RouterLink,
  TitleCasePipe,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵadvance,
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
  ɵɵpureFunction0,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵsanitizeUrl,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1
} from "./chunk-L4XC4GRF.js";

// src/app/pages/home/home.component.ts
var _c0 = () => ["/categories"];
function HomeComponent_article_25_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "article", 30);
    \u0275\u0275listener("click", function HomeComponent_article_25_Template_article_click_0_listener() {
      const deal_r2 = \u0275\u0275restoreView(_r1).$implicit;
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.navigateToProduct(deal_r2.product.id));
    });
    \u0275\u0275elementStart(1, "div", 31);
    \u0275\u0275element(2, "img", 32);
    \u0275\u0275elementStart(3, "div", 33);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(5, "div", 34)(6, "h3", 35);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "div", 36)(9, "span", 37);
    \u0275\u0275text(10);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "span", 38);
    \u0275\u0275text(12);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(13, "div", 39)(14, "button", 40);
    \u0275\u0275listener("click", function HomeComponent_article_25_Template_button_click_14_listener($event) {
      const deal_r2 = \u0275\u0275restoreView(_r1).$implicit;
      const ctx_r2 = \u0275\u0275nextContext();
      $event.stopPropagation();
      return \u0275\u0275resetView(ctx_r2.handleAddToCart(deal_r2.product, true, deal_r2.discountPercent));
    });
    \u0275\u0275text(15, "Add to cart");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const deal_r2 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275property("src", deal_r2.product.imageUrl, \u0275\u0275sanitizeUrl)("alt", deal_r2.product.name);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("-", deal_r2.discountPercent, "%");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(deal_r2.product.name);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("\u20B9", deal_r2.product.price, "");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("\u20B9", ctx_r2.discountedPrice(deal_r2.product, deal_r2.discountPercent), "");
  }
}
function HomeComponent_a_33_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 41)(1, "div", 42);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 43);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "div", 44);
    \u0275\u0275text(6, "Explore \u2192");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const c_r4 = ctx.$implicit;
    \u0275\u0275property("routerLink", \u0275\u0275pureFunction0(4, _c0))("fragment", c_r4.id);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(c_r4.icon);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(c_r4.title);
  }
}
function HomeComponent_article_41_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "article", 45);
    \u0275\u0275listener("click", function HomeComponent_article_41_Template_article_click_0_listener() {
      const p_r6 = \u0275\u0275restoreView(_r5).$implicit;
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.navigateToProduct(p_r6.id));
    });
    \u0275\u0275elementStart(1, "div", 46);
    \u0275\u0275element(2, "img", 32);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 47)(4, "div", 48);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "div", 49);
    \u0275\u0275text(7);
    \u0275\u0275pipe(8, "titlecase");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "div", 50)(10, "div", 51);
    \u0275\u0275text(11);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "button", 52);
    \u0275\u0275listener("click", function HomeComponent_article_41_Template_button_click_12_listener($event) {
      const p_r6 = \u0275\u0275restoreView(_r5).$implicit;
      const ctx_r2 = \u0275\u0275nextContext();
      $event.stopPropagation();
      return \u0275\u0275resetView(ctx_r2.handleAddToCart(p_r6));
    });
    \u0275\u0275text(13, "Add");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const p_r6 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275property("src", p_r6.imageUrl, \u0275\u0275sanitizeUrl)("alt", p_r6.name);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(p_r6.name);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(8, 5, p_r6.category));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1("\u20B9", p_r6.price, "");
  }
}
function HomeComponent_div_87_p_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p");
    \u0275\u0275text(1, "You're ordering ");
    \u0275\u0275elementStart(2, "strong");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275text(4, ". Please upload doctor's prescription to proceed.");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r2.uploadTarget.name);
  }
}
function HomeComponent_div_87_p_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p");
    \u0275\u0275text(1, "Upload any valid prescription from your device.");
    \u0275\u0275elementEnd();
  }
}
function HomeComponent_div_87_div_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 60);
    \u0275\u0275text(1, "Uploaded \u2014 added to cart \u2705");
    \u0275\u0275elementEnd();
  }
}
function HomeComponent_div_87_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 53)(1, "div", 54)(2, "button", 55);
    \u0275\u0275listener("click", function HomeComponent_div_87_Template_button_click_2_listener() {
      \u0275\u0275restoreView(_r7);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.closeModal());
    });
    \u0275\u0275text(3, "\u2715");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "h3");
    \u0275\u0275text(5, "Upload Prescription");
    \u0275\u0275elementEnd();
    \u0275\u0275template(6, HomeComponent_div_87_p_6_Template, 5, 1, "p", 56)(7, HomeComponent_div_87_p_7_Template, 2, 0, "p", 56);
    \u0275\u0275elementStart(8, "input", 57);
    \u0275\u0275listener("change", function HomeComponent_div_87_Template_input_change_8_listener($event) {
      \u0275\u0275restoreView(_r7);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.handleFileSelectedEvent($event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "div", 58)(10, "button", 7);
    \u0275\u0275listener("click", function HomeComponent_div_87_Template_button_click_10_listener() {
      \u0275\u0275restoreView(_r7);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.closeModal());
    });
    \u0275\u0275text(11, "Cancel");
    \u0275\u0275elementEnd()();
    \u0275\u0275template(12, HomeComponent_div_87_div_12_Template, 2, 0, "div", 59);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(6);
    \u0275\u0275property("ngIf", ctx_r2.uploadTarget);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r2.uploadTarget);
    \u0275\u0275advance(5);
    \u0275\u0275property("ngIf", ctx_r2.uploadSuccess);
  }
}
var HomeComponent = class _HomeComponent {
  productService;
  cart;
  router;
  products = [];
  deals = [];
  featured = [];
  categories = [
    { id: "baby-care", title: "Baby Care", icon: "\u{1F37C}" },
    { id: "vitamins", title: "Vitamins", icon: "\u{1F48A}" },
    { id: "physical-health-wellness", title: "Wellness", icon: "\u{1F343}" },
    { id: "protein-powder", title: "Protein", icon: "\u{1F964}" },
    { id: "first-aid", title: "First Aid", icon: "\u{1FA79}" },
    { id: "old-age", title: "Senior Care", icon: "\u{1F9D3}" }
  ];
  // Simulate prescription-required product ids
  prescriptionIds = /* @__PURE__ */ new Set([13, 25, 26, 82, 38, 63]);
  // Upload modal state
  showUploadModal = false;
  uploadTarget;
  uploadSuccess = false;
  constructor(productService, cart, router) {
    this.productService = productService;
    this.cart = cart;
    this.router = router;
  }
  ngOnInit() {
    this.productService.getAll().subscribe((products) => {
      this.products = products;
      this.deals = products.slice(0, 12).filter((_, i) => i % 2 === 0).slice(0, 4).map((p) => ({
        product: p,
        discountPercent: 20 + p.price % 15
      }));
      this.featured = products.slice(2, 8);
    });
  }
  navigateToProduct(id) {
    this.router.navigate(["/product", id]);
  }
  discountedPrice(product, percent) {
    return Math.round(product.price * (1 - percent / 100));
  }
  requiresPrescription(p) {
    return this.prescriptionIds.has(p.id);
  }
  handleAddToCart(p, isDeal = false, discountPercent = 0) {
    if (this.prescriptionIds.has(p.id)) {
      this.uploadTarget = p;
      this.showUploadModal = true;
      this.uploadSuccess = false;
      return;
    }
    this.cart.addItem(p, 1);
  }
  handleFileSelected(files) {
    if (!files || files.length === 0 || !this.uploadTarget)
      return;
    setTimeout(() => {
      this.cart.addItem(this.uploadTarget, 1);
      this.uploadSuccess = true;
      setTimeout(() => {
        this.showUploadModal = false;
        this.uploadTarget = void 0;
        this.uploadSuccess = false;
      }, 1100);
    }, 700);
  }
  handleFileSelectedEvent(event) {
    const input = event.target;
    this.handleFileSelected(input ? input.files : null);
  }
  closeModal() {
    this.showUploadModal = false;
    this.uploadTarget = void 0;
    this.uploadSuccess = false;
  }
  static \u0275fac = function HomeComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _HomeComponent)(\u0275\u0275directiveInject(ProductService), \u0275\u0275directiveInject(CartService), \u0275\u0275directiveInject(Router));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _HomeComponent, selectors: [["app-home"]], decls: 88, vars: 4, consts: [[1, "home-page"], [1, "hero"], [1, "hero-inner"], [1, "hero-copy"], [1, "lead"], [1, "hero-ctas"], ["routerLink", "/categories", 1, "btn", "btn-primary"], [1, "btn", "btn-ghost", 3, "click"], ["aria-hidden", "", 1, "hero-visual"], [1, "med-case"], ["src", "https://placehold.co/420x320/e8f4f8/1a1a2e?text=Medicines", "alt", "Medicines"], [1, "badge"], [1, "section"], [1, "section-header"], [1, "muted"], [1, "deals-grid"], ["class", "deal-card", 3, "click", 4, "ngFor", "ngForOf"], [1, "section", "alt"], [1, "categories-grid"], ["class", "cat-card", 3, "routerLink", "fragment", 4, "ngFor", "ngForOf"], [1, "products-grid"], ["class", "product-card", 3, "click", 4, "ngFor", "ngForOf"], [1, "section", "alt", "features"], [1, "features-grid"], [1, "feature-card"], [1, "f-ico"], [1, "prescription-cta"], [1, "cta-inner"], [1, "btn", "btn-primary", 3, "click"], ["class", "modal-backdrop", 4, "ngIf"], [1, "deal-card", 3, "click"], [1, "deal-image"], [3, "src", "alt"], [1, "pill"], [1, "deal-body"], [1, "deal-title"], [1, "prices"], [1, "original"], [1, "discounted"], [1, "deal-actions"], [1, "btn", "btn-outline", 3, "click"], [1, "cat-card", 3, "routerLink", "fragment"], [1, "cat-icon"], [1, "cat-title"], [1, "cat-cta"], [1, "product-card", 3, "click"], [1, "product-media"], [1, "product-body"], [1, "product-title"], [1, "product-meta"], [1, "product-bottom"], [1, "price"], [1, "btn", "btn-sm", 3, "click"], [1, "modal-backdrop"], [1, "modal"], [1, "modal-close", 3, "click"], [4, "ngIf"], ["type", "file", "accept", "image/*,application/pdf", 3, "change"], [1, "modal-actions"], ["class", "upload-success", 4, "ngIf"], [1, "upload-success"]], template: function HomeComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "main", 0)(1, "section", 1)(2, "div", 2)(3, "div", 3)(4, "h1");
      \u0275\u0275text(5, "Your Trusted Online Pharmacy");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(6, "p", 4);
      \u0275\u0275text(7, "Fast delivery \xB7 Genuine medicines \xB7 Expert support \u2014 every time you order.");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(8, "div", 5)(9, "a", 6);
      \u0275\u0275text(10, "Shop Now");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(11, "button", 7);
      \u0275\u0275listener("click", function HomeComponent_Template_button_click_11_listener() {
        return ctx.showUploadModal = true;
      });
      \u0275\u0275text(12, "Upload Prescription");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(13, "div", 8)(14, "div", 9);
      \u0275\u0275element(15, "img", 10);
      \u0275\u0275elementStart(16, "div", 11);
      \u0275\u0275text(17, "Free delivery on \u20B9499+");
      \u0275\u0275elementEnd()()()()();
      \u0275\u0275elementStart(18, "section", 12)(19, "div", 13)(20, "h2");
      \u0275\u0275text(21, "Deals of the Day");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(22, "p", 14);
      \u0275\u0275text(23, "Limited-time discounts \u2014 grab them before they're gone.");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(24, "div", 15);
      \u0275\u0275template(25, HomeComponent_article_25_Template, 16, 6, "article", 16);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(26, "section", 17)(27, "div", 13)(28, "h2");
      \u0275\u0275text(29, "Browse by Category");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(30, "p", 14);
      \u0275\u0275text(31, "Quick links to the most popular categories.");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(32, "div", 18);
      \u0275\u0275template(33, HomeComponent_a_33_Template, 7, 5, "a", 19);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(34, "section", 12)(35, "div", 13)(36, "h2");
      \u0275\u0275text(37, "Featured Products");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(38, "p", 14);
      \u0275\u0275text(39, "Hand-picked for your health and wellness.");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(40, "div", 20);
      \u0275\u0275template(41, HomeComponent_article_41_Template, 14, 7, "article", 21);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(42, "section", 22)(43, "div", 13)(44, "h2");
      \u0275\u0275text(45, "Why Choose NetPharma");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(46, "p", 14);
      \u0275\u0275text(47, "Trust, convenience and care \u2014 built into every order.");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(48, "div", 23)(49, "div", 24)(50, "div", 25);
      \u0275\u0275text(51, "\u26A1");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(52, "h4");
      \u0275\u0275text(53, "Fast Delivery");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(54, "p");
      \u0275\u0275text(55, "Same-day options in many areas.");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(56, "div", 24)(57, "div", 25);
      \u0275\u0275text(58, "\u2714\uFE0F");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(59, "h4");
      \u0275\u0275text(60, "Genuine Products");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(61, "p");
      \u0275\u0275text(62, "Licensed suppliers and batch-verified medicines.");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(63, "div", 24)(64, "div", 25);
      \u0275\u0275text(65, "\u{1F512}");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(66, "h4");
      \u0275\u0275text(67, "Secure Payment");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(68, "p");
      \u0275\u0275text(69, "Encrypted payments and easy refunds.");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(70, "div", 24)(71, "div", 25);
      \u0275\u0275text(72, "\u260E\uFE0F");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(73, "h4");
      \u0275\u0275text(74, "24/7 Support");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(75, "p");
      \u0275\u0275text(76, "Pharmacists and support staff available round the clock.");
      \u0275\u0275elementEnd()()()();
      \u0275\u0275elementStart(77, "section", 26)(78, "div", 27)(79, "div")(80, "h3");
      \u0275\u0275text(81, "Need a prescription medicine?");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(82, "p");
      \u0275\u0275text(83, "Upload your doctor\u2019s prescription and we\u2019ll take care of the rest.");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(84, "div")(85, "button", 28);
      \u0275\u0275listener("click", function HomeComponent_Template_button_click_85_listener() {
        return ctx.showUploadModal = true;
      });
      \u0275\u0275text(86, "Upload Prescription");
      \u0275\u0275elementEnd()()()();
      \u0275\u0275template(87, HomeComponent_div_87_Template, 13, 3, "div", 29);
      \u0275\u0275elementEnd();
    }
    if (rf & 2) {
      \u0275\u0275advance(25);
      \u0275\u0275property("ngForOf", ctx.deals);
      \u0275\u0275advance(8);
      \u0275\u0275property("ngForOf", ctx.categories);
      \u0275\u0275advance(8);
      \u0275\u0275property("ngForOf", ctx.featured);
      \u0275\u0275advance(46);
      \u0275\u0275property("ngIf", ctx.showUploadModal);
    }
  }, dependencies: [CommonModule, NgForOf, NgIf, TitleCasePipe, RouterLink], styles: ['\n\n.home-page[_ngcontent-%COMP%] {\n  --container: 1200px;\n  font-family:\n    Inter,\n    system-ui,\n    -apple-system,\n    "Segoe UI",\n    Roboto,\n    "Helvetica Neue",\n    Arial;\n  color: var(--text-primary);\n}\nmain.home-page[_ngcontent-%COMP%] {\n  padding-bottom: 64px;\n}\n.hero[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      135deg,\n      rgba(109, 213, 237, 0.08),\n      rgba(33, 147, 176, 0.03));\n  padding: 48px 16px;\n}\n.hero-inner[_ngcontent-%COMP%] {\n  max-width: var(--container);\n  margin: 0 auto;\n  display: flex;\n  align-items: center;\n  gap: 32px;\n}\n.hero-copy[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] {\n  font-size: 2.2rem;\n  margin: 0 0 12px 0;\n  letter-spacing: -0.4px;\n}\n.lead[_ngcontent-%COMP%] {\n  color: var(--text-secondary);\n  margin-bottom: 18px;\n}\n.hero-ctas[_ngcontent-%COMP%]   .btn[_ngcontent-%COMP%] {\n  margin-right: 12px;\n}\n.hero-visual[_ngcontent-%COMP%] {\n  flex: 1;\n  display: flex;\n  justify-content: center;\n}\n.med-case[_ngcontent-%COMP%] {\n  position: relative;\n  width: 420px;\n  border-radius: 12px;\n  overflow: hidden;\n  box-shadow: 0 10px 30px rgba(26, 26, 46, 0.08);\n  transform: translateY(0);\n  transition: transform 0.4s ease;\n}\n.med-case[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  width: 100%;\n  display: block;\n}\n.med-case[_ngcontent-%COMP%]   .badge[_ngcontent-%COMP%] {\n  position: absolute;\n  left: 12px;\n  bottom: 12px;\n  background:\n    linear-gradient(\n      90deg,\n      #6dd5ed,\n      #2193b0);\n  color: #fff;\n  padding: 6px 10px;\n  border-radius: 999px;\n  font-weight: 700;\n  font-size: 0.85rem;\n}\n.med-case[_ngcontent-%COMP%]:hover {\n  transform: translateY(-6px);\n}\n.section[_ngcontent-%COMP%] {\n  max-width: var(--container);\n  margin: 36px auto;\n  padding: 0 16px;\n}\n.section.alt[_ngcontent-%COMP%] {\n  background: transparent;\n}\n.section-header[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: flex-end;\n  gap: 12px;\n  margin-bottom: 16px;\n}\n.section-header[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 1.2rem;\n}\n.muted[_ngcontent-%COMP%] {\n  color: var(--text-secondary);\n  font-size: 0.95rem;\n}\n.deals-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(4, 1fr);\n  gap: 18px;\n}\n.deal-card[_ngcontent-%COMP%] {\n  background: var(--card-bg);\n  border-radius: 12px;\n  padding: 12px;\n  box-shadow: var(--card-shadow);\n  transition: transform 0.18s ease, box-shadow 0.18s ease;\n  border: 1px solid var(--navbar-border);\n}\n.deal-card[_ngcontent-%COMP%]:hover {\n  transform: translateY(-6px);\n  box-shadow: 0 16px 36px rgba(26, 26, 46, 0.08);\n}\n.deal-image[_ngcontent-%COMP%] {\n  position: relative;\n  height: 130px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  overflow: hidden;\n  border-radius: 8px;\n}\n.deal-image[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n}\n.pill[_ngcontent-%COMP%] {\n  position: absolute;\n  right: 10px;\n  top: 10px;\n  background:\n    linear-gradient(\n      90deg,\n      #ff7a7a,\n      #ff5a5a);\n  color: #fff;\n  padding: 6px 8px;\n  border-radius: 999px;\n  font-weight: 700;\n  font-size: 0.85rem;\n}\n.deal-body[_ngcontent-%COMP%] {\n  padding: 10px 6px;\n}\n.deal-title[_ngcontent-%COMP%] {\n  font-size: 0.95rem;\n  margin: 0 0 8px 0;\n  height: 38px;\n  overflow: hidden;\n}\n.prices[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 10px;\n  align-items: center;\n}\n.original[_ngcontent-%COMP%] {\n  text-decoration: line-through;\n  color: var(--text-secondary);\n}\n.discounted[_ngcontent-%COMP%] {\n  font-weight: 700;\n  color: var(--accent, #6dd5ed);\n}\n.deal-actions[_ngcontent-%COMP%] {\n  margin-top: 12px;\n}\n.categories-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(6, 1fr);\n  gap: 14px;\n}\n.cat-card[_ngcontent-%COMP%] {\n  background: var(--card-bg);\n  padding: 18px;\n  border-radius: 10px;\n  display: flex;\n  flex-direction: column;\n  align-items: flex-start;\n  gap: 8px;\n  text-decoration: none;\n  color: inherit;\n  box-shadow: var(--card-shadow);\n  border: 1px solid var(--navbar-border);\n  transition: transform 0.2s ease, box-shadow 0.2s ease;\n}\n.cat-card[_ngcontent-%COMP%]:hover {\n  transform: translateY(-6px);\n  box-shadow: 0 12px 30px rgba(26, 26, 46, 0.06);\n}\n.cat-icon[_ngcontent-%COMP%] {\n  font-size: 1.6rem;\n}\n.cat-title[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.cat-cta[_ngcontent-%COMP%] {\n  margin-top: auto;\n  color: var(--accent,#6dd5ed);\n  font-weight: 700;\n}\n.products-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(6, 1fr);\n  gap: 16px;\n}\n.product-card[_ngcontent-%COMP%] {\n  background: var(--card-bg);\n  border-radius: 10px;\n  overflow: hidden;\n  box-shadow: var(--card-shadow);\n  border: 1px solid var(--navbar-border);\n  transition: transform 0.18s ease;\n}\n.product-card[_ngcontent-%COMP%]:hover {\n  transform: translateY(-6px);\n}\n.product-media[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 140px;\n  object-fit: cover;\n}\n.product-body[_ngcontent-%COMP%] {\n  padding: 10px;\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n}\n.product-title[_ngcontent-%COMP%] {\n  font-weight: 700;\n  font-size: 0.95rem;\n}\n.product-meta[_ngcontent-%COMP%] {\n  color: var(--text-secondary);\n  font-size: 0.85rem;\n}\n.product-bottom[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n}\n.price[_ngcontent-%COMP%] {\n  color: var(--accent,#6dd5ed);\n  font-weight: 800;\n}\n.features-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(4, 1fr);\n  gap: 16px;\n}\n.feature-card[_ngcontent-%COMP%] {\n  background: var(--card-bg);\n  padding: 18px;\n  border-radius: 10px;\n  box-shadow: var(--card-shadow);\n  text-align: center;\n}\n.feature-card[_ngcontent-%COMP%]   .f-ico[_ngcontent-%COMP%] {\n  font-size: 1.6rem;\n  margin-bottom: 8px;\n}\n.prescription-cta[_ngcontent-%COMP%] {\n  margin: 32px 0;\n  background:\n    linear-gradient(\n      90deg,\n      #6dd5ed08,\n      #2193b008);\n  padding: 18px 16px;\n  border-radius: 12px;\n}\n.prescription-cta[_ngcontent-%COMP%]   .cta-inner[_ngcontent-%COMP%] {\n  max-width: var(--container);\n  margin: 0 auto;\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 10px;\n}\n.modal-backdrop[_ngcontent-%COMP%] {\n  position: fixed;\n  inset: 0;\n  background: rgba(10, 12, 20, 0.5);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  z-index: 2000;\n}\n.modal[_ngcontent-%COMP%] {\n  background: var(--card-bg);\n  padding: 20px;\n  border-radius: 10px;\n  max-width: 520px;\n  width: 94%;\n  box-shadow: 0 20px 50px rgba(10, 12, 20, 0.3);\n  border: 1px solid var(--navbar-border);\n  position: relative;\n}\n.modal-close[_ngcontent-%COMP%] {\n  position: absolute;\n  right: 12px;\n  top: 10px;\n  background: none;\n  border: none;\n  font-size: 1.1rem;\n  cursor: pointer;\n}\n.modal[_ngcontent-%COMP%]   input[type=file][_ngcontent-%COMP%] {\n  margin-top: 12px;\n}\n.upload-success[_ngcontent-%COMP%] {\n  margin-top: 10px;\n  color: #22c55e;\n  font-weight: 700;\n}\n.btn[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 8px;\n  padding: 10px 14px;\n  border-radius: 10px;\n  cursor: pointer;\n  border: none;\n}\n.btn-primary[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      90deg,\n      #6dd5ed,\n      #2193b0);\n  color: #fff;\n  font-weight: 800;\n}\n.btn-ghost[_ngcontent-%COMP%] {\n  background: transparent;\n  border: 1px solid var(--navbar-border);\n  color: var(--text-primary);\n}\n.btn-outline[_ngcontent-%COMP%] {\n  background: transparent;\n  border: 1px solid var(--navbar-border);\n  padding: 8px 10px;\n}\n.btn-sm[_ngcontent-%COMP%] {\n  padding: 6px 8px;\n  border-radius: 8px;\n}\n@media (max-width: 1100px) {\n  .deals-grid[_ngcontent-%COMP%] {\n    grid-template-columns: repeat(2, 1fr);\n  }\n  .products-grid[_ngcontent-%COMP%] {\n    grid-template-columns: repeat(3, 1fr);\n  }\n  .categories-grid[_ngcontent-%COMP%] {\n    grid-template-columns: repeat(3, 1fr);\n  }\n}\n@media (max-width: 760px) {\n  .hero-inner[_ngcontent-%COMP%] {\n    flex-direction: column-reverse;\n  }\n  .deals-grid[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n  .products-grid[_ngcontent-%COMP%] {\n    grid-template-columns: repeat(2, 1fr);\n  }\n  .categories-grid[_ngcontent-%COMP%] {\n    grid-template-columns: repeat(2, 1fr);\n  }\n  .features-grid[_ngcontent-%COMP%] {\n    grid-template-columns: repeat(2, 1fr);\n  }\n}\n@media (max-width: 420px) {\n  .products-grid[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n  .categories-grid[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n}\n/*# sourceMappingURL=home.component.css.map */'] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(HomeComponent, [{
    type: Component,
    args: [{ selector: "app-home", standalone: true, imports: [CommonModule, RouterLink], template: `<main class="home-page">\r
  <!-- HERO -->\r
  <section class="hero">\r
    <div class="hero-inner">\r
      <div class="hero-copy">\r
        <h1>Your Trusted Online Pharmacy</h1>\r
        <p class="lead">Fast delivery \xB7 Genuine medicines \xB7 Expert support \u2014 every time you order.</p>\r
        <div class="hero-ctas">\r
          <a routerLink="/categories" class="btn btn-primary">Shop Now</a>\r
          <button class="btn btn-ghost" (click)="showUploadModal = true">Upload Prescription</button>\r
        </div>\r
      </div>\r
      <div class="hero-visual" aria-hidden>\r
        <div class="med-case">\r
          <img src="https://placehold.co/420x320/e8f4f8/1a1a2e?text=Medicines" alt="Medicines" />\r
          <div class="badge">Free delivery on \u20B9499+</div>\r
        </div>\r
      </div>\r
    </div>\r
  </section>\r
\r
  <!-- Deals of the Day -->\r
  <section class="section">\r
    <div class="section-header">\r
      <h2>Deals of the Day</h2>\r
      <p class="muted">Limited-time discounts \u2014 grab them before they're gone.</p>\r
    </div>\r
    <div class="deals-grid">\r
      <article *ngFor="let deal of deals" class="deal-card" (click)="navigateToProduct(deal.product.id)">\r
        <div class="deal-image">\r
          <img [src]="deal.product.imageUrl" [alt]="deal.product.name" />\r
          <div class="pill">-{{ deal.discountPercent }}%</div>\r
        </div>\r
        <div class="deal-body">\r
          <h3 class="deal-title">{{ deal.product.name }}</h3>\r
          <div class="prices">\r
            <span class="original">\u20B9{{ deal.product.price }}</span>\r
            <span class="discounted">\u20B9{{ discountedPrice(deal.product, deal.discountPercent) }}</span>\r
          </div>\r
          <div class="deal-actions">\r
            <button class="btn btn-outline" (click)="$event.stopPropagation(); handleAddToCart(deal.product, true, deal.discountPercent)">Add to cart</button>\r
          </div>\r
        </div>\r
      </article>\r
    </div>\r
  </section>\r
\r
  <!-- Categories Preview -->\r
  <section class="section alt">\r
    <div class="section-header">\r
      <h2>Browse by Category</h2>\r
      <p class="muted">Quick links to the most popular categories.</p>\r
    </div>\r
    <div class="categories-grid">\r
      <a *ngFor="let c of categories" class="cat-card" [routerLink]="['/categories']" [fragment]="c.id">\r
        <div class="cat-icon">{{ c.icon }}</div>\r
        <div class="cat-title">{{ c.title }}</div>\r
        <div class="cat-cta">Explore \u2192</div>\r
      </a>\r
    </div>\r
  </section>\r
\r
  <!-- Featured Products -->\r
  <section class="section">\r
    <div class="section-header">\r
      <h2>Featured Products</h2>\r
      <p class="muted">Hand-picked for your health and wellness.</p>\r
    </div>\r
    <div class="products-grid">\r
      <article *ngFor="let p of featured" class="product-card" (click)="navigateToProduct(p.id)">\r
        <div class="product-media"><img [src]="p.imageUrl" [alt]="p.name" /></div>\r
        <div class="product-body">\r
          <div class="product-title">{{ p.name }}</div>\r
          <div class="product-meta">{{ p.category | titlecase }}</div>\r
          <div class="product-bottom">\r
            <div class="price">\u20B9{{ p.price }}</div>\r
            <button class="btn btn-sm" (click)="$event.stopPropagation(); handleAddToCart(p)">Add</button>\r
          </div>\r
        </div>\r
      </article>\r
    </div>\r
  </section>\r
\r
  <!-- Why choose us -->\r
  <section class="section alt features">\r
    <div class="section-header">\r
      <h2>Why Choose NetPharma</h2>\r
      <p class="muted">Trust, convenience and care \u2014 built into every order.</p>\r
    </div>\r
    <div class="features-grid">\r
      <div class="feature-card"><div class="f-ico">\u26A1</div><h4>Fast Delivery</h4><p>Same-day options in many areas.</p></div>\r
      <div class="feature-card"><div class="f-ico">\u2714\uFE0F</div><h4>Genuine Products</h4><p>Licensed suppliers and batch-verified medicines.</p></div>\r
      <div class="feature-card"><div class="f-ico">\u{1F512}</div><h4>Secure Payment</h4><p>Encrypted payments and easy refunds.</p></div>\r
      <div class="feature-card"><div class="f-ico">\u260E\uFE0F</div><h4>24/7 Support</h4><p>Pharmacists and support staff available round the clock.</p></div>\r
    </div>\r
  </section>\r
\r
  <!-- Prescription Upload CTA Banner -->\r
  <section class="prescription-cta">\r
    <div class="cta-inner">\r
      <div>\r
        <h3>Need a prescription medicine?</h3>\r
        <p>Upload your doctor\u2019s prescription and we\u2019ll take care of the rest.</p>\r
      </div>\r
      <div>\r
        <button class="btn btn-primary" (click)="showUploadModal = true">Upload Prescription</button>\r
      </div>\r
    </div>\r
  </section>\r
\r
  <!-- Upload Modal (simple) -->\r
  <div class="modal-backdrop" *ngIf="showUploadModal">\r
    <div class="modal">\r
      <button class="modal-close" (click)="closeModal()">\u2715</button>\r
      <h3>Upload Prescription</h3>\r
      <p *ngIf="uploadTarget">You're ordering <strong>{{ uploadTarget.name }}</strong>. Please upload doctor's prescription to proceed.</p>\r
      <p *ngIf="!uploadTarget">Upload any valid prescription from your device.</p>\r
      <input type="file" (change)="handleFileSelectedEvent($event)" accept="image/*,application/pdf" />\r
      <div class="modal-actions">\r
        <button class="btn btn-ghost" (click)="closeModal()">Cancel</button>\r
      </div>\r
      <div class="upload-success" *ngIf="uploadSuccess">Uploaded \u2014 added to cart \u2705</div>\r
    </div>\r
  </div>\r
\r
</main>\r
`, styles: ['/* src/app/pages/home/home.component.css */\n.home-page {\n  --container: 1200px;\n  font-family:\n    Inter,\n    system-ui,\n    -apple-system,\n    "Segoe UI",\n    Roboto,\n    "Helvetica Neue",\n    Arial;\n  color: var(--text-primary);\n}\nmain.home-page {\n  padding-bottom: 64px;\n}\n.hero {\n  background:\n    linear-gradient(\n      135deg,\n      rgba(109, 213, 237, 0.08),\n      rgba(33, 147, 176, 0.03));\n  padding: 48px 16px;\n}\n.hero-inner {\n  max-width: var(--container);\n  margin: 0 auto;\n  display: flex;\n  align-items: center;\n  gap: 32px;\n}\n.hero-copy h1 {\n  font-size: 2.2rem;\n  margin: 0 0 12px 0;\n  letter-spacing: -0.4px;\n}\n.lead {\n  color: var(--text-secondary);\n  margin-bottom: 18px;\n}\n.hero-ctas .btn {\n  margin-right: 12px;\n}\n.hero-visual {\n  flex: 1;\n  display: flex;\n  justify-content: center;\n}\n.med-case {\n  position: relative;\n  width: 420px;\n  border-radius: 12px;\n  overflow: hidden;\n  box-shadow: 0 10px 30px rgba(26, 26, 46, 0.08);\n  transform: translateY(0);\n  transition: transform 0.4s ease;\n}\n.med-case img {\n  width: 100%;\n  display: block;\n}\n.med-case .badge {\n  position: absolute;\n  left: 12px;\n  bottom: 12px;\n  background:\n    linear-gradient(\n      90deg,\n      #6dd5ed,\n      #2193b0);\n  color: #fff;\n  padding: 6px 10px;\n  border-radius: 999px;\n  font-weight: 700;\n  font-size: 0.85rem;\n}\n.med-case:hover {\n  transform: translateY(-6px);\n}\n.section {\n  max-width: var(--container);\n  margin: 36px auto;\n  padding: 0 16px;\n}\n.section.alt {\n  background: transparent;\n}\n.section-header {\n  display: flex;\n  justify-content: space-between;\n  align-items: flex-end;\n  gap: 12px;\n  margin-bottom: 16px;\n}\n.section-header h2 {\n  margin: 0;\n  font-size: 1.2rem;\n}\n.muted {\n  color: var(--text-secondary);\n  font-size: 0.95rem;\n}\n.deals-grid {\n  display: grid;\n  grid-template-columns: repeat(4, 1fr);\n  gap: 18px;\n}\n.deal-card {\n  background: var(--card-bg);\n  border-radius: 12px;\n  padding: 12px;\n  box-shadow: var(--card-shadow);\n  transition: transform 0.18s ease, box-shadow 0.18s ease;\n  border: 1px solid var(--navbar-border);\n}\n.deal-card:hover {\n  transform: translateY(-6px);\n  box-shadow: 0 16px 36px rgba(26, 26, 46, 0.08);\n}\n.deal-image {\n  position: relative;\n  height: 130px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  overflow: hidden;\n  border-radius: 8px;\n}\n.deal-image img {\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n}\n.pill {\n  position: absolute;\n  right: 10px;\n  top: 10px;\n  background:\n    linear-gradient(\n      90deg,\n      #ff7a7a,\n      #ff5a5a);\n  color: #fff;\n  padding: 6px 8px;\n  border-radius: 999px;\n  font-weight: 700;\n  font-size: 0.85rem;\n}\n.deal-body {\n  padding: 10px 6px;\n}\n.deal-title {\n  font-size: 0.95rem;\n  margin: 0 0 8px 0;\n  height: 38px;\n  overflow: hidden;\n}\n.prices {\n  display: flex;\n  gap: 10px;\n  align-items: center;\n}\n.original {\n  text-decoration: line-through;\n  color: var(--text-secondary);\n}\n.discounted {\n  font-weight: 700;\n  color: var(--accent, #6dd5ed);\n}\n.deal-actions {\n  margin-top: 12px;\n}\n.categories-grid {\n  display: grid;\n  grid-template-columns: repeat(6, 1fr);\n  gap: 14px;\n}\n.cat-card {\n  background: var(--card-bg);\n  padding: 18px;\n  border-radius: 10px;\n  display: flex;\n  flex-direction: column;\n  align-items: flex-start;\n  gap: 8px;\n  text-decoration: none;\n  color: inherit;\n  box-shadow: var(--card-shadow);\n  border: 1px solid var(--navbar-border);\n  transition: transform 0.2s ease, box-shadow 0.2s ease;\n}\n.cat-card:hover {\n  transform: translateY(-6px);\n  box-shadow: 0 12px 30px rgba(26, 26, 46, 0.06);\n}\n.cat-icon {\n  font-size: 1.6rem;\n}\n.cat-title {\n  font-weight: 700;\n}\n.cat-cta {\n  margin-top: auto;\n  color: var(--accent,#6dd5ed);\n  font-weight: 700;\n}\n.products-grid {\n  display: grid;\n  grid-template-columns: repeat(6, 1fr);\n  gap: 16px;\n}\n.product-card {\n  background: var(--card-bg);\n  border-radius: 10px;\n  overflow: hidden;\n  box-shadow: var(--card-shadow);\n  border: 1px solid var(--navbar-border);\n  transition: transform 0.18s ease;\n}\n.product-card:hover {\n  transform: translateY(-6px);\n}\n.product-media img {\n  width: 100%;\n  height: 140px;\n  object-fit: cover;\n}\n.product-body {\n  padding: 10px;\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n}\n.product-title {\n  font-weight: 700;\n  font-size: 0.95rem;\n}\n.product-meta {\n  color: var(--text-secondary);\n  font-size: 0.85rem;\n}\n.product-bottom {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n}\n.price {\n  color: var(--accent,#6dd5ed);\n  font-weight: 800;\n}\n.features-grid {\n  display: grid;\n  grid-template-columns: repeat(4, 1fr);\n  gap: 16px;\n}\n.feature-card {\n  background: var(--card-bg);\n  padding: 18px;\n  border-radius: 10px;\n  box-shadow: var(--card-shadow);\n  text-align: center;\n}\n.feature-card .f-ico {\n  font-size: 1.6rem;\n  margin-bottom: 8px;\n}\n.prescription-cta {\n  margin: 32px 0;\n  background:\n    linear-gradient(\n      90deg,\n      #6dd5ed08,\n      #2193b008);\n  padding: 18px 16px;\n  border-radius: 12px;\n}\n.prescription-cta .cta-inner {\n  max-width: var(--container);\n  margin: 0 auto;\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 10px;\n}\n.modal-backdrop {\n  position: fixed;\n  inset: 0;\n  background: rgba(10, 12, 20, 0.5);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  z-index: 2000;\n}\n.modal {\n  background: var(--card-bg);\n  padding: 20px;\n  border-radius: 10px;\n  max-width: 520px;\n  width: 94%;\n  box-shadow: 0 20px 50px rgba(10, 12, 20, 0.3);\n  border: 1px solid var(--navbar-border);\n  position: relative;\n}\n.modal-close {\n  position: absolute;\n  right: 12px;\n  top: 10px;\n  background: none;\n  border: none;\n  font-size: 1.1rem;\n  cursor: pointer;\n}\n.modal input[type=file] {\n  margin-top: 12px;\n}\n.upload-success {\n  margin-top: 10px;\n  color: #22c55e;\n  font-weight: 700;\n}\n.btn {\n  display: inline-flex;\n  align-items: center;\n  gap: 8px;\n  padding: 10px 14px;\n  border-radius: 10px;\n  cursor: pointer;\n  border: none;\n}\n.btn-primary {\n  background:\n    linear-gradient(\n      90deg,\n      #6dd5ed,\n      #2193b0);\n  color: #fff;\n  font-weight: 800;\n}\n.btn-ghost {\n  background: transparent;\n  border: 1px solid var(--navbar-border);\n  color: var(--text-primary);\n}\n.btn-outline {\n  background: transparent;\n  border: 1px solid var(--navbar-border);\n  padding: 8px 10px;\n}\n.btn-sm {\n  padding: 6px 8px;\n  border-radius: 8px;\n}\n@media (max-width: 1100px) {\n  .deals-grid {\n    grid-template-columns: repeat(2, 1fr);\n  }\n  .products-grid {\n    grid-template-columns: repeat(3, 1fr);\n  }\n  .categories-grid {\n    grid-template-columns: repeat(3, 1fr);\n  }\n}\n@media (max-width: 760px) {\n  .hero-inner {\n    flex-direction: column-reverse;\n  }\n  .deals-grid {\n    grid-template-columns: 1fr;\n  }\n  .products-grid {\n    grid-template-columns: repeat(2, 1fr);\n  }\n  .categories-grid {\n    grid-template-columns: repeat(2, 1fr);\n  }\n  .features-grid {\n    grid-template-columns: repeat(2, 1fr);\n  }\n}\n@media (max-width: 420px) {\n  .products-grid {\n    grid-template-columns: 1fr;\n  }\n  .categories-grid {\n    grid-template-columns: 1fr;\n  }\n}\n/*# sourceMappingURL=home.component.css.map */\n'] }]
  }], () => [{ type: ProductService }, { type: CartService }, { type: Router }], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(HomeComponent, { className: "HomeComponent", filePath: "src/app/pages/home/home.component.ts", lineNumber: 15 });
})();
export {
  HomeComponent
};
//# sourceMappingURL=chunk-L74FXDOV.js.map
