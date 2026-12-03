import React, { useEffect, useState } from "react";
import { Link as RouterLink, useNavigate } from "react-router-dom";
// material-ui
import {
  Box,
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
// react-hook-form
import { useForm, Controller } from "react-hook-form";
// project import
import FirebaseSocial from "./FirebaseSocial";
import AnimateButton from "@/components/extended/AnimateButton";
import { strengthColor, strengthIndicator } from "@/utils/password-strength";
// assets
import { EyeInvisibleOutlined, EyeOutlined } from "@ant-design/icons";
import { RESPONSE_STATUS_OK } from "@/js/Constant";
import { useDispatch } from "react-redux";
import { register } from "@/store/reducers/auth";
import apiClient from "@/js/core/ApiClient";
import { useTranslation } from "react-i18next";
import ReCAPTCHA from "react-google-recaptcha";

const AuthRegister = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [level, setLevel] = useState();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [recaptchaValue, setRecaptchaValue] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const { control, handleSubmit, setValue, watch } = useForm({
    defaultValues: {
      name: "",
      email: "",
      password: "",
      confirmPassword: ""
    }
  });

  useEffect(() => {
    changePassword("");
  }, []);

  const handleClickShowPassword = () => setShowPassword(!showPassword);
  const handleClickShowCPassword = () => setShowPassword(!showPassword);
  const handleMouseDownPassword = (event) => event.preventDefault();

  const changePassword = (value) => {
    const temp = strengthIndicator(value);
    setLevel(strengthColor(temp));
  };

  const handleRecaptchaChange = (value) => {
    setRecaptchaValue(value);
  };

  const onSubmit = async (data) => {
    console.log("data", data);
    setIsSubmitting(true);
    try {
      const registerResponse = await apiClient.post("/auth/register", {
        ...data,
        recaptchaValue
      });

      if (registerResponse.code === RESPONSE_STATUS_OK) {
        dispatch(register(registerResponse.data));
        navigate("/user/profile");
      } else {
        alert(t(registerResponse.message));
      }
    } catch (err) {
      alert(t(err.message));
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form noValidate onSubmit={handleSubmit(onSubmit)}>
      <Grid container spacing={3}>
        <Grid item xs={12}>
          <Stack spacing={1}>
            <InputLabel htmlFor="name-signup">{t("Name*")}</InputLabel>
            <Controller
              name="name"
              control={control}
              rules={{
                required: t("Name is required"),
                maxLength: { value: 255, message: t("Name is too long") }
              }}
              render={({ field, fieldState }) => (
                <>
                  <OutlinedInput {...field} id="name-signup" placeholder={t("Name")} fullWidth error={!!fieldState.error} />
                  {fieldState.error && <FormHelperText error>{fieldState.error.message}</FormHelperText>}
                </>
              )}
            />
          </Stack>
        </Grid>
        <Grid item xs={12}>
          <Stack spacing={1}>
            <InputLabel htmlFor="email-signup">{t("Email Address*")}</InputLabel>
            <Controller
              name="email"
              control={control}
              rules={{
                required: t("Email is required"),
                pattern: {
                  value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                  message: t("Must be a valid email")
                },
                maxLength: { value: 255, message: t("Email is too long") }
              }}
              render={({ field, fieldState }) => (
                <>
                  <OutlinedInput {...field} id="email-signup" placeholder={t("Enter email address")} fullWidth error={!!fieldState.error} />
                  {fieldState.error && <FormHelperText error>{fieldState.error.message}</FormHelperText>}
                </>
              )}
            />
          </Stack>
        </Grid>
        <Grid item xs={12}>
          <Stack spacing={1}>
            <InputLabel htmlFor="password-signup">{t("Password")}</InputLabel>
            <Controller
              name="password"
              control={control}
              rules={{
                required: t("Password is required"),
                maxLength: { value: 255, message: t("Password is too long") }
              }}
              render={({ field, fieldState }) => (
                <>
                  <OutlinedInput
                    {...field}
                    id="password-signup"
                    type={showPassword ? "text" : "password"}
                    placeholder="******"
                    onChange={(e) => {
                      field.onChange(e);
                      changePassword(e.target.value);
                    }}
                    sx={{
                      "::-ms-clear": { display: "none" },
                      "::-ms-reveal": { display: "none" }
                    }}
                    error={!!fieldState.error}
                    endAdornment={
                      <InputAdornment position="end">
                        <IconButton onClick={handleClickShowPassword} onMouseDown={handleMouseDownPassword} edge="end" size="large">
                          {showPassword ? <EyeOutlined /> : <EyeInvisibleOutlined />}
                        </IconButton>
                      </InputAdornment>
                    }
                  />
                  {fieldState.error && <FormHelperText error>{fieldState.error.message}</FormHelperText>}
                </>
              )}
            />
          </Stack>
        </Grid>
        <Grid item xs={12}>
          <Stack spacing={1}>
            <InputLabel>{t("Confirm Password")}</InputLabel>
            <Controller
              name="confirmPassword"
              control={control}
              rules={{
                validate: (value) => value === watch("password") || t("Confirm Password must match password")
              }}
              render={({ field, fieldState }) => (
                <>
                  <OutlinedInput
                    {...field}
                    error={!!fieldState.error}
                    id="confirmPassword"
                    type={showConfirmPassword ? "text" : "password"}
                    name="confirmPassword"
                    onChange={(e) => {
                      field.onChange(e);
                    }}
                    endAdornment={
                      <InputAdornment position="end">
                        <IconButton
                          aria-label="toggle password visibility"
                          onClick={() => setShowConfirmPassword((prev) => !prev)}
                          onMouseDown={handleMouseDownPassword}
                          edge="end"
                          size="large"
                        >
                          {showConfirmPassword ? <EyeOutlined /> : <EyeInvisibleOutlined />}
                        </IconButton>
                      </InputAdornment>
                    }
                    placeholder="******"
                  />
                  {fieldState.error && <FormHelperText error>{fieldState.error.message}</FormHelperText>}
                </>
              )}
            />
          </Stack>
        </Grid>
        <Grid item xs={12}>
          <AnimateButton>
            <Button disableElevation disabled={isSubmitting} fullWidth size="large" type="submit" variant="contained" color="primary">
              {t("Create Account")}
            </Button>
          </AnimateButton>
        </Grid>
        {/* <Grid item xs={12}>
          <Divider>
            <Typography variant="caption">{t("Sign up with")}</Typography>
          </Divider>
        </Grid>
        <Grid item xs={12}>
          <FirebaseSocial action_type="register" />
        </Grid> */}
      </Grid>
      {isSubmitting && (
        <Backdrop sx={{ color: "#fff", zIndex: (theme) => theme.zIndex.drawer + 1 }} open={true}>
          <CircularProgress color="inherit" />
        </Backdrop>
      )}
    </form>
  );
};

export default AuthRegister;
