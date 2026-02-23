import {
  HttpClient,
  Injectable,
  Router,
  environment,
  setClassMetadata,
  tap,
  ɵɵdefineInjectable,
  ɵɵinject
} from "./chunk-L4XC4GRF.js";

// src/app/services/auth.service.ts
var TOKEN_KEY = "auth_token";
var AuthService = class _AuthService {
  http;
  router;
  apiUrl = `${environment.apiUrl}/auth`;
  constructor(http, router) {
    this.http = http;
    this.router = router;
  }
  login(credentials) {
    return this.http.post(`${this.apiUrl}/login`, credentials).pipe(tap((res) => {
      localStorage.setItem(TOKEN_KEY, res.token);
    }));
  }
  register(data) {
    return this.http.post(`${this.apiUrl}/register`, data, {
      responseType: "text"
    });
  }
  logout() {
    localStorage.removeItem(TOKEN_KEY);
    this.router.navigate(["/login"]);
  }
  isLoggedIn() {
    return !!localStorage.getItem(TOKEN_KEY);
  }
  getToken() {
    return localStorage.getItem(TOKEN_KEY);
  }
  static \u0275fac = function AuthService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _AuthService)(\u0275\u0275inject(HttpClient), \u0275\u0275inject(Router));
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _AuthService, factory: _AuthService.\u0275fac, providedIn: "root" });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AuthService, [{
    type: Injectable,
    args: [{ providedIn: "root" }]
  }], () => [{ type: HttpClient }, { type: Router }], null);
})();

export {
  AuthService
};
//# sourceMappingURL=chunk-ZGLRD2SX.js.map
