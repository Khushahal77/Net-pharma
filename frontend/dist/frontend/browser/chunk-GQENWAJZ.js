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
  __spreadProps,
  __spreadValues,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵattribute,
  ɵɵclassProp,
  ɵɵdefineComponent,
  ɵɵdirectiveInject,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnextContext,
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

// src/app/pages/categories/categories.component.ts
var _c0 = () => [];
function CategoriesComponent_div_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 13)(1, "div", 14);
    \u0275\u0275text(2, "\u{1F48A}");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "h3", 15);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "span", 16);
    \u0275\u0275text(6, "\u2192");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const section_r1 = ctx.$implicit;
    \u0275\u0275attribute("data-category", section_r1.id);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(section_r1.title);
  }
}
function CategoriesComponent_section_15_div_7_div_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 37)(1, "span", 38);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const product_r3 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", product_r3.discountPercent, "% OFF");
  }
}
function CategoriesComponent_section_15_div_7_div_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 39);
    \u0275\u0275text(1, "Limited");
    \u0275\u0275elementEnd();
  }
}
function CategoriesComponent_section_15_div_7_span_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 40);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const product_r3 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("\u20B9", product_r3.originalPrice, "");
  }
}
function CategoriesComponent_section_15_div_7_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 23)(1, "div", 24);
    \u0275\u0275element(2, "img", 25);
    \u0275\u0275template(3, CategoriesComponent_section_15_div_7_div_3_Template, 3, 1, "div", 26)(4, CategoriesComponent_section_15_div_7_div_4_Template, 2, 0, "div", 27);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "div", 28)(6, "h3", 29);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "p", 30);
    \u0275\u0275text(9);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "div", 31)(11, "div", 32);
    \u0275\u0275template(12, CategoriesComponent_section_15_div_7_span_12_Template, 2, 1, "span", 33);
    \u0275\u0275elementStart(13, "span", 34);
    \u0275\u0275text(14);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(15, "button", 35);
    \u0275\u0275listener("click", function CategoriesComponent_section_15_div_7_Template_button_click_15_listener() {
      const product_r3 = \u0275\u0275restoreView(_r2).$implicit;
      const ctx_r3 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r3.addToCart(product_r3));
    });
    \u0275\u0275elementStart(16, "span", 36);
    \u0275\u0275text(17, "\u{1F6D2}");
    \u0275\u0275elementEnd();
    \u0275\u0275text(18, " Add to Cart ");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const product_r3 = ctx.$implicit;
    \u0275\u0275classProp("has-discount", product_r3.discountPercent)("limited-offer", product_r3.isLimited);
    \u0275\u0275advance(2);
    \u0275\u0275property("src", product_r3.imageUrl, \u0275\u0275sanitizeUrl)("alt", product_r3.name);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", product_r3.discountPercent);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", product_r3.isLimited);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(product_r3.name);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(product_r3.description);
    \u0275\u0275advance(3);
    \u0275\u0275property("ngIf", product_r3.originalPrice);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("\u20B9", product_r3.price, "");
  }
}
function CategoriesComponent_section_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "section", 17)(1, "div", 18)(2, "h2", 19);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span", 20);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "div", 21);
    \u0275\u0275template(7, CategoriesComponent_section_15_div_7_Template, 19, 12, "div", 22);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const section_r5 = ctx.$implicit;
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275classProp("fade-in", true);
    \u0275\u0275property("id", section_r5.id);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(section_r5.title);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", (ctx_r3.productsByCategory[section_r5.id] || \u0275\u0275pureFunction0(6, _c0)).length, " products");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngForOf", ctx_r3.productsByCategory[section_r5.id]);
  }
}
var CATEGORY_SECTIONS = [
  { id: "baby-care", title: "Baby Care", banner: "https://placehold.co/1200x200/e8f4f8/1a1a2e?text=Baby+Care" },
  { id: "pregnancy", title: "Pregnancy", banner: "https://placehold.co/1200x200/e8f4f8/1a1a2e?text=Pregnancy" },
  { id: "physical-health-wellness", title: "Physical Health & Wellness", banner: "https://placehold.co/1200x200/e8f4f8/1a1a2e?text=Health+%26+Wellness" },
  { id: "vitamins", title: "Vitamins", banner: "https://placehold.co/1200x200/e8f4f8/1a1a2e?text=Vitamins" },
  { id: "daily-needs", title: "Daily Needs", banner: "https://placehold.co/1200x200/e8f4f8/1a1a2e?text=Daily+Needs" },
  { id: "protein-powder", title: "Protein Powder", banner: "https://placehold.co/1200x200/e8f4f8/1a1a2e?text=Protein+Powder" },
  { id: "old-age", title: "Old Age (60+)", banner: "https://placehold.co/1200x200/e8f4f8/1a1a2e?text=Senior+Care" },
  { id: "first-aid", title: "First Aid", banner: "https://placehold.co/1200x200/e8f4f8/1a1a2e?text=First+Aid" }
];
var CategoriesComponent = class _CategoriesComponent {
  route;
  cart;
  productService;
  sections = CATEGORY_SECTIONS;
  productsByCategory = {};
  scrollPending = null;
  visibleProducts = /* @__PURE__ */ new Set();
  constructor(route, cart, productService) {
    this.route = route;
    this.cart = cart;
    this.productService = productService;
  }
  ngOnInit() {
    const fragment = this.route.snapshot.fragment;
    if (fragment) {
      this.scrollPending = fragment;
    }
    this.route.fragment.subscribe((f) => {
      if (f)
        this.scrollPending = f;
    });
    this.productService.getAll().subscribe((products) => {
      for (const section of CATEGORY_SECTIONS) {
        this.productsByCategory[section.id] = products.filter((p) => p.category === section.id).map((product, index) => {
          if (index % 3 === 0) {
            const discount = [15, 20, 25][index % 3];
            return __spreadProps(__spreadValues({}, product), {
              originalPrice: product.price,
              discountPercent: discount,
              price: Math.round(product.price * (1 - discount / 100)),
              isLimited: index % 5 === 0
            });
          }
          return product;
        });
      }
    });
  }
  ngAfterViewChecked() {
    if (this.scrollPending) {
      const el = document.getElementById(this.scrollPending);
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
        this.scrollPending = null;
      }
    }
  }
  addToCart(product) {
    this.cart.addItem(product);
  }
  onProductVisible(productId) {
    this.visibleProducts.add(productId);
  }
  static \u0275fac = function CategoriesComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _CategoriesComponent)(\u0275\u0275directiveInject(ActivatedRoute), \u0275\u0275directiveInject(CartService), \u0275\u0275directiveInject(ProductService));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _CategoriesComponent, selectors: [["app-categories"]], decls: 16, vars: 2, consts: [[1, "categories-page"], [1, "hero-banner"], [1, "hero-overlay"], [1, "hero-content"], [1, "hero-title"], [1, "hero-subtitle"], [1, "categories-container"], [1, "categories-grid-section"], [1, "section-heading"], [1, "category-cards-grid"], ["class", "category-card", 4, "ngFor", "ngForOf"], [1, "products-sections"], ["class", "product-section", 3, "id", "fade-in", 4, "ngFor", "ngForOf"], [1, "category-card"], [1, "category-icon"], [1, "category-title"], [1, "category-arrow"], [1, "product-section", 3, "id"], [1, "section-header"], [1, "section-title"], [1, "product-count"], [1, "product-grid"], ["class", "product-card", 3, "has-discount", "limited-offer", 4, "ngFor", "ngForOf"], [1, "product-card"], [1, "product-image-container"], [1, "product-image", 3, "src", "alt"], ["class", "discount-badge", 4, "ngIf"], ["class", "limited-ribbon", 4, "ngIf"], [1, "product-content"], [1, "product-name"], [1, "product-desc"], [1, "price-section"], [1, "price-container"], ["class", "original-price", 4, "ngIf"], [1, "current-price"], [1, "btn-add-cart", 3, "click"], [1, "btn-icon"], [1, "discount-badge"], [1, "discount-percent"], [1, "limited-ribbon"], [1, "original-price"]], template: function CategoriesComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0)(1, "section", 1);
      \u0275\u0275element(2, "div", 2);
      \u0275\u0275elementStart(3, "div", 3)(4, "h1", 4);
      \u0275\u0275text(5, "Shop by Category");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(6, "p", 5);
      \u0275\u0275text(7, "Browse our premium medical and wellness products carefully curated for your health needs");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(8, "div", 6)(9, "section", 7)(10, "h2", 8);
      \u0275\u0275text(11, "All Categories");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(12, "div", 9);
      \u0275\u0275template(13, CategoriesComponent_div_13_Template, 7, 2, "div", 10);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(14, "div", 11);
      \u0275\u0275template(15, CategoriesComponent_section_15_Template, 8, 7, "section", 12);
      \u0275\u0275elementEnd()()();
    }
    if (rf & 2) {
      \u0275\u0275advance(13);
      \u0275\u0275property("ngForOf", ctx.sections);
      \u0275\u0275advance(2);
      \u0275\u0275property("ngForOf", ctx.sections);
    }
  }, dependencies: [CommonModule, NgForOf, NgIf], styles: ['\n\n[_nghost-%COMP%] {\n  --animation-duration: 0.6s;\n  --transition-timing: cubic-bezier(0.4, 0, 0.2, 1);\n}\n.categories-page[_ngcontent-%COMP%] {\n  background: var(--bg-primary);\n  color: var(--text-primary);\n  transition: background-color 0.3s ease, color 0.3s ease;\n  min-height: 100vh;\n  padding-bottom: 60px;\n}\n.hero-banner[_ngcontent-%COMP%] {\n  position: relative;\n  width: 100%;\n  height: 480px;\n  background:\n    linear-gradient(\n      135deg,\n      #1a1a2e 0%,\n      #16213e 50%,\n      #0f3460 100%);\n  overflow: hidden;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n}\n.hero-banner[_ngcontent-%COMP%]::before {\n  content: "";\n  position: absolute;\n  top: -50%;\n  left: -50%;\n  width: 200%;\n  height: 200%;\n  background:\n    radial-gradient(\n      circle at 20% 50%,\n      rgba(109, 213, 237, 0.15) 0%,\n      transparent 50%),\n    radial-gradient(\n      circle at 80% 80%,\n      rgba(33, 147, 176, 0.1) 0%,\n      transparent 50%);\n  animation: _ngcontent-%COMP%_gradientShift 15s ease infinite;\n}\n@keyframes _ngcontent-%COMP%_gradientShift {\n  0%, 100% {\n    transform: translate(0, 0);\n  }\n  50% {\n    transform: translate(20px, 20px);\n  }\n}\n.hero-overlay[_ngcontent-%COMP%] {\n  position: absolute;\n  top: 0;\n  left: 0;\n  right: 0;\n  bottom: 0;\n  background: rgba(0, 0, 0, 0.4);\n}\n.hero-content[_ngcontent-%COMP%] {\n  position: relative;\n  z-index: 2;\n  text-align: center;\n  color: #fff;\n  animation: _ngcontent-%COMP%_fadeInDown 0.8s ease-out;\n}\n@keyframes _ngcontent-%COMP%_fadeInDown {\n  from {\n    opacity: 0;\n    transform: translateY(-30px);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0);\n  }\n}\n.hero-title[_ngcontent-%COMP%] {\n  font-size: 3.5rem;\n  font-weight: 800;\n  margin: 0 0 16px 0;\n  background:\n    linear-gradient(\n      135deg,\n      #6dd5ed 0%,\n      #2193b0 100%);\n  -webkit-background-clip: text;\n  -webkit-text-fill-color: transparent;\n  background-clip: text;\n  text-shadow: none;\n}\n.hero-subtitle[_ngcontent-%COMP%] {\n  font-size: 1.2rem;\n  color: rgba(255, 255, 255, 0.9);\n  max-width: 700px;\n  margin: 0;\n  line-height: 1.6;\n}\n.categories-container[_ngcontent-%COMP%] {\n  max-width: 1400px;\n  margin: 0 auto;\n  padding: 0 20px;\n}\n.categories-grid-section[_ngcontent-%COMP%] {\n  padding: 60px 0 40px 0;\n  animation: _ngcontent-%COMP%_fadeInUp 0.8s ease-out 0.2s both;\n}\n@keyframes _ngcontent-%COMP%_fadeInUp {\n  from {\n    opacity: 0;\n    transform: translateY(30px);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0);\n  }\n}\n.section-heading[_ngcontent-%COMP%] {\n  font-size: 2rem;\n  font-weight: 700;\n  color: var(--text-primary);\n  margin: 0 0 32px 0;\n  text-align: center;\n  transition: color 0.3s ease;\n}\n.category-cards-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));\n  gap: 20px;\n  margin-bottom: 60px;\n}\n.category-card[_ngcontent-%COMP%] {\n  background: var(--card-bg);\n  border: 2px solid transparent;\n  border-radius: 16px;\n  padding: 32px 24px;\n  text-align: center;\n  cursor: pointer;\n  transition: all 0.3s var(--transition-timing);\n  position: relative;\n  overflow: hidden;\n  box-shadow: var(--card-shadow);\n  animation: _ngcontent-%COMP%_slideUp 0.6s ease-out backwards;\n}\n.category-card[_ngcontent-%COMP%]:nth-child(1) {\n  animation-delay: 0.1s;\n}\n.category-card[_ngcontent-%COMP%]:nth-child(2) {\n  animation-delay: 0.2s;\n}\n.category-card[_ngcontent-%COMP%]:nth-child(3) {\n  animation-delay: 0.3s;\n}\n.category-card[_ngcontent-%COMP%]:nth-child(4) {\n  animation-delay: 0.4s;\n}\n.category-card[_ngcontent-%COMP%]:nth-child(5) {\n  animation-delay: 0.5s;\n}\n.category-card[_ngcontent-%COMP%]:nth-child(6) {\n  animation-delay: 0.6s;\n}\n.category-card[_ngcontent-%COMP%]:nth-child(7) {\n  animation-delay: 0.7s;\n}\n.category-card[_ngcontent-%COMP%]:nth-child(8) {\n  animation-delay: 0.8s;\n}\n@keyframes _ngcontent-%COMP%_slideUp {\n  from {\n    opacity: 0;\n    transform: translateY(40px);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0);\n  }\n}\n.category-card[_ngcontent-%COMP%]::before {\n  content: "";\n  position: absolute;\n  top: 0;\n  left: -100%;\n  width: 100%;\n  height: 100%;\n  background:\n    linear-gradient(\n      90deg,\n      transparent,\n      rgba(255, 255, 255, 0.1),\n      transparent);\n  transition: left 0.5s ease;\n}\n.category-card[_ngcontent-%COMP%]:hover::before {\n  left: 100%;\n}\n.category-card[_ngcontent-%COMP%]:hover {\n  transform: translateY(-8px) scale(1.05);\n  border-color: #6dd5ed;\n  box-shadow: 0 12px 32px rgba(109, 213, 237, 0.25);\n}\n.category-icon[_ngcontent-%COMP%] {\n  font-size: 3rem;\n  margin-bottom: 12px;\n  display: block;\n  transition: transform 0.3s ease;\n}\n.category-card[_ngcontent-%COMP%]:hover   .category-icon[_ngcontent-%COMP%] {\n  transform: scale(1.2) rotate(10deg);\n}\n.category-title[_ngcontent-%COMP%] {\n  font-size: 1.15rem;\n  font-weight: 700;\n  color: var(--text-primary);\n  margin: 12px 0;\n  transition: color 0.3s ease;\n}\n.category-arrow[_ngcontent-%COMP%] {\n  display: inline-block;\n  color: #6dd5ed;\n  font-size: 1.5rem;\n  opacity: 0;\n  transform: translateX(-10px);\n  transition: all 0.3s ease;\n  margin-left: 8px;\n}\n.category-card[_ngcontent-%COMP%]:hover   .category-arrow[_ngcontent-%COMP%] {\n  opacity: 1;\n  transform: translateX(0);\n}\n.products-sections[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 80px;\n}\n.product-section[_ngcontent-%COMP%] {\n  scroll-margin-top: 80px;\n  animation: _ngcontent-%COMP%_fadeInUp 0.8s ease-out;\n}\n.fade-in[_ngcontent-%COMP%] {\n  opacity: 1;\n}\n.section-header[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  margin-bottom: 32px;\n  padding-bottom: 16px;\n  border-bottom: 2px solid var(--navbar-border);\n}\n.section-title[_ngcontent-%COMP%] {\n  font-size: 1.8rem;\n  font-weight: 700;\n  color: var(--text-primary);\n  margin: 0;\n  transition: color 0.3s ease;\n}\n.product-count[_ngcontent-%COMP%] {\n  font-size: 0.95rem;\n  color: var(--text-secondary);\n  background: var(--bg-primary);\n  padding: 6px 14px;\n  border-radius: 20px;\n  border: 1px solid var(--navbar-border);\n  transition: all 0.3s ease;\n}\n.product-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));\n  gap: 24px;\n  animation: _ngcontent-%COMP%_fadeInUp 0.8s ease-out 0.2s both;\n}\n.product-card[_ngcontent-%COMP%] {\n  background: var(--card-bg);\n  border: 1px solid var(--navbar-border);\n  border-radius: 12px;\n  overflow: hidden;\n  transition: all 0.3s var(--transition-timing);\n  display: flex;\n  flex-direction: column;\n  height: 100%;\n  box-shadow: var(--card-shadow);\n  position: relative;\n}\n.product-card[_ngcontent-%COMP%]:hover {\n  transform: translateY(-8px) scale(1.02);\n  box-shadow: 0 12px 32px rgba(109, 213, 237, 0.2);\n  border-color: #6dd5ed;\n}\n.product-card.has-discount[_ngcontent-%COMP%] {\n  border-color: #fb9240;\n}\n.product-card.limited-offer[_ngcontent-%COMP%]::after {\n  content: "";\n  position: absolute;\n  top: 0;\n  right: 0;\n  width: 60px;\n  height: 60px;\n  background:\n    linear-gradient(\n      135deg,\n      transparent 50%,\n      rgba(251, 146, 60, 0.2) 50%);\n  pointer-events: none;\n}\n.product-image-container[_ngcontent-%COMP%] {\n  position: relative;\n  aspect-ratio: 1;\n  background: var(--bg-primary);\n  overflow: hidden;\n}\n.product-image[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n  transition: transform 0.3s ease;\n}\n.product-card[_ngcontent-%COMP%]:hover   .product-image[_ngcontent-%COMP%] {\n  transform: scale(1.1);\n}\n.discount-badge[_ngcontent-%COMP%] {\n  position: absolute;\n  top: 12px;\n  left: 12px;\n  background:\n    linear-gradient(\n      135deg,\n      #ef4444 0%,\n      #fb9240 100%);\n  color: #fff;\n  padding: 8px 12px;\n  border-radius: 8px;\n  font-weight: 700;\n  font-size: 0.85rem;\n  box-shadow: 0 4px 12px rgba(239, 68, 68, 0.3);\n  animation: _ngcontent-%COMP%_popIn 0.4s cubic-bezier(0.68, -0.55, 0.265, 1.55);\n  z-index: 2;\n}\n.discount-percent[_ngcontent-%COMP%] {\n  display: block;\n}\n@keyframes _ngcontent-%COMP%_popIn {\n  0% {\n    transform: scale(0);\n    opacity: 0;\n  }\n  50% {\n    transform: scale(1.1);\n  }\n  100% {\n    transform: scale(1);\n    opacity: 1;\n  }\n}\n.limited-ribbon[_ngcontent-%COMP%] {\n  position: absolute;\n  top: 8px;\n  right: -28px;\n  background:\n    linear-gradient(\n      135deg,\n      #fb9240 0%,\n      #f97316 100%);\n  color: #fff;\n  padding: 6px 40px;\n  font-weight: 700;\n  font-size: 0.75rem;\n  transform: rotate(45deg);\n  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);\n  z-index: 3;\n}\n.product-content[_ngcontent-%COMP%] {\n  padding: 16px;\n  display: flex;\n  flex-direction: column;\n  flex: 1;\n}\n.product-name[_ngcontent-%COMP%] {\n  font-size: 0.95rem;\n  font-weight: 700;\n  color: var(--text-primary);\n  margin: 0 0 8px 0;\n  line-height: 1.3;\n  display: -webkit-box;\n  -webkit-line-clamp: 2;\n  -webkit-box-orient: vertical;\n  overflow: hidden;\n  transition: color 0.3s ease;\n}\n.product-desc[_ngcontent-%COMP%] {\n  font-size: 0.8rem;\n  color: var(--text-secondary);\n  margin: 0 0 12px 0;\n  line-height: 1.4;\n  flex: 1;\n  display: -webkit-box;\n  -webkit-line-clamp: 2;\n  -webkit-box-orient: vertical;\n  overflow: hidden;\n  transition: color 0.3s ease;\n}\n.price-section[_ngcontent-%COMP%] {\n  margin-bottom: 12px;\n}\n.price-container[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: baseline;\n  gap: 8px;\n}\n.original-price[_ngcontent-%COMP%] {\n  font-size: 0.85rem;\n  color: var(--text-secondary);\n  text-decoration: line-through;\n  opacity: 0.7;\n}\n.current-price[_ngcontent-%COMP%] {\n  font-size: 1.3rem;\n  font-weight: 700;\n  color: #6dd5ed;\n  transition: color 0.3s ease;\n}\n.product-card[_ngcontent-%COMP%]:hover   .current-price[_ngcontent-%COMP%] {\n  color: #2193b0;\n}\n.btn-add-cart[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      135deg,\n      #6dd5ed 0%,\n      #2193b0 100%);\n  color: #fff;\n  border: none;\n  padding: 12px 16px;\n  border-radius: 8px;\n  font-weight: 600;\n  font-size: 0.9rem;\n  cursor: pointer;\n  transition: all 0.3s ease;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 8px;\n  box-shadow: 0 4px 12px rgba(109, 213, 237, 0.3);\n  position: relative;\n  overflow: hidden;\n}\n.btn-icon[_ngcontent-%COMP%] {\n  display: inline-block;\n  transition: transform 0.3s ease;\n}\n.btn-add-cart[_ngcontent-%COMP%]:hover {\n  transform: translateY(-2px);\n  box-shadow: 0 6px 20px rgba(109, 213, 237, 0.4);\n}\n.btn-add-cart[_ngcontent-%COMP%]:hover   .btn-icon[_ngcontent-%COMP%] {\n  transform: scale(1.2) rotate(15deg);\n}\n.btn-add-cart[_ngcontent-%COMP%]:active {\n  transform: translateY(0);\n}\n@media (max-width: 1024px) {\n  .hero-title[_ngcontent-%COMP%] {\n    font-size: 2.8rem;\n  }\n  .hero-subtitle[_ngcontent-%COMP%] {\n    font-size: 1.1rem;\n  }\n  .category-cards-grid[_ngcontent-%COMP%] {\n    grid-template-columns: repeat(auto-fit, minmax(160px, 1fr));\n  }\n  .product-grid[_ngcontent-%COMP%] {\n    grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));\n    gap: 20px;\n  }\n}\n@media (max-width: 768px) {\n  .categories-page[_ngcontent-%COMP%] {\n    padding-bottom: 40px;\n  }\n  .hero-banner[_ngcontent-%COMP%] {\n    height: 380px;\n  }\n  .hero-title[_ngcontent-%COMP%] {\n    font-size: 2.2rem;\n  }\n  .hero-subtitle[_ngcontent-%COMP%] {\n    font-size: 1rem;\n    max-width: 100%;\n  }\n  .categories-grid-section[_ngcontent-%COMP%] {\n    padding: 40px 0 30px 0;\n  }\n  .section-heading[_ngcontent-%COMP%] {\n    font-size: 1.6rem;\n    margin-bottom: 24px;\n  }\n  .category-cards-grid[_ngcontent-%COMP%] {\n    grid-template-columns: repeat(2, 1fr);\n    gap: 16px;\n    margin-bottom: 40px;\n  }\n  .category-card[_ngcontent-%COMP%] {\n    padding: 24px 16px;\n    border-radius: 12px;\n  }\n  .category-icon[_ngcontent-%COMP%] {\n    font-size: 2.5rem;\n  }\n  .category-title[_ngcontent-%COMP%] {\n    font-size: 1rem;\n  }\n  .products-sections[_ngcontent-%COMP%] {\n    gap: 60px;\n  }\n  .product-section[_ngcontent-%COMP%] {\n    scroll-margin-top: 100px;\n  }\n  .section-header[_ngcontent-%COMP%] {\n    flex-direction: column;\n    align-items: flex-start;\n    gap: 12px;\n  }\n  .section-title[_ngcontent-%COMP%] {\n    font-size: 1.4rem;\n  }\n  .product-grid[_ngcontent-%COMP%] {\n    grid-template-columns: repeat(auto-fill, minmax(160px, 1fr));\n    gap: 16px;\n  }\n  .btn-add-cart[_ngcontent-%COMP%] {\n    padding: 10px 14px;\n    font-size: 0.85rem;\n  }\n}\n@media (max-width: 480px) {\n  .hero-banner[_ngcontent-%COMP%] {\n    height: 280px;\n  }\n  .hero-title[_ngcontent-%COMP%] {\n    font-size: 1.8rem;\n  }\n  .hero-subtitle[_ngcontent-%COMP%] {\n    font-size: 0.95rem;\n  }\n  .section-heading[_ngcontent-%COMP%] {\n    font-size: 1.3rem;\n    margin-bottom: 20px;\n  }\n  .category-cards-grid[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n    gap: 12px;\n    margin-bottom: 32px;\n  }\n  .category-card[_ngcontent-%COMP%] {\n    padding: 20px 16px;\n  }\n  .category-icon[_ngcontent-%COMP%] {\n    font-size: 2rem;\n    margin-bottom: 8px;\n  }\n  .category-title[_ngcontent-%COMP%] {\n    font-size: 0.95rem;\n  }\n  .products-sections[_ngcontent-%COMP%] {\n    gap: 40px;\n  }\n  .section-title[_ngcontent-%COMP%] {\n    font-size: 1.2rem;\n  }\n  .product-grid[_ngcontent-%COMP%] {\n    grid-template-columns: repeat(auto-fill, minmax(140px, 1fr));\n    gap: 12px;\n  }\n  .product-content[_ngcontent-%COMP%] {\n    padding: 12px;\n  }\n  .product-name[_ngcontent-%COMP%] {\n    font-size: 0.85rem;\n    margin-bottom: 6px;\n  }\n  .product-desc[_ngcontent-%COMP%] {\n    font-size: 0.75rem;\n    margin-bottom: 8px;\n  }\n  .discount-badge[_ngcontent-%COMP%] {\n    top: 8px;\n    left: 8px;\n    padding: 6px 10px;\n    font-size: 0.75rem;\n  }\n  .current-price[_ngcontent-%COMP%] {\n    font-size: 1.1rem;\n  }\n  .btn-add-cart[_ngcontent-%COMP%] {\n    padding: 8px 12px;\n    font-size: 0.8rem;\n  }\n}\n/*# sourceMappingURL=categories.component.css.map */'] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(CategoriesComponent, [{
    type: Component,
    args: [{ selector: "app-categories", standalone: true, imports: [CommonModule, RouterLink], template: '<div class="categories-page">\r\n  <!-- Hero Section -->\r\n  <section class="hero-banner">\r\n    <div class="hero-overlay"></div>\r\n    <div class="hero-content">\r\n      <h1 class="hero-title">Shop by Category</h1>\r\n      <p class="hero-subtitle">Browse our premium medical and wellness products carefully curated for your health needs</p>\r\n    </div>\r\n  </section>\r\n\r\n  <div class="categories-container">\r\n    <!-- Categories Grid -->\r\n    <section class="categories-grid-section">\r\n      <h2 class="section-heading">All Categories</h2>\r\n      <div class="category-cards-grid">\r\n        <div *ngFor="let section of sections" class="category-card" [attr.data-category]="section.id">\r\n          <div class="category-icon">\u{1F48A}</div>\r\n          <h3 class="category-title">{{ section.title }}</h3>\r\n          <span class="category-arrow">\u2192</span>\r\n        </div>\r\n      </div>\r\n    </section>\r\n\r\n    <!-- Products Sections -->\r\n    <div class="products-sections">\r\n      <section *ngFor="let section of sections" [id]="section.id" class="product-section" [class.fade-in]="true">\r\n        <div class="section-header">\r\n          <h2 class="section-title">{{ section.title }}</h2>\r\n          <span class="product-count">{{ (productsByCategory[section.id] || []).length }} products</span>\r\n        </div>\r\n\r\n        <div class="product-grid">\r\n          <div \r\n            *ngFor="let product of productsByCategory[section.id]" \r\n            class="product-card"\r\n            [class.has-discount]="product.discountPercent"\r\n            [class.limited-offer]="product.isLimited"\r\n          >\r\n            <!-- Product Image Container -->\r\n            <div class="product-image-container">\r\n              <img [src]="product.imageUrl" [alt]="product.name" class="product-image" />\r\n              \r\n              <!-- Discount Badge -->\r\n              <div *ngIf="product.discountPercent" class="discount-badge">\r\n                <span class="discount-percent">{{ product.discountPercent }}% OFF</span>\r\n              </div>\r\n\r\n              <!-- Limited Offer Ribbon -->\r\n              <div *ngIf="product.isLimited" class="limited-ribbon">Limited</div>\r\n            </div>\r\n\r\n            <!-- Product Content -->\r\n            <div class="product-content">\r\n              <h3 class="product-name">{{ product.name }}</h3>\r\n              <p class="product-desc">{{ product.description }}</p>\r\n\r\n              <!-- Price Section -->\r\n              <div class="price-section">\r\n                <div class="price-container">\r\n                  <span *ngIf="product.originalPrice" class="original-price">\u20B9{{ product.originalPrice }}</span>\r\n                  <span class="current-price">\u20B9{{ product.price }}</span>\r\n                </div>\r\n              </div>\r\n\r\n              <!-- Add to Cart Button -->\r\n              <button class="btn-add-cart" (click)="addToCart(product)">\r\n                <span class="btn-icon">\u{1F6D2}</span>\r\n                Add to Cart\r\n              </button>\r\n            </div>\r\n          </div>\r\n        </div>\r\n      </section>\r\n    </div>\r\n  </div>\r\n</div>\r\n', styles: ['/* src/app/pages/categories/categories.component.css */\n:host {\n  --animation-duration: 0.6s;\n  --transition-timing: cubic-bezier(0.4, 0, 0.2, 1);\n}\n.categories-page {\n  background: var(--bg-primary);\n  color: var(--text-primary);\n  transition: background-color 0.3s ease, color 0.3s ease;\n  min-height: 100vh;\n  padding-bottom: 60px;\n}\n.hero-banner {\n  position: relative;\n  width: 100%;\n  height: 480px;\n  background:\n    linear-gradient(\n      135deg,\n      #1a1a2e 0%,\n      #16213e 50%,\n      #0f3460 100%);\n  overflow: hidden;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n}\n.hero-banner::before {\n  content: "";\n  position: absolute;\n  top: -50%;\n  left: -50%;\n  width: 200%;\n  height: 200%;\n  background:\n    radial-gradient(\n      circle at 20% 50%,\n      rgba(109, 213, 237, 0.15) 0%,\n      transparent 50%),\n    radial-gradient(\n      circle at 80% 80%,\n      rgba(33, 147, 176, 0.1) 0%,\n      transparent 50%);\n  animation: gradientShift 15s ease infinite;\n}\n@keyframes gradientShift {\n  0%, 100% {\n    transform: translate(0, 0);\n  }\n  50% {\n    transform: translate(20px, 20px);\n  }\n}\n.hero-overlay {\n  position: absolute;\n  top: 0;\n  left: 0;\n  right: 0;\n  bottom: 0;\n  background: rgba(0, 0, 0, 0.4);\n}\n.hero-content {\n  position: relative;\n  z-index: 2;\n  text-align: center;\n  color: #fff;\n  animation: fadeInDown 0.8s ease-out;\n}\n@keyframes fadeInDown {\n  from {\n    opacity: 0;\n    transform: translateY(-30px);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0);\n  }\n}\n.hero-title {\n  font-size: 3.5rem;\n  font-weight: 800;\n  margin: 0 0 16px 0;\n  background:\n    linear-gradient(\n      135deg,\n      #6dd5ed 0%,\n      #2193b0 100%);\n  -webkit-background-clip: text;\n  -webkit-text-fill-color: transparent;\n  background-clip: text;\n  text-shadow: none;\n}\n.hero-subtitle {\n  font-size: 1.2rem;\n  color: rgba(255, 255, 255, 0.9);\n  max-width: 700px;\n  margin: 0;\n  line-height: 1.6;\n}\n.categories-container {\n  max-width: 1400px;\n  margin: 0 auto;\n  padding: 0 20px;\n}\n.categories-grid-section {\n  padding: 60px 0 40px 0;\n  animation: fadeInUp 0.8s ease-out 0.2s both;\n}\n@keyframes fadeInUp {\n  from {\n    opacity: 0;\n    transform: translateY(30px);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0);\n  }\n}\n.section-heading {\n  font-size: 2rem;\n  font-weight: 700;\n  color: var(--text-primary);\n  margin: 0 0 32px 0;\n  text-align: center;\n  transition: color 0.3s ease;\n}\n.category-cards-grid {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));\n  gap: 20px;\n  margin-bottom: 60px;\n}\n.category-card {\n  background: var(--card-bg);\n  border: 2px solid transparent;\n  border-radius: 16px;\n  padding: 32px 24px;\n  text-align: center;\n  cursor: pointer;\n  transition: all 0.3s var(--transition-timing);\n  position: relative;\n  overflow: hidden;\n  box-shadow: var(--card-shadow);\n  animation: slideUp 0.6s ease-out backwards;\n}\n.category-card:nth-child(1) {\n  animation-delay: 0.1s;\n}\n.category-card:nth-child(2) {\n  animation-delay: 0.2s;\n}\n.category-card:nth-child(3) {\n  animation-delay: 0.3s;\n}\n.category-card:nth-child(4) {\n  animation-delay: 0.4s;\n}\n.category-card:nth-child(5) {\n  animation-delay: 0.5s;\n}\n.category-card:nth-child(6) {\n  animation-delay: 0.6s;\n}\n.category-card:nth-child(7) {\n  animation-delay: 0.7s;\n}\n.category-card:nth-child(8) {\n  animation-delay: 0.8s;\n}\n@keyframes slideUp {\n  from {\n    opacity: 0;\n    transform: translateY(40px);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0);\n  }\n}\n.category-card::before {\n  content: "";\n  position: absolute;\n  top: 0;\n  left: -100%;\n  width: 100%;\n  height: 100%;\n  background:\n    linear-gradient(\n      90deg,\n      transparent,\n      rgba(255, 255, 255, 0.1),\n      transparent);\n  transition: left 0.5s ease;\n}\n.category-card:hover::before {\n  left: 100%;\n}\n.category-card:hover {\n  transform: translateY(-8px) scale(1.05);\n  border-color: #6dd5ed;\n  box-shadow: 0 12px 32px rgba(109, 213, 237, 0.25);\n}\n.category-icon {\n  font-size: 3rem;\n  margin-bottom: 12px;\n  display: block;\n  transition: transform 0.3s ease;\n}\n.category-card:hover .category-icon {\n  transform: scale(1.2) rotate(10deg);\n}\n.category-title {\n  font-size: 1.15rem;\n  font-weight: 700;\n  color: var(--text-primary);\n  margin: 12px 0;\n  transition: color 0.3s ease;\n}\n.category-arrow {\n  display: inline-block;\n  color: #6dd5ed;\n  font-size: 1.5rem;\n  opacity: 0;\n  transform: translateX(-10px);\n  transition: all 0.3s ease;\n  margin-left: 8px;\n}\n.category-card:hover .category-arrow {\n  opacity: 1;\n  transform: translateX(0);\n}\n.products-sections {\n  display: flex;\n  flex-direction: column;\n  gap: 80px;\n}\n.product-section {\n  scroll-margin-top: 80px;\n  animation: fadeInUp 0.8s ease-out;\n}\n.fade-in {\n  opacity: 1;\n}\n.section-header {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  margin-bottom: 32px;\n  padding-bottom: 16px;\n  border-bottom: 2px solid var(--navbar-border);\n}\n.section-title {\n  font-size: 1.8rem;\n  font-weight: 700;\n  color: var(--text-primary);\n  margin: 0;\n  transition: color 0.3s ease;\n}\n.product-count {\n  font-size: 0.95rem;\n  color: var(--text-secondary);\n  background: var(--bg-primary);\n  padding: 6px 14px;\n  border-radius: 20px;\n  border: 1px solid var(--navbar-border);\n  transition: all 0.3s ease;\n}\n.product-grid {\n  display: grid;\n  grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));\n  gap: 24px;\n  animation: fadeInUp 0.8s ease-out 0.2s both;\n}\n.product-card {\n  background: var(--card-bg);\n  border: 1px solid var(--navbar-border);\n  border-radius: 12px;\n  overflow: hidden;\n  transition: all 0.3s var(--transition-timing);\n  display: flex;\n  flex-direction: column;\n  height: 100%;\n  box-shadow: var(--card-shadow);\n  position: relative;\n}\n.product-card:hover {\n  transform: translateY(-8px) scale(1.02);\n  box-shadow: 0 12px 32px rgba(109, 213, 237, 0.2);\n  border-color: #6dd5ed;\n}\n.product-card.has-discount {\n  border-color: #fb9240;\n}\n.product-card.limited-offer::after {\n  content: "";\n  position: absolute;\n  top: 0;\n  right: 0;\n  width: 60px;\n  height: 60px;\n  background:\n    linear-gradient(\n      135deg,\n      transparent 50%,\n      rgba(251, 146, 60, 0.2) 50%);\n  pointer-events: none;\n}\n.product-image-container {\n  position: relative;\n  aspect-ratio: 1;\n  background: var(--bg-primary);\n  overflow: hidden;\n}\n.product-image {\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n  transition: transform 0.3s ease;\n}\n.product-card:hover .product-image {\n  transform: scale(1.1);\n}\n.discount-badge {\n  position: absolute;\n  top: 12px;\n  left: 12px;\n  background:\n    linear-gradient(\n      135deg,\n      #ef4444 0%,\n      #fb9240 100%);\n  color: #fff;\n  padding: 8px 12px;\n  border-radius: 8px;\n  font-weight: 700;\n  font-size: 0.85rem;\n  box-shadow: 0 4px 12px rgba(239, 68, 68, 0.3);\n  animation: popIn 0.4s cubic-bezier(0.68, -0.55, 0.265, 1.55);\n  z-index: 2;\n}\n.discount-percent {\n  display: block;\n}\n@keyframes popIn {\n  0% {\n    transform: scale(0);\n    opacity: 0;\n  }\n  50% {\n    transform: scale(1.1);\n  }\n  100% {\n    transform: scale(1);\n    opacity: 1;\n  }\n}\n.limited-ribbon {\n  position: absolute;\n  top: 8px;\n  right: -28px;\n  background:\n    linear-gradient(\n      135deg,\n      #fb9240 0%,\n      #f97316 100%);\n  color: #fff;\n  padding: 6px 40px;\n  font-weight: 700;\n  font-size: 0.75rem;\n  transform: rotate(45deg);\n  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);\n  z-index: 3;\n}\n.product-content {\n  padding: 16px;\n  display: flex;\n  flex-direction: column;\n  flex: 1;\n}\n.product-name {\n  font-size: 0.95rem;\n  font-weight: 700;\n  color: var(--text-primary);\n  margin: 0 0 8px 0;\n  line-height: 1.3;\n  display: -webkit-box;\n  -webkit-line-clamp: 2;\n  -webkit-box-orient: vertical;\n  overflow: hidden;\n  transition: color 0.3s ease;\n}\n.product-desc {\n  font-size: 0.8rem;\n  color: var(--text-secondary);\n  margin: 0 0 12px 0;\n  line-height: 1.4;\n  flex: 1;\n  display: -webkit-box;\n  -webkit-line-clamp: 2;\n  -webkit-box-orient: vertical;\n  overflow: hidden;\n  transition: color 0.3s ease;\n}\n.price-section {\n  margin-bottom: 12px;\n}\n.price-container {\n  display: flex;\n  align-items: baseline;\n  gap: 8px;\n}\n.original-price {\n  font-size: 0.85rem;\n  color: var(--text-secondary);\n  text-decoration: line-through;\n  opacity: 0.7;\n}\n.current-price {\n  font-size: 1.3rem;\n  font-weight: 700;\n  color: #6dd5ed;\n  transition: color 0.3s ease;\n}\n.product-card:hover .current-price {\n  color: #2193b0;\n}\n.btn-add-cart {\n  background:\n    linear-gradient(\n      135deg,\n      #6dd5ed 0%,\n      #2193b0 100%);\n  color: #fff;\n  border: none;\n  padding: 12px 16px;\n  border-radius: 8px;\n  font-weight: 600;\n  font-size: 0.9rem;\n  cursor: pointer;\n  transition: all 0.3s ease;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 8px;\n  box-shadow: 0 4px 12px rgba(109, 213, 237, 0.3);\n  position: relative;\n  overflow: hidden;\n}\n.btn-icon {\n  display: inline-block;\n  transition: transform 0.3s ease;\n}\n.btn-add-cart:hover {\n  transform: translateY(-2px);\n  box-shadow: 0 6px 20px rgba(109, 213, 237, 0.4);\n}\n.btn-add-cart:hover .btn-icon {\n  transform: scale(1.2) rotate(15deg);\n}\n.btn-add-cart:active {\n  transform: translateY(0);\n}\n@media (max-width: 1024px) {\n  .hero-title {\n    font-size: 2.8rem;\n  }\n  .hero-subtitle {\n    font-size: 1.1rem;\n  }\n  .category-cards-grid {\n    grid-template-columns: repeat(auto-fit, minmax(160px, 1fr));\n  }\n  .product-grid {\n    grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));\n    gap: 20px;\n  }\n}\n@media (max-width: 768px) {\n  .categories-page {\n    padding-bottom: 40px;\n  }\n  .hero-banner {\n    height: 380px;\n  }\n  .hero-title {\n    font-size: 2.2rem;\n  }\n  .hero-subtitle {\n    font-size: 1rem;\n    max-width: 100%;\n  }\n  .categories-grid-section {\n    padding: 40px 0 30px 0;\n  }\n  .section-heading {\n    font-size: 1.6rem;\n    margin-bottom: 24px;\n  }\n  .category-cards-grid {\n    grid-template-columns: repeat(2, 1fr);\n    gap: 16px;\n    margin-bottom: 40px;\n  }\n  .category-card {\n    padding: 24px 16px;\n    border-radius: 12px;\n  }\n  .category-icon {\n    font-size: 2.5rem;\n  }\n  .category-title {\n    font-size: 1rem;\n  }\n  .products-sections {\n    gap: 60px;\n  }\n  .product-section {\n    scroll-margin-top: 100px;\n  }\n  .section-header {\n    flex-direction: column;\n    align-items: flex-start;\n    gap: 12px;\n  }\n  .section-title {\n    font-size: 1.4rem;\n  }\n  .product-grid {\n    grid-template-columns: repeat(auto-fill, minmax(160px, 1fr));\n    gap: 16px;\n  }\n  .btn-add-cart {\n    padding: 10px 14px;\n    font-size: 0.85rem;\n  }\n}\n@media (max-width: 480px) {\n  .hero-banner {\n    height: 280px;\n  }\n  .hero-title {\n    font-size: 1.8rem;\n  }\n  .hero-subtitle {\n    font-size: 0.95rem;\n  }\n  .section-heading {\n    font-size: 1.3rem;\n    margin-bottom: 20px;\n  }\n  .category-cards-grid {\n    grid-template-columns: 1fr;\n    gap: 12px;\n    margin-bottom: 32px;\n  }\n  .category-card {\n    padding: 20px 16px;\n  }\n  .category-icon {\n    font-size: 2rem;\n    margin-bottom: 8px;\n  }\n  .category-title {\n    font-size: 0.95rem;\n  }\n  .products-sections {\n    gap: 40px;\n  }\n  .section-title {\n    font-size: 1.2rem;\n  }\n  .product-grid {\n    grid-template-columns: repeat(auto-fill, minmax(140px, 1fr));\n    gap: 12px;\n  }\n  .product-content {\n    padding: 12px;\n  }\n  .product-name {\n    font-size: 0.85rem;\n    margin-bottom: 6px;\n  }\n  .product-desc {\n    font-size: 0.75rem;\n    margin-bottom: 8px;\n  }\n  .discount-badge {\n    top: 8px;\n    left: 8px;\n    padding: 6px 10px;\n    font-size: 0.75rem;\n  }\n  .current-price {\n    font-size: 1.1rem;\n  }\n  .btn-add-cart {\n    padding: 8px 12px;\n    font-size: 0.8rem;\n  }\n}\n/*# sourceMappingURL=categories.component.css.map */\n'] }]
  }], () => [{ type: ActivatedRoute }, { type: CartService }, { type: ProductService }], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(CategoriesComponent, { className: "CategoriesComponent", filePath: "src/app/pages/categories/categories.component.ts", lineNumber: 32 });
})();
export {
  CategoriesComponent
};
//# sourceMappingURL=chunk-GQENWAJZ.js.map
