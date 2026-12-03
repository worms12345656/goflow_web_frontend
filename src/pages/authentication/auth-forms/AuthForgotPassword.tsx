import React, { useState } from "react";
// material-ui
import { Button, FormHelperText, Grid, InputLabel, OutlinedInput, Stack } from "@mui/material";
// react-hook-form
import { Controller, useForm } from "react-hook-form";
// project import
import AnimateButton from "@/components/extended/AnimateButton";
// assets
import BasicBackdrop from "@/components/core/BasicBackdrop";
import { RESPONSE_STATUS_OK } from "@/js/Constant";
import apiClient from "@/js/core/ApiClient";
import ReCAPTCHA from "react-google-recaptcha";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router";

// Define the form fields
type FormValues = {
  email: string;
  submit?: string; // Field for displaying general errors
};

const AuthForgotPassword: React.FC = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();

  const [recaptchaValue, setRecaptchaValue] = useState<string>("");
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const {
    control,
    handleSubmit,
    setError,
    clearErrors,
    formState: { errors }
  } = useForm<FormValues>();

  const handleRecaptchaChange = (value: string | null) => {
    setRecaptchaValue(value || "");
  };

  const onSubmit = async (data: FormValues) => {
    setIsSubmitting(true);
    clearErrors("submit"); // Clear submit errors before each submission
    try {
      const resetResponse = await apiClient.post("/auth/forgot-password", {
        email: data.email,
        recaptchaValue
      });

      if (resetResponse.code === RESPONSE_STATUS_OK) {
        navigate("/check-mail");
      } else {
        setError("submit", {
          type: "server",
          message: t(resetResponse.message)
        });
      }
    } catch (err: any) {
      setError("submit", {
        type: "server",
        message: err.message || t("Something went wrong")
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form noValidate onSubmit={handleSubmit(onSubmit)}>
      <Grid container spacing={3}>
        <Grid item xs={12}>
          <Stack spacing={1}>
            <InputLabel htmlFor="email-forgot-password">{t("Email Address")}</InputLabel>
            <Controller
              name="email"
              control={control}
              defaultValue=""
              rules={{
                required: t("Email is required") as string,
                pattern: {
                  value: /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$/,
                  message: t("Must be a valid email")
                }
              }}
              render={({ field, fieldState }) => (
                <>
                  <OutlinedInput
                    id="email-forgot-password"
                    type="email"
                    fullWidth
                    {...field}
                    error={Boolean(fieldState.error)}
                    placeholder={t("Enter email address")}
                  />
                  {fieldState.error && (
                    <FormHelperText error id="helper-text-email-forgot-password">
                      {fieldState.error.message}
                    </FormHelperText>
                  )}
                </>
              )}
            />
          </Stack>
        </Grid>

        <Grid item xs={12}>
          <ReCAPTCHA sitekey={import.meta.env.VITE_APP_CAPTCHA_SITE_KEY} onChange={handleRecaptchaChange} />
        </Grid>

        <Grid item xs={12}>
          <Controller
            name="submit"
            control={control}
            render={() => (
              <>
                {errors.submit && (
                  <FormHelperText error id="helper-text-submit-error">
                    {errors.submit.message}
                  </FormHelperText>
                )}
              </>
            )}
          />
        </Grid>

        <Grid item xs={12}>
          <AnimateButton>
            <Button disableElevation disabled={isSubmitting} fullWidth size="large" type="submit" variant="contained" color="primary">
              {t("Send Password Reset Email")}
            </Button>
          </AnimateButton>
        </Grid>
      </Grid>

      {isSubmitting && <BasicBackdrop open={true} />}
    </form>
  );
};

export default AuthForgotPassword;
