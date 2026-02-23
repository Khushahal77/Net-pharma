import {
  BehaviorSubject,
  Injectable,
  map,
  setClassMetadata,
  ɵɵdefineInjectable
} from "./chunk-L4XC4GRF.js";

// src/app/services/cart.service.ts
var CartService = class _CartService {
  itemsSubject = new BehaviorSubject([]);
  items$ = this.itemsSubject.asObservable();
  count$ = this.items$.pipe(map((items) => items.reduce((sum, i) => sum + i.quantity, 0)));
  get items() {
    return this.itemsSubject.value;
  }
  get count() {
    return this.items.reduce((sum, item) => sum + item.quantity, 0);
  }
  get total() {
    return this.items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  }
  addItem(product, quantity = 1) {
    const current = this.itemsSubject.value;
    const existing = current.find((i) => i.product.id === product.id);
    if (existing) {
      existing.quantity += quantity;
      this.itemsSubject.next([...current]);
    } else {
      this.itemsSubject.next([...current, { product, quantity }]);
    }
  }
  removeItem(productId) {
    this.itemsSubject.next(this.items.filter((i) => i.product.id !== productId));
  }
  updateQuantity(productId, quantity) {
    if (quantity < 1) {
      this.removeItem(productId);
      return;
    }
    const current = this.itemsSubject.value;
    const item = current.find((i) => i.product.id === productId);
    if (item) {
      item.quantity = quantity;
      this.itemsSubject.next([...current]);
    }
  }
  clear() {
    this.itemsSubject.next([]);
  }
  static \u0275fac = function CartService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _CartService)();
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _CartService, factory: _CartService.\u0275fac, providedIn: "root" });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(CartService, [{
    type: Injectable,
    args: [{ providedIn: "root" }]
  }], null, null);
})();

export {
  CartService
};
//# sourceMappingURL=chunk-OZYCBPCB.js.map
