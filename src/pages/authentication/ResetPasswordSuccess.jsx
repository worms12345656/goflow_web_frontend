import React from "react";
// material-ui
import { Button, Grid, Stack, Typography } from "@mui/material";
// third party
// project import
// assets
import AuthWrapper from "./AuthWrapper";
import { useTranslation } from "react-i18next";
import { Link, useNavigate } from "react-router-dom";
import AnimateButton from "../../components/extended/AnimateButton";
// ============================|| FIREBASE - LOGIN ||============================ //

const ResetPasswordSuccess = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();

  return (
    <AuthWrapper>
      <Grid container spacing={3}>
        <Grid item xs={12}>
          <Stack direction="row" justifyContent="space-between" alignItems="baseline" sx={{ mb: { xs: -0.5, sm: 0.5 } }}>
            <Typography variant="h3"> {t("Password updated")}</Typography>
          </Stack>
        </Grid>

        <Grid item xs={12}>
          <Typography variant="h6" color="secondary">
            {t("Your password has been successfully changed.")}
          </Typography>
        </Grid>

        <Grid item xs={12}>
          <AnimateButton>
            <Button
              disableElevation
              fullWidth
              size="large"
              type="submit"
              onClick={(e) => navigate("/login")}
              variant="contained"
              color="primary"
            >
              {t("Login")}
            </Button>
          </AnimateButton>
        </Grid>
      </Grid>
    </AuthWrapper>
  );
};

export default ResetPasswordSuccess;
