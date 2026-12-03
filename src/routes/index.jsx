import { useRoutes, useParams } from "react-router-dom";
// project import
import apiClient from "@/js/core/ApiClient";
import { jwtDecode } from "jwt-decode";
import { useAppSelector } from "@/store";
import { saveOrgRole, saveUserInfo } from "@/store/reducers/auth";
import { setThemeColor, setThemeLanguage } from "@/store/reducers/themeConfig";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router";
import { RESPONSE_STATUS_OK } from "../js/Constant";
import { getCookie } from "../js/core/Cookie";
import AuthRoutes from "./AuthRoutes";
import MainRoutes from "./MainRoutes";
import OrgRoutes from "./OrgRoutes";
import { setOrgs } from "@/store/reducers/orgs";

// import MainRoutes from "./MainRoutes";
// import UtilRoutes from "./UtilRoute";
import orgs from "../store/reducers/orgs";
// ==============================|| ROUTING RENDER ||============================== //

export default function ThemeRoutes() {
  // const token = getCookie("token");
  // const navigate = useNavigate();

  // const isTokenExpired = (token) => {
  //   try {
  //     const decodedToken = jwtDecode(token);
  //     return Number(decodedToken.exp) < Date.now() / 1000;
  //   } catch (e) {
  //     return false;
  //   }
  // };

  // const dispatch = useDispatch();
  // const user = useAppSelector((state) => state.auth.user);
  // const { orgs } = useAppSelector((state) => state.orgs);
  // const language = useAppSelector((state) => state.themeConfig.config.language);

  // // set validation default to true to not always redirect to login page when user info is not loaded
  // const [isValidatedToken, setIsValidatedToken] = useState(true);
  // const { i18n } = useTranslation();

  // const params = useParams();

  // useEffect(() => {
  //   console.log("params herhere", params);

  //   const getUserInfo = async () => {
  //     try {
  //       const response = await apiClient.get("users/user-info");
  //       if (response.code === RESPONSE_STATUS_OK) {
  //         dispatch(saveUserInfo(response.data));
  //         dispatch(setThemeColor({ mainColor: response.data.userInfo.themeColor }));
  //         dispatch(setThemeLanguage({ language: response.data.userInfo.language }));
  //         i18n.changeLanguage(response.data.userInfo.language);
  //         setIsValidatedToken(true);
  //       } else {
  //         // deleteCookie("token");
  //         setIsValidatedToken(false);
  //       }
  //     } catch (e) {
  //       setIsValidatedToken(false);
  //     }
  //   };
  //   const getOrgs = async () => {
  //     try {
  //       const orgsResponse = await apiClient.get(`/users/orgs`);
  //       if (orgsResponse.code === RESPONSE_STATUS_OK) {
  //         dispatch(setOrgs(orgsResponse.data));
  //       } else {
  //         // deleteCookie("token");
  //         setIsValidatedToken(false);
  //       }
  //     } catch (e) {
  //       setIsValidatedToken(false);
  //     }
  //   };

  //   const errorRoute = () => {
  //     const allowPaths = ["/403"];
  //     if (allowPaths.includes(window.location.pathname)) {
  //       // if (window.location.pathname === "/") {
  //       //   // if current href is only domain then redirect to landing page
  //       //   // const landingPageUrl = getLandingpageUrl();
  //       //   // window.location.href = landingPageUrl;
  //       //   return;
  //       // }
  //       navigate(window.location.pathname);
  //     }
  //   };

  //   const protectRouteNotLoggedIn = () => {
  //     const allowPaths = [
  //       "/login",
  //       "/register",
  //       "/forgot-password",
  //       "/auth-redirect",
  //       "/public-error-page",
  //       "/check-mail",
  //       "/reset-password",
  //       "/reset-password-success",
  //       "/demo/templates"
  //     ];
  //     if (!allowPaths.includes(window.location.pathname)) {
  //       // if (window.location.pathname === "/") {
  //       //   // if current href is only domain then redirect to landing page
  //       //   // const landingPageUrl = getLandingpageUrl();
  //       //   // window.location.href = landingPageUrl;
  //       //   return;
  //       // }
  //       navigate("/login");
  //     }
  //   };

  //   const protectRouteLoggedIn = () => {
  //     const authPaths = ["/login", "/register"];
  //     console.log("path", window.location.pathname);

  //     if (authPaths.includes(window.location.pathname)) {
  //       navigate("/orgs");
  //     }
  //   };

  //   const protectOrgRouteLoggedIn = () => {
  //     if (!window.location.pathname.includes("/orgs/")) return;
  //     if (orgs.length === 0) navigate("/orgs");
  //     const orgId = window.location.pathname.split("/")[2];
  //     if (orgs && orgs[0].org.id !== -1 && orgs.findIndex((item) => item.org.id === Number(orgId)) === -1) {
  //       navigate("/403");
  //     }
  //     orgs && dispatch(saveOrgRole(orgs.find((item) => item.org.id === Number(orgId))?.role));
  //   };

  //   errorRoute();
  //   if (!user) {
  //     getUserInfo();
  //   }
  //   if (!token || token === "null" || isTokenExpired(token) || !isValidatedToken) {
  //     protectRouteNotLoggedIn();
  //   } else {
  //     orgs && protectRouteLoggedIn();
  //     protectOrgRouteLoggedIn();
  //   }
  // }, [navigate, token, isValidatedToken, user, orgs]);

  //   return useRoutes([MainRoutes, AuthRoutes, UtilRoutes]);
  return useRoutes([OrgRoutes, MainRoutes, AuthRoutes]);
}
