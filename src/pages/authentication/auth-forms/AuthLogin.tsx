import React, { useState } from "react";
import { Link as RouterLink, useNavigate } from "react-router-dom";
import {
  Button,
  Divider,
  FormHelperText,
  Grid,
  IconButton,
  InputAdornment,
  InputLabel,
  OutlinedInput,
  Stack,
  Typography,
  Backdrop,
  CircularProgress
} from "@mui/material";
import { useForm, Controller } from "react-hook-form";
import { EyeInvisibleOutlined, EyeOutlined } from "@ant-design/icons";
import { useDispatch } from "react-redux";
import { useTranslation } from "react-i18next";
import ReCAPTCHA from "react-google-recaptcha";

import FirebaseSocial from "./FirebaseSocial";
import AnimateButton from "@/components/extended/AnimateButton";
import apiClient from "@/js/core/ApiClient";
import { login, saveUserInfo } from "@/store/reducers/auth";
import { RESPONSE_STATUS_OK } from "@/js/Constant";

interface LoginFormValues {
  email: string;
  password: string;
  submit?: string;
}

const AuthLogin: React.FC = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [showPassword, setShowPassword] = useState(false);
  const [recaptchaValue, setRecaptchaValue] = useState<string | null>("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const { control, handleSubmit, setError } = useForm<LoginFormValues>({
    defaultValues: {
      email: "",
      password: ""
    }
  });

  const handleClickShowPassword = () => {
    setShowPassword(!showPassword);
  };

  const handleMouseDownPassword = (event: React.MouseEvent<HTMLButtonElement>) => {
    event.preventDefault();
  };

  const handleRecaptchaChange = (value: string | null) => {
    setRecaptchaValue(value);
  };

  // const onGetData = async () => {
  //   try {
  //     const userResponse = await apiClient.get("/users/user-info");
  //     if (userResponse.code === RESPONSE_STATUS_OK) {
  //       dispatch(saveUserInfo(userResponse.data));
  //       console.log("bcd");

  //     } else {
  //       setError("submit", { type: "manual", message: userResponse.message });
  //     }
  //   } catch (err: any) {
  //     setError("submit", { type: "manual", message: err.message });
  //   }
  // };

  const onSubmit = async (data: LoginFormValues) => {
    setIsSubmitting(true);
    try {
      const loginResponse = await apiClient.post("/auth/login", {
        ...data,
        recaptchaValue
      });

      if (loginResponse.code === RESPONSE_STATUS_OK) {
        dispatch(login(loginResponse.data));
        navigate("/orgs");
      } else {
        setError("submit", { type: "manual", message: loginResponse.message });
      }
    } catch (err: any) {
      setError("submit", { type: "manual", message: err.message });
    }
    setIsSubmitting(false);
  };

  return (
    <form noValidate onSubmit={handleSubmit(onSubmit)}>
      <Grid container spacing={3}>
        <Grid item xs={12}>
          <Stack spacing={1}>
            <InputLabel htmlFor="email-login">{t("Email Address")}</InputLabel>
            <Controller
              name="email"
              control={control}
              rules={{
                required: t("Email is required"),
                pattern: {
                  value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                  message: t("Must be a valid email")
                }
              }}
              render={({ field, fieldState }) => (
                <>
                  <OutlinedInput
                    id="email-login"
                    type="email"
                    placeholder={t("Enter email address")}
                    fullWidth
                    error={!!fieldState.error}
                    {...field}
                  />
                  {fieldState.error && <FormHelperText error>{fieldState.error.message}</FormHelperText>}
                </>
              )}
            />
          </Stack>
        </Grid>

        <Grid item xs={12}>
          <Stack spacing={1}>
            <InputLabel htmlFor="password-login">{t("Password")}</InputLabel>
            <Controller
              name="password"
              control={control}
              rules={{
                required: t("Password is required")
              }}
              render={({ field, fieldState }) => (
                <>
                  <OutlinedInput
                    fullWidth
                    id="password-login"
                    type={showPassword ? "text" : "password"}
                    placeholder={t("Enter password")}
                    error={!!fieldState.error}
                    endAdornment={
                      <InputAdornment position="end">
                        <IconButton
                          aria-label="toggle password visibility"
                          onClick={handleClickShowPassword}
                          onMouseDown={handleMouseDownPassword}
                          edge="end"
                          size="large"
                        >
                          {showPassword ? <EyeOutlined /> : <EyeInvisibleOutlined />}
                        </IconButton>
                      </InputAdornment>
                    }
                    {...field}
                  />
                  {fieldState.error && <FormHelperText error>{fieldState.error.message}</FormHelperText>}
                </>
              )}
            />
          </Stack>
        </Grid>

        <Grid item xs={12}>
          <Controller
            name="submit"
            control={control}
            render={({ fieldState }) => (fieldState.error ? <FormHelperText error>{fieldState.error.message}</FormHelperText> : <></>)}
          />
        </Grid>

        <Grid item xs={12} sx={{ mt: -1 }}>
          <Stack direction="row" justifyContent="flex-end" alignItems="end" spacing={2}>
            <Typography component={RouterLink} to="/forgot-password" variant="body1" sx={{ textDecoration: "none" }} color="primary">
              {t("Forgot Password?")}
            </Typography>
          </Stack>
        </Grid>
        {/* 
        <Grid item xs={12}>
          <ReCAPTCHA sitekey={import.meta.env.VITE_APP_CAPTCHA_SITE_KEY} onChange={handleRecaptchaChange} />
        </Grid> */}

        <Grid item xs={12}>
          <AnimateButton>
            <Button disableElevation disabled={isSubmitting} fullWidth size="large" type="submit" variant="contained" color="primary">
              {t("Login")}
            </Button>
          </AnimateButton>
        </Grid>

        {/* <Grid item xs={12}>
          <Divider>
            <Typography variant="caption">{t("Login with")}</Typography>
          </Divider>
        </Grid>

        <Grid item xs={12}>
          <FirebaseSocial action_type="login" />
        </Grid> */}
      </Grid>

      {isSubmitting && (
        <Backdrop
          sx={{
            color: "#fff",
            zIndex: (theme) => theme.zIndex.drawer + 1
          }}
          open={true}
        >
          <CircularProgress color="inherit" />
        </Backdrop>
      )}
    </form>
  );
};

export default AuthLogin;
