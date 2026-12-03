// material-ui
import MainCard from "@/components/MainCard";
import { Button, Grid, Stack, Typography } from "@mui/material";
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import { useTranslation } from "react-i18next";
import AnimateButton from "@/components/extended/AnimateButton";
import { useDispatch, useSelector } from "react-redux";
import apiClient from "@/js/core/ApiClient";
import BasicBackdrop from "@/components/core/BasicBackdrop";
import { RESPONSE_STATUS_OK } from "@/js/Constant";
import { SERVER_ERROR_MESSAGE } from "@/js/Constant";
import { saveUserInfo } from "@/store/reducers/auth";
// ==============================|| SAMPLE PAGE ||============================== //
// tab panel wrapper

const ConfirmEmail = () => {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const querystring = window.location.search;
  const params = new URLSearchParams(querystring);
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);
  const [responseMessage, setResponseMessage] = useState("");

  const handleClick = () => {
    navigate("/events/my-events");
  };

  const confirmEmail = async () => {
    setLoading(true);

    try {
      const response = await apiClient.post("/users/confirm-email", {
        token: params.get("token")
      });

      if (response.code === RESPONSE_STATUS_OK) {
        dispatch(saveUserInfo(response.data));
        setResponseMessage(t("Thank you, your email is now confirmed"));
      } else {
        setResponseMessage(response.message);
      }
    } catch (e) {
      setResponseMessage(t(SERVER_ERROR_MESSAGE));
    }

    setLoading(false);
  };

  useEffect(() => {
    confirmEmail();
  }, []);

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
              {responseMessage}
            </Typography>
          </Stack>
        </Grid>

        <Grid item xs={12}>
          <AnimateButton>
            <Button onClick={handleClick} disableElevation fullWidth size="large" type="submit" variant="contained" color="primary">
              {t("Go to manage pages")}
            </Button>
          </AnimateButton>
        </Grid>
      </Grid>
      <BasicBackdrop open={loading} />
    </MainCard>
  );
};

export default ConfirmEmail;
