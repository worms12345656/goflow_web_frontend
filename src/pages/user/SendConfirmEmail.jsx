// material-ui
import MainCard from "@/components/MainCard";
import { Button, Grid, Stack, Typography } from "@mui/material";
import React, { useState } from "react";
import { useNavigate } from "react-router";
import { useTranslation } from "react-i18next";
import AnimateButton from "@/components/extended/AnimateButton";
import { useSelector } from "react-redux";
import apiClient from "@/js/core/ApiClient";
import BasicBackdrop from "@/components/core/BasicBackdrop";
import BasicSnackbar from "@/components/core/BasicSnackbar";
import ErrorDialog from "@/components/core/ErrorDialog";
import { RESPONSE_STATUS_OK } from "@/js/Constant";
import { SERVER_ERROR_MESSAGE } from "@/js/Constant";
// ==============================|| SAMPLE PAGE ||============================== //
// tab panel wrapper

const SendConfirmEmail = () => {
  const { t } = useTranslation();
  const { user } = useSelector((state) => (state.auth ? state.auth : null));

  const [loading, setLoading] = useState(false);

  const [dialogOpen, setDialogOpen] = useState(false);
  const [dialogMessage, setDialogMessage] = useState("");
  const handleCloseDialog = () => {
    setDialogOpen(false);
    setDialogMessage("");
  };

  // snackbar
  const [openSnackbar, setOpenSnackbar] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState("");
  const handleCloseSnackbar = (event, reason) => {
    if (reason === "clickaway") {
      return;
    }
    setOpenSnackbar(false);
  };

  const handleSendConfirmationEmail = async (event) => {
    event.preventDefault();
    setLoading(true);

    try {
      const response = await apiClient.post("/users/send-confirmation-email");

      if (response.code === RESPONSE_STATUS_OK) {
        setOpenSnackbar(true);
        setSnackbarMessage(t("Success send confirmation email"));
      } else {
        setDialogOpen(true);
        setDialogMessage(t(response.message));
      }
    } catch (e) {
      setDialogOpen(true);
      setDialogMessage(t(SERVER_ERROR_MESSAGE));
    }

    setLoading(false);
  };

  return (
    <MainCard sx={{ width: "35%", mt: 3, mx: "auto" }}>
      <Grid container spacing={3}>
        <Grid item xs={12}>
          <Stack direction="row" justifyContent="space-between" alignItems="baseline" sx={{ mb: { xs: -0.5, sm: 0.5 } }}>
            <Typography variant="h3">{t("Confirm Email")}</Typography>
          </Stack>
        </Grid>

        <Grid item xs={12}>
          <Stack direction="row" justifyContent="space-between" alignItems="baseline" sx={{ mb: { xs: -0.5, sm: 0.5 } }}>
            <Typography variant="h6" color="secondary">
              {t("Please confirm your email by clicking on the link in the confirmation email")}
            </Typography>
          </Stack>
        </Grid>

        <Grid item xs={12}>
          <AnimateButton>
            <Button
              onClick={handleSendConfirmationEmail}
              disableElevation
              fullWidth
              size="large"
              type="submit"
              variant="contained"
              color="primary"
            >
              {t("Send confirmation email")}
            </Button>
          </AnimateButton>
        </Grid>
      </Grid>
      <BasicBackdrop open={loading} />
      <ErrorDialog open={dialogOpen} onClose={handleCloseDialog} message={dialogMessage} />
      <BasicSnackbar open={openSnackbar} onClose={handleCloseSnackbar} message={snackbarMessage} />
    </MainCard>
  );
};

export default SendConfirmEmail;
