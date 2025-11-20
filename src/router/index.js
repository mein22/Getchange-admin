import { createRouter, createWebHistory } from "vue-router";

// Layouts
import AuthLayout from "../layouts/AuthLayout.vue";
import DashboardLayout from "../layouts/DashboardLayout.vue";
import SettingsLayout from "../layouts/SettingsLayout.vue";

// Views
import SignupStepOne from "../views/SignupStepOne.vue";
import SignupStepTwo from "../views/SignupStepTwo.vue";
import SuccessPage from "../views/SuccessPage.vue";
import Dashboard from "../views/Dashboard.vue";
import Login from "../views/Login.vue";
import ForgotPassword from "../views/ForgotPassword.vue";
import Employees from "../views/Employees.vue";
import CardPage from "../views/CardPage.vue";
import WalletHistory from "../views/WalletHistory.vue";

// Settings sub-pages
import ProfileSettings from "../views/settings/ProfileSettings.vue";
import PasswordSettings from "../views/settings/PasswordSettings.vue";
import StoreInfoSettings from "../views/settings/StoreInfoSettings.vue";
import BillingSettings from "../views/settings/BillingSettings.vue";
import InvoiceHistory from "../views/settings/InvoiceHistory.vue";
import Settings from "../views/Settings.vue";

const routes = [
  {
    path: "/",
    redirect: "/login", // Default route
  },
  // Auth routes
  {
    path: "/",
    component: AuthLayout,
    meta: { requiresGuest: true },
    children: [
      {
        path: "signup-step-1",
        name: "SignupStepOne",
        component: SignupStepOne,
      },
      {
        path: "signup-step-2",
        name: "SignupStepTwo",
        component: SignupStepTwo,
      },
      { path: "signup-success", name: "SuccessPage", component: SuccessPage },
      { path: "login", name: "Login", component: Login },
      {
        path: "forgot-password",
        name: "ForgotPassword",
        component: ForgotPassword,
      },
    ],
  },

  // Dashboard routes with RequireAuth
  {
    path: "/dashboard",
    component: DashboardLayout,
    meta: { requiresAuth: true },
    children: [
      { path: "", name: "DashboardHome", component: Dashboard },
      {
        path: "/employee",
        name: "EmployeesPage",
        component: Employees,
      },
      {
        path: "/cards",
        name: "CardPage",
        component: CardPage,
      },
      {
        path: "/history",
        name: "WalletHistory",
        component: WalletHistory,
      },
    ],
  },

// Settings routes with RequireAuth
{
  path: "/settings",
  component: SettingsLayout,
  meta: { requiresAuth: true },
  children: [
    {
      path: "",
      component: Settings, // This renders the tabs
      children: [
        { path: "profile", component: ProfileSettings },
        { path: "password", component: PasswordSettings },
        { path: "store-info", component: StoreInfoSettings },
        { path: "billing", component: BillingSettings },
        { path: "invoices", component: InvoiceHistory },
      ],
    },
  ],
},

];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

// Navigation Guards
router.beforeEach((to, from, next) => {
  const isLoggedIn = !!localStorage.getItem("userData");

  //To redirect logged-in users away from guest pages
  if (to.meta.requiresGuest && isLoggedIn) {
    next("/dashboard");
  }
  // To redirect guests away from protected pages
  else if (to.meta.requiresAuth && !isLoggedIn) {
    next("/login");
  } else {
    next();
  }
});

export default router;
