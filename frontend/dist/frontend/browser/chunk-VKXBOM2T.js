import {
  OrderService
} from "./chunk-7OIJCI6U.js";
import {
  CommonModule,
  Component,
  NgClass,
  NgForOf,
  NgIf,
  RouterLink,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵdefineComponent,
  ɵɵdirectiveInject,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1
} from "./chunk-L4XC4GRF.js";

// src/app/pages/order/order.component.ts
function OrderComponent_div_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 5)(1, "p");
    \u0275\u0275text(2, "Loading orders...");
    \u0275\u0275elementEnd()();
  }
}
function OrderComponent_div_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 5)(1, "p", 6);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r0.error);
  }
}
function OrderComponent_div_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 5)(1, "div", 7);
    \u0275\u0275text(2, "\u{1F4E6}");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "h2", 8);
    \u0275\u0275text(4, "No Orders Yet");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "p", 9);
    \u0275\u0275text(6, "You haven't placed any orders yet.");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "a", 10);
    \u0275\u0275text(8, "Start Shopping");
    \u0275\u0275elementEnd()();
  }
}
function OrderComponent_div_7_div_1_div_28_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 28)(1, "span", 29);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 30);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "span", 31);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const item_r2 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(item_r2.productName);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("x", item_r2.quantity, "");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("\u20B9", item_r2.unitPrice, "");
  }
}
function OrderComponent_div_7_div_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 13)(1, "div", 14)(2, "div", 15)(3, "span", 16);
    \u0275\u0275text(4, "Order ID");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "h3", 17);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "div", 18)(8, "span", 19);
    \u0275\u0275text(9);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(10, "div", 20)(11, "div", 21)(12, "div", 22)(13, "span", 23);
    \u0275\u0275text(14, "Order Date");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "p", 24);
    \u0275\u0275text(16);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(17, "div", 22)(18, "span", 23);
    \u0275\u0275text(19, "Total Amount");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(20, "p", 25);
    \u0275\u0275text(21);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(22, "div", 22)(23, "span", 23);
    \u0275\u0275text(24, "Items");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(25, "p", 24);
    \u0275\u0275text(26);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(27, "div", 26);
    \u0275\u0275template(28, OrderComponent_div_7_div_1_div_28_Template, 7, 3, "div", 27);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const order_r3 = ctx.$implicit;
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate1("#", order_r3.id, "");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngClass", ctx_r0.getStatusClass(order_r3.status));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", order_r3.status, " ");
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate(order_r3.date);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1("\u20B9", order_r3.total, "");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r0.getItemCount(order_r3));
    \u0275\u0275advance(2);
    \u0275\u0275property("ngForOf", order_r3.items);
  }
}
function OrderComponent_div_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 11);
    \u0275\u0275template(1, OrderComponent_div_7_div_1_Template, 29, 7, "div", 12);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", ctx_r0.orders);
  }
}
var OrderComponent = class _OrderComponent {
  orderService;
  orders = [];
  loading = true;
  error = "";
  constructor(orderService) {
    this.orderService = orderService;
  }
  ngOnInit() {
    this.loadOrders();
  }
  loadOrders() {
    this.loading = true;
    this.error = "";
    this.orderService.getMyOrders().subscribe({
      next: (orders) => {
        this.orders = orders;
        this.loading = false;
      },
      error: (err) => {
        this.loading = false;
        if (err.status === 0) {
          this.error = "Unable to reach server.";
        } else {
          this.error = "Failed to load orders.";
        }
      }
    });
  }
  getStatusClass(status) {
    switch (status) {
      case "Delivered":
        return "status-delivered";
      case "Pending":
        return "status-pending";
      case "Cancelled":
        return "status-cancelled";
      default:
        return "";
    }
  }
  getItemCount(order) {
    return order.items.reduce((sum, i) => sum + i.quantity, 0);
  }
  static \u0275fac = function OrderComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _OrderComponent)(\u0275\u0275directiveInject(OrderService));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _OrderComponent, selectors: [["app-order"]], decls: 8, vars: 4, consts: [[1, "page", "orders-page"], [1, "orders-container"], [1, "page-title"], ["class", "empty-state", 4, "ngIf"], ["class", "orders-list", 4, "ngIf"], [1, "empty-state"], [1, "error-text"], [1, "empty-state-icon"], [1, "empty-state-title"], [1, "empty-state-subtitle"], ["routerLink", "/home", 1, "btn-start-shopping"], [1, "orders-list"], ["class", "order-card", 4, "ngFor", "ngForOf"], [1, "order-card"], [1, "card-header"], [1, "order-id-section"], [1, "order-id-label"], [1, "order-id"], [1, "status-section"], [1, "status-badge", 3, "ngClass"], [1, "card-body"], [1, "info-row"], [1, "info-item"], [1, "info-label"], [1, "info-value"], [1, "info-value", "amount"], [1, "order-items-detail"], ["class", "order-item-row", 4, "ngFor", "ngForOf"], [1, "order-item-row"], [1, "item-name"], [1, "item-qty"], [1, "item-unit-price"]], template: function OrderComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "h1", 2);
      \u0275\u0275text(3, "My Orders");
      \u0275\u0275elementEnd();
      \u0275\u0275template(4, OrderComponent_div_4_Template, 3, 0, "div", 3)(5, OrderComponent_div_5_Template, 3, 1, "div", 3)(6, OrderComponent_div_6_Template, 9, 0, "div", 3)(7, OrderComponent_div_7_Template, 2, 1, "div", 4);
      \u0275\u0275elementEnd()();
    }
    if (rf & 2) {
      \u0275\u0275advance(4);
      \u0275\u0275property("ngIf", ctx.loading);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", ctx.error);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", !ctx.loading && !ctx.error && ctx.orders.length === 0);
      \u0275\u0275advance();
      \u0275\u0275property("ngIf", !ctx.loading && ctx.orders.length > 0);
    }
  }, dependencies: [CommonModule, NgClass, NgForOf, NgIf, RouterLink], styles: ["\n\n.orders-page[_ngcontent-%COMP%] {\n  background: var(--bg-primary);\n  color: var(--text-primary);\n  transition: background-color 0.3s ease, color 0.3s ease;\n  min-height: 100vh;\n  padding: 40px 20px;\n}\n.orders-container[_ngcontent-%COMP%] {\n  max-width: 1000px;\n  margin: 0 auto;\n}\n.page-title[_ngcontent-%COMP%] {\n  font-size: 2.2rem;\n  font-weight: 700;\n  color: var(--text-primary);\n  margin-bottom: 40px;\n  text-align: left;\n  transition: color 0.3s ease;\n}\n.empty-state[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  padding: 80px 40px;\n  text-align: center;\n  background: var(--card-bg);\n  border-radius: 12px;\n  box-shadow: var(--card-shadow);\n  transition: background-color 0.3s ease, box-shadow 0.3s ease;\n}\n.empty-state-icon[_ngcontent-%COMP%] {\n  font-size: 5rem;\n  margin-bottom: 24px;\n  animation: _ngcontent-%COMP%_float 3s ease-in-out infinite;\n}\n@keyframes _ngcontent-%COMP%_float {\n  0%, 100% {\n    transform: translateY(0px);\n  }\n  50% {\n    transform: translateY(-10px);\n  }\n}\n.empty-state-title[_ngcontent-%COMP%] {\n  font-size: 1.8rem;\n  font-weight: 600;\n  color: var(--text-primary);\n  margin: 0 0 12px 0;\n  transition: color 0.3s ease;\n}\n.empty-state-subtitle[_ngcontent-%COMP%] {\n  font-size: 1rem;\n  color: var(--text-secondary);\n  margin: 0 0 32px 0;\n  max-width: 400px;\n  transition: color 0.3s ease;\n}\n.btn-start-shopping[_ngcontent-%COMP%] {\n  display: inline-block;\n  background:\n    linear-gradient(\n      135deg,\n      #6dd5ed 0%,\n      #2193b0 100%);\n  color: #fff;\n  padding: 12px 32px;\n  border-radius: 8px;\n  text-decoration: none;\n  font-weight: 600;\n  font-size: 1rem;\n  transition: all 0.3s ease;\n  border: none;\n  cursor: pointer;\n  box-shadow: 0 4px 15px rgba(109, 213, 237, 0.3);\n}\n.btn-start-shopping[_ngcontent-%COMP%]:hover {\n  transform: translateY(-2px);\n  box-shadow: 0 6px 20px rgba(109, 213, 237, 0.4);\n}\n.orders-list[_ngcontent-%COMP%] {\n  display: grid;\n  gap: 24px;\n}\n.order-card[_ngcontent-%COMP%] {\n  background: var(--card-bg);\n  border: 1px solid var(--navbar-border);\n  border-radius: 12px;\n  overflow: hidden;\n  box-shadow: var(--card-shadow);\n  transition: all 0.3s ease;\n}\n.order-card[_ngcontent-%COMP%]:hover {\n  transform: translateY(-4px);\n  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.15);\n}\n.card-header[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  padding: 20px 24px;\n  border-bottom: 1px solid var(--navbar-border);\n  background: var(--bg-primary);\n}\n.order-id-section[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n}\n.order-id-label[_ngcontent-%COMP%] {\n  font-size: 0.75rem;\n  color: var(--text-secondary);\n  text-transform: uppercase;\n  letter-spacing: 0.5px;\n  font-weight: 600;\n  margin-bottom: 4px;\n  transition: color 0.3s ease;\n}\n.order-id[_ngcontent-%COMP%] {\n  font-size: 1.4rem;\n  font-weight: 700;\n  color: #6dd5ed;\n  margin: 0;\n}\n.status-section[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n}\n.status-badge[_ngcontent-%COMP%] {\n  padding: 8px 16px;\n  border-radius: 20px;\n  font-size: 0.85rem;\n  font-weight: 600;\n  text-transform: capitalize;\n  transition: all 0.3s ease;\n}\n.status-delivered[_ngcontent-%COMP%] {\n  background-color: rgba(34, 197, 94, 0.15);\n  color: #22c55e;\n  border: 1px solid rgba(34, 197, 94, 0.3);\n}\n.status-pending[_ngcontent-%COMP%] {\n  background-color: rgba(251, 146, 60, 0.15);\n  color: #fb9240;\n  border: 1px solid rgba(251, 146, 60, 0.3);\n}\n.status-cancelled[_ngcontent-%COMP%] {\n  background-color: rgba(239, 68, 68, 0.15);\n  color: #ef4444;\n  border: 1px solid rgba(239, 68, 68, 0.3);\n}\n.card-body[_ngcontent-%COMP%] {\n  padding: 24px;\n}\n.info-row[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));\n  gap: 24px;\n}\n.info-item[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n}\n.info-label[_ngcontent-%COMP%] {\n  font-size: 0.75rem;\n  color: var(--text-secondary);\n  text-transform: uppercase;\n  letter-spacing: 0.5px;\n  font-weight: 600;\n  margin-bottom: 8px;\n  transition: color 0.3s ease;\n}\n.info-value[_ngcontent-%COMP%] {\n  font-size: 1.1rem;\n  font-weight: 600;\n  color: var(--text-primary);\n  margin: 0;\n  transition: color 0.3s ease;\n}\n.info-value.amount[_ngcontent-%COMP%] {\n  color: #6dd5ed;\n  font-size: 1.3rem;\n}\n.card-footer[_ngcontent-%COMP%] {\n  padding: 16px 24px;\n  border-top: 1px solid var(--navbar-border);\n  background: var(--bg-primary);\n  display: flex;\n  justify-content: flex-end;\n}\n.btn-view-details[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      135deg,\n      #6dd5ed 0%,\n      #2193b0 100%);\n  color: #fff;\n  border: none;\n  padding: 10px 24px;\n  border-radius: 8px;\n  font-weight: 600;\n  font-size: 0.95rem;\n  cursor: pointer;\n  transition: all 0.3s ease;\n  box-shadow: 0 4px 12px rgba(109, 213, 237, 0.3);\n}\n.btn-view-details[_ngcontent-%COMP%]:hover {\n  transform: translateY(-2px);\n  box-shadow: 0 6px 16px rgba(109, 213, 237, 0.4);\n}\n.btn-view-details[_ngcontent-%COMP%]:active {\n  transform: translateY(0);\n}\n.order-items-detail[_ngcontent-%COMP%] {\n  margin-top: 16px;\n  padding-top: 16px;\n  border-top: 1px solid var(--navbar-border);\n}\n.order-item-row[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  padding: 8px 0;\n  font-size: 0.9rem;\n  color: var(--text-secondary);\n}\n.order-item-row[_ngcontent-%COMP%]   .item-name[_ngcontent-%COMP%] {\n  flex: 1;\n  color: var(--text-primary);\n}\n.order-item-row[_ngcontent-%COMP%]   .item-qty[_ngcontent-%COMP%] {\n  margin: 0 16px;\n  color: var(--text-secondary);\n}\n.order-item-row[_ngcontent-%COMP%]   .item-unit-price[_ngcontent-%COMP%] {\n  color: #6dd5ed;\n  font-weight: 600;\n}\n.error-text[_ngcontent-%COMP%] {\n  color: #ef4444;\n}\n@media (max-width: 768px) {\n  .orders-page[_ngcontent-%COMP%] {\n    padding: 20px 16px;\n  }\n  .page-title[_ngcontent-%COMP%] {\n    font-size: 1.8rem;\n    margin-bottom: 24px;\n  }\n  .empty-state[_ngcontent-%COMP%] {\n    padding: 60px 24px;\n  }\n  .empty-state-icon[_ngcontent-%COMP%] {\n    font-size: 4rem;\n    margin-bottom: 16px;\n  }\n  .empty-state-title[_ngcontent-%COMP%] {\n    font-size: 1.4rem;\n  }\n  .empty-state-subtitle[_ngcontent-%COMP%] {\n    font-size: 0.95rem;\n    margin-bottom: 24px;\n  }\n  .card-header[_ngcontent-%COMP%] {\n    flex-direction: column;\n    align-items: flex-start;\n    gap: 12px;\n  }\n  .status-section[_ngcontent-%COMP%] {\n    width: 100%;\n  }\n  .status-badge[_ngcontent-%COMP%] {\n    width: 100%;\n    text-align: center;\n  }\n  .info-row[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n    gap: 16px;\n  }\n  .card-footer[_ngcontent-%COMP%] {\n    justify-content: center;\n  }\n  .btn-view-details[_ngcontent-%COMP%] {\n    width: 100%;\n  }\n}\n@media (max-width: 480px) {\n  .orders-page[_ngcontent-%COMP%] {\n    padding: 16px 12px;\n  }\n  .page-title[_ngcontent-%COMP%] {\n    font-size: 1.5rem;\n    margin-bottom: 20px;\n  }\n  .order-card[_ngcontent-%COMP%] {\n    border-radius: 8px;\n  }\n  .card-header[_ngcontent-%COMP%] {\n    padding: 16px;\n  }\n  .card-body[_ngcontent-%COMP%] {\n    padding: 16px;\n  }\n  .card-footer[_ngcontent-%COMP%] {\n    padding: 12px 16px;\n  }\n  .order-id[_ngcontent-%COMP%] {\n    font-size: 1.1rem;\n  }\n  .info-value[_ngcontent-%COMP%] {\n    font-size: 1rem;\n  }\n  .info-value.amount[_ngcontent-%COMP%] {\n    font-size: 1.1rem;\n  }\n  .btn-start-shopping[_ngcontent-%COMP%], \n   .btn-view-details[_ngcontent-%COMP%] {\n    padding: 10px 20px;\n    font-size: 0.9rem;\n  }\n}\n/*# sourceMappingURL=order.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(OrderComponent, [{
    type: Component,
    args: [{ selector: "app-order", standalone: true, imports: [CommonModule, RouterLink], template: `<div class="page orders-page">\r
  <div class="orders-container">\r
    <h1 class="page-title">My Orders</h1>\r
\r
    <!-- Loading State -->\r
    <div *ngIf="loading" class="empty-state">\r
      <p>Loading orders...</p>\r
    </div>\r
\r
    <!-- Error State -->\r
    <div *ngIf="error" class="empty-state">\r
      <p class="error-text">{{ error }}</p>\r
    </div>\r
\r
    <!-- Empty State -->\r
    <div *ngIf="!loading && !error && orders.length === 0" class="empty-state">\r
      <div class="empty-state-icon">\u{1F4E6}</div>\r
      <h2 class="empty-state-title">No Orders Yet</h2>\r
      <p class="empty-state-subtitle">You haven't placed any orders yet.</p>\r
      <a routerLink="/home" class="btn-start-shopping">Start Shopping</a>\r
    </div>\r
\r
    <!-- Orders List -->\r
    <div *ngIf="!loading && orders.length > 0" class="orders-list">\r
      <div *ngFor="let order of orders" class="order-card">\r
        <div class="card-header">\r
          <div class="order-id-section">\r
            <span class="order-id-label">Order ID</span>\r
            <h3 class="order-id">#{{ order.id }}</h3>\r
          </div>\r
          <div class="status-section">\r
            <span class="status-badge" [ngClass]="getStatusClass(order.status)">\r
              {{ order.status }}\r
            </span>\r
          </div>\r
        </div>\r
\r
        <div class="card-body">\r
          <div class="info-row">\r
            <div class="info-item">\r
              <span class="info-label">Order Date</span>\r
              <p class="info-value">{{ order.date }}</p>\r
            </div>\r
            <div class="info-item">\r
              <span class="info-label">Total Amount</span>\r
              <p class="info-value amount">\u20B9{{ order.total }}</p>\r
            </div>\r
            <div class="info-item">\r
              <span class="info-label">Items</span>\r
              <p class="info-value">{{ getItemCount(order) }}</p>\r
            </div>\r
          </div>\r
\r
          <!-- Order Items Detail -->\r
          <div class="order-items-detail">\r
            <div *ngFor="let item of order.items" class="order-item-row">\r
              <span class="item-name">{{ item.productName }}</span>\r
              <span class="item-qty">x{{ item.quantity }}</span>\r
              <span class="item-unit-price">\u20B9{{ item.unitPrice }}</span>\r
            </div>\r
          </div>\r
        </div>\r
      </div>\r
    </div>\r
  </div>\r
</div>`, styles: ["/* src/app/pages/order/order.component.css */\n.orders-page {\n  background: var(--bg-primary);\n  color: var(--text-primary);\n  transition: background-color 0.3s ease, color 0.3s ease;\n  min-height: 100vh;\n  padding: 40px 20px;\n}\n.orders-container {\n  max-width: 1000px;\n  margin: 0 auto;\n}\n.page-title {\n  font-size: 2.2rem;\n  font-weight: 700;\n  color: var(--text-primary);\n  margin-bottom: 40px;\n  text-align: left;\n  transition: color 0.3s ease;\n}\n.empty-state {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  padding: 80px 40px;\n  text-align: center;\n  background: var(--card-bg);\n  border-radius: 12px;\n  box-shadow: var(--card-shadow);\n  transition: background-color 0.3s ease, box-shadow 0.3s ease;\n}\n.empty-state-icon {\n  font-size: 5rem;\n  margin-bottom: 24px;\n  animation: float 3s ease-in-out infinite;\n}\n@keyframes float {\n  0%, 100% {\n    transform: translateY(0px);\n  }\n  50% {\n    transform: translateY(-10px);\n  }\n}\n.empty-state-title {\n  font-size: 1.8rem;\n  font-weight: 600;\n  color: var(--text-primary);\n  margin: 0 0 12px 0;\n  transition: color 0.3s ease;\n}\n.empty-state-subtitle {\n  font-size: 1rem;\n  color: var(--text-secondary);\n  margin: 0 0 32px 0;\n  max-width: 400px;\n  transition: color 0.3s ease;\n}\n.btn-start-shopping {\n  display: inline-block;\n  background:\n    linear-gradient(\n      135deg,\n      #6dd5ed 0%,\n      #2193b0 100%);\n  color: #fff;\n  padding: 12px 32px;\n  border-radius: 8px;\n  text-decoration: none;\n  font-weight: 600;\n  font-size: 1rem;\n  transition: all 0.3s ease;\n  border: none;\n  cursor: pointer;\n  box-shadow: 0 4px 15px rgba(109, 213, 237, 0.3);\n}\n.btn-start-shopping:hover {\n  transform: translateY(-2px);\n  box-shadow: 0 6px 20px rgba(109, 213, 237, 0.4);\n}\n.orders-list {\n  display: grid;\n  gap: 24px;\n}\n.order-card {\n  background: var(--card-bg);\n  border: 1px solid var(--navbar-border);\n  border-radius: 12px;\n  overflow: hidden;\n  box-shadow: var(--card-shadow);\n  transition: all 0.3s ease;\n}\n.order-card:hover {\n  transform: translateY(-4px);\n  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.15);\n}\n.card-header {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  padding: 20px 24px;\n  border-bottom: 1px solid var(--navbar-border);\n  background: var(--bg-primary);\n}\n.order-id-section {\n  display: flex;\n  flex-direction: column;\n}\n.order-id-label {\n  font-size: 0.75rem;\n  color: var(--text-secondary);\n  text-transform: uppercase;\n  letter-spacing: 0.5px;\n  font-weight: 600;\n  margin-bottom: 4px;\n  transition: color 0.3s ease;\n}\n.order-id {\n  font-size: 1.4rem;\n  font-weight: 700;\n  color: #6dd5ed;\n  margin: 0;\n}\n.status-section {\n  display: flex;\n  align-items: center;\n}\n.status-badge {\n  padding: 8px 16px;\n  border-radius: 20px;\n  font-size: 0.85rem;\n  font-weight: 600;\n  text-transform: capitalize;\n  transition: all 0.3s ease;\n}\n.status-delivered {\n  background-color: rgba(34, 197, 94, 0.15);\n  color: #22c55e;\n  border: 1px solid rgba(34, 197, 94, 0.3);\n}\n.status-pending {\n  background-color: rgba(251, 146, 60, 0.15);\n  color: #fb9240;\n  border: 1px solid rgba(251, 146, 60, 0.3);\n}\n.status-cancelled {\n  background-color: rgba(239, 68, 68, 0.15);\n  color: #ef4444;\n  border: 1px solid rgba(239, 68, 68, 0.3);\n}\n.card-body {\n  padding: 24px;\n}\n.info-row {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));\n  gap: 24px;\n}\n.info-item {\n  display: flex;\n  flex-direction: column;\n}\n.info-label {\n  font-size: 0.75rem;\n  color: var(--text-secondary);\n  text-transform: uppercase;\n  letter-spacing: 0.5px;\n  font-weight: 600;\n  margin-bottom: 8px;\n  transition: color 0.3s ease;\n}\n.info-value {\n  font-size: 1.1rem;\n  font-weight: 600;\n  color: var(--text-primary);\n  margin: 0;\n  transition: color 0.3s ease;\n}\n.info-value.amount {\n  color: #6dd5ed;\n  font-size: 1.3rem;\n}\n.card-footer {\n  padding: 16px 24px;\n  border-top: 1px solid var(--navbar-border);\n  background: var(--bg-primary);\n  display: flex;\n  justify-content: flex-end;\n}\n.btn-view-details {\n  background:\n    linear-gradient(\n      135deg,\n      #6dd5ed 0%,\n      #2193b0 100%);\n  color: #fff;\n  border: none;\n  padding: 10px 24px;\n  border-radius: 8px;\n  font-weight: 600;\n  font-size: 0.95rem;\n  cursor: pointer;\n  transition: all 0.3s ease;\n  box-shadow: 0 4px 12px rgba(109, 213, 237, 0.3);\n}\n.btn-view-details:hover {\n  transform: translateY(-2px);\n  box-shadow: 0 6px 16px rgba(109, 213, 237, 0.4);\n}\n.btn-view-details:active {\n  transform: translateY(0);\n}\n.order-items-detail {\n  margin-top: 16px;\n  padding-top: 16px;\n  border-top: 1px solid var(--navbar-border);\n}\n.order-item-row {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  padding: 8px 0;\n  font-size: 0.9rem;\n  color: var(--text-secondary);\n}\n.order-item-row .item-name {\n  flex: 1;\n  color: var(--text-primary);\n}\n.order-item-row .item-qty {\n  margin: 0 16px;\n  color: var(--text-secondary);\n}\n.order-item-row .item-unit-price {\n  color: #6dd5ed;\n  font-weight: 600;\n}\n.error-text {\n  color: #ef4444;\n}\n@media (max-width: 768px) {\n  .orders-page {\n    padding: 20px 16px;\n  }\n  .page-title {\n    font-size: 1.8rem;\n    margin-bottom: 24px;\n  }\n  .empty-state {\n    padding: 60px 24px;\n  }\n  .empty-state-icon {\n    font-size: 4rem;\n    margin-bottom: 16px;\n  }\n  .empty-state-title {\n    font-size: 1.4rem;\n  }\n  .empty-state-subtitle {\n    font-size: 0.95rem;\n    margin-bottom: 24px;\n  }\n  .card-header {\n    flex-direction: column;\n    align-items: flex-start;\n    gap: 12px;\n  }\n  .status-section {\n    width: 100%;\n  }\n  .status-badge {\n    width: 100%;\n    text-align: center;\n  }\n  .info-row {\n    grid-template-columns: 1fr;\n    gap: 16px;\n  }\n  .card-footer {\n    justify-content: center;\n  }\n  .btn-view-details {\n    width: 100%;\n  }\n}\n@media (max-width: 480px) {\n  .orders-page {\n    padding: 16px 12px;\n  }\n  .page-title {\n    font-size: 1.5rem;\n    margin-bottom: 20px;\n  }\n  .order-card {\n    border-radius: 8px;\n  }\n  .card-header {\n    padding: 16px;\n  }\n  .card-body {\n    padding: 16px;\n  }\n  .card-footer {\n    padding: 12px 16px;\n  }\n  .order-id {\n    font-size: 1.1rem;\n  }\n  .info-value {\n    font-size: 1rem;\n  }\n  .info-value.amount {\n    font-size: 1.1rem;\n  }\n  .btn-start-shopping,\n  .btn-view-details {\n    padding: 10px 20px;\n    font-size: 0.9rem;\n  }\n}\n/*# sourceMappingURL=order.component.css.map */\n"] }]
  }], () => [{ type: OrderService }], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(OrderComponent, { className: "OrderComponent", filePath: "src/app/pages/order/order.component.ts", lineNumber: 13 });
})();
export {
  OrderComponent
};
//# sourceMappingURL=chunk-VKXBOM2T.js.map
