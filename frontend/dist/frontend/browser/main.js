import {
  ProductService
} from "./chunk-BH3PONXV.js";
import {
  CartService
} from "./chunk-OZYCBPCB.js";
import {
  DefaultValueAccessor,
  FormsModule,
  NgControlStatus,
  NgModel
} from "./chunk-JIUUXM5G.js";
import {
  AuthService
} from "./chunk-ZGLRD2SX.js";
import {
  CommonModule,
  Component,
  NgForOf,
  NgIf,
  Router,
  RouterLink,
  RouterLinkActive,
  RouterOutlet,
  TitleCasePipe,
  bootstrapApplication,
  inject,
  provideHttpClient,
  provideRouter,
  setClassMetadata,
  withInterceptors,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵattribute,
  ɵɵclassProp,
  ɵɵconditional,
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
  ɵɵtextInterpolate1,
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty
} from "./chunk-L4XC4GRF.js";

// src/app/components/navbar/navbar.component.ts
var _c0 = () => ({ exact: false });
function NavbarComponent_button_12_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 31);
    \u0275\u0275listener("click", function NavbarComponent_button_12_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.clearSearch());
    });
    \u0275\u0275text(1, " \u2715 ");
    \u0275\u0275elementEnd();
  }
}
function NavbarComponent_div_13_div_1_a_9_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "a", 42);
    \u0275\u0275listener("click", function NavbarComponent_div_13_div_1_a_9_Template_a_click_0_listener() {
      const product_r4 = \u0275\u0275restoreView(_r3).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.onSearchResultClick(product_r4));
    });
    \u0275\u0275element(1, "img", 43);
    \u0275\u0275elementStart(2, "div", 44)(3, "div", 45);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "div", 46);
    \u0275\u0275text(6);
    \u0275\u0275pipe(7, "titlecase");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "div", 47);
    \u0275\u0275text(9);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(10, "span", 48);
    \u0275\u0275text(11, "\u2192");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const product_r4 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275property("src", product_r4.imageUrl, \u0275\u0275sanitizeUrl)("alt", product_r4.name);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(product_r4.name);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(7, 5, product_r4.category));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("\u20B9", product_r4.price, "");
  }
}
function NavbarComponent_div_13_div_1_div_10_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 49)(1, "a", 50);
    \u0275\u0275listener("click", function NavbarComponent_div_13_div_1_div_10_Template_a_click_1_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.clearSearch());
    });
    \u0275\u0275text(2);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" View all ", ctx_r1.searchResults.length, " results \u2192 ");
  }
}
function NavbarComponent_div_13_div_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 35)(1, "div", 36)(2, "span", 37);
    \u0275\u0275text(3, "Search Results for: ");
    \u0275\u0275elementStart(4, "strong");
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "span", 38);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "div", 39);
    \u0275\u0275template(9, NavbarComponent_div_13_div_1_a_9_Template, 12, 7, "a", 40);
    \u0275\u0275elementEnd();
    \u0275\u0275template(10, NavbarComponent_div_13_div_1_div_10_Template, 3, 1, "div", 41);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r1.searchQuery);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.searchResults.length);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngForOf", ctx_r1.searchResults.slice(0, 8));
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.searchResults.length > 8);
  }
}
function NavbarComponent_div_13_div_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 51)(1, "span", 52);
    \u0275\u0275text(2, "\u{1F4E6}");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "p", 53);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "p", 54);
    \u0275\u0275text(6, "Try searching with different keywords");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1('No medicines found for "', ctx_r1.searchQuery, '"');
  }
}
function NavbarComponent_div_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 32);
    \u0275\u0275template(1, NavbarComponent_div_13_div_1_Template, 11, 4, "div", 33)(2, NavbarComponent_div_13_div_2_Template, 7, 1, "div", 34);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.searchResults.length > 0);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.searchResults.length === 0);
  }
}
function NavbarComponent_Conditional_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 14);
    \u0275\u0275text(1, "\u2600\uFE0F");
    \u0275\u0275elementEnd();
  }
}
function NavbarComponent_Conditional_18_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 14);
    \u0275\u0275text(1, "\u{1F319}");
    \u0275\u0275elementEnd();
  }
}
function NavbarComponent_Conditional_55_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 29);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.cartCount);
  }
}
function NavbarComponent_Conditional_59_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "li")(1, "button", 55);
    \u0275\u0275listener("click", function NavbarComponent_Conditional_59_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r6);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.logout());
    });
    \u0275\u0275text(2, "Logout");
    \u0275\u0275elementEnd()();
  }
}
function NavbarComponent_Conditional_60_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li")(1, "a", 56);
    \u0275\u0275text(2, "Login");
    \u0275\u0275elementEnd()();
  }
}
var NavbarComponent = class _NavbarComponent {
  authService;
  cart;
  productService;
  router;
  isOpen = false;
  dropdownOpen = false;
  cartCount = 0;
  isDarkMode = true;
  searchQuery = "";
  searchResults = [];
  showSearchResults = false;
  sub;
  debounceTimer;
  allProducts = [];
  constructor(authService, cart, productService, router) {
    this.authService = authService;
    this.cart = cart;
    this.productService = productService;
    this.router = router;
  }
  ngOnInit() {
    this.sub = this.cart.count$.subscribe((c) => this.cartCount = c);
    const savedTheme = localStorage.getItem("theme-mode");
    this.isDarkMode = savedTheme ? savedTheme === "dark" : true;
    this.applyTheme(this.isDarkMode);
    this.productService.getAll().subscribe((products) => {
      this.allProducts = products;
    });
  }
  ngOnDestroy() {
    this.sub?.unsubscribe();
    if (this.debounceTimer)
      clearTimeout(this.debounceTimer);
  }
  toggleMenu() {
    this.isOpen = !this.isOpen;
  }
  toggleCategories() {
    this.dropdownOpen = !this.dropdownOpen;
  }
  closeDropdown() {
    this.dropdownOpen = false;
  }
  logout() {
    this.authService.logout();
  }
  toggleTheme() {
    this.isDarkMode = !this.isDarkMode;
    localStorage.setItem("theme-mode", this.isDarkMode ? "dark" : "light");
    this.applyTheme(this.isDarkMode);
  }
  applyTheme(isDark) {
    document.documentElement.setAttribute("data-theme", isDark ? "dark" : "light");
  }
  onSearchInput(query) {
    this.searchQuery = query;
    if (this.debounceTimer)
      clearTimeout(this.debounceTimer);
    if (query.trim().length === 0) {
      this.showSearchResults = false;
      this.searchResults = [];
      return;
    }
    this.debounceTimer = setTimeout(() => {
      this.searchResults = this.filterProducts(query);
      this.showSearchResults = true;
    }, 300);
  }
  onSearchBlur() {
    setTimeout(() => this.closeSearchResults(), 200);
  }
  filterProducts(query) {
    const lowerQuery = query.toLowerCase().trim();
    return this.allProducts.filter((product) => product.name.toLowerCase().includes(lowerQuery) || product.description.toLowerCase().includes(lowerQuery));
  }
  clearSearch() {
    this.searchQuery = "";
    this.showSearchResults = false;
    this.searchResults = [];
  }
  closeSearchResults() {
    this.showSearchResults = false;
  }
  onSearchResultClick(product) {
    this.clearSearch();
    this.router.navigate(["/product", product.id]);
  }
  static \u0275fac = function NavbarComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _NavbarComponent)(\u0275\u0275directiveInject(AuthService), \u0275\u0275directiveInject(CartService), \u0275\u0275directiveInject(ProductService), \u0275\u0275directiveInject(Router));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _NavbarComponent, selectors: [["app-navbar"]], decls: 61, vars: 15, consts: [[1, "navbar"], [1, "navbar-container"], ["routerLink", "/home", 1, "navbar-brand"], [1, "brand-icon"], [1, "brand-text"], [1, "search-container"], [1, "search-wrapper"], [1, "search-icon"], ["type", "text", "placeholder", "Search medicines...", 1, "search-input", 3, "ngModelChange", "input", "blur", "ngModel"], ["class", "search-clear", 3, "click", 4, "ngIf"], ["class", "search-dropdown", 4, "ngIf"], [1, "navbar-menu"], [1, "theme-toggle-container"], [1, "theme-toggle", 3, "click"], [1, "theme-icon"], ["routerLink", "/home", "routerLinkActive", "active", 3, "routerLinkActiveOptions"], [1, "nav-dropdown"], ["href", "javascript:void(0)", 1, "dropdown-trigger", 3, "click"], [1, "dropdown-arrow"], [1, "dropdown-menu"], ["routerLink", "/categories", "fragment", "baby-care", 3, "click"], ["routerLink", "/categories", "fragment", "pregnancy", 3, "click"], ["routerLink", "/categories", "fragment", "physical-health-wellness", 3, "click"], ["routerLink", "/categories", "fragment", "vitamins", 3, "click"], ["routerLink", "/categories", "fragment", "daily-needs", 3, "click"], ["routerLink", "/categories", "fragment", "protein-powder", 3, "click"], ["routerLink", "/categories", "fragment", "old-age", 3, "click"], ["routerLink", "/categories", "fragment", "first-aid", 3, "click"], ["routerLink", "/cart", "routerLinkActive", "active", 1, "cart-link"], [1, "cart-badge"], ["routerLink", "/order", "routerLinkActive", "active"], [1, "search-clear", 3, "click"], [1, "search-dropdown"], ["class", "search-results-list", 4, "ngIf"], ["class", "search-empty", 4, "ngIf"], [1, "search-results-list"], [1, "search-header"], [1, "search-keyword"], [1, "results-count"], [1, "search-items"], ["class", "search-item", 3, "click", 4, "ngFor", "ngForOf"], ["class", "search-footer", 4, "ngIf"], [1, "search-item", 3, "click"], [1, "search-item-image", 3, "src", "alt"], [1, "search-item-content"], [1, "search-item-name"], [1, "search-item-category"], [1, "search-item-price"], [1, "search-item-arrow"], [1, "search-footer"], ["routerLink", "/categories", 1, "view-all-link", 3, "click"], [1, "search-empty"], [1, "empty-icon"], [1, "empty-message"], [1, "empty-hint"], [1, "btn-logout", 3, "click"], ["routerLink", "/login", "routerLinkActive", "active"]], template: function NavbarComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "nav", 0)(1, "div", 1)(2, "a", 2)(3, "span", 3);
      \u0275\u0275text(4, "\u{1F48A}");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(5, "span", 4);
      \u0275\u0275text(6, "NetPharma");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(7, "div", 5)(8, "div", 6)(9, "span", 7);
      \u0275\u0275text(10, "\u{1F50D}");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(11, "input", 8);
      \u0275\u0275twoWayListener("ngModelChange", function NavbarComponent_Template_input_ngModelChange_11_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.searchQuery, $event) || (ctx.searchQuery = $event);
        return $event;
      });
      \u0275\u0275listener("input", function NavbarComponent_Template_input_input_11_listener() {
        return ctx.onSearchInput(ctx.searchQuery);
      })("blur", function NavbarComponent_Template_input_blur_11_listener() {
        return ctx.onSearchBlur();
      });
      \u0275\u0275elementEnd();
      \u0275\u0275template(12, NavbarComponent_button_12_Template, 2, 0, "button", 9);
      \u0275\u0275elementEnd();
      \u0275\u0275template(13, NavbarComponent_div_13_Template, 3, 2, "div", 10);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(14, "ul", 11)(15, "li", 12)(16, "button", 13);
      \u0275\u0275listener("click", function NavbarComponent_Template_button_click_16_listener() {
        return ctx.toggleTheme();
      });
      \u0275\u0275template(17, NavbarComponent_Conditional_17_Template, 2, 0, "span", 14)(18, NavbarComponent_Conditional_18_Template, 2, 0, "span", 14);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(19, "li")(20, "a", 15);
      \u0275\u0275text(21, "Home");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(22, "li", 16)(23, "a", 17);
      \u0275\u0275listener("click", function NavbarComponent_Template_a_click_23_listener() {
        return ctx.toggleCategories();
      });
      \u0275\u0275text(24, " Categories ");
      \u0275\u0275elementStart(25, "span", 18);
      \u0275\u0275text(26, "\u25BC");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(27, "ul", 19)(28, "li")(29, "a", 20);
      \u0275\u0275listener("click", function NavbarComponent_Template_a_click_29_listener() {
        return ctx.closeDropdown();
      });
      \u0275\u0275text(30, "Baby Care");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(31, "li")(32, "a", 21);
      \u0275\u0275listener("click", function NavbarComponent_Template_a_click_32_listener() {
        return ctx.closeDropdown();
      });
      \u0275\u0275text(33, "Pregnancy");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(34, "li")(35, "a", 22);
      \u0275\u0275listener("click", function NavbarComponent_Template_a_click_35_listener() {
        return ctx.closeDropdown();
      });
      \u0275\u0275text(36, "Physical Health & Wellness");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(37, "li")(38, "a", 23);
      \u0275\u0275listener("click", function NavbarComponent_Template_a_click_38_listener() {
        return ctx.closeDropdown();
      });
      \u0275\u0275text(39, "Vitamins");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(40, "li")(41, "a", 24);
      \u0275\u0275listener("click", function NavbarComponent_Template_a_click_41_listener() {
        return ctx.closeDropdown();
      });
      \u0275\u0275text(42, "Daily Needs");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(43, "li")(44, "a", 25);
      \u0275\u0275listener("click", function NavbarComponent_Template_a_click_44_listener() {
        return ctx.closeDropdown();
      });
      \u0275\u0275text(45, "Protein Powder");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(46, "li")(47, "a", 26);
      \u0275\u0275listener("click", function NavbarComponent_Template_a_click_47_listener() {
        return ctx.closeDropdown();
      });
      \u0275\u0275text(48, "Old Age (60+)");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(49, "li")(50, "a", 27);
      \u0275\u0275listener("click", function NavbarComponent_Template_a_click_50_listener() {
        return ctx.closeDropdown();
      });
      \u0275\u0275text(51, "First Aid");
      \u0275\u0275elementEnd()()()();
      \u0275\u0275elementStart(52, "li")(53, "a", 28);
      \u0275\u0275text(54, " Cart ");
      \u0275\u0275template(55, NavbarComponent_Conditional_55_Template, 2, 1, "span", 29);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(56, "li")(57, "a", 30);
      \u0275\u0275text(58, "Order");
      \u0275\u0275elementEnd()();
      \u0275\u0275template(59, NavbarComponent_Conditional_59_Template, 3, 0, "li")(60, NavbarComponent_Conditional_60_Template, 3, 0, "li");
      \u0275\u0275elementEnd()()();
    }
    if (rf & 2) {
      \u0275\u0275advance(11);
      \u0275\u0275twoWayProperty("ngModel", ctx.searchQuery);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.searchQuery);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.showSearchResults);
      \u0275\u0275advance();
      \u0275\u0275classProp("open", ctx.isOpen);
      \u0275\u0275advance(2);
      \u0275\u0275attribute("aria-label", "Switch to " + (ctx.isDarkMode ? "light" : "dark") + " mode");
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.isDarkMode ? 17 : 18);
      \u0275\u0275advance(3);
      \u0275\u0275property("routerLinkActiveOptions", \u0275\u0275pureFunction0(14, _c0));
      \u0275\u0275advance(5);
      \u0275\u0275classProp("open", ctx.dropdownOpen);
      \u0275\u0275advance(2);
      \u0275\u0275classProp("open", ctx.dropdownOpen);
      \u0275\u0275advance(28);
      \u0275\u0275conditional(ctx.cartCount > 0 ? 55 : -1);
      \u0275\u0275advance(4);
      \u0275\u0275conditional(ctx.authService.isLoggedIn() ? 59 : 60);
    }
  }, dependencies: [RouterLink, RouterLinkActive, CommonModule, NgForOf, NgIf, TitleCasePipe, FormsModule, DefaultValueAccessor, NgControlStatus, NgModel], styles: ["\n\n.navbar[_ngcontent-%COMP%] {\n  background: var(--navbar-bg);\n  color: var(--navbar-text);\n  padding: 0 24px;\n  box-shadow: var(--card-shadow);\n  border-bottom: 1px solid var(--navbar-border);\n  transition: background-color 0.3s ease, color 0.3s ease;\n}\n.navbar-container[_ngcontent-%COMP%] {\n  max-width: 1200px;\n  margin: 0 auto;\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  min-height: 60px;\n}\n.navbar-brand[_ngcontent-%COMP%] {\n  font-size: 1.4rem;\n  font-weight: 700;\n  color: var(--navbar-text);\n  text-decoration: none;\n  transition: all 0.3s ease;\n  display: flex;\n  align-items: center;\n  gap: 8px;\n}\n.brand-icon[_ngcontent-%COMP%] {\n  font-size: 1.6rem;\n  display: inline-block;\n  transition: transform 0.3s ease;\n  animation: _ngcontent-%COMP%_pulse-subtle 2s ease-in-out infinite;\n}\n@keyframes _ngcontent-%COMP%_pulse-subtle {\n  0%, 100% {\n    transform: scale(1);\n  }\n  50% {\n    transform: scale(1.1);\n  }\n}\n.brand-text[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      135deg,\n      #6dd5ed 0%,\n      #2193b0 100%);\n  -webkit-background-clip: text;\n  -webkit-text-fill-color: transparent;\n  background-clip: text;\n  transition: all 0.3s ease;\n  font-weight: 800;\n}\n.navbar-brand[_ngcontent-%COMP%]:hover   .brand-icon[_ngcontent-%COMP%] {\n  transform: rotate(12deg) scale(1.15);\n}\n.navbar-brand[_ngcontent-%COMP%]:hover   .brand-text[_ngcontent-%COMP%] {\n  filter: drop-shadow(0 0 8px rgba(109, 213, 237, 0.5));\n}\n.navbar-brand[_ngcontent-%COMP%]:hover {\n  color: #6dd5ed;\n}\n.search-container[_ngcontent-%COMP%] {\n  position: relative;\n  flex: 1;\n  max-width: 400px;\n  margin: 0 24px;\n}\n.search-wrapper[_ngcontent-%COMP%] {\n  position: relative;\n  display: flex;\n  align-items: center;\n  background: var(--card-bg);\n  border: 2px solid var(--navbar-border);\n  border-radius: 12px;\n  padding: 8px 12px;\n  transition: all 0.3s ease;\n}\n.search-wrapper[_ngcontent-%COMP%]:focus-within {\n  border-color: #6dd5ed;\n  box-shadow: 0 0 12px rgba(109, 213, 237, 0.3);\n}\n.search-icon[_ngcontent-%COMP%] {\n  font-size: 1.1rem;\n  color: var(--text-secondary);\n  margin-right: 8px;\n  transition: color 0.3s ease;\n}\n.search-wrapper[_ngcontent-%COMP%]:focus-within   .search-icon[_ngcontent-%COMP%] {\n  color: #6dd5ed;\n}\n.search-input[_ngcontent-%COMP%] {\n  flex: 1;\n  background: none;\n  border: none;\n  outline: none;\n  color: var(--text-primary);\n  font-size: 0.95rem;\n  padding: 4px 0;\n}\n.search-input[_ngcontent-%COMP%]::placeholder {\n  color: var(--text-secondary);\n}\n.search-clear[_ngcontent-%COMP%] {\n  background: none;\n  border: none;\n  color: var(--text-secondary);\n  cursor: pointer;\n  font-size: 1rem;\n  padding: 4px;\n  margin-left: 4px;\n  transition: color 0.2s ease;\n}\n.search-clear[_ngcontent-%COMP%]:hover {\n  color: #e74c3c;\n}\n.search-dropdown[_ngcontent-%COMP%] {\n  position: absolute;\n  top: 100%;\n  left: 0;\n  right: 0;\n  background: var(--card-bg);\n  border: 1px solid var(--navbar-border);\n  border-radius: 8px;\n  margin-top: 4px;\n  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.15);\n  max-height: 600px;\n  overflow-y: auto;\n  z-index: 1000;\n  animation: _ngcontent-%COMP%_fadeInUp 0.3s ease;\n}\n@keyframes _ngcontent-%COMP%_fadeInUp {\n  from {\n    opacity: 0;\n    transform: translateY(-10px);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0);\n  }\n}\n.search-header[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  padding: 12px 16px;\n  border-bottom: 1px solid var(--navbar-border);\n  background: var(--bg-primary);\n}\n.search-keyword[_ngcontent-%COMP%] {\n  font-size: 0.9rem;\n  color: var(--text-secondary);\n}\n.search-keyword[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  color: var(--text-primary);\n  font-weight: 600;\n}\n.results-count[_ngcontent-%COMP%] {\n  background: #6dd5ed;\n  color: #fff;\n  padding: 2px 8px;\n  border-radius: 12px;\n  font-size: 0.8rem;\n  font-weight: 600;\n}\n.search-items[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  padding: 8px 0;\n  max-height: 480px;\n  overflow-y: auto;\n}\n.search-item[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  padding: 12px 16px;\n  color: var(--text-primary);\n  text-decoration: none;\n  cursor: pointer;\n  border-bottom: 1px solid var(--navbar-border);\n  transition: all 0.2s ease;\n}\n.search-item[_ngcontent-%COMP%]:last-child {\n  border-bottom: none;\n}\n.search-item[_ngcontent-%COMP%]:hover {\n  background: var(--bg-primary);\n}\n.search-item-image[_ngcontent-%COMP%] {\n  width: 50px;\n  height: 50px;\n  object-fit: cover;\n  border-radius: 6px;\n  background: var(--bg-primary);\n}\n.search-item-content[_ngcontent-%COMP%] {\n  flex: 1;\n  display: flex;\n  flex-direction: column;\n  gap: 4px;\n}\n.search-item-name[_ngcontent-%COMP%] {\n  font-weight: 600;\n  font-size: 0.95rem;\n  color: var(--text-primary);\n}\n.search-item-category[_ngcontent-%COMP%] {\n  font-size: 0.8rem;\n  color: var(--text-secondary);\n}\n.search-item-price[_ngcontent-%COMP%] {\n  font-weight: 600;\n  color: #6dd5ed;\n  font-size: 0.9rem;\n}\n.search-item-arrow[_ngcontent-%COMP%] {\n  color: var(--text-secondary);\n  font-size: 0.8rem;\n  transition: color 0.2s ease;\n}\n.search-item[_ngcontent-%COMP%]:hover   .search-item-arrow[_ngcontent-%COMP%] {\n  color: #6dd5ed;\n  transform: translateX(4px);\n}\n.search-footer[_ngcontent-%COMP%] {\n  padding: 12px 16px;\n  text-align: center;\n  border-top: 1px solid var(--navbar-border);\n  background: var(--bg-primary);\n}\n.view-all-link[_ngcontent-%COMP%] {\n  color: #6dd5ed;\n  text-decoration: none;\n  font-size: 0.9rem;\n  font-weight: 600;\n  transition: color 0.2s ease;\n}\n.view-all-link[_ngcontent-%COMP%]:hover {\n  color: #2193b0;\n}\n.search-empty[_ngcontent-%COMP%] {\n  padding: 40px 16px;\n  text-align: center;\n}\n.empty-icon[_ngcontent-%COMP%] {\n  font-size: 2.5rem;\n  display: block;\n  margin-bottom: 12px;\n}\n.empty-hint[_ngcontent-%COMP%] {\n  color: var(--text-secondary);\n  font-size: 0.85rem;\n  margin: 0;\n}\ndisplay[_ngcontent-%COMP%]:   none[_ngcontent-%COMP%]; background[_ngcontent-%COMP%]:   none[_ngcontent-%COMP%]; border[_ngcontent-%COMP%]:   none[_ngcontent-%COMP%]; cursor[_ngcontent-%COMP%]:   pointer[_ngcontent-%COMP%]; padding[_ngcontent-%COMP%]:   8px[_ngcontent-%COMP%]; } .toggle-icon[_ngcontent-%COMP%] {\n  display: block;\n  width: 24px;\n  height: 3px;\n  background: var(--navbar-text);\n  margin: 4px 0;\n  transition: 0.3s;\n}\n.navbar-menu[_ngcontent-%COMP%] {\n  list-style: none;\n  margin: 0;\n  padding: 0;\n  display: flex;\n  gap: 8px;\n  align-items: center;\n}\n.navbar-menu[_ngcontent-%COMP%]   li[_ngcontent-%COMP%]   a[_ngcontent-%COMP%] {\n  display: block;\n  padding: 12px 16px;\n  color: var(--text-secondary);\n  text-decoration: none;\n  transition: color 0.2s;\n}\n.navbar-menu[_ngcontent-%COMP%]   li[_ngcontent-%COMP%]   a[_ngcontent-%COMP%]:hover, \n.navbar-menu[_ngcontent-%COMP%]   li[_ngcontent-%COMP%]   a.active[_ngcontent-%COMP%] {\n  color: #6dd5ed;\n}\n.nav-dropdown[_ngcontent-%COMP%] {\n  position: relative;\n}\n.dropdown-trigger[_ngcontent-%COMP%] {\n  cursor: pointer;\n}\n.dropdown-arrow[_ngcontent-%COMP%] {\n  font-size: 0.7rem;\n  margin-left: 4px;\n  display: inline-block;\n  transition: transform 0.2s;\n}\n.dropdown-arrow.open[_ngcontent-%COMP%] {\n  transform: rotate(180deg);\n}\n.dropdown-menu[_ngcontent-%COMP%] {\n  list-style: none;\n  margin: 0;\n  padding: 0;\n  position: absolute;\n  top: 100%;\n  left: 0;\n  min-width: 220px;\n  background: var(--card-bg);\n  border-radius: 8px;\n  box-shadow: var(--card-shadow);\n  opacity: 0;\n  visibility: hidden;\n  transform: translateY(-8px);\n  transition:\n    opacity 0.2s,\n    visibility 0.2s,\n    transform 0.2s;\n  z-index: 100;\n}\n.dropdown-menu.open[_ngcontent-%COMP%] {\n  opacity: 1;\n  visibility: visible;\n  transform: translateY(0);\n}\n.dropdown-menu[_ngcontent-%COMP%]   li[_ngcontent-%COMP%]   a[_ngcontent-%COMP%] {\n  display: block;\n  padding: 12px 16px;\n  color: var(--text-primary);\n  text-decoration: none;\n  font-size: 0.95rem;\n  border-bottom: 1px solid var(--navbar-border);\n  transition: background 0.15s, color 0.15s;\n}\n.dropdown-menu[_ngcontent-%COMP%]   li[_ngcontent-%COMP%]:last-child   a[_ngcontent-%COMP%] {\n  border-bottom: none;\n}\n.dropdown-menu[_ngcontent-%COMP%]   li[_ngcontent-%COMP%]   a[_ngcontent-%COMP%]:hover {\n  background: var(--bg-primary);\n  color: var(--text-primary);\n}\n.cart-link[_ngcontent-%COMP%] {\n  position: relative;\n}\n.cart-badge[_ngcontent-%COMP%] {\n  margin-left: 6px;\n  background: #e74c3c;\n  color: #fff;\n  font-size: 0.75rem;\n  font-weight: 700;\n  min-width: 20px;\n  height: 20px;\n  border-radius: 10px;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  padding: 0 5px;\n}\n.btn-logout[_ngcontent-%COMP%] {\n  background: #e74c3c;\n  color: #fff;\n  border: none;\n  padding: 10px 18px;\n  cursor: pointer;\n  font-size: 0.95rem;\n  border-radius: 6px;\n  transition: background 0.2s;\n}\n.btn-logout[_ngcontent-%COMP%]:hover {\n  background: #c0392b;\n}\n.theme-toggle-container[_ngcontent-%COMP%] {\n  margin-left: auto;\n  margin-right: 12px;\n}\n.theme-toggle[_ngcontent-%COMP%] {\n  background: none;\n  border: 2px solid #6dd5ed;\n  color: var(--navbar-text);\n  width: 40px;\n  height: 40px;\n  border-radius: 8px;\n  cursor: pointer;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 1.2rem;\n  transition: all 0.3s ease;\n  padding: 6px;\n}\n.theme-toggle[_ngcontent-%COMP%]:hover {\n  background: rgba(109, 213, 237, 0.1);\n  transform: scale(1.05);\n}\n.theme-icon[_ngcontent-%COMP%] {\n  display: inline-block;\n}\n@media (max-width: 768px) {\n  .navbar-toggle[_ngcontent-%COMP%] {\n    display: block;\n  }\n  .search-container[_ngcontent-%COMP%] {\n    display: none;\n    position: fixed;\n    top: 60px;\n    left: 0;\n    right: 0;\n    width: 100%;\n    max-width: none;\n    margin: 0;\n    padding: 8px;\n    z-index: 999;\n    background: var(--navbar-bg);\n    border-bottom: 1px solid var(--navbar-border);\n  }\n  .search-container.open[_ngcontent-%COMP%] {\n    display: block;\n  }\n  .search-dropdown[_ngcontent-%COMP%] {\n    position: fixed;\n    top: 110px;\n    left: 8px;\n    right: 8px;\n    max-width: none;\n  }\n  .navbar-menu[_ngcontent-%COMP%] {\n    position: absolute;\n    top: 60px;\n    left: 0;\n    right: 0;\n    flex-direction: column;\n    background: var(--navbar-bg);\n    padding: 16px;\n    display: none;\n  }\n  .navbar-menu.open[_ngcontent-%COMP%] {\n    display: flex;\n  }\n  .nav-dropdown[_ngcontent-%COMP%] {\n    width: 100%;\n  }\n  .dropdown-menu[_ngcontent-%COMP%] {\n    position: static;\n    opacity: 1;\n    visibility: visible;\n    transform: none;\n    margin-top: 8px;\n    margin-left: 0;\n    background: var(--bg-secondary);\n    box-shadow: none;\n  }\n  .dropdown-menu[_ngcontent-%COMP%]   li[_ngcontent-%COMP%]   a[_ngcontent-%COMP%] {\n    color: var(--text-secondary);\n    border-bottom-color: var(--navbar-border);\n  }\n  .dropdown-menu[_ngcontent-%COMP%]   li[_ngcontent-%COMP%]   a[_ngcontent-%COMP%]:hover {\n    background: var(--bg-primary);\n    color: var(--text-primary);\n  }\n  .brand-icon[_ngcontent-%COMP%] {\n    font-size: 1.4rem;\n  }\n  .brand-text[_ngcontent-%COMP%] {\n    font-size: 1.2rem;\n  }\n}\n@media (max-width: 480px) {\n  .search-container[_ngcontent-%COMP%] {\n    max-width: none;\n    margin: 0 12px;\n  }\n  .search-input[_ngcontent-%COMP%] {\n    font-size: 0.85rem;\n  }\n  .search-items[_ngcontent-%COMP%] {\n    max-height: 300px;\n  }\n  .search-item[_ngcontent-%COMP%] {\n    padding: 10px 12px;\n    gap: 10px;\n  }\n  .search-item-image[_ngcontent-%COMP%] {\n    width: 45px;\n    height: 45px;\n  }\n  .search-item-name[_ngcontent-%COMP%] {\n    font-size: 0.9rem;\n  }\n  .navbar-container[_ngcontent-%COMP%] {\n    flex-direction: column;\n    gap: 8px;\n  }\n}\n/*# sourceMappingURL=navbar.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(NavbarComponent, [{
    type: Component,
    args: [{ selector: "app-navbar", standalone: true, imports: [RouterLink, RouterLinkActive, CommonModule, FormsModule], template: `<nav class="navbar">\r
  <div class="navbar-container">\r
    <a routerLink="/home" class="navbar-brand">\r
      <span class="brand-icon">\u{1F48A}</span>\r
      <span class="brand-text">NetPharma</span>\r
    </a>\r
\r
    <!-- Search Bar -->\r
    <div class="search-container">\r
      <div class="search-wrapper">\r
        <span class="search-icon">\u{1F50D}</span>\r
        <input \r
          type="text" \r
          class="search-input" \r
          placeholder="Search medicines..." \r
          [(ngModel)]="searchQuery"\r
          (input)="onSearchInput(searchQuery)"\r
          (blur)="onSearchBlur()"\r
        />\r
        <button \r
          *ngIf="searchQuery" \r
          class="search-clear" \r
          (click)="clearSearch()"\r
        >\r
          \u2715\r
        </button>\r
      </div>\r
\r
      <!-- Search Results Dropdown -->\r
      <div *ngIf="showSearchResults" class="search-dropdown">\r
        <div *ngIf="searchResults.length > 0" class="search-results-list">\r
          <div class="search-header">\r
            <span class="search-keyword">Search Results for: <strong>{{ searchQuery }}</strong></span>\r
            <span class="results-count">{{ searchResults.length }}</span>\r
          </div>\r
          <div class="search-items">\r
            <a \r
              *ngFor="let product of searchResults.slice(0, 8)" \r
              (click)="onSearchResultClick(product)"\r
              class="search-item"\r
            >\r
              <img [src]="product.imageUrl" [alt]="product.name" class="search-item-image" />\r
              <div class="search-item-content">\r
                <div class="search-item-name">{{ product.name }}</div>\r
                <div class="search-item-category">{{ product.category | titlecase }}</div>\r
                <div class="search-item-price">\u20B9{{ product.price }}</div>\r
              </div>\r
              <span class="search-item-arrow">\u2192</span>\r
            </a>\r
          </div>\r
          <div *ngIf="searchResults.length > 8" class="search-footer">\r
            <a routerLink="/categories" (click)="clearSearch()" class="view-all-link">\r
              View all {{ searchResults.length }} results \u2192\r
            </a>\r
          </div>\r
        </div>\r
        <div *ngIf="searchResults.length === 0" class="search-empty">\r
          <span class="empty-icon">\u{1F4E6}</span>\r
          <p class="empty-message">No medicines found for "{{ searchQuery }}"</p>\r
          <p class="empty-hint">Try searching with different keywords</p>\r
        </div>\r
      </div>\r
    </div>\r
\r
   \r
    <ul class="navbar-menu" [class.open]="isOpen">\r
      <li class="theme-toggle-container">\r
        <button class="theme-toggle" (click)="toggleTheme()" [attr.aria-label]="'Switch to ' + (isDarkMode ? 'light' : 'dark') + ' mode'">\r
          @if (isDarkMode) {\r
            <span class="theme-icon">\u2600\uFE0F</span>\r
          } @else {\r
            <span class="theme-icon">\u{1F319}</span>\r
          }\r
        </button>\r
      </li>\r
      <li><a routerLink="/home" routerLinkActive="active" [routerLinkActiveOptions]="{exact: false}">Home</a></li>\r
      <li class="nav-dropdown">\r
        <a href="javascript:void(0)" class="dropdown-trigger" (click)="toggleCategories()">\r
          Categories\r
          <span class="dropdown-arrow" [class.open]="dropdownOpen">&#9660;</span>\r
        </a>\r
        <ul class="dropdown-menu" [class.open]="dropdownOpen">\r
          <li><a routerLink="/categories" fragment="baby-care" (click)="closeDropdown()">Baby Care</a></li>\r
          <li><a routerLink="/categories" fragment="pregnancy" (click)="closeDropdown()">Pregnancy</a></li>\r
          <li><a routerLink="/categories" fragment="physical-health-wellness" (click)="closeDropdown()">Physical Health &amp; Wellness</a></li>\r
          <li><a routerLink="/categories" fragment="vitamins" (click)="closeDropdown()">Vitamins</a></li>\r
          <li><a routerLink="/categories" fragment="daily-needs" (click)="closeDropdown()">Daily Needs</a></li>\r
          <li><a routerLink="/categories" fragment="protein-powder" (click)="closeDropdown()">Protein Powder</a></li>\r
          <li><a routerLink="/categories" fragment="old-age" (click)="closeDropdown()">Old Age (60+)</a></li>\r
          <li><a routerLink="/categories" fragment="first-aid" (click)="closeDropdown()">First Aid</a></li>\r
        </ul>\r
      </li>\r
      <li>\r
        <a routerLink="/cart" routerLinkActive="active" class="cart-link">\r
          Cart\r
          @if (cartCount > 0) {\r
            <span class="cart-badge">{{ cartCount }}</span>\r
          }\r
        </a>\r
      </li>\r
      <li><a routerLink="/order" routerLinkActive="active">Order</a></li>\r
\r
      @if (authService.isLoggedIn()) {\r
        <li><button class="btn-logout" (click)="logout()">Logout</button></li>\r
      } @else {\r
        <li><a routerLink="/login" routerLinkActive="active">Login</a></li>\r
      }\r
    </ul>\r
  </div>\r
</nav>\r
`, styles: ["/* src/app/components/navbar/navbar.component.css */\n.navbar {\n  background: var(--navbar-bg);\n  color: var(--navbar-text);\n  padding: 0 24px;\n  box-shadow: var(--card-shadow);\n  border-bottom: 1px solid var(--navbar-border);\n  transition: background-color 0.3s ease, color 0.3s ease;\n}\n.navbar-container {\n  max-width: 1200px;\n  margin: 0 auto;\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  min-height: 60px;\n}\n.navbar-brand {\n  font-size: 1.4rem;\n  font-weight: 700;\n  color: var(--navbar-text);\n  text-decoration: none;\n  transition: all 0.3s ease;\n  display: flex;\n  align-items: center;\n  gap: 8px;\n}\n.brand-icon {\n  font-size: 1.6rem;\n  display: inline-block;\n  transition: transform 0.3s ease;\n  animation: pulse-subtle 2s ease-in-out infinite;\n}\n@keyframes pulse-subtle {\n  0%, 100% {\n    transform: scale(1);\n  }\n  50% {\n    transform: scale(1.1);\n  }\n}\n.brand-text {\n  background:\n    linear-gradient(\n      135deg,\n      #6dd5ed 0%,\n      #2193b0 100%);\n  -webkit-background-clip: text;\n  -webkit-text-fill-color: transparent;\n  background-clip: text;\n  transition: all 0.3s ease;\n  font-weight: 800;\n}\n.navbar-brand:hover .brand-icon {\n  transform: rotate(12deg) scale(1.15);\n}\n.navbar-brand:hover .brand-text {\n  filter: drop-shadow(0 0 8px rgba(109, 213, 237, 0.5));\n}\n.navbar-brand:hover {\n  color: #6dd5ed;\n}\n.search-container {\n  position: relative;\n  flex: 1;\n  max-width: 400px;\n  margin: 0 24px;\n}\n.search-wrapper {\n  position: relative;\n  display: flex;\n  align-items: center;\n  background: var(--card-bg);\n  border: 2px solid var(--navbar-border);\n  border-radius: 12px;\n  padding: 8px 12px;\n  transition: all 0.3s ease;\n}\n.search-wrapper:focus-within {\n  border-color: #6dd5ed;\n  box-shadow: 0 0 12px rgba(109, 213, 237, 0.3);\n}\n.search-icon {\n  font-size: 1.1rem;\n  color: var(--text-secondary);\n  margin-right: 8px;\n  transition: color 0.3s ease;\n}\n.search-wrapper:focus-within .search-icon {\n  color: #6dd5ed;\n}\n.search-input {\n  flex: 1;\n  background: none;\n  border: none;\n  outline: none;\n  color: var(--text-primary);\n  font-size: 0.95rem;\n  padding: 4px 0;\n}\n.search-input::placeholder {\n  color: var(--text-secondary);\n}\n.search-clear {\n  background: none;\n  border: none;\n  color: var(--text-secondary);\n  cursor: pointer;\n  font-size: 1rem;\n  padding: 4px;\n  margin-left: 4px;\n  transition: color 0.2s ease;\n}\n.search-clear:hover {\n  color: #e74c3c;\n}\n.search-dropdown {\n  position: absolute;\n  top: 100%;\n  left: 0;\n  right: 0;\n  background: var(--card-bg);\n  border: 1px solid var(--navbar-border);\n  border-radius: 8px;\n  margin-top: 4px;\n  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.15);\n  max-height: 600px;\n  overflow-y: auto;\n  z-index: 1000;\n  animation: fadeInUp 0.3s ease;\n}\n@keyframes fadeInUp {\n  from {\n    opacity: 0;\n    transform: translateY(-10px);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0);\n  }\n}\n.search-header {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  padding: 12px 16px;\n  border-bottom: 1px solid var(--navbar-border);\n  background: var(--bg-primary);\n}\n.search-keyword {\n  font-size: 0.9rem;\n  color: var(--text-secondary);\n}\n.search-keyword strong {\n  color: var(--text-primary);\n  font-weight: 600;\n}\n.results-count {\n  background: #6dd5ed;\n  color: #fff;\n  padding: 2px 8px;\n  border-radius: 12px;\n  font-size: 0.8rem;\n  font-weight: 600;\n}\n.search-items {\n  display: flex;\n  flex-direction: column;\n  padding: 8px 0;\n  max-height: 480px;\n  overflow-y: auto;\n}\n.search-item {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  padding: 12px 16px;\n  color: var(--text-primary);\n  text-decoration: none;\n  cursor: pointer;\n  border-bottom: 1px solid var(--navbar-border);\n  transition: all 0.2s ease;\n}\n.search-item:last-child {\n  border-bottom: none;\n}\n.search-item:hover {\n  background: var(--bg-primary);\n}\n.search-item-image {\n  width: 50px;\n  height: 50px;\n  object-fit: cover;\n  border-radius: 6px;\n  background: var(--bg-primary);\n}\n.search-item-content {\n  flex: 1;\n  display: flex;\n  flex-direction: column;\n  gap: 4px;\n}\n.search-item-name {\n  font-weight: 600;\n  font-size: 0.95rem;\n  color: var(--text-primary);\n}\n.search-item-category {\n  font-size: 0.8rem;\n  color: var(--text-secondary);\n}\n.search-item-price {\n  font-weight: 600;\n  color: #6dd5ed;\n  font-size: 0.9rem;\n}\n.search-item-arrow {\n  color: var(--text-secondary);\n  font-size: 0.8rem;\n  transition: color 0.2s ease;\n}\n.search-item:hover .search-item-arrow {\n  color: #6dd5ed;\n  transform: translateX(4px);\n}\n.search-footer {\n  padding: 12px 16px;\n  text-align: center;\n  border-top: 1px solid var(--navbar-border);\n  background: var(--bg-primary);\n}\n.view-all-link {\n  color: #6dd5ed;\n  text-decoration: none;\n  font-size: 0.9rem;\n  font-weight: 600;\n  transition: color 0.2s ease;\n}\n.view-all-link:hover {\n  color: #2193b0;\n}\n.search-empty {\n  padding: 40px 16px;\n  text-align: center;\n}\n.empty-icon {\n  font-size: 2.5rem;\n  display: block;\n  margin-bottom: 12px;\n}\n.empty-hint {\n  color: var(--text-secondary);\n  font-size: 0.85rem;\n  margin: 0;\n}\ndisplay: none; background: none; border: none; cursor: pointer; padding: 8px; } .toggle-icon {\n  display: block;\n  width: 24px;\n  height: 3px;\n  background: var(--navbar-text);\n  margin: 4px 0;\n  transition: 0.3s;\n}\n.navbar-menu {\n  list-style: none;\n  margin: 0;\n  padding: 0;\n  display: flex;\n  gap: 8px;\n  align-items: center;\n}\n.navbar-menu li a {\n  display: block;\n  padding: 12px 16px;\n  color: var(--text-secondary);\n  text-decoration: none;\n  transition: color 0.2s;\n}\n.navbar-menu li a:hover,\n.navbar-menu li a.active {\n  color: #6dd5ed;\n}\n.nav-dropdown {\n  position: relative;\n}\n.dropdown-trigger {\n  cursor: pointer;\n}\n.dropdown-arrow {\n  font-size: 0.7rem;\n  margin-left: 4px;\n  display: inline-block;\n  transition: transform 0.2s;\n}\n.dropdown-arrow.open {\n  transform: rotate(180deg);\n}\n.dropdown-menu {\n  list-style: none;\n  margin: 0;\n  padding: 0;\n  position: absolute;\n  top: 100%;\n  left: 0;\n  min-width: 220px;\n  background: var(--card-bg);\n  border-radius: 8px;\n  box-shadow: var(--card-shadow);\n  opacity: 0;\n  visibility: hidden;\n  transform: translateY(-8px);\n  transition:\n    opacity 0.2s,\n    visibility 0.2s,\n    transform 0.2s;\n  z-index: 100;\n}\n.dropdown-menu.open {\n  opacity: 1;\n  visibility: visible;\n  transform: translateY(0);\n}\n.dropdown-menu li a {\n  display: block;\n  padding: 12px 16px;\n  color: var(--text-primary);\n  text-decoration: none;\n  font-size: 0.95rem;\n  border-bottom: 1px solid var(--navbar-border);\n  transition: background 0.15s, color 0.15s;\n}\n.dropdown-menu li:last-child a {\n  border-bottom: none;\n}\n.dropdown-menu li a:hover {\n  background: var(--bg-primary);\n  color: var(--text-primary);\n}\n.cart-link {\n  position: relative;\n}\n.cart-badge {\n  margin-left: 6px;\n  background: #e74c3c;\n  color: #fff;\n  font-size: 0.75rem;\n  font-weight: 700;\n  min-width: 20px;\n  height: 20px;\n  border-radius: 10px;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  padding: 0 5px;\n}\n.btn-logout {\n  background: #e74c3c;\n  color: #fff;\n  border: none;\n  padding: 10px 18px;\n  cursor: pointer;\n  font-size: 0.95rem;\n  border-radius: 6px;\n  transition: background 0.2s;\n}\n.btn-logout:hover {\n  background: #c0392b;\n}\n.theme-toggle-container {\n  margin-left: auto;\n  margin-right: 12px;\n}\n.theme-toggle {\n  background: none;\n  border: 2px solid #6dd5ed;\n  color: var(--navbar-text);\n  width: 40px;\n  height: 40px;\n  border-radius: 8px;\n  cursor: pointer;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 1.2rem;\n  transition: all 0.3s ease;\n  padding: 6px;\n}\n.theme-toggle:hover {\n  background: rgba(109, 213, 237, 0.1);\n  transform: scale(1.05);\n}\n.theme-icon {\n  display: inline-block;\n}\n@media (max-width: 768px) {\n  .navbar-toggle {\n    display: block;\n  }\n  .search-container {\n    display: none;\n    position: fixed;\n    top: 60px;\n    left: 0;\n    right: 0;\n    width: 100%;\n    max-width: none;\n    margin: 0;\n    padding: 8px;\n    z-index: 999;\n    background: var(--navbar-bg);\n    border-bottom: 1px solid var(--navbar-border);\n  }\n  .search-container.open {\n    display: block;\n  }\n  .search-dropdown {\n    position: fixed;\n    top: 110px;\n    left: 8px;\n    right: 8px;\n    max-width: none;\n  }\n  .navbar-menu {\n    position: absolute;\n    top: 60px;\n    left: 0;\n    right: 0;\n    flex-direction: column;\n    background: var(--navbar-bg);\n    padding: 16px;\n    display: none;\n  }\n  .navbar-menu.open {\n    display: flex;\n  }\n  .nav-dropdown {\n    width: 100%;\n  }\n  .dropdown-menu {\n    position: static;\n    opacity: 1;\n    visibility: visible;\n    transform: none;\n    margin-top: 8px;\n    margin-left: 0;\n    background: var(--bg-secondary);\n    box-shadow: none;\n  }\n  .dropdown-menu li a {\n    color: var(--text-secondary);\n    border-bottom-color: var(--navbar-border);\n  }\n  .dropdown-menu li a:hover {\n    background: var(--bg-primary);\n    color: var(--text-primary);\n  }\n  .brand-icon {\n    font-size: 1.4rem;\n  }\n  .brand-text {\n    font-size: 1.2rem;\n  }\n}\n@media (max-width: 480px) {\n  .search-container {\n    max-width: none;\n    margin: 0 12px;\n  }\n  .search-input {\n    font-size: 0.85rem;\n  }\n  .search-items {\n    max-height: 300px;\n  }\n  .search-item {\n    padding: 10px 12px;\n    gap: 10px;\n  }\n  .search-item-image {\n    width: 45px;\n    height: 45px;\n  }\n  .search-item-name {\n    font-size: 0.9rem;\n  }\n  .navbar-container {\n    flex-direction: column;\n    gap: 8px;\n  }\n}\n/*# sourceMappingURL=navbar.component.css.map */\n"] }]
  }], () => [{ type: AuthService }, { type: CartService }, { type: ProductService }, { type: Router }], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(NavbarComponent, { className: "NavbarComponent", filePath: "src/app/components/navbar/navbar.component.ts", lineNumber: 18 });
})();

// src/app/app.component.ts
var AppComponent = class _AppComponent {
  static \u0275fac = function AppComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _AppComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AppComponent, selectors: [["app-root"]], decls: 3, vars: 0, consts: [[1, "main-content"]], template: function AppComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275element(0, "app-navbar");
      \u0275\u0275elementStart(1, "main", 0);
      \u0275\u0275element(2, "router-outlet");
      \u0275\u0275elementEnd();
    }
  }, dependencies: [RouterOutlet, NavbarComponent], styles: ["\n\n.main-content[_ngcontent-%COMP%] {\n  min-height: calc(100vh - 60px);\n  padding: 24px;\n  box-sizing: border-box;\n}\n/*# sourceMappingURL=app.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AppComponent, [{
    type: Component,
    args: [{ selector: "app-root", standalone: true, imports: [RouterOutlet, NavbarComponent], template: `
    <app-navbar></app-navbar>
    <main class="main-content">
      <router-outlet></router-outlet>
    </main>
  `, styles: ["/* angular:styles/component:css;c592aa879b2084a220ca163fa5515786fd4999509c80b67a2b35cf03a40da3fa;C:/Users/sande/OneDrive/Desktop/HCL Hackathon/frontend/src/app/app.component.ts */\n.main-content {\n  min-height: calc(100vh - 60px);\n  padding: 24px;\n  box-sizing: border-box;\n}\n/*# sourceMappingURL=app.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AppComponent, { className: "AppComponent", filePath: "src/app/app.component.ts", lineNumber: 23 });
})();

// src/app/guards/auth.guard.ts
var authGuard = () => {
  const authService = inject(AuthService);
  const router = inject(Router);
  if (authService.isLoggedIn()) {
    return true;
  }
  router.navigate(["/login"]);
  return false;
};

// src/app/app.routes.ts
var routes = [
  { path: "", redirectTo: "/home", pathMatch: "full" },
  { path: "home", loadComponent: () => import("./chunk-L74FXDOV.js").then((m) => m.HomeComponent) },
  { path: "categories", loadComponent: () => import("./chunk-GQENWAJZ.js").then((m) => m.CategoriesComponent) },
  { path: "product/:id", loadComponent: () => import("./chunk-XI4N3YBU.js").then((m) => m.ProductComponent) },
  { path: "category", redirectTo: "/categories", pathMatch: "full" },
  { path: "cart", loadComponent: () => import("./chunk-CV55RLT2.js").then((m) => m.CartComponent) },
  {
    path: "order",
    loadComponent: () => import("./chunk-VKXBOM2T.js").then((m) => m.OrderComponent),
    canActivate: [authGuard]
  },
  { path: "login", loadComponent: () => import("./chunk-KFEUZIIC.js").then((m) => m.LoginComponent) },
  { path: "signup", loadComponent: () => import("./chunk-44JTX53L.js").then((m) => m.SignupComponent) },
  { path: "**", redirectTo: "/home" }
];

// src/app/interceptors/auth.interceptor.ts
var authInterceptor = (req, next) => {
  const authService = inject(AuthService);
  const token = authService.getToken();
  if (token) {
    const cloned = req.clone({
      setHeaders: {
        Authorization: `Bearer ${token}`
      }
    });
    return next(cloned);
  }
  return next(req);
};

// src/main.ts
bootstrapApplication(AppComponent, {
  providers: [
    provideRouter(routes),
    provideHttpClient(withInterceptors([authInterceptor]))
  ]
}).catch((err) => console.error(err));
//# sourceMappingURL=main.js.map
