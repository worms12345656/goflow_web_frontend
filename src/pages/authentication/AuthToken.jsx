// material-ui
// project import
import React, { useEffect } from "react";
import { getCookie, setCookie } from "../../js/core/Cookie";
import { useNavigate } from "react-router";
// ==============================|| AUTHENTICATION - CARD WRAPPER ||============================== //

const AuthToken = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    let token = urlParams.get("token");
    if (window.location.pathname === "/auth-redirect") {
      setCookie("token", token);
      if (window && window.opener) {
        window.opener.postMessage({ type: "googleAuthenticateSuccess" });
      }
    }
    navigate("/");
  }, []);

  return <div>Auth token page</div>;
};

export default AuthToken;
