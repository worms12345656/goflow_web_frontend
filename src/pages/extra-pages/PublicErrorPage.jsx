import React, { useEffect, useState } from "react";
import Box from "@mui/material/Box";
import Alert from "@mui/material/Alert";
import DOMPurify from "dompurify";
import AlertTitle from "@mui/material/AlertTitle";
import { Button } from "@mui/material";
import "../../style/pages/extra-pages/PublicErrorPage.css";
import { useNavigate } from "react-router";
import { useTranslation } from "react-i18next";

// ==============================|| SAMPLE PAGE ||============================== //

const PublicErrorPage = ({ variant, severity }) => {
  const navigate = useNavigate();
  const [errorMessage, setErrorMessage] = useState("");
  const { t } = useTranslation();

  const handleGoHome = () => {
    navigate("/");
  };

  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const message = urlParams.get("message");
    const sanitizedMessage = DOMPurify.sanitize(message || "An error occurred.");
    setErrorMessage(sanitizedMessage);
  }, []);

  return (
    <Box>
      <Box className="public-error-container" mb={2}>
        <Alert
          variant={variant}
          severity={severity}
          sx={{
            width: "fit-content",
            mx: "auto",
            mt: 15,
            minWidth: 400,
            fontSize: 18,
            backgroundColor: "var(--form-popup-cancel-button-bg-color)"
          }}
        >
          <AlertTitle className="alert-title"> {t("Error")} </AlertTitle>
          {t(errorMessage)}
        </Alert>
      </Box>
      <Box>
        <Button variant="contained" onClick={handleGoHome} sx={{ mt: 3, display: "flex", mx: "auto" }}>
          {t("Home")}
        </Button>
      </Box>
    </Box>
  );
};

PublicErrorPage.defaultProps = {
  variant: "outlined",
  severity: "error"
};

export default PublicErrorPage;
