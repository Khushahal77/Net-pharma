import {
  DefaultValueAccessor,
  FormsModule,
  MinLengthValidator,
  NgControlStatus,
  NgControlStatusGroup,
  NgForm,
  NgModel,
  RequiredValidator,
  ɵNgNoValidate
} from "./chunk-JIUUXM5G.js";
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
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵreference,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty
} from "./chunk-L4XC4GRF.js";

// src/app/pages/signup/signup.component.ts
function SignupComponent_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 4);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.errorMessage);
  }
}
function SignupComponent_Conditional_23_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 14);
    \u0275\u0275text(1, "Passwords do not match");
    \u0275\u0275elementEnd();
  }
}
var SignupComponent = class _SignupComponent {
  authService;
  router;
  name = "";
  email = "";
  password = "";
  confirmPassword = "";
  loading = false;
  errorMessage = "";
  constructor(authService, router) {
    this.authService = authService;
    this.router = router;
  }
  onSubmit() {
    this.errorMessage = "";
    this.loading = true;
    this.authService.register({
      name: this.name,
      email: this.email,
      password: this.password
    }).subscribe({
      next: () => {
        this.router.navigate(["/login"]);
      },
      error: (err) => {
        this.loading = false;
        this.errorMessage = this.getErrorMessage(err);
      },
      complete: () => {
        this.loading = false;
      }
    });
  }
  getErrorMessage(err) {
    if (!err || typeof err !== "object")
      return "Registration failed. Please try again.";
    const e = err;
    if (e.status === 0)
      return "Unable to reach the server. Please ensure the API is running.";
    const error = e.error;
    if (error && typeof error === "object" && !(error instanceof ProgressEvent)) {
      const msg = error.message;
      if (typeof msg === "string")
        return msg;
    }
    if (typeof error === "string")
      return error;
    return "Registration failed. Please try again.";
  }
  static \u0275fac = function SignupComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _SignupComponent)(\u0275\u0275directiveInject(AuthService), \u0275\u0275directiveInject(Router));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _SignupComponent, selectors: [["app-signup"]], decls: 30, vars: 8, consts: [["form", "ngForm"], [1, "page", "signup-page"], [1, "form-card"], [3, "ngSubmit"], [1, "error-msg"], [1, "form-group"], ["for", "name"], ["id", "name", "name", "name", "type", "text", "required", "", "placeholder", "Enter your name", 3, "ngModelChange", "ngModel"], ["for", "email"], ["id", "email", "name", "email", "type", "email", "required", "", "placeholder", "Enter your email", 3, "ngModelChange", "ngModel"], ["for", "password"], ["id", "password", "name", "password", "type", "password", "required", "", "minlength", "6", "placeholder", "Enter your password", 3, "ngModelChange", "ngModel"], ["for", "confirmPassword"], ["id", "confirmPassword", "name", "confirmPassword", "type", "password", "required", "", "placeholder", "Confirm your password", 3, "ngModelChange", "ngModel"], [1, "hint"], ["type", "submit", 3, "disabled"], [1, "link-text"], ["routerLink", "/login"]], template: function SignupComponent_Template(rf, ctx) {
    if (rf & 1) {
      const _r1 = \u0275\u0275getCurrentView();
      \u0275\u0275elementStart(0, "div", 1)(1, "div", 2)(2, "h1");
      \u0275\u0275text(3, "Sign Up");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(4, "form", 3, 0);
      \u0275\u0275listener("ngSubmit", function SignupComponent_Template_form_ngSubmit_4_listener() {
        \u0275\u0275restoreView(_r1);
        return \u0275\u0275resetView(ctx.onSubmit());
      });
      \u0275\u0275template(6, SignupComponent_Conditional_6_Template, 2, 1, "div", 4);
      \u0275\u0275elementStart(7, "div", 5)(8, "label", 6);
      \u0275\u0275text(9, "Name");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(10, "input", 7);
      \u0275\u0275twoWayListener("ngModelChange", function SignupComponent_Template_input_ngModelChange_10_listener($event) {
        \u0275\u0275restoreView(_r1);
        \u0275\u0275twoWayBindingSet(ctx.name, $event) || (ctx.name = $event);
        return \u0275\u0275resetView($event);
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(11, "div", 5)(12, "label", 8);
      \u0275\u0275text(13, "Email");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(14, "input", 9);
      \u0275\u0275twoWayListener("ngModelChange", function SignupComponent_Template_input_ngModelChange_14_listener($event) {
        \u0275\u0275restoreView(_r1);
        \u0275\u0275twoWayBindingSet(ctx.email, $event) || (ctx.email = $event);
        return \u0275\u0275resetView($event);
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(15, "div", 5)(16, "label", 10);
      \u0275\u0275text(17, "Password");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(18, "input", 11);
      \u0275\u0275twoWayListener("ngModelChange", function SignupComponent_Template_input_ngModelChange_18_listener($event) {
        \u0275\u0275restoreView(_r1);
        \u0275\u0275twoWayBindingSet(ctx.password, $event) || (ctx.password = $event);
        return \u0275\u0275resetView($event);
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(19, "div", 5)(20, "label", 12);
      \u0275\u0275text(21, "Confirm Password");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(22, "input", 13);
      \u0275\u0275twoWayListener("ngModelChange", function SignupComponent_Template_input_ngModelChange_22_listener($event) {
        \u0275\u0275restoreView(_r1);
        \u0275\u0275twoWayBindingSet(ctx.confirmPassword, $event) || (ctx.confirmPassword = $event);
        return \u0275\u0275resetView($event);
      });
      \u0275\u0275elementEnd();
      \u0275\u0275template(23, SignupComponent_Conditional_23_Template, 2, 0, "span", 14);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(24, "button", 15);
      \u0275\u0275text(25);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(26, "p", 16);
      \u0275\u0275text(27, "Already have an account? ");
      \u0275\u0275elementStart(28, "a", 17);
      \u0275\u0275text(29, "Login");
      \u0275\u0275elementEnd()()()()();
    }
    if (rf & 2) {
      const form_r3 = \u0275\u0275reference(5);
      \u0275\u0275advance(6);
      \u0275\u0275conditional(ctx.errorMessage ? 6 : -1);
      \u0275\u0275advance(4);
      \u0275\u0275twoWayProperty("ngModel", ctx.name);
      \u0275\u0275advance(4);
      \u0275\u0275twoWayProperty("ngModel", ctx.email);
      \u0275\u0275advance(4);
      \u0275\u0275twoWayProperty("ngModel", ctx.password);
      \u0275\u0275advance(4);
      \u0275\u0275twoWayProperty("ngModel", ctx.confirmPassword);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.password !== ctx.confirmPassword && ctx.confirmPassword ? 23 : -1);
      \u0275\u0275advance();
      \u0275\u0275property("disabled", ctx.loading || form_r3.invalid || ctx.password !== ctx.confirmPassword);
      \u0275\u0275advance();
      \u0275\u0275textInterpolate1(" ", ctx.loading ? "Creating account..." : "Sign Up", " ");
    }
  }, dependencies: [CommonModule, FormsModule, \u0275NgNoValidate, DefaultValueAccessor, NgControlStatus, NgControlStatusGroup, RequiredValidator, MinLengthValidator, NgModel, NgForm, RouterLink], styles: ["\n\n.signup-page[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: center;\n  align-items: center;\n  min-height: 100vh;\n  background: var(--bg-primary);\n  padding: 20px;\n  transition: background-color 0.3s ease;\n}\n.form-card[_ngcontent-%COMP%] {\n  background: var(--card-bg);\n  border: 1px solid var(--navbar-border);\n  border-radius: 12px;\n  padding: 32px;\n  width: 100%;\n  max-width: 400px;\n  box-shadow: var(--card-shadow);\n  transition: all 0.3s ease;\n}\n.form-card[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] {\n  margin: 0 0 24px;\n  color: var(--text-primary);\n  font-size: 1.75rem;\n  transition: color 0.3s ease;\n}\n.form-group[_ngcontent-%COMP%] {\n  margin-bottom: 20px;\n}\n.form-group[_ngcontent-%COMP%]   label[_ngcontent-%COMP%] {\n  display: block;\n  margin-bottom: 8px;\n  font-weight: 600;\n  color: var(--text-primary);\n  transition: color 0.3s ease;\n}\n.form-group[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] {\n  width: 100%;\n  padding: 12px 14px;\n  border: 1px solid var(--navbar-border);\n  border-radius: 6px;\n  font-size: 1rem;\n  box-sizing: border-box;\n  background: var(--bg-primary);\n  color: var(--text-primary);\n  transition: all 0.3s ease;\n}\n.form-group[_ngcontent-%COMP%]   input[_ngcontent-%COMP%]:focus {\n  outline: none;\n  border-color: #6dd5ed;\n  box-shadow: 0 0 8px rgba(109, 213, 237, 0.3);\n}\n.form-group[_ngcontent-%COMP%]   .hint[_ngcontent-%COMP%] {\n  display: block;\n  margin-top: 4px;\n  color: #ef4444;\n  font-size: 0.85rem;\n  transition: color 0.3s ease;\n}\n.error-msg[_ngcontent-%COMP%] {\n  background: rgba(239, 68, 68, 0.15);\n  color: #ef4444;\n  padding: 12px;\n  border-radius: 6px;\n  margin-bottom: 16px;\n  font-size: 0.95rem;\n  border: 1px solid rgba(239, 68, 68, 0.3);\n  transition: all 0.3s ease;\n}\nbutton[_ngcontent-%COMP%] {\n  width: 100%;\n  padding: 12px;\n  background:\n    linear-gradient(\n      135deg,\n      #6dd5ed 0%,\n      #2193b0 100%);\n  color: #fff;\n  border: none;\n  border-radius: 8px;\n  font-size: 1rem;\n  font-weight: 600;\n  cursor: pointer;\n  transition: all 0.3s ease;\n  box-shadow: 0 4px 12px rgba(109, 213, 237, 0.3);\n}\nbutton[_ngcontent-%COMP%]:hover:not(:disabled) {\n  transform: translateY(-2px);\n  box-shadow: 0 6px 20px rgba(109, 213, 237, 0.4);\n}\nbutton[_ngcontent-%COMP%]:disabled {\n  opacity: 0.6;\n  cursor: not-allowed;\n}\n.link-text[_ngcontent-%COMP%] {\n  margin-top: 20px;\n  text-align: center;\n  color: var(--text-secondary);\n  font-size: 0.95rem;\n  transition: color 0.3s ease;\n}\n.link-text[_ngcontent-%COMP%]   a[_ngcontent-%COMP%] {\n  color: #6dd5ed;\n  font-weight: 600;\n  text-decoration: none;\n  transition: all 0.3s ease;\n}\n.link-text[_ngcontent-%COMP%]   a[_ngcontent-%COMP%]:hover {\n  color: #2193b0;\n  text-decoration: underline;\n}\n/*# sourceMappingURL=signup.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(SignupComponent, [{
    type: Component,
    args: [{ selector: "app-signup", standalone: true, imports: [CommonModule, FormsModule, RouterLink], template: `<div class="page signup-page">\r
  <div class="form-card">\r
    <h1>Sign Up</h1>\r
    <form (ngSubmit)="onSubmit()" #form="ngForm">\r
      @if (errorMessage) {\r
      <div class="error-msg">{{ errorMessage }}</div>\r
      }\r
      <div class="form-group">\r
        <label for="name">Name</label>\r
        <input id="name" name="name" type="text" [(ngModel)]="name" required placeholder="Enter your name" />\r
      </div>\r
      <div class="form-group">\r
        <label for="email">Email</label>\r
        <input id="email" name="email" type="email" [(ngModel)]="email" required placeholder="Enter your email" />\r
      </div>\r
      <div class="form-group">\r
        <label for="password">Password</label>\r
        <input id="password" name="password" type="password" [(ngModel)]="password" required minlength="6"\r
          placeholder="Enter your password" />\r
      </div>\r
      <div class="form-group">\r
        <label for="confirmPassword">Confirm Password</label>\r
        <input id="confirmPassword" name="confirmPassword" type="password" [(ngModel)]="confirmPassword" required\r
          placeholder="Confirm your password" />\r
        @if (password !== confirmPassword && confirmPassword) {\r
        <span class="hint">Passwords do not match</span>\r
        }\r
      </div>\r
      <button type="submit" [disabled]="loading || form.invalid || password !== confirmPassword">\r
        {{ loading ? 'Creating account...' : 'Sign Up' }}\r
      </button>\r
      <p class="link-text">Already have an account? <a routerLink="/login">Login</a></p>\r
    </form>\r
  </div>\r
</div>`, styles: ["/* src/app/pages/signup/signup.component.css */\n.signup-page {\n  display: flex;\n  justify-content: center;\n  align-items: center;\n  min-height: 100vh;\n  background: var(--bg-primary);\n  padding: 20px;\n  transition: background-color 0.3s ease;\n}\n.form-card {\n  background: var(--card-bg);\n  border: 1px solid var(--navbar-border);\n  border-radius: 12px;\n  padding: 32px;\n  width: 100%;\n  max-width: 400px;\n  box-shadow: var(--card-shadow);\n  transition: all 0.3s ease;\n}\n.form-card h1 {\n  margin: 0 0 24px;\n  color: var(--text-primary);\n  font-size: 1.75rem;\n  transition: color 0.3s ease;\n}\n.form-group {\n  margin-bottom: 20px;\n}\n.form-group label {\n  display: block;\n  margin-bottom: 8px;\n  font-weight: 600;\n  color: var(--text-primary);\n  transition: color 0.3s ease;\n}\n.form-group input {\n  width: 100%;\n  padding: 12px 14px;\n  border: 1px solid var(--navbar-border);\n  border-radius: 6px;\n  font-size: 1rem;\n  box-sizing: border-box;\n  background: var(--bg-primary);\n  color: var(--text-primary);\n  transition: all 0.3s ease;\n}\n.form-group input:focus {\n  outline: none;\n  border-color: #6dd5ed;\n  box-shadow: 0 0 8px rgba(109, 213, 237, 0.3);\n}\n.form-group .hint {\n  display: block;\n  margin-top: 4px;\n  color: #ef4444;\n  font-size: 0.85rem;\n  transition: color 0.3s ease;\n}\n.error-msg {\n  background: rgba(239, 68, 68, 0.15);\n  color: #ef4444;\n  padding: 12px;\n  border-radius: 6px;\n  margin-bottom: 16px;\n  font-size: 0.95rem;\n  border: 1px solid rgba(239, 68, 68, 0.3);\n  transition: all 0.3s ease;\n}\nbutton {\n  width: 100%;\n  padding: 12px;\n  background:\n    linear-gradient(\n      135deg,\n      #6dd5ed 0%,\n      #2193b0 100%);\n  color: #fff;\n  border: none;\n  border-radius: 8px;\n  font-size: 1rem;\n  font-weight: 600;\n  cursor: pointer;\n  transition: all 0.3s ease;\n  box-shadow: 0 4px 12px rgba(109, 213, 237, 0.3);\n}\nbutton:hover:not(:disabled) {\n  transform: translateY(-2px);\n  box-shadow: 0 6px 20px rgba(109, 213, 237, 0.4);\n}\nbutton:disabled {\n  opacity: 0.6;\n  cursor: not-allowed;\n}\n.link-text {\n  margin-top: 20px;\n  text-align: center;\n  color: var(--text-secondary);\n  font-size: 0.95rem;\n  transition: color 0.3s ease;\n}\n.link-text a {\n  color: #6dd5ed;\n  font-weight: 600;\n  text-decoration: none;\n  transition: all 0.3s ease;\n}\n.link-text a:hover {\n  color: #2193b0;\n  text-decoration: underline;\n}\n/*# sourceMappingURL=signup.component.css.map */\n"] }]
  }], () => [{ type: AuthService }, { type: Router }], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(SignupComponent, { className: "SignupComponent", filePath: "src/app/pages/signup/signup.component.ts", lineNumber: 14 });
})();
export {
  SignupComponent
};
//# sourceMappingURL=chunk-44JTX53L.js.map
