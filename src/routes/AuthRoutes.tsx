import { lazy } from "react";
// project import
import Loadable from "@/components/Loadable";
import MinimalLayout from "@/layout/MinimalLayout";
import ForbiddenError from "@/pages/errors/403";

// render - login
const AuthLogin = Loadable(lazy(() => import("@/pages/authentication/Login")));
const AuthRegister = Loadable(lazy(() => import("@/pages/authentication/Register")));
const AuthForgotPassword = Loadable(lazy(() => import("@/pages/authentication/ForgotPassword")));
const ResetPassword = Loadable(lazy(() => import("@/pages/authentication/ResetPassword")));
const ResetPasswordSuccess = Loadable(lazy(() => import("@/pages/authentication/ResetPasswordSuccess")));

const AuthToken = Loadable(lazy(() => import("@/pages/authentication/AuthToken")));
const CheckMail = Loadable(lazy(() => import("@/pages/authentication/CheckMail")));

// ==============================|| AUTH ROUTING ||============================== //

const AuthRoutes = {
  path: "/",
  element: <MinimalLayout />,
  children: [
    {
      path: "login",
      element: <AuthLogin />
    },
    {
      path: "register",
      element: <AuthRegister />
    },
    {
      path: "forgot-password",
      element: <AuthForgotPassword />
    },
    {
      path: "check-mail",
      element: <CheckMail />
    },
    {
      path: "reset-password",
      element: <ResetPassword />
    },
    {
      path: "reset-password-success",
      element: <ResetPasswordSuccess />
    },
    {
      path: "auth-redirect",
      element: <AuthToken />
    },
    {
      path: "403",
      element: <ForbiddenError />
    }
  ]
};

export default AuthRoutes;
