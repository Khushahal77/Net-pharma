import {
  HttpClient,
  Injectable,
  environment,
  setClassMetadata,
  ɵɵdefineInjectable,
  ɵɵinject
} from "./chunk-L4XC4GRF.js";

// src/app/services/order.service.ts
var OrderService = class _OrderService {
  http;
  apiUrl = `${environment.apiUrl}/orders`;
  constructor(http) {
    this.http = http;
  }
  placeOrder(items) {
    return this.http.post(this.apiUrl, { items });
  }
  getMyOrders() {
    return this.http.get(this.apiUrl);
  }
  static \u0275fac = function OrderService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _OrderService)(\u0275\u0275inject(HttpClient));
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _OrderService, factory: _OrderService.\u0275fac, providedIn: "root" });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(OrderService, [{
    type: Injectable,
    args: [{ providedIn: "root" }]
  }], () => [{ type: HttpClient }], null);
})();

export {
  OrderService
};
//# sourceMappingURL=chunk-7OIJCI6U.js.map
