import { Link } from "react-router-dom";
// material-ui
import { Grid, Stack, Typography } from "@mui/material";
// project import
// import AuthLogin from './auth-forms/AuthLogin';
import AuthForgotPassword from "./auth-forms/AuthForgotPassword";
import AuthWrapper from "./AuthWrapper";
import { useTranslation } from "react-i18next";

// ================================|| LOGIN ||================================ //

const ForgotPassword = () => {
  const { t } = useTranslation();

  return (
    <AuthWrapper>
      <Grid container spacing={3}>
        <Grid item xs={12}>
          <Stack direction="row" justifyContent="space-between" alignItems="baseline" sx={{ mb: { xs: -0.5, sm: 0.5 } }}>
            <Typography variant="h3">{t("Forgot Password")}</Typography>
            <Typography component={Link} to="/login" variant="body1" sx={{ textDecoration: "none" }} color="primary">
              {t("Back to login")}
            </Typography>
          </Stack>
        </Grid>
        <Grid item xs={12}>
          <AuthForgotPassword />
        </Grid>
      </Grid>
    </AuthWrapper>
  );
};

export default ForgotPassword;
