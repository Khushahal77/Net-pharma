import {
  CartService
} from "./chunk-OZYCBPCB.js";
import {
  OrderService
} from "./chunk-7OIJCI6U.js";
import {
  AuthService
} from "./chunk-ZGLRD2SX.js";
import {
  CommonModule,
  Component,
  Router,
  RouterLink,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵconditional,
  ɵɵdefineComponent,
  ɵɵdirectiveInject,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵsanitizeUrl,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1
} from "./chunk-L4XC4GRF.js";

// src/app/pages/cart/cart.component.ts
var _forTrack0 = ($index, $item) => $item.product.id;
function CartComponent_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 1)(1, "p");
    \u0275\u0275text(2, "Your cart is empty.");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "a", 4);
    \u0275\u0275text(4, "Browse Categories");
    \u0275\u0275elementEnd()();
  }
}
function CartComponent_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 2)(1, "div", 5);
    \u0275\u0275text(2, "\u2705");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "h2");
    \u0275\u0275text(4, "Order Placed Successfully!");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "p");
    \u0275\u0275text(6, "Your order has been placed. Stock has been updated. Redirecting to orders...");
    \u0275\u0275elementEnd()();
  }
}
function CartComponent_Conditional_5_For_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 7)(1, "div", 13);
    \u0275\u0275element(2, "img", 14);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 15)(4, "h3");
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "p", 16);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "p", 17);
    \u0275\u0275text(9);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "div", 18)(11, "div", 19)(12, "button", 20);
    \u0275\u0275listener("click", function CartComponent_Conditional_5_For_3_Template_button_click_12_listener() {
      const item_r3 = \u0275\u0275restoreView(_r2).$implicit;
      const ctx_r3 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r3.updateQuantity(item_r3.product.id, -1));
    });
    \u0275\u0275text(13, "\u2212");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "span");
    \u0275\u0275text(15);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "button", 20);
    \u0275\u0275listener("click", function CartComponent_Conditional_5_For_3_Template_button_click_16_listener() {
      const item_r3 = \u0275\u0275restoreView(_r2).$implicit;
      const ctx_r3 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r3.updateQuantity(item_r3.product.id, 1));
    });
    \u0275\u0275text(17, "+");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(18, "button", 21);
    \u0275\u0275listener("click", function CartComponent_Conditional_5_For_3_Template_button_click_18_listener() {
      const item_r3 = \u0275\u0275restoreView(_r2).$implicit;
      const ctx_r3 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r3.removeItem(item_r3.product.id));
    });
    \u0275\u0275text(19, "Remove");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(20, "div", 22);
    \u0275\u0275text(21);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const item_r3 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275property("src", item_r3.product.imageUrl, \u0275\u0275sanitizeUrl)("alt", item_r3.product.name);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(item_r3.product.name);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(item_r3.product.description);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("In stock: ", item_r3.product.stock, "");
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(item_r3.quantity);
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate1(" \u20B9", item_r3.product.price * item_r3.quantity, " ");
  }
}
function CartComponent_Conditional_5_Conditional_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 11);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r3.orderError);
  }
}
function CartComponent_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 3)(1, "div", 6);
    \u0275\u0275repeaterCreate(2, CartComponent_Conditional_5_For_3_Template, 22, 7, "div", 7, _forTrack0);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 8)(5, "h2");
    \u0275\u0275text(6, "Summary");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "div", 9)(8, "span");
    \u0275\u0275text(9);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "span");
    \u0275\u0275text(11);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(12, "div", 10)(13, "span");
    \u0275\u0275text(14, "Total");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "span");
    \u0275\u0275text(16);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(17, CartComponent_Conditional_5_Conditional_17_Template, 2, 1, "div", 11);
    \u0275\u0275elementStart(18, "button", 12);
    \u0275\u0275listener("click", function CartComponent_Conditional_5_Template_button_click_18_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.placeOrder());
    });
    \u0275\u0275text(19);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r3.cart.items);
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate1("Items (", ctx_r3.cart.count, ")");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("\u20B9", ctx_r3.cart.total, "");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1("\u20B9", ctx_r3.cart.total, "");
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r3.orderError ? 17 : -1);
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r3.orderLoading);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r3.orderLoading ? "Placing Order..." : "Place Order", " ");
  }
}
var CartComponent = class _CartComponent {
  cart;
  orderService;
  authService;
  router;
  orderLoading = false;
  orderError = "";
  orderSuccess = false;
  constructor(cart, orderService, authService, router) {
    this.cart = cart;
    this.orderService = orderService;
    this.authService = authService;
    this.router = router;
  }
  removeItem(productId) {
    this.cart.removeItem(productId);
  }
  updateQuantity(productId, delta) {
    const item = this.cart.items.find((i) => i.product.id === productId);
    if (item) {
      this.cart.updateQuantity(productId, item.quantity + delta);
    }
  }
  placeOrder() {
    if (!this.authService.isLoggedIn()) {
      this.router.navigate(["/login"]);
      return;
    }
    this.orderLoading = true;
    this.orderError = "";
    this.orderSuccess = false;
    const items = this.cart.items.map((i) => ({
      productId: i.product.id,
      quantity: i.quantity
    }));
    this.orderService.placeOrder(items).subscribe({
      next: (res) => {
        this.orderLoading = false;
        this.orderSuccess = true;
        this.cart.clear();
        setTimeout(() => {
          this.router.navigate(["/order"]);
        }, 2e3);
      },
      error: (err) => {
        this.orderLoading = false;
        if (err.status === 0) {
          this.orderError = "Unable to reach server. Please ensure the API is running.";
        } else if (typeof err.error === "string") {
          this.orderError = err.error;
        } else {
          this.orderError = "Failed to place order. Please try again.";
        }
      }
    });
  }
  static \u0275fac = function CartComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _CartComponent)(\u0275\u0275directiveInject(CartService), \u0275\u0275directiveInject(OrderService), \u0275\u0275directiveInject(AuthService), \u0275\u0275directiveInject(Router));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _CartComponent, selectors: [["app-cart"]], decls: 6, vars: 3, consts: [[1, "page", "cart-page"], [1, "empty-cart"], [1, "order-success"], [1, "cart-content"], ["routerLink", "/categories", 1, "btn-shop"], [1, "success-icon"], [1, "cart-items"], [1, "cart-item"], [1, "cart-summary"], [1, "summary-row"], [1, "summary-total"], [1, "order-error"], ["type", "button", 1, "btn-checkout", 3, "click", "disabled"], [1, "item-image"], [3, "src", "alt"], [1, "item-details"], [1, "item-desc"], [1, "item-stock"], [1, "item-actions"], [1, "quantity-control"], ["type", "button", 3, "click"], ["type", "button", 1, "btn-remove", 3, "click"], [1, "item-price"]], template: function CartComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0)(1, "h1");
      \u0275\u0275text(2, "Your Cart");
      \u0275\u0275elementEnd();
      \u0275\u0275template(3, CartComponent_Conditional_3_Template, 5, 0, "div", 1)(4, CartComponent_Conditional_4_Template, 7, 0, "div", 2)(5, CartComponent_Conditional_5_Template, 20, 6, "div", 3);
      \u0275\u0275elementEnd();
    }
    if (rf & 2) {
      \u0275\u0275advance(3);
      \u0275\u0275conditional(ctx.cart.items.length === 0 && !ctx.orderSuccess ? 3 : -1);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.orderSuccess ? 4 : -1);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.cart.items.length > 0 && !ctx.orderSuccess ? 5 : -1);
    }
  }, dependencies: [CommonModule, RouterLink], styles: ["\n\n.cart-page[_ngcontent-%COMP%] {\n  max-width: 1000px;\n  margin: 0 auto;\n  padding: 24px;\n  background: var(--bg-primary);\n  color: var(--text-primary);\n  transition: background-color 0.3s ease, color 0.3s ease;\n  min-height: 100vh;\n}\n.cart-page[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] {\n  color: var(--text-primary);\n  margin-bottom: 24px;\n  font-size: 2rem;\n  transition: color 0.3s ease;\n}\n.empty-cart[_ngcontent-%COMP%] {\n  background: var(--card-bg);\n  border: 1px solid var(--navbar-border);\n  border-radius: 12px;\n  padding: 48px;\n  text-align: center;\n  box-shadow: var(--card-shadow);\n  transition: all 0.3s ease;\n}\n.empty-cart[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  color: var(--text-secondary);\n  font-size: 1.1rem;\n  margin: 0 0 24px;\n  transition: color 0.3s ease;\n}\n.btn-shop[_ngcontent-%COMP%] {\n  display: inline-block;\n  background:\n    linear-gradient(\n      135deg,\n      #6dd5ed 0%,\n      #2193b0 100%);\n  color: #fff;\n  padding: 12px 24px;\n  border-radius: 8px;\n  text-decoration: none;\n  font-weight: 600;\n  transition: all 0.3s ease;\n  box-shadow: 0 4px 12px rgba(109, 213, 237, 0.3);\n}\n.btn-shop[_ngcontent-%COMP%]:hover {\n  transform: translateY(-2px);\n  box-shadow: 0 6px 20px rgba(109, 213, 237, 0.4);\n}\n.cart-content[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 1fr 320px;\n  gap: 32px;\n  align-items: start;\n}\n@media (max-width: 900px) {\n  .cart-content[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n}\n.cart-items[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 16px;\n}\n.cart-item[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 20px;\n  background: var(--card-bg);\n  border: 1px solid var(--navbar-border);\n  border-radius: 12px;\n  padding: 20px;\n  align-items: center;\n  box-shadow: var(--card-shadow);\n  transition: all 0.3s ease;\n}\n.item-image[_ngcontent-%COMP%] {\n  width: 100px;\n  height: 100px;\n  flex-shrink: 0;\n  border-radius: 8px;\n  overflow: hidden;\n  background: var(--bg-primary);\n  transition: background 0.3s ease;\n}\n.item-image[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n}\n.item-details[_ngcontent-%COMP%] {\n  flex: 1;\n  min-width: 0;\n}\n.item-details[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  margin: 0 0 8px;\n  font-size: 1.1rem;\n  color: var(--text-primary);\n  transition: color 0.3s ease;\n}\n.item-desc[_ngcontent-%COMP%] {\n  font-size: 0.875rem;\n  color: var(--text-secondary);\n  margin: 0 0 12px;\n  line-height: 1.4;\n  transition: color 0.3s ease;\n}\n.item-actions[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 16px;\n  flex-wrap: wrap;\n}\n.quantity-control[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  border: 1px solid var(--navbar-border);\n  border-radius: 8px;\n  overflow: hidden;\n  background: var(--bg-primary);\n}\n.quantity-control[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {\n  width: 36px;\n  height: 36px;\n  border: none;\n  background: var(--bg-primary);\n  color: var(--text-primary);\n  font-size: 1.2rem;\n  cursor: pointer;\n  transition: all 0.2s ease;\n}\n.quantity-control[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]:hover {\n  background: var(--navbar-border);\n}\n.quantity-control[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  min-width: 32px;\n  text-align: center;\n  font-weight: 600;\n}\n.btn-remove[_ngcontent-%COMP%] {\n  background: none;\n  border: none;\n  color: #e74c3c;\n  font-size: 0.9rem;\n  cursor: pointer;\n  text-decoration: underline;\n}\n.btn-remove[_ngcontent-%COMP%]:hover {\n  color: #c0392b;\n}\n.item-price[_ngcontent-%COMP%] {\n  font-size: 1.25rem;\n  font-weight: 700;\n  color: #6dd5ed;\n  transition: color 0.3s ease;\n}\n.cart-summary[_ngcontent-%COMP%] {\n  background: var(--card-bg);\n  border: 1px solid var(--navbar-border);\n  border-radius: 12px;\n  padding: 24px;\n  position: sticky;\n  top: 24px;\n  box-shadow: var(--card-shadow);\n  transition: all 0.3s ease;\n}\n.cart-summary[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  margin: 0 0 20px;\n  font-size: 1.25rem;\n  color: var(--text-primary);\n  transition: color 0.3s ease;\n}\n.summary-row[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  margin-bottom: 12px;\n  color: var(--text-secondary);\n  transition: color 0.3s ease;\n}\n.summary-total[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  font-size: 1.25rem;\n  font-weight: 700;\n  color: #6dd5ed;\n  padding-top: 16px;\n  margin-top: 16px;\n  border-top: 1px solid var(--navbar-border);\n  transition: all 0.3s ease;\n}\n.btn-checkout[_ngcontent-%COMP%] {\n  display: block;\n  width: 100%;\n  text-align: center;\n  background:\n    linear-gradient(\n      135deg,\n      #6dd5ed 0%,\n      #2193b0 100%);\n  color: #fff;\n  padding: 14px;\n  border: none;\n  border-radius: 8px;\n  text-decoration: none;\n  font-weight: 600;\n  font-size: 1rem;\n  cursor: pointer;\n  margin-top: 24px;\n  transition: all 0.3s ease;\n  box-shadow: 0 4px 12px rgba(109, 213, 237, 0.3);\n}\n.btn-checkout[_ngcontent-%COMP%]:hover:not(:disabled) {\n  transform: translateY(-2px);\n  box-shadow: 0 6px 20px rgba(109, 213, 237, 0.4);\n}\n.btn-checkout[_ngcontent-%COMP%]:disabled {\n  opacity: 0.6;\n  cursor: not-allowed;\n}\n.order-error[_ngcontent-%COMP%] {\n  background: rgba(239, 68, 68, 0.15);\n  color: #ef4444;\n  padding: 12px;\n  border-radius: 6px;\n  margin-top: 16px;\n  font-size: 0.9rem;\n  border: 1px solid rgba(239, 68, 68, 0.3);\n}\n.order-success[_ngcontent-%COMP%] {\n  background: var(--card-bg);\n  border: 1px solid rgba(34, 197, 94, 0.3);\n  border-radius: 12px;\n  padding: 48px;\n  text-align: center;\n  box-shadow: var(--card-shadow);\n}\n.order-success[_ngcontent-%COMP%]   .success-icon[_ngcontent-%COMP%] {\n  font-size: 3rem;\n  margin-bottom: 16px;\n}\n.order-success[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  color: #22c55e;\n  margin: 0 0 12px;\n}\n.order-success[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  color: var(--text-secondary);\n  margin: 0;\n}\n.item-stock[_ngcontent-%COMP%] {\n  font-size: 0.8rem;\n  color: #22c55e;\n  margin: 0 0 8px;\n}\n@media (max-width: 600px) {\n  .cart-item[_ngcontent-%COMP%] {\n    flex-direction: column;\n    align-items: stretch;\n  }\n  .item-image[_ngcontent-%COMP%] {\n    width: 100%;\n    height: 160px;\n  }\n  .item-price[_ngcontent-%COMP%] {\n    text-align: right;\n  }\n}\n/*# sourceMappingURL=cart.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(CartComponent, [{
    type: Component,
    args: [{ selector: "app-cart", standalone: true, imports: [CommonModule, RouterLink], template: `<div class="page cart-page">\r
  <h1>Your Cart</h1>\r
\r
  @if (cart.items.length === 0 && !orderSuccess) {\r
  <div class="empty-cart">\r
    <p>Your cart is empty.</p>\r
    <a routerLink="/categories" class="btn-shop">Browse Categories</a>\r
  </div>\r
  }\r
\r
  @if (orderSuccess) {\r
  <div class="order-success">\r
    <div class="success-icon">\u2705</div>\r
    <h2>Order Placed Successfully!</h2>\r
    <p>Your order has been placed. Stock has been updated. Redirecting to orders...</p>\r
  </div>\r
  }\r
\r
  @if (cart.items.length > 0 && !orderSuccess) {\r
  <div class="cart-content">\r
    <div class="cart-items">\r
      @for (item of cart.items; track item.product.id) {\r
      <div class="cart-item">\r
        <div class="item-image">\r
          <img [src]="item.product.imageUrl" [alt]="item.product.name" />\r
        </div>\r
        <div class="item-details">\r
          <h3>{{ item.product.name }}</h3>\r
          <p class="item-desc">{{ item.product.description }}</p>\r
          <p class="item-stock">In stock: {{ item.product.stock }}</p>\r
          <div class="item-actions">\r
            <div class="quantity-control">\r
              <button type="button" (click)="updateQuantity(item.product.id, -1)">\u2212</button>\r
              <span>{{ item.quantity }}</span>\r
              <button type="button" (click)="updateQuantity(item.product.id, 1)">+</button>\r
            </div>\r
            <button type="button" class="btn-remove" (click)="removeItem(item.product.id)">Remove</button>\r
          </div>\r
        </div>\r
        <div class="item-price">\r
          &#8377;{{ item.product.price * item.quantity }}\r
        </div>\r
      </div>\r
      }\r
    </div>\r
    <div class="cart-summary">\r
      <h2>Summary</h2>\r
      <div class="summary-row">\r
        <span>Items ({{ cart.count }})</span>\r
        <span>&#8377;{{ cart.total }}</span>\r
      </div>\r
      <div class="summary-total">\r
        <span>Total</span>\r
        <span>&#8377;{{ cart.total }}</span>\r
      </div>\r
      @if (orderError) {\r
      <div class="order-error">{{ orderError }}</div>\r
      }\r
      <button type="button" class="btn-checkout" [disabled]="orderLoading" (click)="placeOrder()">\r
        {{ orderLoading ? 'Placing Order...' : 'Place Order' }}\r
      </button>\r
    </div>\r
  </div>\r
  }\r
</div>`, styles: ["/* src/app/pages/cart/cart.component.css */\n.cart-page {\n  max-width: 1000px;\n  margin: 0 auto;\n  padding: 24px;\n  background: var(--bg-primary);\n  color: var(--text-primary);\n  transition: background-color 0.3s ease, color 0.3s ease;\n  min-height: 100vh;\n}\n.cart-page h1 {\n  color: var(--text-primary);\n  margin-bottom: 24px;\n  font-size: 2rem;\n  transition: color 0.3s ease;\n}\n.empty-cart {\n  background: var(--card-bg);\n  border: 1px solid var(--navbar-border);\n  border-radius: 12px;\n  padding: 48px;\n  text-align: center;\n  box-shadow: var(--card-shadow);\n  transition: all 0.3s ease;\n}\n.empty-cart p {\n  color: var(--text-secondary);\n  font-size: 1.1rem;\n  margin: 0 0 24px;\n  transition: color 0.3s ease;\n}\n.btn-shop {\n  display: inline-block;\n  background:\n    linear-gradient(\n      135deg,\n      #6dd5ed 0%,\n      #2193b0 100%);\n  color: #fff;\n  padding: 12px 24px;\n  border-radius: 8px;\n  text-decoration: none;\n  font-weight: 600;\n  transition: all 0.3s ease;\n  box-shadow: 0 4px 12px rgba(109, 213, 237, 0.3);\n}\n.btn-shop:hover {\n  transform: translateY(-2px);\n  box-shadow: 0 6px 20px rgba(109, 213, 237, 0.4);\n}\n.cart-content {\n  display: grid;\n  grid-template-columns: 1fr 320px;\n  gap: 32px;\n  align-items: start;\n}\n@media (max-width: 900px) {\n  .cart-content {\n    grid-template-columns: 1fr;\n  }\n}\n.cart-items {\n  display: flex;\n  flex-direction: column;\n  gap: 16px;\n}\n.cart-item {\n  display: flex;\n  gap: 20px;\n  background: var(--card-bg);\n  border: 1px solid var(--navbar-border);\n  border-radius: 12px;\n  padding: 20px;\n  align-items: center;\n  box-shadow: var(--card-shadow);\n  transition: all 0.3s ease;\n}\n.item-image {\n  width: 100px;\n  height: 100px;\n  flex-shrink: 0;\n  border-radius: 8px;\n  overflow: hidden;\n  background: var(--bg-primary);\n  transition: background 0.3s ease;\n}\n.item-image img {\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n}\n.item-details {\n  flex: 1;\n  min-width: 0;\n}\n.item-details h3 {\n  margin: 0 0 8px;\n  font-size: 1.1rem;\n  color: var(--text-primary);\n  transition: color 0.3s ease;\n}\n.item-desc {\n  font-size: 0.875rem;\n  color: var(--text-secondary);\n  margin: 0 0 12px;\n  line-height: 1.4;\n  transition: color 0.3s ease;\n}\n.item-actions {\n  display: flex;\n  align-items: center;\n  gap: 16px;\n  flex-wrap: wrap;\n}\n.quantity-control {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  border: 1px solid var(--navbar-border);\n  border-radius: 8px;\n  overflow: hidden;\n  background: var(--bg-primary);\n}\n.quantity-control button {\n  width: 36px;\n  height: 36px;\n  border: none;\n  background: var(--bg-primary);\n  color: var(--text-primary);\n  font-size: 1.2rem;\n  cursor: pointer;\n  transition: all 0.2s ease;\n}\n.quantity-control button:hover {\n  background: var(--navbar-border);\n}\n.quantity-control span {\n  min-width: 32px;\n  text-align: center;\n  font-weight: 600;\n}\n.btn-remove {\n  background: none;\n  border: none;\n  color: #e74c3c;\n  font-size: 0.9rem;\n  cursor: pointer;\n  text-decoration: underline;\n}\n.btn-remove:hover {\n  color: #c0392b;\n}\n.item-price {\n  font-size: 1.25rem;\n  font-weight: 700;\n  color: #6dd5ed;\n  transition: color 0.3s ease;\n}\n.cart-summary {\n  background: var(--card-bg);\n  border: 1px solid var(--navbar-border);\n  border-radius: 12px;\n  padding: 24px;\n  position: sticky;\n  top: 24px;\n  box-shadow: var(--card-shadow);\n  transition: all 0.3s ease;\n}\n.cart-summary h2 {\n  margin: 0 0 20px;\n  font-size: 1.25rem;\n  color: var(--text-primary);\n  transition: color 0.3s ease;\n}\n.summary-row {\n  display: flex;\n  justify-content: space-between;\n  margin-bottom: 12px;\n  color: var(--text-secondary);\n  transition: color 0.3s ease;\n}\n.summary-total {\n  display: flex;\n  justify-content: space-between;\n  font-size: 1.25rem;\n  font-weight: 700;\n  color: #6dd5ed;\n  padding-top: 16px;\n  margin-top: 16px;\n  border-top: 1px solid var(--navbar-border);\n  transition: all 0.3s ease;\n}\n.btn-checkout {\n  display: block;\n  width: 100%;\n  text-align: center;\n  background:\n    linear-gradient(\n      135deg,\n      #6dd5ed 0%,\n      #2193b0 100%);\n  color: #fff;\n  padding: 14px;\n  border: none;\n  border-radius: 8px;\n  text-decoration: none;\n  font-weight: 600;\n  font-size: 1rem;\n  cursor: pointer;\n  margin-top: 24px;\n  transition: all 0.3s ease;\n  box-shadow: 0 4px 12px rgba(109, 213, 237, 0.3);\n}\n.btn-checkout:hover:not(:disabled) {\n  transform: translateY(-2px);\n  box-shadow: 0 6px 20px rgba(109, 213, 237, 0.4);\n}\n.btn-checkout:disabled {\n  opacity: 0.6;\n  cursor: not-allowed;\n}\n.order-error {\n  background: rgba(239, 68, 68, 0.15);\n  color: #ef4444;\n  padding: 12px;\n  border-radius: 6px;\n  margin-top: 16px;\n  font-size: 0.9rem;\n  border: 1px solid rgba(239, 68, 68, 0.3);\n}\n.order-success {\n  background: var(--card-bg);\n  border: 1px solid rgba(34, 197, 94, 0.3);\n  border-radius: 12px;\n  padding: 48px;\n  text-align: center;\n  box-shadow: var(--card-shadow);\n}\n.order-success .success-icon {\n  font-size: 3rem;\n  margin-bottom: 16px;\n}\n.order-success h2 {\n  color: #22c55e;\n  margin: 0 0 12px;\n}\n.order-success p {\n  color: var(--text-secondary);\n  margin: 0;\n}\n.item-stock {\n  font-size: 0.8rem;\n  color: #22c55e;\n  margin: 0 0 8px;\n}\n@media (max-width: 600px) {\n  .cart-item {\n    flex-direction: column;\n    align-items: stretch;\n  }\n  .item-image {\n    width: 100%;\n    height: 160px;\n  }\n  .item-price {\n    text-align: right;\n  }\n}\n/*# sourceMappingURL=cart.component.css.map */\n"] }]
  }], () => [{ type: CartService }, { type: OrderService }, { type: AuthService }, { type: Router }], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(CartComponent, { className: "CartComponent", filePath: "src/app/pages/cart/cart.component.ts", lineNumber: 15 });
})();
export {
  CartComponent
};
//# sourceMappingURL=chunk-CV55RLT2.js.map
