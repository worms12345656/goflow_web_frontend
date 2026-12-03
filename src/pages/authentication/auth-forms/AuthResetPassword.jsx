import React, { useEffect } from "react";
// material-ui
import { Button, FormHelperText, Grid, IconButton, InputAdornment, InputLabel, OutlinedInput, Stack } from "@mui/material";
// react-hook-form
import { useForm, Controller } from "react-hook-form";
// project import
import AnimateButton from "@/components/extended/AnimateButton";
// assets
import { EyeInvisibleOutlined, EyeOutlined } from "@ant-design/icons";
import apiClient from "@/js/core/ApiClient";
import { RESPONSE_STATUS_OK } from "@/js/Constant";
import { useNavigate } from "react-router";
import { useTranslation } from "react-i18next";
import BasicBackdrop from "../../../components/core/BasicBackdrop";

const ResetPassword = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const querystring = window.location.search;
  const params = new URLSearchParams(querystring);

  const [showNewPassword, setShowNewPassword] = React.useState(false);

  const handleClickShowNewPassword = () => {
    setShowNewPassword(!showNewPassword);
  };

  const handleMouseDownPassword = (event) => {
    event.preventDefault();
  };

  useEffect(() => {
    const expiration = params.get("expiration");
    if (expiration * 1000 < Date.now()) {
      navigate(`/public-error-page?message=${t("The link is expired, please resend a new link to your email")}`);
    }
  }, []);

  const {
    control,
    handleSubmit,
    formState: { isSubmitting }
  } = useForm({
    defaultValues: {
      newPassword: ""
    }
  });

  const onSubmit = async (data) => {
    try {
      const resetResponse = await apiClient.post("/auth/reset-password", {
        email: params.get("email"),
        expiration: params.get("expiration"),
        token: params.get("token"),
        newPassword: data.newPassword
      });

      if (resetResponse.code === RESPONSE_STATUS_OK) {
        navigate("/reset-password-success");
      } else {
        throw new Error(t(resetResponse.message));
      }
    } catch (err) {
      console.error(err);
      alert(err.message);
    }
  };

  return (
    <form noValidate onSubmit={handleSubmit(onSubmit)}>
      <Grid container spacing={3}>
        <Grid item xs={12}>
          <Stack spacing={1}>
            <InputLabel htmlFor="new-password-reset">{t("New Password")}</InputLabel>
            <Controller
              name="newPassword"
              control={control}
              rules={{ required: t("New Password is required") }}
              render={({ field, fieldState }) => (
                <>
                  <OutlinedInput
                    fullWidth
                    error={!!fieldState.error}
                    id="new-password-reset"
                    type={showNewPassword ? "text" : "password"}
                    {...field}
                    endAdornment={
                      <InputAdornment position="end">
                        <IconButton
                          aria-label="toggle password visibility"
                          onClick={handleClickShowNewPassword}
                          onMouseDown={handleMouseDownPassword}
                          edge="end"
                          size="large"
                        >
                          {showNewPassword ? <EyeOutlined /> : <EyeInvisibleOutlined />}
                        </IconButton>
                      </InputAdornment>
                    }
                    placeholder="Enter new password"
                  />
                  {fieldState.error && (
                    <FormHelperText error id="standard-weight-helper-text-new-password-reset">
                      {fieldState.error.message}
                    </FormHelperText>
                  )}
                </>
              )}
            />
          </Stack>
        </Grid>
        <Grid item xs={12}>
          <AnimateButton>
            <Button disableElevation disabled={isSubmitting} fullWidth size="large" type="submit" variant="contained" color="primary">
              {t("Set new password")}
            </Button>
          </AnimateButton>
        </Grid>
      </Grid>
      {isSubmitting && <BasicBackdrop open={true} />}
    </form>
  );
};

export default ResetPassword;
